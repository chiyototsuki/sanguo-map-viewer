import * as topojson from 'topojson-client';
import { geoArea } from 'd3-geo';
import type { Topology, GeometryCollection } from 'topojson-specification';
import land50mRaw from 'world-atlas/land-50m.json' with { type: 'json' };
import type {
  ActiveProvinceSeat,
  LakeFeature,
  ModernProvinceOutline,
  MountainRange,
  ProvinceId,
  ProvinceMeta,
  RiverFeature,
} from '../types/sanguo';

type Coord = [number, number];

const EAST_ASIA_BBOX = {
  minLng: 70,
  minLat: 5,
  maxLng: 148,
  maxLat: 57,
} as const;

let cachedEastAsiaLand: GeoJSON.FeatureCollection | null = null;

/**
 * Clips a closed GeoJSON linear ring to a [lng, lat] bounding box via Sutherland-Hodgman,
 * then densifies long boundary segments so conic conformal projection curves smoothly.
 */
function clipAndDensifyRing(
  ring: number[][],
  minX: number,
  minY: number,
  maxX: number,
  maxY: number
): Coord[] | null {
  if (ring.length < 4) return null;
  let pts: Coord[] = ring.slice(0, -1).map((p) => [p[0], p[1]]);

  const clipEdge = (
    input: Coord[],
    inside: (p: Coord) => boolean,
    intersect: (a: Coord, b: Coord) => Coord
  ): Coord[] => {
    const out: Coord[] = [];
    if (input.length === 0) return out;
    let prev = input[input.length - 1];
    for (const curr of input) {
      const currIn = inside(curr);
      const prevIn = inside(prev);
      if (currIn) {
        if (!prevIn) out.push(intersect(prev, curr));
        out.push(curr);
      } else if (prevIn) {
        out.push(intersect(prev, curr));
      }
      prev = curr;
    }
    return out;
  };

  pts = clipEdge(
    pts,
    (p) => p[0] >= minX,
    (a, b) => [minX, a[1] + ((b[1] - a[1]) * (minX - a[0])) / (b[0] - a[0])]
  );
  pts = clipEdge(
    pts,
    (p) => p[0] <= maxX,
    (a, b) => [maxX, a[1] + ((b[1] - a[1]) * (maxX - a[0])) / (b[0] - a[0])]
  );
  pts = clipEdge(
    pts,
    (p) => p[1] >= minY,
    (a, b) => [a[0] + ((b[0] - a[0]) * (minY - a[1])) / (b[1] - a[1]), minY]
  );
  pts = clipEdge(
    pts,
    (p) => p[1] <= maxY,
    (a, b) => [a[0] + ((b[0] - a[0]) * (maxY - a[1])) / (b[1] - a[1]), maxY]
  );

  if (pts.length < 3) return null;

  // Densify long straight clipped edges (> 1.5 deg) for smooth conic projection arcs
  const densified: Coord[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % pts.length];
    densified.push(a);
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const dist = Math.hypot(dx, dy);
    if (dist > 1.5) {
      const steps = Math.ceil(dist / 1.5);
      for (let s = 1; s < steps; s++) {
        const t = s / steps;
        densified.push([a[0] + dx * t, a[1] + dy * t]);
      }
    }
  }

  if (densified.length < 3) return null;
  densified.push([densified[0][0], densified[0][1]]);
  return densified;
}

/**
 * Returns East Asia landmass as a GeoJSON FeatureCollection derived from world-atlas 50m land,
 * clipped cleanly to the Asian theater with verified d3-geo spherical clockwise ring winding
 * so conic conformal projection & canvas clip paths render mainland China, Bohai, Shandong,
 * Liaodong, Korea, Hainan, Taiwan, Japan, and northern Vietnam accurately without antipodal distortion.
 */
export function getEastAsiaLandGeoJSON(): GeoJSON.FeatureCollection {
  if (cachedEastAsiaLand) return cachedEastAsiaLand;

  const topology = land50mRaw as unknown as Topology<{ land: GeometryCollection }>;
  const rawLand = topojson.feature(topology, topology.objects.land) as
    | GeoJSON.FeatureCollection
    | GeoJSON.Feature;

  const rawFeatures: GeoJSON.Feature[] =
    rawLand.type === 'FeatureCollection' ? rawLand.features : [rawLand];

  const { minLng, minLat, maxLng, maxLat } = EAST_ASIA_BBOX;
  const polygons: Coord[][][] = [];

  for (const feat of rawFeatures) {
    if (!feat.geometry) continue;
    const rawPolys: number[][][][] =
      feat.geometry.type === 'MultiPolygon'
        ? feat.geometry.coordinates
        : feat.geometry.type === 'Polygon'
          ? [feat.geometry.coordinates]
          : [];

    for (const poly of rawPolys) {
      if (poly.length === 0) continue;
      const outer = clipAndDensifyRing(poly[0], minLng, minLat, maxLng, maxLat);
      if (!outer) continue;

      // d3-geo spherical winding convention: exterior ring must enclose < PI steradians (clockwise)
      const outerTest: GeoJSON.Polygon = { type: 'Polygon', coordinates: [outer] };
      if (geoArea(outerTest) > Math.PI) {
        outer.reverse();
      }

      const rings: Coord[][] = [outer];
      for (let h = 1; h < poly.length; h++) {
        const hole = clipAndDensifyRing(poly[h], minLng, minLat, maxLng, maxLat);
        if (hole) {
          const holeTest: GeoJSON.Polygon = { type: 'Polygon', coordinates: [hole] };
          if (geoArea(holeTest) < Math.PI) {
            hole.reverse();
          }
          rings.push(hole);
        }
      }
      polygons.push(rings);
    }
  }

  cachedEastAsiaLand = {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { name: 'EastAsiaLandmass' },
        geometry: {
          type: 'MultiPolygon',
          coordinates: polygons,
        },
      },
    ],
  };

  return cachedEastAsiaLand;
}

/**
 * 25 historically accurate Eastern Han / Three Kingdoms rivers & strategic canals.
 * Notably models the Eastern Han Yellow River northern course (王景治河故道: 白马 -> 黎阳 -> 馆陶 -> 平原 -> 南皮 -> 章武入渤海).
 */
export const RIVERS: RiverFeature[] = [
  {
    id: 'huanghe',
    name: '黄河',
    ancientName: '河水（东汉故道）',
    tier: 'major',
    labelAt: [115.25, 36.12],
    coords: [
      [
        [97.45, 34.85],
        [98.85, 34.92],
        [100.15, 35.35],
        [101.35, 35.72],
        [102.65, 35.88],
        [103.75, 36.06], // 金城（兰州）
        [104.45, 36.58],
        [105.18, 37.45], // 中卫
        [106.05, 38.25],
        [106.55, 39.15],
        [106.85, 40.15], // 朔方临戎
        [107.65, 40.75],
        [108.85, 40.82], // 五原九原南
        [109.95, 40.58],
        [111.08, 40.20], // 云中西南帧陵
        [111.22, 39.42],
        [110.95, 38.55],
        [110.52, 37.62], // 西河离石西
        [110.42, 36.58],
        [110.40, 35.60], // 龙门/汾阴
        [110.28, 34.84], // 蒲坂津
        [110.34, 34.61], // 潼关（渭水入河处）
        [110.92, 34.72], // 弘农/陕县北
        [111.65, 34.80], // 渑池北
        [112.48, 34.86], // 孟津（洛阳北）
        [113.10, 34.88], // 巩县洛口
        [113.58, 34.95], // 荥阳/敖仓
        [114.20, 35.16], // 延津
        [114.68, 35.42], // 白马津
        [114.82, 35.66], // 黎阳津东
        [115.25, 36.08], // 顿丘/东武阳（东汉故道东北流！）
        [115.68, 36.54], // 馆陶
        [116.12, 36.92], // 灵县/清河东
        [116.46, 37.18], // 平原西
        [116.82, 37.56], // 安德/鬲县
        [117.16, 37.90], // 南皮东南
        [117.52, 38.15], // 章武/浮阳
        [117.85, 38.30], // 东汉河口入勃海
      ],
    ],
  },
  {
    id: 'changjiang',
    name: '长江',
    ancientName: '大江·江水',
    tier: 'major',
    labelAt: [116.75, 30.35],
    coords: [
      [
        [99.45, 28.25],
        [100.15, 26.88],
        [101.65, 26.58],
        [102.85, 26.95], // 泸水汇入处
        [103.55, 27.85],
        [104.22, 28.55],
        [104.64, 28.77], // 僰道（宜宾，岷江入江）
        [105.44, 28.89], // 江阳（泸州）
        [106.15, 29.22],
        [106.58, 29.56], // 江州（重庆，嘉陵江入江）
        [107.38, 29.82], // 涪陵
        [108.15, 30.42], // 临江（忠县）
        [108.95, 30.92], // 朐忍（云阳）
        [109.52, 31.04], // 永安/白帝城（奉节）
        [110.12, 31.03], // 巫峡
        [110.85, 30.88], // 秭归
        [111.30, 30.69], // 夷陵/猇亭（宜昌）
        [111.78, 30.40], // 枝江
        [112.20, 30.30], // 江陵（荆州）南/公安北
        [112.68, 29.82], // 石首
        [113.12, 29.45], // 巴丘洞庭口（城陵矶）
        [113.55, 29.68],
        [113.89, 29.89], // 赤壁/乌林
        [114.28, 30.55], // 夏口（汉水入江）
        [114.88, 30.42], // 武昌（鄂县）
        [115.42, 30.02], // 蕲春南
        [115.98, 29.73], // 柴桑/寻阳（九江）
        [116.28, 29.85], // 湖口（彭蠡泽口）
        [116.75, 30.25], // 彭泽/东流
        [117.08, 30.52], // 皖口（安庆）
        [117.75, 30.95], // 铜陵
        [118.32, 31.42], // 濡须口/芜湖
        [118.47, 31.68], // 牛渚/采石矶
        [118.74, 32.08], // 建业（南京）西北江面
        [119.44, 32.22], // 京口（镇江）/广陵南
        [120.15, 32.00], // 毗陵北
        [120.92, 31.78], // 海门/娄县北
        [121.65, 31.52], // 东海江口
      ],
    ],
  },
  {
    id: 'huaishui',
    name: '淮水',
    ancientName: '淮水',
    tier: 'major',
    labelAt: [116.15, 32.52],
    coords: [
      [
        [113.32, 32.38], // 桐柏山源
        [114.08, 32.14], // 义阳/信阳
        [114.88, 32.32], // 新息（汝南南）
        [115.65, 32.42], // 期思/固始北
        [116.45, 32.56], // 颍口（正阳关）
        [116.78, 32.62], // 寿春北淮津
        [117.35, 32.88], // 钟离（凤阳）
        [118.02, 33.04], // 临淮/盱眙
        [118.62, 33.32],
        [118.96, 33.58], // 淮阴（泗水入淮口）
        [119.55, 33.92], // 涟水
        [120.12, 34.18], // 古淮口入黄海
      ],
    ],
  },
  {
    id: 'hanshui',
    name: '汉水',
    ancientName: '沔水·汉水',
    tier: 'major',
    labelAt: [111.45, 32.42],
    coords: [
      [
        [106.22, 33.16], // 嶓冢山沔源
        [106.62, 33.10], // 阳平关/沔阳
        [107.02, 33.06], // 汉中南郑
        [107.65, 33.08], // 成固
        [108.35, 32.82], // 黄金峡/西乡东
        [109.02, 32.69], // 西城（安康）
        [109.72, 32.62], // 旬阳（上庸北）
        [110.55, 32.72], // 郧乡
        [111.25, 32.52], // 均口/武当北
        [111.72, 32.32], // 谷城
        [112.14, 32.03], // 襄阳与樊城夹汉对峙
        [112.32, 31.62], // 宜城
        [112.58, 31.18], // 竟陵（钟祥）
        [113.05, 30.68], // 潜江北
        [113.68, 30.56], // 汉川
        [114.28, 30.56], // 夏口入大江
      ],
    ],
  },
  {
    id: 'weishui',
    name: '渭水',
    ancientName: '渭水',
    tier: 'major',
    labelAt: [107.85, 34.36],
    coords: [
      [
        [104.20, 35.12], // 鸟鼠同穴山（渭源）
        [104.78, 34.86], // 陇西襄武
        [105.32, 34.74], // 汉阳冀县
        [105.74, 34.58], // 上邽（天水）
        [106.52, 34.42], // 略阳北/陇关南
        [107.18, 34.36], // 陈仓（宝鸡）
        [107.63, 34.29], // 五丈原北渭滨
        [108.08, 34.28], // 郿县/右扶风
        [108.55, 34.30], // 槐里/兴平南
        [108.88, 34.38], // 长安北渭桥
        [109.18, 34.46], // 高陵（泾渭分明处）
        [109.78, 34.54], // 华阴北
        [110.32, 34.61], // 潼关渭口入河
      ],
      // 泾水支流（安定 -> 北地 -> 高陵入渭）
      [
        [106.65, 35.55],
        [107.35, 35.22], // 安定临泾
        [108.05, 34.95],
        [108.65, 34.68],
        [109.12, 34.46],
      ],
    ],
  },
  {
    id: 'fenshui',
    name: '汾水',
    ancientName: '汾水',
    tier: 'secondary',
    labelAt: [111.88, 36.85],
    coords: [
      [
        [112.18, 38.88], // 管涔山源
        [112.42, 38.25], // 阳曲北
        [112.52, 37.75], // 晋阳（太原）
        [112.18, 37.20], // 平陶/介休
        [111.78, 36.62], // 永安/霍邑
        [111.50, 36.08], // 平阳（临汾）
        [111.25, 35.62], // 绛邑
        [110.72, 35.52], // 河津南
        [110.40, 35.48], // 汾阴入河
      ],
    ],
  },
  {
    id: 'luoshui',
    name: '洛水',
    ancientName: '洛水·伊水',
    tier: 'secondary',
    labelAt: [111.85, 34.42],
    coords: [
      [
        [110.12, 33.88], // 冢岭山/上洛
        [110.95, 34.05], // 卢氏
        [111.68, 34.35], // 宜阳
        [112.42, 34.64], // 河南县南
        [112.64, 34.70], // 洛阳城南洛水！
        [112.90, 34.76], // 偃师
        [113.08, 34.86], // 巩县入河
      ],
      // 伊水支流（陆浑 -> 伊阙龙门 -> 偃师入洛）
      [
        [111.65, 33.88],
        [112.15, 34.18],
        [112.46, 34.55], // 伊阙关
        [112.82, 34.74],
      ],
    ],
  },
  {
    id: 'yingshui',
    name: '颍水',
    ancientName: '颍水·汝水',
    tier: 'secondary',
    labelAt: [114.45, 33.62],
    coords: [
      [
        [113.05, 34.45], // 嵩山少室源
        [113.48, 34.18], // 颍川阳翟
        [113.95, 33.96], // 许昌西南临颍
        [114.58, 33.60], // 陈县西南
        [115.18, 33.25], // 项城/汝阴北
        [115.82, 32.88], // 汝阴（阜阳）
        [116.45, 32.56], // 颍口（寿春西入淮）
      ],
      // 汝水支流（鲁山 -> 汝南平舆 -> 新息入淮）
      [
        [112.95, 33.75],
        [113.85, 33.35],
        [114.38, 32.98], // 汝南平舆
        [115.05, 32.52],
        [115.55, 32.42],
      ],
    ],
  },
  {
    id: 'sishui',
    name: '泗水',
    ancientName: '泗水·沂水',
    tier: 'secondary',
    labelAt: [117.45, 34.65],
    coords: [
      [
        [117.32, 35.68], // 陪尾山泗源
        [116.98, 35.58], // 鲁国曲阜（鲁县）
        [116.72, 35.25], // 任城（济宁）
        [116.92, 34.82], // 沛县/留县湖陵
        [117.20, 34.27], // 彭城（徐州）
        [117.98, 33.86], // 下邳（沂泗交汇，曹操决沂泗灌吕布处！）
        [118.48, 33.68], // 宿迁
        [118.96, 33.58], // 淮阴泗口入淮
      ],
      // 沂水（泰山南 -> 琅邪开阳 -> 郯县 -> 下邳入泗）
      [
        [118.12, 35.82],
        [118.35, 35.06], // 琅邪开阳（临沂）
        [118.34, 34.60], // 东海郯县
        [118.00, 33.88], // 下邳汇泗
      ],
    ],
  },
  {
    id: 'jishui',
    name: '济水',
    ancientName: '济水（大清河故道）',
    tier: 'secondary',
    labelAt: [117.15, 36.85],
    coords: [
      [
        [113.58, 34.92], // 荥泽分河东出
        [114.42, 34.92], // 封丘南/陈留北
        [115.42, 35.18], // 济阴定陶北
        [116.02, 35.58], // 贯巨野泽
        [116.32, 35.96], // 东平寿张/安民亭
        [116.65, 36.38], // 卢县/长清
        [117.02, 36.70], // 济南历城北
        [117.75, 37.12], // 乐安临济北
        [118.48, 37.42], // 千乘/利津入勃海
      ],
    ],
  },
  {
    id: 'xiangshui',
    name: '湘水',
    ancientName: '湘水',
    tier: 'secondary',
    labelAt: [112.82, 27.35],
    coords: [
      [
        [110.68, 25.58], // 海阳山/灵渠兴安（沟通湘漓！）
        [111.15, 25.95], // 全州
        [111.60, 26.24], // 零陵泉陵（永州）
        [112.15, 26.58], // 祁阳
        [112.60, 26.90], // 酃县（衡阳，耒水蒸水汇入）
        [112.88, 27.52], // 湘乡东
        [112.92, 27.88], // 湘南（湘潭）
        [112.96, 28.20], // 长沙临湘
        [112.88, 28.82], // 湘阴
        [113.02, 29.25], // 入洞庭湖
      ],
      // 耒水支流（桂阳郴县 -> 衡阳入湘）
      [
        [113.02, 25.80], // 桂阳郴县
        [112.88, 26.35],
        [112.62, 26.88],
      ],
    ],
  },
  {
    id: 'zishui',
    name: '资水',
    ancientName: '资水',
    tier: 'secondary',
    labelAt: [111.35, 27.82],
    coords: [
      [
        [110.75, 26.45], // 夫彝水/新宁
        [111.46, 27.24], // 昭陵（邵阳）
        [111.22, 27.88], // 新化
        [111.65, 28.35], // 安化
        [112.35, 28.58], // 益阳（关羽单刀会鲁肃夹资水屯兵处！）
        [112.72, 28.92], // 入洞庭泽
      ],
    ],
  },
  {
    id: 'yuanshui',
    name: '沅水',
    ancientName: '沅水',
    tier: 'secondary',
    labelAt: [110.35, 28.15],
    coords: [
      [
        [107.95, 26.62], // 牂牁且兰（黄平/凯里）
        [109.18, 27.12], // 潕阳
        [109.96, 27.56], // 辰阳/黔阳
        [110.38, 28.38], // 沅陵
        [111.15, 28.82], // 桃源
        [111.68, 29.03], // 武陵临沅（常德）
        [111.98, 28.95], // 汉寿
        [112.48, 29.05], // 入洞庭泽
      ],
    ],
  },
  {
    id: 'ganshui',
    name: '赣水',
    ancientName: '赣水·豫章水',
    tier: 'secondary',
    labelAt: [115.12, 27.45],
    coords: [
      [
        [114.65, 25.48], // 大庾岭北章水
        [114.93, 25.86], // 赣县（赣州，章贡合流）
        [114.92, 26.55], // 万安
        [114.98, 27.11], // 庐陵（吉安）
        [115.38, 27.88], // 新淦
        [115.78, 28.25], // 丰城
        [115.89, 28.68], // 豫章南昌
        [116.15, 29.05], // 入彭蠡泽（鄱阳湖）
      ],
    ],
  },
  {
    id: 'qiantangjiang',
    name: '钱塘江',
    ancientName: '渐江·浙江',
    tier: 'secondary',
    labelAt: [119.45, 29.68],
    coords: [
      [
        [118.25, 29.82], // 率山/黟歙（新都郡）
        [118.78, 29.62], // 始新（淳安）
        [119.28, 29.48], // 建德
        [119.68, 29.82], // 桐庐
        [119.95, 30.05], // 富春（孙坚、孙权故里！）
        [120.18, 30.24], // 钱唐（杭州）/山阴西
        [120.85, 30.35], // 杭州湾入东海
      ],
    ],
  },
  {
    id: 'minjiang_fj',
    name: '闽江',
    ancientName: '建溪·治水',
    tier: 'secondary',
    labelAt: [118.45, 26.45],
    coords: [
      [
        [117.98, 27.65], // 武夷山南麓崇安
        [118.32, 27.04], // 建安（建瓯）
        [118.18, 26.64], // 南平（三溪汇流）
        [118.72, 26.32], // 水口
        [119.30, 26.06], // 侯官/东冶（福州，东吴造船中心！）
        [119.68, 26.10], // 入东海
      ],
    ],
  },
  {
    id: 'yushui',
    name: '郁水',
    ancientName: '郁水·豚水（西江/珠江）',
    tier: 'major',
    labelAt: [109.85, 23.32],
    coords: [
      [
        [105.45, 24.85], // 南盘江/兴义
        [106.85, 24.65], // 红水河
        [108.15, 23.85],
        [109.42, 23.35], // 潭中/桂林郡南
        [109.98, 23.40], // 郁林布山（桂平，郁黔合流）
        [110.75, 23.45], // 猛陵
        [111.28, 23.48], // 苍梧广信（封开/梧州，漓水入郁处）
        [112.46, 23.05], // 高要（肇庆羚羊峡）
        [113.05, 22.98], // 三水/佛山
        [113.26, 23.12], // 南海番禺（广州）
        [113.62, 22.62], // 珠江口入南海
      ],
      // 漓水（灵渠 -> 始安 -> 苍梧广信入郁，汉军与吴军下岭南水道）
      [
        [110.65, 25.55], // 灵渠南口
        [110.30, 25.25], // 始安（桂林）
        [110.85, 24.25], // 荔浦/平乐
        [111.28, 23.48], // 广信汇郁水
      ],
    ],
  },
  {
    id: 'minjiang_sc',
    name: '岷江',
    ancientName: '岷水·汶水',
    tier: 'secondary',
    labelAt: [103.78, 30.15],
    coords: [
      [
        [103.65, 32.58], // 岷山湔氐道（松潘）
        [103.58, 31.48], // 汶山绵虒
        [103.62, 31.00], // 都江堰（蜀郡湔堰，诸葛亮设堰官护之！）
        [104.05, 30.65], // 成都（二江双流抱城）
        [103.85, 30.18], // 犍为武阳（彭山）
        [103.77, 29.56], // 南安（乐山，青衣水/大渡河汇入）
        [104.22, 29.05],
        [104.64, 28.77], // 僰道（宜宾）入大江
      ],
    ],
  },
  {
    id: 'fushui',
    name: '涪水',
    ancientName: '涪水',
    tier: 'secondary',
    labelAt: [105.05, 31.18],
    coords: [
      [
        [104.35, 32.45], // 摩天岭南刚氐道
        [104.75, 31.78], // 江油戍（邓艾出阴平至此！）
        [104.74, 31.47], // 涪城（绵阳，刘备会刘璋处）
        [105.18, 30.98], // 郪县（三台）
        [105.58, 30.52], // 德阳（遂宁）
        [106.28, 30.00], // 垫江（合川）入嘉陵江
      ],
    ],
  },
  {
    id: 'jialingjiang',
    name: '嘉陵江',
    ancientName: '阆水·西汉水',
    tier: 'secondary',
    labelAt: [105.95, 31.42],
    coords: [
      [
        [105.42, 34.05], // 西汉水源祁山堡旁
        [104.98, 33.38], // 武都下辨/沮水汇合
        [105.68, 32.92], // 沮县/略阳
        [105.82, 32.43], // 葭萌关（昭化，白水汇入！）
        [105.88, 31.95], // 苍溪
        [105.96, 31.56], // 巴西阆中（张飞镇守七年之地）
        [106.08, 30.80], // 安汉（南充）
        [106.28, 30.00], // 垫江（合川，涪水渠水三江汇流）
        [106.58, 29.56], // 江州（重庆）入大江
      ],
    ],
  },
  {
    id: 'liaoshui',
    name: '辽水',
    ancientName: '大辽水·衍水',
    tier: 'secondary',
    labelAt: [122.85, 41.85],
    coords: [
      [
        [120.85, 43.45], // 西辽河源
        [122.35, 43.58],
        [123.75, 42.95], // 辽队北
        [123.38, 42.05],
        [122.82, 41.32], // 辽队（司马懿破公孙渊渡辽处！）
        [122.18, 40.72], // 安市西入辽东湾
      ],
      // 衍水（太子河，经玄菟南、辽东襄平入辽）
      [
        [124.05, 41.35],
        [123.17, 41.27], // 辽东襄平（辽阳）
        [122.52, 41.05],
      ],
    ],
  },
  {
    id: 'luanshui',
    name: '滦水',
    ancientName: '濡水',
    tier: 'secondary',
    labelAt: [118.25, 40.62],
    coords: [
      [
        [116.55, 41.65], // 坝上濡源
        [117.65, 41.15],
        [118.18, 40.65], // 宽城/喜峰口北
        [118.68, 40.12], // 卢龙塞（曹操北征乌桓出卢龙塞道）
        [118.88, 39.85], // 辽西肥如
        [119.22, 39.42], // 碣石西入勃海
      ],
    ],
  },
  {
    id: 'baigou_canal',
    name: '白沟漕渠',
    ancientName: '白沟·平虏渠·泉州渠（曹魏河北运河）',
    tier: 'canal',
    labelAt: [116.38, 38.45],
    coords: [
      [
        [114.52, 35.68], // 枋头/黎阳西（曹操遏淇水入白沟起点）
        [114.50, 36.26], // 邺城东漕口
        [115.12, 36.85], // 曲周东
        [115.68, 37.42], // 清河甘陵
        [116.35, 37.95],
        [116.65, 38.25], // 平虏渠（南皮西北沟通滹沱与泒水）
        [116.92, 38.78], // 章武西
        [117.18, 39.18], // 泉州渠（武清/天津）
        [116.98, 39.72], // 潞水通蓟县/渔阳
      ],
    ],
  },
  {
    id: 'hangou_canal',
    name: '汴水·邗沟',
    ancientName: '鸿沟·汴水·邗沟（中原江淮漕运）',
    tier: 'canal',
    labelAt: [119.35, 32.95],
    coords: [
      // 汴水—睢水段（荥阳 -> 官渡 -> 陈留 -> 睢阳 -> 彭城泗水）
      [
        [113.55, 34.92], // 荥阳汴口
        [114.02, 34.68], // 中牟官渡水
        [114.36, 34.58], // 陈留
        [115.05, 34.48], // 雍丘/宁陵
        [115.65, 34.38], // 梁国睢阳（商丘）
        [116.45, 34.12], // 芒砀山南
        [117.18, 34.26], // 彭城汇泗水
      ],
      // 邗沟段（淮阴末口 -> 射阳 -> 广陵 -> 江都瓜洲入江）
      [
        [118.96, 33.58], // 淮阴末口
        [119.36, 33.22], // 宝应/射阳西
        [119.42, 32.78], // 高邮
        [119.43, 32.39], // 广陵（扬州）
        [119.44, 32.22], // 江都入大江（对岸即京口！）
      ],
    ],
  },
  {
    id: 'honghe',
    name: '红河',
    ancientName: '叶榆水·富良江（交趾水道）',
    tier: 'secondary',
    labelAt: [105.15, 21.55],
    coords: [
      [
        [102.15, 24.15], // 元江上游
        [103.45, 23.05],
        [104.55, 22.05],
        [105.38, 21.30], // 郿泠（峰州）
        [105.86, 21.05],
        [106.06, 21.08], // 交趾龙编
        [106.58, 20.62], // 入交趾湾（北部湾）
      ],
    ],
  },
];

/**
 * 9 historically significant ancient lakes & marshes (古泽薮).
 */
export const LAKES: LakeFeature[] = [
  {
    id: 'dongting',
    name: '洞庭湖',
    ancientName: '云梦泽·洞庭',
    center: [112.82, 29.15],
    polygon: [
      [112.35, 29.32],
      [112.68, 29.45],
      [113.08, 29.42],
      [113.18, 29.18],
      [113.02, 28.88],
      [112.62, 28.85],
      [112.28, 29.02],
      [112.35, 29.32],
    ],
  },
  {
    id: 'pengli',
    name: '彭蠡泽',
    ancientName: '彭蠡泽（今鄱阳湖）',
    center: [116.25, 29.15],
    polygon: [
      [116.05, 29.68],
      [116.28, 29.75],
      [116.48, 29.38],
      [116.58, 29.02],
      [116.38, 28.75],
      [116.05, 28.82],
      [115.96, 29.18],
      [116.05, 29.68],
    ],
  },
  {
    id: 'zhenze',
    name: '震泽',
    ancientName: '震泽·具区（今太湖）',
    center: [120.18, 31.18],
    polygon: [
      [119.92, 31.42],
      [120.28, 31.48],
      [120.48, 31.26],
      [120.42, 30.98],
      [120.08, 30.92],
      [119.88, 31.12],
      [119.92, 31.42],
    ],
  },
  {
    id: 'chaohu',
    name: '巢湖',
    ancientName: '居巢湖（濡须水源）',
    center: [117.56, 31.56],
    polygon: [
      [117.30, 31.66],
      [117.62, 31.70],
      [117.86, 31.58],
      [117.78, 31.44],
      [117.42, 31.45],
      [117.30, 31.66],
    ],
  },
  {
    id: 'sheyang',
    name: '射阳湖',
    ancientName: '射阳湖·破釜塘（古淮扬湖群）',
    center: [118.85, 33.25],
    polygon: [
      [118.58, 33.45],
      [118.95, 33.48],
      [119.16, 33.25],
      [119.05, 33.02],
      [118.68, 33.05],
      [118.58, 33.45],
    ],
  },
  {
    id: 'juye',
    name: '巨野泽',
    ancientName: '大野泽·巨野泽',
    center: [116.05, 35.58],
    polygon: [
      [115.78, 35.75],
      [116.18, 35.82],
      [116.36, 35.62],
      [116.25, 35.38],
      [115.88, 35.36],
      [115.72, 35.55],
      [115.78, 35.75],
    ],
  },
  {
    id: 'dianchi',
    name: '滇池',
    ancientName: '滇池泽',
    center: [102.68, 24.82],
    polygon: [
      [102.60, 25.02],
      [102.76, 24.98],
      [102.78, 24.72],
      [102.62, 24.66],
      [102.56, 24.84],
      [102.60, 25.02],
    ],
  },
  {
    id: 'erhai',
    name: '洱海',
    ancientName: '叶榆泽（今洱海）',
    center: [100.18, 25.78],
    polygon: [
      [100.12, 25.98],
      [100.25, 25.94],
      [100.27, 25.62],
      [100.14, 25.58],
      [100.10, 25.78],
      [100.12, 25.98],
    ],
  },
  {
    id: 'xihai',
    name: '西海',
    ancientName: '仙海·西海（今青海湖）',
    center: [100.18, 36.88],
    polygon: [
      [99.65, 37.05],
      [100.18, 37.18],
      [100.72, 36.95],
      [100.62, 36.65],
      [100.05, 36.62],
      [99.62, 36.80],
      [99.65, 37.05],
    ],
  },
];

/**
 * 18 strategic mountain ranges (名山天险) shaping Three Kingdoms warfare & logistics.
 */
export const MOUNTAIN_RANGES: MountainRange[] = [
  {
    id: 'qinling',
    name: '秦岭（终南山）',
    tier: 'primary',
    ridge: [
      [106.25, 33.75],
      [107.02, 33.86],
      [107.77, 33.96],
      [108.55, 33.92],
      [109.35, 33.90],
      [110.12, 34.05],
    ],
    note: '横亘关中与汉中之间，陈仓道、褒斜道、傥骆道、子午道穿行其间，为蜀汉北伐与曹魏南征之天然天堑。',
  },
  {
    id: 'taihang',
    name: '太行山',
    tier: 'primary',
    ridge: [
      [112.92, 35.15],
      [113.38, 35.65],
      [113.68, 36.35],
      [113.95, 37.25],
      [114.12, 38.05],
      [114.55, 38.95],
      [115.32, 39.85],
    ],
    note: '分隔冀州河北平原与并州山西高原，“太行八陉”（轵关、太行、白陉、滏口、井陉、飞狐、蒲阴、军都）皆为兵家必争咽喉。',
  },
  {
    id: 'dabashan',
    name: '大巴山（米仓山）',
    tier: 'primary',
    ridge: [
      [106.35, 32.68],
      [107.18, 32.56],
      [108.15, 32.22],
      [109.25, 31.88],
      [110.35, 31.55],
    ],
    note: '屏护巴蜀北境，米仓道翻越山脊连通汉中南郑与巴西阆中，张鲁、曹操、诸葛亮皆经略于此。',
  },
  {
    id: 'jianmenshan',
    name: '剑门山（摩天岭）',
    tier: 'primary',
    ridge: [
      [104.25, 32.62],
      [104.88, 32.45],
      [105.52, 32.22],
      [105.98, 32.30],
    ],
    note: '蜀北内屏，东有剑阁“一夫当关，万夫莫开”，西有摩天岭绝壁（景元四年邓艾裹毡滚山偷渡阴平处）。',
  },
  {
    id: 'longshan',
    name: '陇山（六盘山）',
    tier: 'primary',
    ridge: [
      [106.12, 36.15],
      [106.28, 35.55],
      [106.42, 34.95],
      [106.48, 34.48],
    ],
    note: '隔绝关中三辅与陇右凉州，街亭、陇关扼守陇山道口，失街亭则陇右断绝。',
  },
  {
    id: 'qilianshan',
    name: '祁连山',
    tier: 'primary',
    ridge: [
      [96.85, 39.32],
      [98.55, 38.78],
      [100.18, 38.18],
      [101.58, 37.62],
      [102.75, 37.12],
    ],
    note: '河西走廊南屏雪山，融水滋养武威、张掖、酒泉、敦煌四郡绿洲，控制丝路与西域门户。',
  },
  {
    id: 'xiaoshan',
    name: '崤山（熊耳山）',
    tier: 'secondary',
    ridge: [
      [110.55, 34.45],
      [111.18, 34.52],
      [111.75, 34.55],
      [112.18, 34.48],
    ],
    note: '潼关至洛阳间险峻山道，与函谷关合称“崤函之固”，拱卫东汉帝都洛阳西门。',
  },
  {
    id: 'songshan',
    name: '嵩山（中岳）',
    tier: 'secondary',
    ridge: [
      [112.82, 34.48],
      [113.06, 34.50],
      [113.34, 34.46],
    ],
    note: '洛阳东南巨障，轘辕关、少室阙扼守洛阳与颍川许昌间捷径，为“洛阳八关”南屏。',
  },
  {
    id: 'taishan_mt',
    name: '泰山（沂蒙山）',
    tier: 'secondary',
    ridge: [
      [116.98, 36.28],
      [117.48, 36.10],
      [117.98, 35.68],
      [118.42, 35.40],
    ],
    note: '盘踞兖、青、徐三州之间，臧霸等泰山诸将与青州黄巾皆曾依托沂蒙群山纵横海岱。',
  },
  {
    id: 'dabieshan',
    name: '大别山（桐柏山）',
    tier: 'primary',
    ridge: [
      [113.32, 32.42],
      [114.15, 31.85],
      [115.15, 31.38],
      [115.95, 31.08],
      [116.52, 30.82],
    ],
    note: '横亘豫南淮右与荆州江夏之间，“义阳三关”（平靖、武胜、黄岘）扼守南北孔道。',
  },
  {
    id: 'wuyishan',
    name: '武夷山（仙霞岭）',
    tier: 'primary',
    ridge: [
      [118.85, 28.35],
      [118.02, 27.75],
      [117.25, 26.85],
      [116.55, 25.85],
    ],
    note: '分隔豫章、会稽与建安闽中，崇山密林为江南山越宗部据守之地，贺齐曾入建安讨平山越。',
  },
  {
    id: 'nanling',
    name: '南岭（五岭）',
    tier: 'primary',
    ridge: [
      [110.45, 25.55],
      [111.35, 25.35],
      [112.15, 25.18],
      [113.05, 25.32],
      [114.35, 25.42],
    ],
    note: '由越城、都庞、萌渚、骑田、大庾五岭组成，隔绝荆扬与交州岭南，步骘、吕岱由此南定交广。',
  },
  {
    id: 'yanshan',
    name: '燕山',
    tier: 'primary',
    ridge: [
      [115.75, 40.35],
      [116.85, 40.55],
      [117.95, 40.48],
      [118.85, 40.22],
      [119.65, 40.08],
    ],
    note: '幽州北境长城所依，居庸关与卢龙塞分扼东西，建安十二年曹操出卢龙塞奇袭乌桓白狼山。',
  },
  {
    id: 'yinshan',
    name: '阴山',
    tier: 'primary',
    ridge: [
      [106.85, 41.18],
      [108.60, 41.28],
      [110.45, 41.15],
      [112.20, 41.10],
    ],
    note: '河套五原、云中北屏，隔绝漠南草原与鲜卑王庭，为汉末北疆烽燧防线。',
  },
  {
    id: 'hengduanshan',
    name: '横断山（大雪山）',
    tier: 'primary',
    ridge: [
      [99.65, 30.80],
      [100.20, 29.50],
      [100.75, 28.20],
      [101.15, 26.90],
      [100.80, 25.50],
    ],
    note: '益州南中西部高山峡谷群，金沙江（泸水）、澜沧江深切其间，诸葛亮“五月渡泸，深入不毛”即涉此险境。',
  },
  {
    id: 'lvliangshan',
    name: '吕梁山',
    tier: 'secondary',
    ridge: [
      [111.85, 38.85],
      [111.45, 38.05],
      [111.15, 37.35],
      [110.88, 36.45],
      [110.72, 35.85],
    ],
    note: '纵贯并州西河与太原之间，汉末南匈奴五部散居吕梁与汾水河谷，为西晋末年刘渊起兵之渊薮。',
  },
  {
    id: 'huangshan_tianmu',
    name: '黄山（天目山）',
    tier: 'secondary',
    ridge: [
      [117.65, 30.05],
      [118.18, 30.13],
      [118.95, 30.25],
      [119.45, 30.35],
    ],
    note: '丹阳、新都二郡山越核心腹地，诸葛恪、陆逊、贺齐多次围山招抚，得精兵数万以强东吴。',
  },
  {
    id: 'changbaishan',
    name: '长白山（单单大岭）',
    tier: 'secondary',
    ridge: [
      [125.80, 41.20],
      [126.90, 41.60],
      [128.05, 42.02],
    ],
    note: '东北玄菟、乐浪与高句丽、沃沮界山，正始五年曹魏幽州刺史毌丘俭东征屠丸都、逾单单大岭刻石纪功。',
  },
];

/**
 * Metadata for all 14 Three Kingdoms administrative provinces (十三州司隶 + 塞外).
 */
export const PROVINCE_META: ProvinceMeta[] = [
  {
    id: 'sili',
    name: '司隶',
    seatName: '洛阳 / 长安',
    labelCoords: [110.75, 34.85],
    atlasColor: '#d99b26',
    borderColor: '#8c5e0b',
    modernScope: '今河南西部、河北南部一隅、山西西南部、陕西关中中部',
    description:
      '东汉司隶校尉部直辖京畿重地，统河南尹、京兆尹、左冯翊、右扶风（三辅）及河内、河东、弘农七郡。东据虎牢，西扼崤函潼关，两京（洛阳、长安）所在，实为天下枢机与帝统象征。',
    seatHistory: [
      { from: 180, to: 189, locationId: 'luoyang', shortTag: '司隶治', regimeNote: '东汉司隶校尉本治洛阳' },
      { from: 190, to: 195, locationId: 'changan', shortTag: '司隶治', regimeNote: '董卓西迁献帝，司隶校尉随治长安' },
      { from: 196, to: 280, locationId: 'luoyang', shortTag: '司隶治', regimeNote: '汉末还洛及曹魏、西晋司隶校尉治洛阳' },
      { from: 220, to: 280, locationId: 'changan', shortTag: '雍州治', regimeNote: '曹魏析关中置雍州刺史治长安，西晋因之' },
    ],
  },
  {
    id: 'yuzhou',
    name: '豫州',
    seatName: '谯县 / 许昌 / 陈县',
    labelCoords: [115.05, 33.75],
    atlasColor: '#c77838',
    borderColor: '#7d4418',
    modernScope: '今河南中南部、安徽淮河以北、江苏西北一隅',
    description:
      '地处九州腹心，辖颍川、汝南、梁国、沛国、陈国、鲁国等富庶大郡。颍川士族甲于天下（荀氏、钟氏、陈氏、郭氏），许昌为曹操迎献帝“奉天子以令不臣”之霸业根基，谯县则为曹氏龙兴之地。',
    seatHistory: [
      { from: 180, to: 195, locationId: 'qiaoxian', shortTag: '豫州治', regimeNote: '东汉豫州刺史本治沛国谯县' },
      { from: 196, to: 219, locationId: 'xuchang', shortTag: '豫州治', regimeNote: '曹操迎献帝都许，汉末豫州牧重治许昌' },
      { from: 220, to: 280, locationId: 'chenxian', shortTag: '豫州治', regimeNote: '曹魏及西晋豫州刺史移治陈县/安城' },
    ],
  },
  {
    id: 'yanzhou',
    name: '兖州',
    seatName: '昌邑 / 鄄城 / 濮阳',
    labelCoords: [115.92, 35.52],
    atlasColor: '#3f6d8c',
    borderColor: '#234257',
    modernScope: '今山东西南部、河南东部及东北部',
    description:
      '控河济之交，辖陈留、东郡、济阴、山阳、泰山、东平等郡国。北拒白马、延津与冀州隔河相望，南接官渡汴水，乃曹操初起平定青州黄巾、激战吕布并奠定中原基业之首善州牧辖区。',
    seatHistory: [
      { from: 180, to: 191, locationId: 'changyi', shortTag: '兖州治', regimeNote: '东汉兖州刺史本治山阳昌邑（刘岱旧治）' },
      { from: 192, to: 195, locationId: 'juancheng', shortTag: '兖州治', regimeNote: '曹操领兖州牧，荀彧程昱据守鄄城根本' },
      { from: 196, to: 280, locationId: 'puyang', shortTag: '兖州治', regimeNote: '兖州刺史移治东郡廪丘/濮阳，历曹魏至西晋' },
    ],
  },
  {
    id: 'jizhou',
    name: '冀州',
    seatName: '邺城 / 信都',
    labelCoords: [115.35, 37.58],
    atlasColor: '#c4a642',
    borderColor: '#786318',
    modernScope: '今河北中南部、河南安阳至卫辉一带、山东西北隅',
    description:
      '号称“天下重资”，沃野千里，户籍百万，带甲数十万，辖魏郡、巨鹿、常山、中山、安平、勃海、河间、清河、赵国。先为韩馥、袁绍四世三公霸府所在，建安九年曹操定邺城后遂为曹魏王都与北疆根本。',
    seatHistory: [
      { from: 180, to: 220, locationId: 'yecheng', shortTag: '冀州治', regimeNote: '冀州牧韩馥、袁绍、曹操相继治邺（东汉初兼重高邑）' },
      { from: 221, to: 280, locationId: 'xindu', shortTag: '冀州治', regimeNote: '曹魏及西晋冀州刺史移治安平信都' },
    ],
  },
  {
    id: 'xuzhou',
    name: '徐州',
    seatName: '郯县 / 下邳 / 彭城',
    labelCoords: [118.28, 34.18],
    atlasColor: '#5b9e72',
    borderColor: '#316343',
    modernScope: '今江苏长江以北、山东西南部、安徽东北隅',
    description:
      '北连齐鲁，南蔽江淮，泗水、沂水、邗沟纵横其间，辖东海、琅邪、彭城、下邳、广陵五郡国。四战冲要之地，陶谦、刘备、吕布、曹操、陈登先后角逐于彭城下邳之间，广陵更为魏吴江淮拉锯前哨。',
    seatHistory: [
      { from: 180, to: 194, locationId: 'tanxian', shortTag: '徐州治', regimeNote: '东汉徐州刺史及陶谦徐州牧本治东海郯县' },
      { from: 195, to: 200, locationId: 'xiapi', shortTag: '徐州治', regimeNote: '刘备、吕布、曹操所置徐州牧/刺史治下邳' },
      { from: 201, to: 280, locationId: 'pengcheng', shortTag: '徐州治', regimeNote: '曹魏及西晋徐州刺史移治彭城' },
    ],
  },
  {
    id: 'qingzhou',
    name: '青州',
    seatName: '临淄',
    labelCoords: [118.45, 36.88],
    atlasColor: '#2a858e',
    borderColor: '#165057',
    modernScope: '今山东北部、胶东半岛及鲁中一带',
    description:
      '负海带河，承齐国鱼盐桑麻之利，辖齐国、北海、东莱、济南、乐安、平原六郡国。汉末黄巾余部昌炽于此，孔融守北海，袁谭与曹操经略青州，其后青州兵更成为曹魏宿卫劲旅。',
    seatHistory: [
      { from: 180, to: 280, locationId: 'linzi', shortTag: '青州治', regimeNote: '东汉、曹魏、西晋青州刺史一贯治齐国临淄' },
    ],
  },
  {
    id: 'jingzhou',
    name: '荆州',
    seatName: '汉寿 / 襄阳 / 江陵',
    labelCoords: [111.95, 29.55],
    atlasColor: '#2f8f83',
    borderColor: '#18574f',
    modernScope: '今湖北、湖南全境及河南西南部（南阳盆地）',
    description:
      '“北据汉沔，利尽南海，东连吴会，西通巴蜀，此用武之国！”辖南阳、南郡、江夏、零陵、桂阳、武陵、长沙七郡（后析置襄阳、上庸、房陵）。赤壁、夷陵、襄樊三大决定国运之战皆决胜于荆襄水陆之间。',
    seatHistory: [
      { from: 180, to: 189, locationId: 'hanshou', shortTag: '荆州治', regimeNote: '东汉荆州刺史本治武陵汉寿（王睿旧治）' },
      { from: 190, to: 208, locationId: 'xiangyang', shortTag: '荆州治', regimeNote: '初平元年刘表入荆州，自汉寿移州治于襄阳' },
      { from: 209, to: 219, locationId: 'xiangyang', shortTag: '曹荆州治', regimeNote: '赤壁后曹操置北荆州刺史屯守襄阳' },
      { from: 209, to: 210, locationId: 'gong_an', shortTag: '刘荆州治', regimeNote: '刘备领荆州牧，筑油江口公安城为州治' },
      { from: 211, to: 219, locationId: 'jiangling', shortTag: '刘荆州治', regimeNote: '孙权借南郡予刘备，关羽镇守江陵统荆州军务' },
      { from: 220, to: 279, locationId: 'xiangyang', shortTag: '魏荆州治', regimeNote: '曹魏及平吴前西晋北荆州刺史治襄阳（羊祜杜预镇此）' },
      { from: 220, to: 279, locationId: 'jiangling', shortTag: '吴荆州治', regimeNote: '吕蒙袭荆州后，孙吴荆州牧治南郡江陵' },
      { from: 280, to: 280, locationId: 'xiangyang', shortTag: '荆州治', regimeNote: '西晋太康平吴一统南北荆州，初治襄阳' },
    ],
  },
  {
    id: 'yangzhou',
    name: '扬州',
    seatName: '寿春 / 京口 / 建业',
    labelCoords: [118.35, 29.45],
    atlasColor: '#c95345',
    borderColor: '#7d2920',
    modernScope: '今江苏与安徽长江两岸、上海、浙江、江西、福建及台湾（夷洲）',
    description:
      '跨江淮而控东南，辖九江（淮南）、庐江、丹阳、吴郡、会稽、豫章六大郡（吴析置新都、临海、建安等）。淮南寿春、合肥、濡须口为魏吴百年血战拉锯带，江南建业、吴会则为孙氏父子三代立国之基。',
    seatHistory: [
      { from: 180, to: 192, locationId: 'shouchun', shortTag: '扬州治', regimeNote: '东汉扬州刺史历阳、寿春本治' },
      { from: 193, to: 199, locationId: 'shouchun', shortTag: '淮南治', regimeNote: '袁术据九江寿春，控淮南扬州北境' },
      { from: 193, to: 199, locationId: 'jingkou', shortTag: '扬州治', regimeNote: '刘繇奉诏为扬州刺史移治曲阿（195后孙策克定曲阿）' },
      { from: 200, to: 279, locationId: 'shouchun', shortTag: '魏扬州治', regimeNote: '曹魏刘馥经营淮南，魏晋北扬州刺史重镇治寿春' },
      { from: 200, to: 210, locationId: 'wuxian', shortTag: '江东治', regimeNote: '孙权领讨虏将军坐镇吴县，统摄江东六郡' },
      { from: 211, to: 279, locationId: 'jianye', shortTag: '吴扬州治', regimeNote: '孙权徙治秣陵改名建业，为孙吴扬州及帝都首府' },
      { from: 280, to: 280, locationId: 'jianye', shortTag: '扬州治', regimeNote: '西晋平吴合南北扬州为一，扬州刺史治建邺' },
    ],
  },
  {
    id: 'yizhou',
    name: '益州',
    seatName: '雒城 / 绵竹 / 成都',
    labelCoords: [104.75, 29.55],
    atlasColor: '#4e8f42',
    borderColor: '#295722',
    modernScope: '今四川、重庆、云南、贵州大部及陕西汉中、甘肃陇南一隅',
    description:
      '“沃野千里，天府之土”，北有汉中秦巴、阳平剑阁之险，东扼永安三峡夔门，南抚南中七郡，辖蜀郡、巴郡、广汉、汉中、犍为、牂牁、越嶲、益州（建宁）、永昌等郡。刘焉刘璋保境，刘备诸葛亮据此成就三分隆中伟业。',
    seatHistory: [
      { from: 180, to: 187, locationId: 'luocheng', shortTag: '益州治', regimeNote: '东汉益州刺史本治广汉雒县（郤俭旧治）' },
      { from: 188, to: 193, locationId: 'mianzhu', shortTag: '益州治', regimeNote: '中平五年刘焉入蜀领益州牧，初移治绵竹' },
      { from: 194, to: 280, locationId: 'chengdu', shortTag: '益州治', regimeNote: '兴平元年刘焉迁治成都，历刘璋、蜀汉、西晋皆治此' },
    ],
  },
  {
    id: 'liangzhou',
    name: '凉州',
    seatName: '冀县 / 姑臧',
    labelCoords: [102.95, 36.85],
    atlasColor: '#b86b43',
    borderColor: '#6e3a1e',
    modernScope: '今甘肃大部、宁夏、青海东部及陕西宝鸡陈仓一隅',
    description:
      '控陇右高原与河西四郡（武威、张掖、酒泉、敦煌），羌汉杂处，民风悍勇，盛产精骑良马。自董卓、马腾、韩遂铁骑震动关东，至诸葛亮、姜维与曹魏司马懿、邓艾反复争夺祁山、陇西、街亭，终始牵动西北大局。',
    seatHistory: [
      { from: 180, to: 219, locationId: 'jixian', shortTag: '凉州治', regimeNote: '东汉凉州刺史本治汉阳（天水）冀县（韦康守城处）' },
      { from: 220, to: 280, locationId: 'guzang', shortTag: '凉州治', regimeNote: '曹魏黄初元年复置凉州刺史，领河西诸郡治武威姑臧' },
    ],
  },
  {
    id: 'bingzhou',
    name: '并州',
    seatName: '晋阳',
    labelCoords: [111.95, 38.35],
    atlasColor: '#7d4b6d',
    borderColor: '#4a263f',
    modernScope: '今山西大部、内蒙古河套包头呼和浩特一带',
    description:
      '表里山河，东依太行壶关，北控雁门、云中、五原（吕布、张辽皆出于并州边骑！），中贯汾水河谷。曹操破高干收并州，迁南匈奴五部居汾晋，使并州成为拱卫河北与关中之战略侧翼。',
    seatHistory: [
      { from: 180, to: 280, locationId: 'jinyang', shortTag: '并州治', regimeNote: '东汉、曹魏（梁习治并）、西晋并州刺史一贯治太原晋阳' },
    ],
  },
  {
    id: 'youzhou',
    name: '幽州',
    seatName: '蓟县',
    labelCoords: [118.65, 40.55],
    atlasColor: '#4a5d99',
    borderColor: '#283561',
    modernScope: '今北京、天津、河北北部、辽宁全境及朝鲜半岛中北部',
    description:
      '东北雄藩，背倚燕山居庸、卢龙群塞，东跨辽水延及辽东、玄菟、乐浪、带方四郡。刘备起于涿县，公孙瓒白马义从威震塞北，曹操远征柳城白狼山破乌桓，公孙氏割据辽东五十年直至司马懿平定襄平。',
    seatHistory: [
      { from: 180, to: 280, locationId: 'jixian_you', shortTag: '幽州治', regimeNote: '东汉刘虞、曹魏毌丘俭、西晋幽州刺史/州牧一贯治蓟县' },
    ],
  },
  {
    id: 'jiaozhou',
    name: '交州',
    seatName: '广信 / 龙编 / 番禺',
    labelCoords: [109.45, 22.95],
    atlasColor: '#8d9436',
    borderColor: '#525718',
    modernScope: '今广东、广西、海南及越南北部、中部（交趾、九真、日南）',
    description:
      '五岭以南万里海疆，辖南海、苍梧、郁林、合浦、交趾、九真、日南、珠崖诸郡，盛产明珠犀象与南海商贸财赋。汉末士燮保境交趾四十余年，后归附孙权；吴晋之际交广更成为双方南北夹击之奇兵战线。',
    seatHistory: [
      { from: 180, to: 186, locationId: 'guangxin', shortTag: '交州治', regimeNote: '东汉交州刺史旧治苍梧广信' },
      { from: 187, to: 209, locationId: 'longbian', shortTag: '交州治', regimeNote: '士燮掌交趾，汉末交州政事移重龙编' },
      { from: 210, to: 225, locationId: 'panyu', shortTag: '交州治', regimeNote: '步骘领交州刺史下岭南，徙州治于南海番禺' },
      { from: 226, to: 280, locationId: 'longbian', shortTag: '交州治', regimeNote: '东吴分交广，交州刺史复治交趾龙编，西晋因之' },
      { from: 226, to: 280, locationId: 'panyu', shortTag: '广州治', regimeNote: '东吴析交州北四郡置广州刺史治番禺，西晋因之' },
    ],
  },
  {
    id: 'frontier',
    name: '塞外',
    seatName: '弹汗山 / 美稷',
    labelCoords: [111.55, 42.25],
    atlasColor: '#8c8265',
    borderColor: '#524b37',
    modernScope: '今内蒙古大草原、新疆哈密（伊吾）及鸭绿江流域高句丽故地',
    description:
      '环绕汉晋北疆与西陲之游牧及边裔政权：漠南有南匈奴单于庭（美稷），大漠南北有鲜卑檀石槐、轲比能王庭（弹汗山），东北鸭绿江畔有高句丽丸都国内城，西陲天山麓有通往西域之门户伊吾卢。',
    seatHistory: [
      { from: 180, to: 280, locationId: 'tanhanshan', shortTag: '塞外庭', regimeNote: '漠南鲜卑弹汗山王庭' },
    ],
  },
];

export const PROVINCE_MAP: Record<ProvinceId, ProvinceMeta> = Object.fromEntries(
  PROVINCE_META.map((meta) => [meta.id, meta])
) as Record<ProvinceId, ProvinceMeta>;

const activeSeatsCache = new Map<number, Record<string, ActiveProvinceSeat[]>>();

/**
 * Returns a map of `locationId -> ActiveProvinceSeat[]` for all active provincial / governor seats in `year`.
 * Supports split/contested Three Kingdoms provincial administrations (e.g. Wei Xiangyang + Wu Jiangling for Jingzhou).
 */
export function getActiveProvincialSeats(year: number): Record<string, ActiveProvinceSeat[]> {
  const clampedYear = Math.max(180, Math.min(280, Math.round(year)));
  const cached = activeSeatsCache.get(clampedYear);
  if (cached) return cached;

  const byLoc: Record<string, ActiveProvinceSeat[]> = {};
  for (const prov of PROVINCE_META) {
    if (!prov.seatHistory) continue;
    for (const span of prov.seatHistory) {
      if (clampedYear >= span.from && clampedYear <= span.to) {
        (byLoc[span.locationId] ??= []).push({
          provinceId: prov.id,
          provinceName: prov.name,
          shortTag: span.shortTag,
          regimeNote: span.regimeNote,
        });
      }
    }
  }
  activeSeatsCache.set(clampedYear, byLoc);
  return byLoc;
}

/**
 * Returns chronological provincial-seat spans hosted at `locationId` across 180–280 AD.
 */
export function getLocationSeatHistory(locationId: string): Array<{
  provinceId: ProvinceId;
  provinceName: string;
  from: number;
  to: number;
  shortTag: string;
  regimeNote: string;
}> {
  const result: Array<{
    provinceId: ProvinceId;
    provinceName: string;
    from: number;
    to: number;
    shortTag: string;
    regimeNote: string;
  }> = [];
  for (const prov of PROVINCE_META) {
    if (!prov.seatHistory) continue;
    for (const span of prov.seatHistory) {
      if (span.locationId === locationId) {
        result.push({
          provinceId: prov.id,
          provinceName: prov.name,
          from: span.from,
          to: span.to,
          shortTag: span.shortTag,
          regimeNote: span.regimeNote,
        });
      }
    }
  }
  result.sort((a, b) => a.from - b.from || a.to - b.to);
  return result;
}

/**
 * 28 modern Chinese provinces / municipalities / autonomous regions (今省对照层)
 * with stitched shared boundary vertices for clean modern-vs-ancient geographical comparison.
 */
export const MODERN_PROVINCES: ModernProvinceOutline[] = [
  {
    name: '河南省',
    shortName: '河南',
    labelCoords: [113.65, 33.85],
    rings: [
      [
        [110.35, 34.60],
        [111.35, 34.95],
        [112.55, 35.15],
        [113.55, 35.55],
        [113.85, 36.25],
        [114.85, 36.15],
        [115.45, 35.95],
        [115.10, 35.30],
        [116.45, 34.45],
        [116.60, 33.90],
        [115.55, 33.45],
        [115.95, 32.15],
        [114.80, 31.55],
        [113.35, 32.35],
        [112.15, 32.55],
        [111.05, 33.15],
        [110.45, 33.90],
        [110.35, 34.60],
      ],
    ],
  },
  {
    name: '河北省',
    shortName: '河北',
    labelCoords: [115.25, 38.35],
    rings: [
      [
        [113.85, 36.25],
        [113.75, 37.35],
        [113.95, 38.45],
        [114.35, 39.65],
        [114.15, 40.85],
        [115.25, 41.65],
        [117.45, 42.15],
        [118.85, 41.15],
        [119.75, 40.05],
        [119.25, 39.35],
        [117.95, 39.15],
        [117.65, 38.35],
        [116.95, 37.75],
        [115.95, 36.95],
        [115.45, 35.95],
        [114.85, 36.15],
        [113.85, 36.25],
      ],
    ],
  },
  {
    name: '北京市',
    shortName: '北京',
    labelCoords: [116.38, 40.12],
    rings: [
      [
        [115.45, 39.55],
        [115.85, 40.45],
        [116.65, 40.85],
        [117.35, 40.45],
        [116.95, 39.65],
        [116.25, 39.48],
        [115.45, 39.55],
      ],
    ],
  },
  {
    name: '天津市',
    shortName: '天津',
    labelCoords: [117.32, 39.25],
    rings: [
      [
        [116.75, 38.75],
        [116.95, 39.65],
        [117.35, 40.12],
        [117.95, 39.35],
        [117.65, 38.65],
        [116.75, 38.75],
      ],
    ],
  },
  {
    name: '山东省',
    shortName: '山东',
    labelCoords: [118.15, 36.35],
    rings: [
      [
        [115.45, 35.95],
        [115.95, 36.95],
        [116.95, 37.75],
        [117.65, 38.35],
        [118.95, 37.95],
        [119.85, 37.25],
        [121.25, 37.65],
        [122.65, 37.40],
        [122.35, 36.85],
        [120.55, 36.05],
        [119.55, 35.35],
        [119.20, 35.05],
        [118.25, 34.55],
        [117.15, 34.65],
        [116.45, 34.45],
        [115.10, 35.30],
        [115.45, 35.95],
      ],
    ],
  },
  {
    name: '山西省',
    shortName: '山西',
    labelCoords: [112.25, 37.65],
    rings: [
      [
        [110.35, 34.60],
        [110.42, 35.85],
        [110.55, 37.35],
        [111.05, 38.85],
        [111.45, 39.75],
        [112.65, 40.35],
        [114.15, 40.55],
        [114.35, 39.65],
        [113.95, 38.45],
        [113.75, 37.35],
        [113.85, 36.25],
        [113.55, 35.55],
        [112.55, 35.15],
        [111.35, 34.95],
        [110.35, 34.60],
      ],
    ],
  },
  {
    name: '陕西省',
    shortName: '陕西',
    labelCoords: [108.85, 35.25],
    rings: [
      [
        [105.55, 32.85],
        [106.25, 33.55],
        [106.55, 34.65],
        [107.65, 35.35],
        [107.45, 36.85],
        [108.65, 37.95],
        [110.25, 39.25],
        [111.15, 39.45],
        [111.05, 38.85],
        [110.55, 37.35],
        [110.42, 35.85],
        [110.35, 34.60],
        [110.45, 33.90],
        [111.05, 33.15],
        [109.65, 31.85],
        [108.15, 32.15],
        [106.85, 32.55],
        [105.55, 32.85],
      ],
    ],
  },
  {
    name: '甘肃省',
    shortName: '甘肃',
    labelCoords: [103.85, 36.35],
    rings: [
      [
        [94.25, 40.55],
        [96.85, 41.65],
        [99.85, 40.45],
        [102.45, 39.15],
        [104.25, 37.65],
        [105.25, 36.25],
        [106.85, 36.65],
        [108.35, 35.95],
        [107.65, 35.35],
        [106.55, 34.65],
        [106.25, 33.55],
        [105.55, 32.85],
        [104.35, 32.75],
        [102.35, 33.55],
        [102.85, 35.55],
        [101.65, 37.45],
        [99.25, 38.55],
        [96.25, 39.35],
        [94.25, 40.55],
      ],
    ],
  },
  {
    name: '宁夏回族自治区',
    shortName: '宁夏',
    labelCoords: [106.15, 37.45],
    rings: [
      [
        [104.45, 37.35],
        [105.85, 38.95],
        [106.75, 39.25],
        [107.55, 37.85],
        [106.85, 36.65],
        [106.25, 35.45],
        [105.25, 36.25],
        [104.45, 37.35],
      ],
    ],
  },
  {
    name: '青海省',
    shortName: '青海',
    labelCoords: [98.65, 35.85],
    rings: [
      [
        [93.50, 38.65],
        [96.25, 39.35],
        [99.25, 38.55],
        [101.65, 37.45],
        [102.85, 35.55],
        [102.35, 33.55],
        [100.85, 32.65],
        [97.45, 32.45],
        [94.25, 34.55],
        [93.50, 38.65],
      ],
    ],
  },
  {
    name: '四川省',
    shortName: '四川',
    labelCoords: [103.25, 30.65],
    rings: [
      [
        [98.45, 32.35],
        [100.85, 32.65],
        [102.35, 33.55],
        [104.35, 32.75],
        [105.55, 32.85],
        [106.85, 32.55],
        [108.15, 32.15],
        [108.25, 31.15],
        [107.15, 30.35],
        [105.65, 29.95],
        [105.85, 28.85],
        [105.35, 28.05],
        [103.55, 27.65],
        [102.15, 26.25],
        [100.85, 27.55],
        [99.15, 28.95],
        [98.45, 32.35],
      ],
    ],
  },
  {
    name: '重庆市',
    shortName: '重庆',
    labelCoords: [107.65, 29.85],
    rings: [
      [
        [105.65, 29.95],
        [107.15, 30.35],
        [108.25, 31.15],
        [109.65, 31.85],
        [110.05, 30.85],
        [109.15, 29.45],
        [108.55, 28.45],
        [106.85, 28.65],
        [105.85, 28.85],
        [105.65, 29.95],
      ],
    ],
  },
  {
    name: '湖北省',
    shortName: '湖北',
    labelCoords: [112.35, 30.95],
    rings: [
      [
        [109.65, 31.85],
        [111.05, 33.15],
        [112.15, 32.55],
        [113.35, 32.35],
        [114.80, 31.55],
        [115.95, 31.15],
        [116.05, 29.85],
        [114.65, 29.35],
        [113.35, 29.55],
        [112.15, 29.65],
        [110.65, 29.85],
        [109.15, 29.45],
        [110.05, 30.85],
        [109.65, 31.85],
      ],
    ],
  },
  {
    name: '湖南省',
    shortName: '湖南',
    labelCoords: [111.75, 27.65],
    rings: [
      [
        [109.15, 29.45],
        [110.65, 29.85],
        [112.15, 29.65],
        [113.35, 29.55],
        [114.15, 28.55],
        [113.95, 26.85],
        [113.65, 25.45],
        [111.85, 24.95],
        [110.95, 25.85],
        [109.55, 26.25],
        [109.15, 27.55],
        [109.15, 29.45],
      ],
    ],
  },
  {
    name: '安徽省',
    shortName: '安徽',
    labelCoords: [117.25, 31.85],
    rings: [
      [
        [115.55, 33.45],
        [116.60, 33.90],
        [117.15, 34.35],
        [118.15, 33.55],
        [118.85, 32.85],
        [118.65, 31.55],
        [119.45, 30.85],
        [118.75, 29.85],
        [117.55, 29.75],
        [116.45, 30.15],
        [116.05, 29.85],
        [115.95, 31.15],
        [115.95, 32.15],
        [115.55, 33.45],
      ],
    ],
  },
  {
    name: '江苏省',
    shortName: '江苏',
    labelCoords: [119.45, 33.15],
    rings: [
      [
        [116.45, 34.45],
        [117.15, 34.65],
        [118.25, 34.55],
        [119.20, 35.05],
        [120.25, 34.25],
        [120.95, 33.15],
        [121.85, 31.85],
        [121.15, 31.45],
        [120.55, 31.05],
        [119.45, 30.85],
        [118.65, 31.55],
        [118.85, 32.85],
        [118.15, 33.55],
        [117.15, 34.35],
        [116.60, 33.90],
        [116.45, 34.45],
      ],
    ],
  },
  {
    name: '上海市',
    shortName: '上海',
    labelCoords: [121.48, 31.18],
    rings: [
      [
        [121.05, 30.85],
        [121.15, 31.45],
        [121.85, 31.55],
        [121.92, 30.92],
        [121.05, 30.85],
      ],
    ],
  },
  {
    name: '浙江省',
    shortName: '浙江',
    labelCoords: [120.15, 29.15],
    rings: [
      [
        [119.45, 30.85],
        [120.55, 31.05],
        [121.05, 30.85],
        [121.95, 29.95],
        [121.65, 28.65],
        [120.55, 27.25],
        [119.15, 27.45],
        [118.35, 28.45],
        [118.15, 29.35],
        [118.75, 29.85],
        [119.45, 30.85],
      ],
    ],
  },
  {
    name: '江西省',
    shortName: '江西',
    labelCoords: [115.65, 27.65],
    rings: [
      [
        [114.65, 29.35],
        [116.05, 29.85],
        [116.45, 30.15],
        [117.55, 29.75],
        [118.15, 29.35],
        [118.35, 28.45],
        [117.65, 27.35],
        [116.45, 25.95],
        [115.55, 24.85],
        [114.25, 25.35],
        [113.65, 25.45],
        [113.95, 26.85],
        [114.15, 28.55],
        [114.65, 29.35],
      ],
    ],
  },
  {
    name: '福建省',
    shortName: '福建',
    labelCoords: [118.05, 26.05],
    rings: [
      [
        [117.65, 27.35],
        [118.35, 28.15],
        [119.15, 27.45],
        [120.45, 27.15],
        [119.85, 25.95],
        [118.85, 24.85],
        [117.25, 23.65],
        [116.45, 24.85],
        [116.45, 25.95],
        [117.65, 27.35],
      ],
    ],
  },
  {
    name: '广东省',
    shortName: '广东',
    labelCoords: [113.45, 23.35],
    rings: [
      [
        [109.75, 21.55],
        [110.45, 22.85],
        [111.55, 23.65],
        [111.85, 24.95],
        [113.65, 25.45],
        [114.25, 25.35],
        [115.55, 24.85],
        [116.45, 24.85],
        [117.15, 23.65],
        [115.65, 22.75],
        [113.85, 22.35],
        [112.15, 21.65],
        [110.35, 20.35],
        [109.85, 20.95],
        [109.75, 21.55],
      ],
    ],
  },
  {
    name: '广西壮族自治区',
    shortName: '广西',
    labelCoords: [108.85, 23.85],
    rings: [
      [
        [104.85, 24.45],
        [106.55, 25.05],
        [108.35, 25.45],
        [109.55, 26.25],
        [110.95, 25.85],
        [111.85, 24.95],
        [111.55, 23.65],
        [110.45, 22.85],
        [109.75, 21.55],
        [108.15, 21.55],
        [106.75, 22.25],
        [105.75, 23.15],
        [104.85, 24.45],
      ],
    ],
  },
  {
    name: '海南省',
    shortName: '海南',
    labelCoords: [109.75, 19.18],
    rings: [
      [
        [108.65, 19.15],
        [109.45, 19.95],
        [110.85, 20.05],
        [110.55, 18.85],
        [109.55, 18.20],
        [108.75, 18.55],
        [108.65, 19.15],
      ],
    ],
  },
  {
    name: '云南省',
    shortName: '云南',
    labelCoords: [101.65, 24.65],
    rings: [
      [
        [98.65, 28.15],
        [100.85, 27.55],
        [102.15, 26.25],
        [103.55, 27.65],
        [104.65, 27.85],
        [104.55, 26.25],
        [105.15, 24.85],
        [105.75, 23.15],
        [103.95, 22.65],
        [101.65, 21.35],
        [99.35, 22.45],
        [97.85, 24.25],
        [98.65, 28.15],
      ],
    ],
  },
  {
    name: '贵州省',
    shortName: '贵州',
    labelCoords: [106.85, 26.85],
    rings: [
      [
        [104.65, 27.85],
        [105.35, 28.05],
        [105.85, 28.85],
        [106.85, 28.65],
        [108.55, 28.45],
        [109.15, 27.55],
        [109.55, 26.25],
        [108.35, 25.45],
        [106.55, 25.05],
        [105.15, 24.85],
        [104.55, 26.25],
        [104.65, 27.85],
      ],
    ],
  },
  {
    name: '辽宁省',
    shortName: '辽宁',
    labelCoords: [122.65, 41.35],
    rings: [
      [
        [118.85, 41.15],
        [120.55, 42.15],
        [122.45, 42.85],
        [124.35, 43.15],
        [125.45, 41.65],
        [124.35, 40.05],
        [122.95, 39.55],
        [121.25, 38.85],
        [122.05, 40.45],
        [120.85, 40.75],
        [119.75, 40.05],
        [118.85, 41.15],
      ],
    ],
  },
  {
    name: '内蒙古自治区（中南）',
    shortName: '内蒙古',
    labelCoords: [110.85, 41.45],
    rings: [
      [
        [105.85, 38.95],
        [106.85, 41.65],
        [110.45, 42.85],
        [114.65, 43.45],
        [118.45, 43.35],
        [120.55, 42.15],
        [118.85, 41.15],
        [117.45, 42.15],
        [115.25, 41.65],
        [114.15, 40.85],
        [112.65, 40.35],
        [111.45, 39.75],
        [110.25, 39.25],
        [108.65, 37.95],
        [107.55, 37.85],
        [106.75, 39.25],
        [105.85, 38.95],
      ],
    ],
  },
  {
    name: '台湾省',
    shortName: '台湾',
    labelCoords: [120.95, 23.75],
    rings: [
      [
        [120.15, 23.05],
        [120.85, 24.65],
        [121.65, 25.25],
        [121.95, 24.85],
        [121.45, 23.35],
        [120.85, 21.95],
        [120.25, 22.55],
        [120.15, 23.05],
      ],
    ],
  },
];
