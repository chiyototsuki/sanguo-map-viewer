import type {
  ActiveFactionStat,
  LocationNode,
  OwnershipSpan,
  ProvinceId,
  YearBookmark,
  YearEventItem,
  YearWorldState,
} from '../types/sanguo';
import { CAMPAIGNS } from './campaigns';
import { FACTION_MAP } from './factions';

const MIN_YEAR = 180;
const MAX_YEAR = 280;

// ============================================================================
// 20 个关键历史剧本书签（KEY_BOOKMARKS）
// ============================================================================
export const KEY_BOOKMARKS: YearBookmark[] = [
  {
    year: 180,
    title: '东汉末叶',
    eraName: '光和三年',
    summary: '汉灵帝在位，十三州百余郡国尚归东汉一统，然党锢余痛未消、卖官鬻爵成风，乱世暗流涌动。',
  },
  {
    year: 184,
    title: '黄巾起义',
    eraName: '中平元年',
    summary: '甲子岁张角三十六方同日举事，八州烽烟四起，北宫伯玉亦叛于凉州，汉室威权自此崩解。',
  },
  {
    year: 189,
    title: '董卓乱政',
    eraName: '中平六年',
    summary: '灵帝驾崩、何进引狼入室，董卓率西凉军入据洛阳废少帝立献帝，天下州牧太守各自拥兵自立。',
  },
  {
    year: 190,
    title: '诸侯讨董',
    eraName: '初平元年',
    summary: '袁绍盟领关东诸侯讨董，董卓焚洛阳挟献帝西迁长安；刘表单骑入荆州，群雄割据正式拉开帷幕。',
  },
  {
    year: 192,
    title: '长安政变',
    eraName: '初平三年',
    summary: '王允吕布诛董卓，李傕郭汜反攻长安；曹操入主兖州收编三十万青州兵，奠定争霸资本。',
  },
  {
    year: 194,
    title: '群雄逐鹿',
    eraName: '兴平元年',
    summary: '吕布袭兖州与曹操血战，陶谦三让徐州予刘备，刘璋继领益州，孙策南下江东前夜。',
  },
  {
    year: 196,
    title: '迎帝许都',
    eraName: '建安元年',
    summary: '曹操迎汉献帝都许昌“奉天子以令不臣”并兴屯田；孙策平吴郡会稽；吕布袭占徐州下邳。',
  },
  {
    year: 198,
    title: '白门擒吕',
    eraName: '建安三年',
    summary: '曹操决泗沂水淹破下邳，白门楼处死吕布，关中亦归钟繇督抚，曹操解除东顾之忧。',
  },
  {
    year: 200,
    title: '官渡之战',
    eraName: '建安五年',
    summary: '袁绍拥河北四州十万大军南下，曹操斩颜良文丑、夜袭乌巢烧粮，以弱胜强改写北方大势。',
  },
  {
    year: 207,
    title: '北征乌桓',
    eraName: '建安十二年',
    summary: '曹操出卢龙塞奇袭白狼山斩蹋顿平乌桓，彻底统一北方；同年冬刘备三顾茅庐得《隆中对》。',
  },
  {
    year: 208,
    title: '赤壁之战',
    eraName: '建安十三年',
    summary: '曹操南下收荆州，孙权刘备结盟于赤壁乌林火烧连环船大破曹军，三分天下雏形底定。',
  },
  {
    year: 211,
    title: '潼关入川',
    eraName: '建安十六年',
    summary: '曹操于潼关渭南离间击溃马超韩遂定关中；刘备应刘璋之邀率军入蜀驻兵葭萌关。',
  },
  {
    year: 215,
    title: '湘水划界',
    eraName: '建安二十年',
    summary: '刘备已定益州，曹操平张鲁取汉中，孙刘以湘水为界平分荆州，张辽八百破十万威震逍遥津。',
  },
  {
    year: 219,
    title: '威震华夏',
    eraName: '建安二十四年',
    summary: '刘备定军山斩夏侯渊进位汉中王；关羽水淹七军威震华夏，年底吕蒙白衣渡江袭夺荆州。',
  },
  {
    year: 222,
    title: '夷陵大战',
    eraName: '黄初三年',
    summary: '曹丕曹魏与刘备蜀汉相继立国，陆逊于夷陵猇亭火烧连营七百里大破蜀军，孙权建元黄武。',
  },
  {
    year: 225,
    title: '七擒孟获',
    eraName: '建兴三年',
    summary: '诸葛亮秉政联吴务农，五月渡泸水深入南中七擒七纵孟获，平定益州后方叛乱。',
  },
  {
    year: 228,
    title: '孔明北伐',
    eraName: '建兴六年',
    summary: '诸葛亮一出祁山震动关陇（惜马谡失街亭），陆逊石亭大破曹休，三国全面进入拉锯对峙时代。',
  },
  {
    year: 238,
    title: '远平辽东',
    eraName: '景初二年',
    summary: '司马懿统魏军千里奔袭襄平，百日攻灭割据东北半世纪的辽东燕王公孙渊，收复乐浪带方。',
  },
  {
    year: 263,
    title: '偷渡阴平',
    eraName: '景元四年',
    summary: '钟会主力阻于剑阁，老将邓艾裹毡滚崖偷渡阴平七百里克绵竹逼成都，后主刘禅降，蜀汉亡。',
  },
  {
    year: 280,
    title: '三国归晋',
    eraName: '太康元年',
    summary: '晋武帝司马炎发二十万大军六路伐吴，王濬楼船熔断铁锁直抵建业石头城，孙皓出降，天下一统。',
  },
];

// ============================================================================
// 内置 174 标准节点元数据兜底表（支持无参调用并与 locations.ts 100% 对齐）
// ============================================================================
interface FallbackLocMeta {
  id: string;
  name: string;
  province: ProvinceId;
  isTerritorySeed: boolean;
  parentCityId?: string;
}

const CANONICAL_LOC_META: FallbackLocMeta[] = [
  // 司隶 (18)
  { id: 'luoyang', name: '洛阳', province: 'sili', isTerritorySeed: true },
  { id: 'changan', name: '长安', province: 'sili', isTerritorySeed: true },
  { id: 'henei', name: '怀县（河内）', province: 'sili', isTerritorySeed: true },
  { id: 'hedong', name: '安邑（河东）', province: 'sili', isTerritorySeed: true },
  { id: 'hongnong', name: '弘农', province: 'sili', isTerritorySeed: true },
  { id: 'fengyi', name: '左冯翊', province: 'sili', isTerritorySeed: true },
  { id: 'fufeng', name: '右扶风', province: 'sili', isTerritorySeed: true },
  { id: 'pingyang', name: '平阳', province: 'sili', isTerritorySeed: true },
  { id: 'hulaoguan', name: '虎牢关', province: 'sili', isTerritorySeed: false, parentCityId: 'luoyang' },
  { id: 'hanguguan', name: '函谷关', province: 'sili', isTerritorySeed: false, parentCityId: 'hongnong' },
  { id: 'tongguan', name: '潼关', province: 'sili', isTerritorySeed: false, parentCityId: 'hongnong' },
  { id: 'wuguan', name: '武关', province: 'sili', isTerritorySeed: false, parentCityId: 'changan' },
  { id: 'mengjin', name: '孟津', province: 'sili', isTerritorySeed: false, parentCityId: 'luoyang' },
  { id: 'pubanjin', name: '蒲坂津', province: 'sili', isTerritorySeed: false, parentCityId: 'hedong' },
  { id: 'wuzhangyuan', name: '五丈原', province: 'sili', isTerritorySeed: false, parentCityId: 'fufeng' },
  { id: 'sanguan', name: '大散关', province: 'sili', isTerritorySeed: false, parentCityId: 'fufeng' },
  { id: 'ziwugu', name: '子午谷', province: 'sili', isTerritorySeed: false, parentCityId: 'changan' },
  { id: 'gaopingling', name: '高平陵', province: 'sili', isTerritorySeed: false, parentCityId: 'luoyang' },
  // 豫州 (8)
  { id: 'xuchang', name: '许昌', province: 'yuzhou', isTerritorySeed: true },
  { id: 'qiaoxian', name: '谯县', province: 'yuzhou', isTerritorySeed: true },
  { id: 'chenxian', name: '陈县', province: 'yuzhou', isTerritorySeed: true },
  { id: 'runan', name: '汝南', province: 'yuzhou', isTerritorySeed: true },
  { id: 'suiyang', name: '睢阳', province: 'yuzhou', isTerritorySeed: true },
  { id: 'xiaopei', name: '小沛', province: 'yuzhou', isTerritorySeed: false, parentCityId: 'qiaoxian' },
  { id: 'guandu', name: '官渡', province: 'yuzhou', isTerritorySeed: false, parentCityId: 'xuchang' },
  { id: 'changshe', name: '长社', province: 'yuzhou', isTerritorySeed: false, parentCityId: 'xuchang' },
  // 兖州 (11)
  { id: 'changyi', name: '昌邑', province: 'yanzhou', isTerritorySeed: true },
  { id: 'chenliu', name: '陈留', province: 'yanzhou', isTerritorySeed: true },
  { id: 'puyang', name: '濮阳', province: 'yanzhou', isTerritorySeed: true },
  { id: 'juancheng', name: '鄄城', province: 'yanzhou', isTerritorySeed: true },
  { id: 'dingtao', name: '定陶', province: 'yanzhou', isTerritorySeed: true },
  { id: 'taishan', name: '奉高（泰山）', province: 'yanzhou', isTerritorySeed: true },
  { id: 'luxian', name: '鲁县', province: 'yanzhou', isTerritorySeed: true },
  { id: 'dongping', name: '东平', province: 'yanzhou', isTerritorySeed: true },
  { id: 'baimajin', name: '白马津', province: 'yanzhou', isTerritorySeed: false, parentCityId: 'puyang' },
  { id: 'yanjin', name: '延津', province: 'yanzhou', isTerritorySeed: false, parentCityId: 'chenliu' },
  { id: 'wuchao', name: '乌巢', province: 'yanzhou', isTerritorySeed: false, parentCityId: 'chenliu' },
  // 冀州 (12)
  { id: 'yecheng', name: '邺城', province: 'jizhou', isTerritorySeed: true },
  { id: 'xindu', name: '信都', province: 'jizhou', isTerritorySeed: true },
  { id: 'zhending', name: '真定（常山）', province: 'jizhou', isTerritorySeed: true },
  { id: 'zhongshan', name: '卢奴（中山）', province: 'jizhou', isTerritorySeed: true },
  { id: 'nanpi', name: '南皮（勃海）', province: 'jizhou', isTerritorySeed: true },
  { id: 'hejian', name: '河间', province: 'jizhou', isTerritorySeed: true },
  { id: 'handan', name: '邯郸', province: 'jizhou', isTerritorySeed: true },
  { id: 'julu', name: '巨鹿', province: 'jizhou', isTerritorySeed: true },
  { id: 'qinghe', name: '清河', province: 'jizhou', isTerritorySeed: true },
  { id: 'liyang', name: '黎阳', province: 'jizhou', isTerritorySeed: false, parentCityId: 'yecheng' },
  { id: 'jieqiao', name: '界桥', province: 'jizhou', isTerritorySeed: false, parentCityId: 'julu' },
  { id: 'jingxingguan', name: '井陉关', province: 'jizhou', isTerritorySeed: false, parentCityId: 'zhending' },
  // 徐州 (6)
  { id: 'tanxian', name: '郯县', province: 'xuzhou', isTerritorySeed: true },
  { id: 'xiapi', name: '下邳', province: 'xuzhou', isTerritorySeed: true },
  { id: 'pengcheng', name: '彭城', province: 'xuzhou', isTerritorySeed: true },
  { id: 'guangling', name: '广陵', province: 'xuzhou', isTerritorySeed: true },
  { id: 'langya', name: '琅邪', province: 'xuzhou', isTerritorySeed: true },
  { id: 'huaiyin', name: '淮阴', province: 'xuzhou', isTerritorySeed: false, parentCityId: 'guangling' },
  // 青州 (6)
  { id: 'linzi', name: '临淄', province: 'qingzhou', isTerritorySeed: true },
  { id: 'beihai', name: '北海', province: 'qingzhou', isTerritorySeed: true },
  { id: 'donglai', name: '东莱', province: 'qingzhou', isTerritorySeed: true },
  { id: 'jinan', name: '济南', province: 'qingzhou', isTerritorySeed: true },
  { id: 'pingyuan', name: '平原', province: 'qingzhou', isTerritorySeed: true },
  { id: 'le_an', name: '乐安', province: 'qingzhou', isTerritorySeed: true },
  // 荆州 (22)
  { id: 'xiangyang', name: '襄阳', province: 'jingzhou', isTerritorySeed: true },
  { id: 'wancheng', name: '宛城', province: 'jingzhou', isTerritorySeed: true },
  { id: 'xinye', name: '新野', province: 'jingzhou', isTerritorySeed: true },
  { id: 'jiangling', name: '江陵', province: 'jingzhou', isTerritorySeed: true },
  { id: 'jiangxia', name: '江夏', province: 'jingzhou', isTerritorySeed: true },
  { id: 'xiakou', name: '夏口（武昌）', province: 'jingzhou', isTerritorySeed: true },
  { id: 'changsha', name: '长沙', province: 'jingzhou', isTerritorySeed: true },
  { id: 'lingling', name: '零陵', province: 'jingzhou', isTerritorySeed: true },
  { id: 'guiyang', name: '桂阳', province: 'jingzhou', isTerritorySeed: true },
  { id: 'wuling', name: '武陵', province: 'jingzhou', isTerritorySeed: true },
  { id: 'hanshou', name: '汉寿', province: 'jingzhou', isTerritorySeed: false, parentCityId: 'wuling' },
  { id: 'shangyong', name: '上庸', province: 'jingzhou', isTerritorySeed: true },
  { id: 'fangling', name: '房陵', province: 'jingzhou', isTerritorySeed: true },
  { id: 'gong_an', name: '公安', province: 'jingzhou', isTerritorySeed: false, parentCityId: 'jiangling' },
  { id: 'fancheng', name: '樊城', province: 'jingzhou', isTerritorySeed: false, parentCityId: 'xiangyang' },
  { id: 'chibi', name: '赤壁', province: 'jingzhou', isTerritorySeed: false, parentCityId: 'xiakou' },
  { id: 'changbanpo', name: '长坂坡', province: 'jingzhou', isTerritorySeed: false, parentCityId: 'jiangling' },
  { id: 'yiling', name: '夷陵', province: 'jingzhou', isTerritorySeed: false, parentCityId: 'jiangling' },
  { id: 'bowangpo', name: '博望坡', province: 'jingzhou', isTerritorySeed: false, parentCityId: 'wancheng' },
  { id: 'maicheng', name: '麦城', province: 'jingzhou', isTerritorySeed: false, parentCityId: 'jiangling' },
  { id: 'huarongdao', name: '华容道', province: 'jingzhou', isTerritorySeed: false, parentCityId: 'jiangling' },
  { id: 'baqiu', name: '巴丘', province: 'jingzhou', isTerritorySeed: false, parentCityId: 'changsha' },
  // 扬州 (18)
  { id: 'jianye', name: '建业', province: 'yangzhou', isTerritorySeed: true },
  { id: 'shouchun', name: '寿春', province: 'yangzhou', isTerritorySeed: true },
  { id: 'hefei', name: '合肥', province: 'yangzhou', isTerritorySeed: true },
  { id: 'wancheng_lujiang', name: '皖城（庐江）', province: 'yangzhou', isTerritorySeed: true },
  { id: 'wuxian', name: '吴县', province: 'yangzhou', isTerritorySeed: true },
  { id: 'kuaiji', name: '山阴（会稽）', province: 'yangzhou', isTerritorySeed: true },
  { id: 'chaisang', name: '柴桑', province: 'yangzhou', isTerritorySeed: true },
  { id: 'nanchang', name: '南昌（豫章）', province: 'yangzhou', isTerritorySeed: true },
  { id: 'jingkou', name: '京口（曲阿）', province: 'yangzhou', isTerritorySeed: true },
  { id: 'xindu_she', name: '新都（歙县）', province: 'yangzhou', isTerritorySeed: true },
  { id: 'jian_an', name: '建安', province: 'yangzhou', isTerritorySeed: true },
  { id: 'linhai', name: '临海', province: 'yangzhou', isTerritorySeed: true },
  { id: 'yizhou_island', name: '夷洲', province: 'yangzhou', isTerritorySeed: true },
  { id: 'ruxukou', name: '濡须口', province: 'yangzhou', isTerritorySeed: false, parentCityId: 'hefei' },
  { id: 'xiaoyaojin', name: '逍遥津', province: 'yangzhou', isTerritorySeed: false, parentCityId: 'hefei' },
  { id: 'shiting', name: '石亭', province: 'yangzhou', isTerritorySeed: false, parentCityId: 'wancheng_lujiang' },
  { id: 'niuzhu', name: '牛渚', province: 'yangzhou', isTerritorySeed: false, parentCityId: 'jianye' },
  { id: 'dongxing', name: '东兴堤', province: 'yangzhou', isTerritorySeed: false, parentCityId: 'jianye' },
  // 益州 (21)
  { id: 'chengdu', name: '成都', province: 'yizhou', isTerritorySeed: true },
  { id: 'hanzhong', name: '南郑（汉中）', province: 'yizhou', isTerritorySeed: true },
  { id: 'mianzhu', name: '绵竹', province: 'yizhou', isTerritorySeed: true },
  { id: 'jiangzhou', name: '江州（巴郡）', province: 'yizhou', isTerritorySeed: true },
  { id: 'langzhong', name: '阆中（巴西）', province: 'yizhou', isTerritorySeed: true },
  { id: 'zitong', name: '梓潼', province: 'yizhou', isTerritorySeed: true },
  { id: 'yong_an', name: '永安（白帝）', province: 'yizhou', isTerritorySeed: true },
  { id: 'jianwei', name: '犍为', province: 'yizhou', isTerritorySeed: true },
  { id: 'zangke', name: '牂牁', province: 'yizhou', isTerritorySeed: true },
  { id: 'yuexi', name: '越嶲', province: 'yizhou', isTerritorySeed: true },
  { id: 'zhuti', name: '朱提', province: 'yizhou', isTerritorySeed: true },
  { id: 'jianning', name: '建宁', province: 'yizhou', isTerritorySeed: true },
  { id: 'yongchang', name: '永昌', province: 'yizhou', isTerritorySeed: true },
  { id: 'yinping', name: '阴平', province: 'yizhou', isTerritorySeed: true },
  { id: 'jiange', name: '剑阁', province: 'yizhou', isTerritorySeed: false, parentCityId: 'zitong' },
  { id: 'yangpingguan', name: '阳平关', province: 'yizhou', isTerritorySeed: false, parentCityId: 'hanzhong' },
  { id: 'jiamengguan', name: '葭萌关', province: 'yizhou', isTerritorySeed: false, parentCityId: 'zitong' },
  { id: 'dingjunshan', name: '定军山', province: 'yizhou', isTerritorySeed: false, parentCityId: 'hanzhong' },
  { id: 'luocheng', name: '雒城', province: 'yizhou', isTerritorySeed: false, parentCityId: 'mianzhu' },
  { id: 'jiangyou', name: '江油戍', province: 'yizhou', isTerritorySeed: false, parentCityId: 'yinping' },
  { id: 'lushui', name: '泸水渡', province: 'yizhou', isTerritorySeed: false, parentCityId: 'yuexi' },
  // 凉州 (16)
  { id: 'jixian', name: '冀县（天水）', province: 'liangzhou', isTerritorySeed: true },
  { id: 'guzang', name: '姑臧（武威）', province: 'liangzhou', isTerritorySeed: true },
  { id: 'didao', name: '狄道（陇西）', province: 'liangzhou', isTerritorySeed: true },
  { id: 'anding', name: '安定', province: 'liangzhou', isTerritorySeed: true },
  { id: 'beidi', name: '北地', province: 'liangzhou', isTerritorySeed: true },
  { id: 'jincheng', name: '金城', province: 'liangzhou', isTerritorySeed: true },
  { id: 'xiping', name: '西平', province: 'liangzhou', isTerritorySeed: true },
  { id: 'zhangye', name: '张掖', province: 'liangzhou', isTerritorySeed: true },
  { id: 'jiuquan', name: '酒泉', province: 'liangzhou', isTerritorySeed: true },
  { id: 'dunhuang', name: '敦煌', province: 'liangzhou', isTerritorySeed: true },
  { id: 'wudu', name: '武都', province: 'liangzhou', isTerritorySeed: true },
  { id: 'jieting', name: '街亭', province: 'liangzhou', isTerritorySeed: false, parentCityId: 'jixian' },
  { id: 'chencang', name: '陈仓', province: 'liangzhou', isTerritorySeed: false, parentCityId: 'jixian' },
  { id: 'qishan', name: '祁山堡', province: 'liangzhou', isTerritorySeed: false, parentCityId: 'jixian' },
  { id: 'tielongshan', name: '铁笼山', province: 'liangzhou', isTerritorySeed: false, parentCityId: 'didao' },
  { id: 'yumenguan', name: '玉门关', province: 'liangzhou', isTerritorySeed: false, parentCityId: 'dunhuang' },
  // 并州 (9)
  { id: 'jinyang', name: '晋阳（太原）', province: 'bingzhou', isTerritorySeed: true },
  { id: 'shangdang', name: '上党', province: 'bingzhou', isTerritorySeed: true },
  { id: 'yanmen', name: '雁门', province: 'bingzhou', isTerritorySeed: true },
  { id: 'yunzhong', name: '云中', province: 'bingzhou', isTerritorySeed: true },
  { id: 'jiuyuan', name: '九原（五原）', province: 'bingzhou', isTerritorySeed: true },
  { id: 'xihe', name: '离石（西河）', province: 'bingzhou', isTerritorySeed: true },
  { id: 'xinxing', name: '新兴', province: 'bingzhou', isTerritorySeed: true },
  { id: 'huguan', name: '壶关', province: 'bingzhou', isTerritorySeed: false, parentCityId: 'shangdang' },
  { id: 'yanmenguan', name: '雁门关', province: 'bingzhou', isTerritorySeed: false, parentCityId: 'yanmen' },
  // 幽州 (15)
  { id: 'jixian_you', name: '蓟县', province: 'youzhou', isTerritorySeed: true },
  { id: 'zhuoxian', name: '涿县', province: 'youzhou', isTerritorySeed: true },
  { id: 'yuyang', name: '渔阳', province: 'youzhou', isTerritorySeed: true },
  { id: 'shanggu', name: '上谷', province: 'youzhou', isTerritorySeed: true },
  { id: 'daijun', name: '代郡', province: 'youzhou', isTerritorySeed: true },
  { id: 'youbeiping', name: '右北平', province: 'youzhou', isTerritorySeed: true },
  { id: 'liaoxi', name: '辽西', province: 'youzhou', isTerritorySeed: true },
  { id: 'xiangping', name: '襄平（辽东）', province: 'youzhou', isTerritorySeed: true },
  { id: 'liucheng', name: '柳城', province: 'youzhou', isTerritorySeed: true },
  { id: 'xuantu', name: '玄菟', province: 'youzhou', isTerritorySeed: true },
  { id: 'lelang', name: '乐浪', province: 'youzhou', isTerritorySeed: true },
  { id: 'daifang', name: '带方', province: 'youzhou', isTerritorySeed: true },
  { id: 'juyongguan', name: '居庸关', province: 'youzhou', isTerritorySeed: false, parentCityId: 'jixian_you' },
  { id: 'bailangshan', name: '白狼山', province: 'youzhou', isTerritorySeed: false, parentCityId: 'liucheng' },
  { id: 'yijing', name: '易京', province: 'youzhou', isTerritorySeed: false, parentCityId: 'zhuoxian' },
  // 交州 (8)
  { id: 'panyu', name: '番禺（南海）', province: 'jiaozhou', isTerritorySeed: true },
  { id: 'guangxin', name: '广信（苍梧）', province: 'jiaozhou', isTerritorySeed: true },
  { id: 'hepu', name: '合浦', province: 'jiaozhou', isTerritorySeed: true },
  { id: 'yulin', name: '郁林', province: 'jiaozhou', isTerritorySeed: true },
  { id: 'longbian', name: '龙编（交趾）', province: 'jiaozhou', isTerritorySeed: true },
  { id: 'jiuzhen', name: '九真', province: 'jiaozhou', isTerritorySeed: true },
  { id: 'rinan', name: '日南', province: 'jiaozhou', isTerritorySeed: true },
  { id: 'zhuya', name: '珠崖', province: 'jiaozhou', isTerritorySeed: true },
  // 塞外 (4)
  { id: 'tanhanshan', name: '弹汗山', province: 'frontier', isTerritorySeed: true },
  { id: 'meiji', name: '美稷', province: 'frontier', isTerritorySeed: true },
  { id: 'wandu', name: '丸都', province: 'frontier', isTerritorySeed: true },
  { id: 'yiwulu', name: '伊吾卢', province: 'frontier', isTerritorySeed: true },
];

// ============================================================================
// 干支纪年与多政权并立年号精算（180–280）
// ============================================================================
const STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
const BRANCHES = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
const CN_DIGITS = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九'];

function toEraNum(n: number): string {
  if (n <= 1) return '元年';
  if (n < 10) return `${CN_DIGITS[n]}年`;
  if (n === 10) return '十年';
  if (n < 20) return `十${CN_DIGITS[n - 10]}年`;
  if (n === 20) return '二十年';
  return `二十${CN_DIGITS[n - 20]}年`;
}

export function computeGanzhi(year: number): string {
  const offset = ((year - 4) % 60 + 60) % 60;
  return `${STEMS[offset % 10]}${BRANCHES[offset % 12]}年`;
}

function getWeiOrJinEra(y: number): string {
  if (y === 220) return '魏·黄初元年（汉延康元年）';
  if (y <= 226) return `魏·黄初${toEraNum(y - 220 + 1)}`;
  if (y <= 232) return `魏·太和${toEraNum(y - 227 + 1)}`;
  if (y <= 236) return `魏·青龙${toEraNum(y - 233 + 1)}`;
  if (y <= 239) return `魏·景初${toEraNum(y - 237 + 1)}`;
  if (y <= 248) return `魏·正始${toEraNum(y - 240 + 1)}`;
  if (y <= 253) return `魏·嘉平${toEraNum(y - 249 + 1)}`;
  if (y <= 255) return `魏·正元${toEraNum(y - 254 + 1)}`;
  if (y <= 259) return `魏·甘露${toEraNum(y - 256 + 1)}`;
  if (y <= 263) return `魏·景元${toEraNum(y - 260 + 1)}`;
  if (y === 264) return '魏·咸熙元年';
  if (y === 265) return '西晋·泰始元年（魏咸熙二年）';
  if (y <= 274) return `西晋·泰始${toEraNum(y - 265 + 1)}`;
  if (y <= 279) return `西晋·咸宁${toEraNum(y - 275 + 1)}`;
  return `西晋·太康${toEraNum(y - 280 + 1)}`;
}

function getShuEra(y: number): string | null {
  if (y < 221 || y > 263) return null;
  if (y <= 222) return `蜀汉·章武${toEraNum(y - 221 + 1)}`;
  if (y <= 237) return `蜀汉·建兴${toEraNum(y - 223 + 1)}`;
  if (y <= 257) return `蜀汉·延熙${toEraNum(y - 238 + 1)}`;
  if (y <= 262) return `蜀汉·景耀${toEraNum(y - 258 + 1)}`;
  return '蜀汉·炎兴元年';
}

function getWuEra(y: number): string | null {
  if (y < 222 || y > 280) return null;
  if (y <= 228) return `吴·黄武${toEraNum(y - 222 + 1)}`;
  if (y <= 231) return `吴·黄龙${toEraNum(y - 229 + 1)}`;
  if (y <= 237) return `吴·嘉禾${toEraNum(y - 232 + 1)}`;
  if (y <= 250) return `吴·赤乌${toEraNum(y - 238 + 1)}`;
  if (y === 251) return '吴·太元元年';
  if (y <= 253) return `吴·建兴${toEraNum(y - 252 + 1)}`;
  if (y <= 255) return `吴·五凤${toEraNum(y - 254 + 1)}`;
  if (y <= 257) return `吴·太平${toEraNum(y - 256 + 1)}`;
  if (y <= 263) return `吴·永安${toEraNum(y - 258 + 1)}`;
  if (y === 264) return '吴·元兴元年';
  if (y === 265) return '吴·甘露元年';
  if (y <= 268) return `吴·宝鼎${toEraNum(y - 266 + 1)}`;
  if (y <= 271) return `吴·建衡${toEraNum(y - 269 + 1)}`;
  if (y <= 274) return `吴·凤凰${toEraNum(y - 272 + 1)}`;
  if (y === 275) return '吴·天册元年';
  if (y === 276) return '吴·天玺元年';
  return `吴·天纪${toEraNum(y - 277 + 1)}`;
}

export function computeEraText(year: number): string {
  if (year <= 183) return `东汉·光和${toEraNum(year - 178 + 1)}`;
  if (year <= 188) return `东汉·中平${toEraNum(year - 184 + 1)}`;
  if (year === 189) return '东汉·中平六年（光熹/昭宁/永汉）';
  if (year <= 193) return `东汉·初平${toEraNum(year - 190 + 1)}`;
  if (year <= 195) return `东汉·兴平${toEraNum(year - 194 + 1)}`;
  if (year <= 219) return `东汉·建安${toEraNum(year - 196 + 1)}`;

  const parts: string[] = [getWeiOrJinEra(year)];
  const shu = getShuEra(year);
  if (shu) parts.push(shu);
  const wu = getWuEra(year);
  if (wu) parts.push(wu);
  return parts.join(' / ');
}

// ============================================================================
// 年度形势纲要（180–280 逐年精准态势标题）
// ============================================================================
function computeYearHeadline(year: number): string {
  const exact: Record<number, string> = {
    180: '汉灵帝西园弄权，十三州表面一统而民生凋敝、太平道暗传九州',
    184: '岁在甲子黄巾八州并起，皇甫嵩朱儁卢植分路平叛，凉州北宫伯玉亦反',
    185: '黄巾主力覆灭而黑山军聚太行，边章韩遂十万羌胡扣三辅',
    187: '张纯联乌桓叛幽州，士燮出领交趾太守保境岭南，孙坚赴长沙平区星',
    188: '汉灵帝采刘焉议“废史立牧”，西园置八校尉，刘虞牧幽、刘焉入蜀',
    189: '灵帝驾崩何进遇刺，董卓入洛阳废少帝立献帝，天下牧守纷纷割据自立',
    190: '关东十八路诸侯举兵讨董，董卓焚洛阳西迁长安，刘表单骑定荆州',
    191: '孙坚破董卓入洛阳旋殒襄阳，袁绍智夺韩馥冀州，张鲁据汉中立政教',
    192: '王允吕布诛董卓，李傕郭汜犯长安；曹操入主兖州收编三十万青州兵',
    193: '曹操征徐州陶谦，公孙瓒害刘虞据幽州，袁术移据淮南寿春',
    194: '吕布张邈袭兖州曹操苦守三城，陶谦病逝三让徐州予刘备，刘璋嗣益州',
    195: '曹操平定兖州逐吕布，汉献帝自长安东逃，小霸王孙策渡江破刘繇',
    196: '曹操迎汉献帝都许昌兴屯田，孙策席卷吴郡会稽，吕布乘隙夺刘备徐州',
    197: '袁术于寿春僭号称帝成群雄公敌，张绣宛城夜袭败曹操，典韦战死',
    198: '曹操水淹下邳白门楼擒杀吕布，钟繇持节镇抚关中，孙策巩固江东',
    199: '袁绍破易京灭公孙瓒一统河北四州，袁术呕血亡，孙策袭皖城收豫章',
    200: '官渡大战曹操奇袭乌巢击溃袁绍十万大军；孙策遇刺亡，孙权继统江东',
    201: '曹操仓亭再破袁绍，刘备南投荆州刘表屯驻新野',
    202: '袁绍忧愤病逝邺城，长子袁谭与少子袁尚阋墙内战，并州高干自立',
    204: '曹操决漳水攻拔邺城尽收冀州，辽东公孙康继位始置带方郡',
    205: '曹操南皮斩袁谭平青州，黑山张燕十万众归降，幽州鲜于辅奉境附曹',
    206: '曹操亲征破壶关平并州高干，凿平虏泉州二渠备征乌桓',
    207: '曹操出卢龙塞白狼山斩蹋顿一统北方；刘备三顾茅庐诸葛亮献《隆中对》',
    208: '曹操罢三公任丞相南下荆州，孙刘联军赤壁火攻大破曹军，三分大势初成',
    209: '周瑜苦战一年攻克江陵，刘备收服荆南长沙零陵桂阳武陵四郡',
    210: '周瑜病逝巴丘，鲁肃劝孙权借南郡予刘备，交趾士燮遣使归附江东',
    211: '曹操潼关渭南离间大破马超韩遂定关中；刘备应刘璋邀入蜀屯葭萌关',
    212: '刘备与刘璋决裂夺涪城南进，孙权迁治建业并筑濡须坞御曹，荀彧忧卒',
    213: '曹操受封魏公建魏社稷，夏侯渊平陇右逐马超，庞统攻雒城中流矢亡',
    214: '诸葛亮张飞赵云入川会师成都迫降刘璋，夏侯渊平宋建韩遂定凉州',
    215: '曹操破阳平关降张鲁取汉中，孙刘湘水划界平分荆州，张辽威震逍遥津',
    216: '曹操进爵魏王，留呼厨泉于邺析南匈奴为五部',
    217: '鲁肃卒吕蒙代守陆口，曹操攻濡须孙权请和，法正劝刘备进军争汉中',
    219: '黄忠定军山斩夏侯渊刘备称汉中王；关羽水淹七军旋遭吕蒙白衣渡江败走麦城',
    220: '曹操病逝洛阳，曹丕行九品中正制并受汉禅称帝建立曹魏，定都洛阳',
    221: '刘备于成都称帝建立蜀汉延续汉统，倾国出三峡东征孙权（张飞遇害）',
    222: '陆逊夷陵猇亭火烧连营七百里大破蜀军，孙权建元黄武抗击曹丕三路伐吴',
    223: '刘备白帝城托孤诸葛亮，邓芝使吴重修孙刘盟好，南中雍闿孟获举兵叛蜀',
    225: '诸葛亮五月渡泸水七擒七纵孟获平定南中，曹丕两度舟师至广陵临江叹还',
    226: '魏文帝曹丕崩明帝曹叡即位，交趾士燮病逝，吕岱讨平士徽收交州归孙氏',
    227: '诸葛亮上《出师表》北驻汉中，新城太守孟达于上庸反魏联蜀',
    228: '司马懿八日急袭斩孟达；诸葛亮一出祁山失街亭；陆逊石亭大败曹休',
    229: '孙权于武昌称帝旋迁都建业正式建立东吴，诸葛亮攻克武都阴平二郡',
    230: '曹真三路伐蜀遇霖雨退兵，孙权遣卫温诸葛直率万人浮海抵夷洲',
    231: '诸葛亮四出祁山以木牛运粮卤城破司马懿，木门道伏弩射杀名将张郃',
    234: '诸葛亮五伐驻军五丈原屯田百日病逝军中，孙权十万攻合肥新城无功而返',
    237: '辽东公孙渊叛魏自立为燕王改元绍汉，魏明帝铸铜人起芳林园',
    238: '太尉司马懿统军四万千里远征辽东，百日破襄平斩公孙渊，收复乐浪带方',
    239: '魏明帝曹叡托孤曹爽与司马懿，八岁齐王曹芳即位，东吴赤乌治世鼎盛',
    244: '曹爽伐蜀受挫于兴势王平费祎，毌丘俭东征高句丽攻陷丸都山城',
    249: '司马懿趁曹爽陪谒高平陵发动政变诛曹爽一党，曹魏大权尽归司马氏；姜维始北伐',
    251: '淮南一叛王凌谋立楚王彪败亡，司马懿病逝，长子司马师总揽朝政',
    252: '吴大帝孙权驾崩，诸葛恪丁奉雪中短兵大破魏军获东兴大捷',
    253: '诸葛恪围合肥新城惨败回朝被孙峻诛杀，费祎遇刺亡，姜维独掌蜀军',
    255: '淮南二叛毌丘俭文钦讨司马师败亡（师惊病卒弟昭继），姜维洮西大破王经',
    257: '淮南三叛诸葛诞据寿春联吴抗司马昭二十六万大军，姜维出骆谷牵制',
    258: '司马昭攻拔寿春斩诸葛诞平定淮南；东吴孙綝废孙亮立景帝孙休旋被诛',
    260: '魏帝曹髦拔剑讨司马昭弑于南阙下，陈留王曹奂即位；蜀后主宠信黄皓',
    262: '姜维侯和失利退驻沓中避祸，司马昭与钟会筹划全面伐蜀大计',
    263: '钟会扣剑阁、邓艾偷渡阴平克绵竹逼降刘禅，蜀汉灭亡；交趾吕兴叛吴附魏',
    264: '钟会姜维成都兵变俱亡、邓艾蒙冤遇害，司马昭进爵晋王，东吴暴君孙皓即位',
    265: '司马昭卒，十二月晋武帝司马炎受魏禅称帝建立西晋，开启统一倒计时',
    269: '晋武帝拜羊祜都督荆州诸军事镇襄阳，王濬于益州筹建楼船水师',
    270: '河西鲜卑秃发树机能大败晋军攻陷凉州姑臧，震动关陇九年',
    271: '东吴交州牧陶璜浴血破晋军收复交趾九真日南三郡',
    272: '西陵步阐叛吴降晋，东吴名将陆抗神速攻拔西陵并击退羊祜杨肇大军',
    278: '羊祜病逝前力荐杜预自代，东吴柱石陆抗先已辞世，长江防线日趋空虚',
    279: '马隆以扁箱车磁石奇阵平定凉州秃发树机能，冬十一月西晋二十万六路伐吴',
    280: '王濬楼船熔断铁锁直捣石头城，吴主孙皓面缚出降，三国归晋天下一统！',
  };
  if (exact[year]) return exact[year];
  if (year < 184) return '汉灵帝光和年间，朝政日非而豪强兼并，四方山泽流民渐聚';
  if (year < 189) return '东汉朝廷勉力弹压余乱，州郡牧守坐大，中央权威急剧衰落';
  if (year < 208) return '曹操荡平袁氏余部经略河北，孙权稳固江东，刘备驻新野蓄势待时';
  if (year < 220) return '曹孙刘三方围绕江淮、荆州与汉中展开激烈战略博弈';
  if (year < 235) return '魏蜀吴三国鼎立，诸葛亮屡出祁山北伐，东吴经略江淮与岭南山越';
  if (year < 249) return '三国进入战略相持与内政整饬期，蜀汉蒋琬费祎休养生息，曹魏正始玄学兴起';
  if (year < 263) return '司马氏专擅曹魏朝政，姜维连年出陇右伐魏，东吴权臣更迭国势渐衰';
  if (year < 280) return '西晋代魏坐拥天下十之有八，羊祜杜预王濬积极练兵造船筹备灭吴';
  return '西晋太康一统九州，终结百年乱世';
}

// ============================================================================
// 180–280 逐年领土归属差分引擎（覆盖全部 174 标准节点 + 安全兜底）
// ============================================================================
type DeltaAction =
  | { kind: 'set'; factionId: string; ids: string[] }
  | { kind: 'replaceFaction'; fromFactionId: string; toFactionId: string };

const YEARLY_DELTAS: Record<number, DeltaAction[]> = {
  180: [
    {
      kind: 'set',
      factionId: 'han',
      ids: CANONICAL_LOC_META.map((m) => m.id),
    },
    { kind: 'set', factionId: 'shanyue', ids: ['yizhou_island'] },
    { kind: 'set', factionId: 'xianbei', ids: ['tanhanshan'] },
    { kind: 'set', factionId: 'xiongnu', ids: ['meiji'] },
    { kind: 'set', factionId: 'goguryeo', ids: ['wandu'] },
    { kind: 'set', factionId: 'wuhuan', ids: ['liucheng', 'bailangshan'] },
  ],
  184: [
    {
      kind: 'set',
      factionId: 'huangjin',
      ids: [
        'julu',
        'qinghe',
        'handan',
        'jieqiao',
        'runan',
        'changshe',
        'guandu',
        'wancheng',
        'bowangpo',
        'dongping',
        'beihai',
        'yuyang',
      ],
    },
    {
      kind: 'set',
      factionId: 'qiangdi',
      ids: ['jincheng', 'xiping', 'didao', 'tielongshan', 'yiwulu'],
    },
  ],
  185: [
    {
      kind: 'set',
      factionId: 'han',
      ids: [
        'julu',
        'qinghe',
        'handan',
        'jieqiao',
        'runan',
        'changshe',
        'guandu',
        'wancheng',
        'bowangpo',
        'dongping',
        'beihai',
        'yuyang',
      ],
    },
    { kind: 'set', factionId: 'huangjin', ids: ['donglai'] },
    { kind: 'set', factionId: 'heishan', ids: ['shangdang', 'huguan', 'jingxingguan'] },
    { kind: 'set', factionId: 'hansui', ids: ['jincheng', 'xiping'] },
  ],
  187: [
    { kind: 'set', factionId: 'shixie', ids: ['longbian', 'jiuzhen', 'rinan', 'hepu', 'yulin'] },
    { kind: 'set', factionId: 'wuhuan', ids: ['liaoxi', 'youbeiping'] },
  ],
  188: [
    {
      kind: 'set',
      factionId: 'liuyu',
      ids: ['jixian_you', 'juyongguan', 'zhuoxian', 'yuyang', 'shanggu', 'daijun'],
    },
    { kind: 'set', factionId: 'gongsunzan', ids: ['youbeiping', 'liaoxi', 'yijing'] },
    {
      kind: 'set',
      factionId: 'liuzhang',
      ids: [
        'chengdu',
        'mianzhu',
        'luocheng',
        'jiangzhou',
        'langzhong',
        'zitong',
        'jiange',
        'jiamengguan',
        'yong_an',
        'jianwei',
        'zangke',
        'yuexi',
        'lushui',
        'zhuti',
        'jianning',
        'yongchang',
        'yinping',
        'jiangyou',
      ],
    },
    { kind: 'set', factionId: 'huangjin', ids: ['donglai', 'le_an', 'jinan'] },
    { kind: 'set', factionId: 'xiongnu', ids: ['xihe'] },
  ],
  189: [
    {
      kind: 'set',
      factionId: 'dongzhuo',
      ids: [
        'luoyang',
        'hulaoguan',
        'mengjin',
        'gaopingling',
        'hongnong',
        'hanguguan',
        'tongguan',
        'hedong',
        'pubanjin',
        'pingyang',
        'changan',
        'fengyi',
        'fufeng',
        'wuguan',
        'ziwugu',
        'sanguan',
        'wuzhangyuan',
      ],
    },
    { kind: 'set', factionId: 'wangkuang', ids: ['henei'] },
    { kind: 'set', factionId: 'zhangyang', ids: ['jinyang', 'yanmen', 'yanmenguan', 'xinxing'] },
    { kind: 'set', factionId: 'xianbei', ids: ['yunzhong'] },
    { kind: 'set', factionId: 'xiongnu', ids: ['jiuyuan'] },
    {
      kind: 'set',
      factionId: 'hanfu',
      ids: ['yecheng', 'liyang', 'xindu', 'zhending', 'zhongshan', 'handan', 'julu', 'jieqiao', 'qinghe'],
    },
    { kind: 'set', factionId: 'yuanshao', ids: ['nanpi', 'hejian'] },
    { kind: 'set', factionId: 'kongrong', ids: ['beihai'] },
    {
      kind: 'set',
      factionId: 'liudai',
      ids: ['changyi', 'puyang', 'baimajin', 'juancheng', 'dingtao', 'dongping', 'taishan', 'luxian'],
    },
    { kind: 'set', factionId: 'zhangmiao', ids: ['chenliu', 'yanjin', 'wuchao'] },
    { kind: 'set', factionId: 'kongzhou', ids: ['xuchang', 'guandu', 'changshe', 'chenxian', 'runan'] },
    {
      kind: 'set',
      factionId: 'taoqian',
      ids: ['tanxian', 'xiapi', 'pengcheng', 'guangling', 'huaiyin', 'langya'],
    },
    { kind: 'set', factionId: 'yuanshu', ids: ['wancheng', 'xinye', 'bowangpo'] },
    { kind: 'set', factionId: 'sun', ids: ['changsha', 'baqiu'] },
    { kind: 'set', factionId: 'gongsundu', ids: ['xiangping', 'xuantu', 'lelang', 'daifang'] },
    {
      kind: 'set',
      factionId: 'mateng',
      ids: ['guzang', 'zhangye', 'jiuquan', 'dunhuang', 'yumenguan', 'anding', 'beidi'],
    },
    {
      kind: 'set',
      factionId: 'hansui',
      ids: ['jincheng', 'xiping', 'didao', 'tielongshan', 'jixian', 'jieting', 'qishan', 'chencang'],
    },
    { kind: 'set', factionId: 'qiangdi', ids: ['wudu'] },
    { kind: 'set', factionId: 'shixie', ids: ['panyu', 'guangxin', 'zhuya'] },
  ],
  190: [
    { kind: 'set', factionId: 'caocao', ids: ['qiaoxian', 'xiaopei'] },
    {
      kind: 'set',
      factionId: 'liubiao',
      ids: [
        'xiangyang',
        'fancheng',
        'jiangling',
        'gong_an',
        'changbanpo',
        'yiling',
        'maicheng',
        'huarongdao',
        'jiangxia',
        'xiakou',
        'chibi',
        'lingling',
        'guiyang',
        'wuling',
        'hanshou',
        'shangyong',
        'fangling',
      ],
    },
  ],
  191: [
    { kind: 'set', factionId: 'han', ids: ['luoyang', 'hulaoguan', 'mengjin', 'gaopingling', 'xuchang', 'guandu', 'changshe'] },
    { kind: 'set', factionId: 'zhangyang', ids: ['henei'] },
    {
      kind: 'set',
      factionId: 'yuanshao',
      ids: [
        'yecheng',
        'liyang',
        'xindu',
        'zhending',
        'zhongshan',
        'handan',
        'julu',
        'jieqiao',
        'qinghe',
        'jinyang',
        'yanmen',
        'yanmenguan',
        'xinxing',
      ],
    },
    { kind: 'set', factionId: 'gongsunzan', ids: ['linzi'] },
    { kind: 'set', factionId: 'liubei', ids: ['pingyuan'] },
    { kind: 'set', factionId: 'yuanshu', ids: ['chenxian', 'runan'] },
    { kind: 'set', factionId: 'liubiao', ids: ['changsha', 'baqiu'] },
    { kind: 'set', factionId: 'sun', ids: ['jingkou'] },
    { kind: 'set', factionId: 'zhanglu', ids: ['hanzhong', 'yangpingguan', 'dingjunshan'] },
  ],
  192: [
    {
      kind: 'set',
      factionId: 'lijue',
      ids: [
        'changan',
        'fengyi',
        'fufeng',
        'wuguan',
        'ziwugu',
        'sanguan',
        'wuzhangyuan',
        'hongnong',
        'hanguguan',
        'tongguan',
        'hedong',
        'pubanjin',
        'pingyang',
      ],
    },
    {
      kind: 'set',
      factionId: 'caocao',
      ids: [
        'changyi',
        'puyang',
        'baimajin',
        'juancheng',
        'dingtao',
        'dongping',
        'taishan',
        'luxian',
        'donglai',
        'le_an',
        'jinan',
      ],
    },
    { kind: 'set', factionId: 'liubiao', ids: ['wancheng', 'xinye', 'bowangpo'] },
    { kind: 'set', factionId: 'yuanshu', ids: ['shouchun', 'hefei', 'ruxukou', 'xiaoyaojin'] },
    { kind: 'set', factionId: 'liuyao', ids: ['jianye', 'niuzhu', 'dongxing'] },
    { kind: 'set', factionId: 'yanbaihu', ids: ['wuxian', 'xindu_she'] },
    { kind: 'set', factionId: 'wanglang', ids: ['kuaiji', 'linhai', 'jian_an'] },
    { kind: 'set', factionId: 'huaxin', ids: ['nanchang', 'chaisang'] },
  ],
  193: [
    {
      kind: 'set',
      factionId: 'gongsunzan',
      ids: ['jixian_you', 'juyongguan', 'zhuoxian', 'yuyang', 'shanggu', 'daijun'],
    },
    { kind: 'set', factionId: 'yuanshao', ids: ['linzi', 'donglai', 'le_an', 'jinan'] },
    { kind: 'set', factionId: 'caocao', ids: ['suiyang'] },
  ],
  194: [
    { kind: 'set', factionId: 'lvbu', ids: ['puyang', 'changyi', 'dingtao', 'taishan', 'luxian'] },
    {
      kind: 'set',
      factionId: 'liubei',
      ids: ['tanxian', 'xiapi', 'pengcheng', 'guangling', 'huaiyin', 'langya', 'xiaopei'],
    },
    { kind: 'set', factionId: 'yuanshao', ids: ['pingyuan'] },
    { kind: 'set', factionId: 'sun', ids: ['wancheng_lujiang', 'shiting'] },
    { kind: 'set', factionId: 'liuyao', ids: ['jingkou'] },
  ],
  195: [
    {
      kind: 'set',
      factionId: 'caocao',
      ids: [
        'puyang',
        'changyi',
        'dingtao',
        'taishan',
        'luxian',
        'chenliu',
        'yanjin',
        'wuchao',
        'xuchang',
        'guandu',
        'changshe',
      ],
    },
    { kind: 'set', factionId: 'lvbu', ids: ['xiaopei'] },
    { kind: 'set', factionId: 'sun', ids: ['jianye', 'jingkou', 'niuzhu', 'dongxing'] },
    { kind: 'set', factionId: 'yuanshu', ids: ['wancheng_lujiang', 'shiting'] },
    { kind: 'set', factionId: 'han', ids: ['hongnong', 'hanguguan'] },
  ],
  196: [
    {
      kind: 'set',
      factionId: 'caocao',
      ids: ['luoyang', 'hulaoguan', 'mengjin', 'gaopingling', 'hongnong', 'hanguguan'],
    },
    {
      kind: 'set',
      factionId: 'lvbu',
      ids: ['tanxian', 'xiapi', 'pengcheng', 'guangling', 'huaiyin', 'langya'],
    },
    { kind: 'set', factionId: 'liubei', ids: ['xiaopei'] },
    { kind: 'set', factionId: 'sun', ids: ['wuxian', 'xindu_she', 'kuaiji', 'linhai', 'jian_an'] },
    { kind: 'set', factionId: 'zhangxiu', ids: ['wancheng', 'bowangpo'] },
    { kind: 'set', factionId: 'yuanshao', ids: ['beihai'] },
  ],
  197: [
    { kind: 'set', factionId: 'caocao', ids: ['chenxian', 'runan', 'hedong', 'pubanjin', 'pingyang'] },
  ],
  198: [
    {
      kind: 'set',
      factionId: 'caocao',
      ids: [
        'tanxian',
        'xiapi',
        'pengcheng',
        'xiaopei',
        'guangling',
        'huaiyin',
        'langya',
        'changan',
        'fengyi',
        'fufeng',
        'wuguan',
        'ziwugu',
        'sanguan',
        'wuzhangyuan',
        'tongguan',
      ],
    },
  ],
  199: [
    {
      kind: 'set',
      factionId: 'yuanshao',
      ids: [
        'jixian_you',
        'juyongguan',
        'zhuoxian',
        'yijing',
        'yuyang',
        'shanggu',
        'daijun',
        'youbeiping',
        'liaoxi',
      ],
    },
    {
      kind: 'set',
      factionId: 'caocao',
      ids: ['henei', 'wancheng', 'bowangpo', 'shouchun', 'hefei', 'ruxukou', 'xiaoyaojin'],
    },
    { kind: 'set', factionId: 'sun', ids: ['wancheng_lujiang', 'shiting', 'nanchang', 'chaisang'] },
    { kind: 'set', factionId: 'liubei', ids: ['tanxian', 'xiapi', 'pengcheng', 'xiaopei'] },
  ],
  200: [
    { kind: 'set', factionId: 'caocao', ids: ['tanxian', 'xiapi', 'pengcheng', 'xiaopei'] },
    { kind: 'set', factionId: 'liubei', ids: ['runan'] },
  ],
  201: [
    { kind: 'set', factionId: 'caocao', ids: ['runan'] },
    { kind: 'set', factionId: 'liubei', ids: ['xinye'] },
  ],
  202: [
    {
      kind: 'set',
      factionId: 'yuantan',
      ids: ['nanpi', 'linzi', 'beihai', 'donglai', 'jinan', 'pingyuan', 'le_an'],
    },
    {
      kind: 'set',
      factionId: 'yuanshang',
      ids: [
        'yecheng',
        'liyang',
        'xindu',
        'zhending',
        'zhongshan',
        'hejian',
        'handan',
        'julu',
        'jieqiao',
        'qinghe',
        'jixian_you',
        'juyongguan',
        'zhuoxian',
        'yijing',
        'yuyang',
        'shanggu',
        'daijun',
        'youbeiping',
        'liaoxi',
      ],
    },
    { kind: 'set', factionId: 'gaogan', ids: ['jinyang', 'yanmen', 'yanmenguan', 'xinxing'] },
  ],
  204: [
    {
      kind: 'set',
      factionId: 'caocao',
      ids: [
        'yecheng',
        'liyang',
        'xindu',
        'zhending',
        'zhongshan',
        'hejian',
        'handan',
        'julu',
        'jieqiao',
        'qinghe',
      ],
    },
  ],
  205: [
    {
      kind: 'set',
      factionId: 'caocao',
      ids: [
        'nanpi',
        'linzi',
        'beihai',
        'donglai',
        'jinan',
        'pingyuan',
        'le_an',
        'shangdang',
        'huguan',
        'jingxingguan',
        'jixian_you',
        'juyongguan',
        'zhuoxian',
        'yijing',
        'yuyang',
        'shanggu',
        'daijun',
        'youbeiping',
      ],
    },
  ],
  206: [
    { kind: 'set', factionId: 'caocao', ids: ['jinyang', 'yanmen', 'yanmenguan', 'xinxing'] },
  ],
  207: [
    { kind: 'set', factionId: 'caocao', ids: ['liaoxi', 'liucheng', 'bailangshan'] },
  ],
  208: [
    {
      kind: 'set',
      factionId: 'caocao',
      ids: [
        'xinye',
        'xiangyang',
        'fancheng',
        'shangyong',
        'fangling',
        'jiangling',
        'changbanpo',
        'huarongdao',
        'yiling',
        'maicheng',
      ],
    },
    { kind: 'set', factionId: 'liubei', ids: ['jiangxia', 'xiakou'] },
    { kind: 'set', factionId: 'sun', ids: ['chibi'] },
    {
      kind: 'set',
      factionId: 'jingnan',
      ids: ['gong_an', 'changsha', 'baqiu', 'lingling', 'guiyang', 'wuling', 'hanshou'],
    },
  ],
  209: [
    {
      kind: 'set',
      factionId: 'sun',
      ids: ['jiangling', 'changbanpo', 'huarongdao', 'yiling', 'maicheng', 'baqiu'],
    },
    {
      kind: 'set',
      factionId: 'liubei',
      ids: ['gong_an', 'changsha', 'lingling', 'guiyang', 'wuling', 'hanshou'],
    },
  ],
  210: [
    {
      kind: 'set',
      factionId: 'liubei',
      ids: ['jiangling', 'changbanpo', 'huarongdao', 'yiling', 'maicheng'],
    },
    { kind: 'set', factionId: 'sun', ids: ['jiangxia', 'xiakou', 'chibi', 'baqiu'] },
  ],
  211: [
    { kind: 'set', factionId: 'caocao', ids: ['anding', 'beidi', 'chencang'] },
    { kind: 'set', factionId: 'mateng', ids: ['jixian', 'jieting', 'qishan'] },
    { kind: 'set', factionId: 'liubei', ids: ['jiamengguan'] },
    { kind: 'set', factionId: 'sun', ids: ['panyu', 'guangxin'] },
  ],
  212: [
    { kind: 'set', factionId: 'liubei', ids: ['zitong', 'jiange', 'langzhong'] },
    { kind: 'set', factionId: 'sun', ids: ['ruxukou', 'dongxing'] },
  ],
  213: [
    {
      kind: 'set',
      factionId: 'caocao',
      ids: ['jixian', 'jieting', 'qishan', 'guzang', 'zhangye', 'jiuquan', 'dunhuang', 'yumenguan'],
    },
  ],
  214: [
    {
      kind: 'set',
      factionId: 'liubei',
      ids: [
        'chengdu',
        'mianzhu',
        'luocheng',
        'jiangzhou',
        'yong_an',
        'jianwei',
        'zangke',
        'yuexi',
        'lushui',
        'zhuti',
        'jianning',
        'yongchang',
        'yinping',
        'jiangyou',
      ],
    },
    { kind: 'set', factionId: 'caocao', ids: ['jincheng', 'xiping', 'didao', 'tielongshan'] },
  ],
  215: [
    {
      kind: 'set',
      factionId: 'caocao',
      ids: ['hanzhong', 'yangpingguan', 'dingjunshan', 'wudu', 'yinping'],
    },
    { kind: 'set', factionId: 'sun', ids: ['changsha', 'guiyang', 'jiangxia', 'xiakou', 'chibi', 'baqiu'] },
    {
      kind: 'set',
      factionId: 'liubei',
      ids: ['jiangling', 'gong_an', 'lingling', 'wuling', 'hanshou', 'yiling', 'changbanpo', 'maicheng', 'huarongdao'],
    },
  ],
  216: [
    { kind: 'set', factionId: 'caocao', ids: ['xihe', 'yunzhong', 'jiuyuan'] },
  ],
  218: [
    { kind: 'set', factionId: 'liubei', ids: ['yangpingguan'] },
  ],
  219: [
    { kind: 'set', factionId: 'liubei', ids: ['hanzhong', 'dingjunshan', 'shangyong', 'fangling'] },
    {
      kind: 'set',
      factionId: 'sun',
      ids: [
        'jiangling',
        'gong_an',
        'changbanpo',
        'huarongdao',
        'yiling',
        'maicheng',
        'lingling',
        'wuling',
        'hanshou',
      ],
    },
  ],
  220: [
    { kind: 'replaceFaction', fromFactionId: 'caocao', toFactionId: 'wei' },
    { kind: 'replaceFaction', fromFactionId: 'han', toFactionId: 'wei' },
    { kind: 'set', factionId: 'wei', ids: ['shangyong', 'fangling'] },
  ],
  221: [
    { kind: 'replaceFaction', fromFactionId: 'liubei', toFactionId: 'shu' },
    { kind: 'set', factionId: 'shu', ids: ['yiling'] },
  ],
  222: [
    { kind: 'set', factionId: 'sun', ids: ['yiling'] },
    { kind: 'set', factionId: 'wei', ids: ['yiwulu'] },
  ],
  223: [
    { kind: 'set', factionId: 'menghuo', ids: ['jianning', 'yuexi', 'lushui', 'zangke'] },
  ],
  225: [
    { kind: 'set', factionId: 'shu', ids: ['jianning', 'yuexi', 'lushui', 'zangke'] },
  ],
  226: [
    { kind: 'replaceFaction', fromFactionId: 'shixie', toFactionId: 'sun' },
  ],
  227: [
    { kind: 'set', factionId: 'mengda', ids: ['shangyong'] },
  ],
  228: [
    { kind: 'set', factionId: 'wei', ids: ['shangyong'] },
    { kind: 'set', factionId: 'shu', ids: ['qishan'] },
  ],
  229: [
    { kind: 'replaceFaction', fromFactionId: 'sun', toFactionId: 'wu' },
    { kind: 'set', factionId: 'wei', ids: ['qishan'] },
    { kind: 'set', factionId: 'shu', ids: ['wudu', 'yinping'] },
  ],
  234: [
    { kind: 'set', factionId: 'shu', ids: ['wuzhangyuan'] },
  ],
  235: [
    { kind: 'set', factionId: 'wei', ids: ['wuzhangyuan'] },
  ],
  238: [
    { kind: 'replaceFaction', fromFactionId: 'gongsundu', toFactionId: 'wei' },
  ],
  251: [
    { kind: 'set', factionId: 'huainan_rebel', ids: ['shouchun'] },
  ],
  252: [
    { kind: 'set', factionId: 'wei', ids: ['shouchun'] },
  ],
  255: [
    { kind: 'set', factionId: 'huainan_rebel', ids: ['shouchun'] },
  ],
  256: [
    { kind: 'set', factionId: 'wei', ids: ['shouchun'] },
  ],
  257: [
    { kind: 'set', factionId: 'huainan_rebel', ids: ['shouchun'] },
  ],
  258: [
    { kind: 'set', factionId: 'wei', ids: ['shouchun'] },
  ],
  263: [
    { kind: 'replaceFaction', fromFactionId: 'shu', toFactionId: 'wei' },
  ],
  264: [
    { kind: 'set', factionId: 'wei', ids: ['longbian', 'jiuzhen', 'rinan'] },
  ],
  265: [
    { kind: 'replaceFaction', fromFactionId: 'wei', toFactionId: 'jin' },
  ],
  270: [
    { kind: 'set', factionId: 'xianbei', ids: ['guzang', 'xiping', 'zhangye', 'jincheng'] },
  ],
  271: [
    { kind: 'set', factionId: 'wu', ids: ['longbian', 'jiuzhen', 'rinan'] },
  ],
  279: [
    { kind: 'set', factionId: 'jin', ids: ['guzang', 'xiping', 'zhangye', 'jincheng'] },
  ],
  280: [
    { kind: 'replaceFaction', fromFactionId: 'wu', toFactionId: 'jin' },
  ],
};

// ============================================================================
// 180–280 百年编年史大事记（全 101 年逐年可考历史事件库）
// ============================================================================
export const YEAR_CHRONICLES: Record<number, YearEventItem[]> = {
  180: [
    {
      year: 180,
      month: '十二月',
      title: '灵帝立何皇后并作毕圭灵昆苑',
      description: '汉灵帝立贵人何氏为皇后，擢其兄何进为侍中，复大兴土木营建毕圭苑与灵昆苑，朝政腐败日甚。',
      category: 'politics',
      locationId: 'luoyang',
    },
    {
      year: 180,
      title: '张角太平道传教遍及八州',
      description: '巨鹿人张角蓄养弟子周游四方，十余年间徒众数十万，联结青、徐、幽、冀、荆、扬、兖、豫八州贫民，置三十六方渠帅。',
      category: 'politics',
      locationId: 'julu',
    },
  ],
  181: [
    {
      year: 181,
      month: '冬',
      title: '鲜卑霸主檀石槐去世',
      description: '雄踞漠北弹汗山、统御东西万余里的鲜卑大大人檀石槐病卒，子和连继位，鲜卑大联盟渐趋分裂。',
      category: 'person',
      locationId: 'tanhanshan',
    },
    {
      year: 181,
      title: '诸葛亮诞于琅邪阳都',
      description: '汉司隶校尉诸葛丰后裔、泰山郡丞诸葛珪次子诸葛亮（字孔明）生于徐州琅邪阳都。',
      category: 'person',
      locationId: 'langya',
    },
  ],
  182: [
    {
      year: 182,
      month: '二月',
      title: '大疫流行与西园卖官',
      description: '京师及州郡大疫，灵帝于西园立库公开标价卖官，公千万、卿五百万，地方长吏到任即疯狂盘剥百姓。',
      category: 'politics',
      locationId: 'luoyang',
    },
  ],
  183: [
    {
      year: 183,
      month: '秋',
      title: '张角定期甲子岁举义',
      description: '张角部署大方万余人、小方六七千人，遣弟子马元义潜入京师联络中常侍封谞、徐奉约定次年三月五日内外俱起。',
      category: 'politics',
      locationId: 'julu',
    },
  ],
  184: [
    {
      year: 184,
      month: '二月',
      title: '黄巾大起义席卷九州',
      description: '唐周告密致马元义车裂洛阳，张角星夜传令三十六方提前同日举事，自称“天公将军”，八州二十八郡烈火冲天。',
      category: 'war',
      locationId: 'julu',
      campaignId: 'huangjin_184',
    },
    {
      year: 184,
      month: '五月',
      title: '皇甫嵩曹操长社火攻大破波才',
      description: '皇甫嵩被围于颍川长社，乘夜大风束草纵火突击，骑都尉曹操率军适至合击，斩黄巾渠帅波才部数万级。',
      category: 'war',
      locationId: 'changshe',
      campaignId: 'huangjin_184',
    },
    {
      year: 184,
      month: '冬十一月',
      title: '广宗与宛城决战平定黄巾主力',
      description: '皇甫嵩于广宗、下曲阳连斩张梁、张宝，朱儁与孙坚攻拔南阳宛城；同冬湟中义从胡北宫伯玉劫边章、韩遂起兵凉州。',
      category: 'war',
      locationId: 'wancheng',
      campaignId: 'huangjin_184',
    },
  ],
  185: [
    {
      year: 185,
      month: '三月',
      title: '边章韩遂十万叩三辅与美阳之战',
      description: '凉州叛军边章、韩遂进逼右扶风美阳，车骑将军皇甫嵩与中郎将董卓合兵迎战大破之；同年太行山张燕黑山军兴起。',
      category: 'war',
      locationId: 'fufeng',
    },
  ],
  186: [
    {
      year: 186,
      month: '冬',
      title: '韩遂杀边章北宫伯玉独统湟中兵',
      description: '凉州叛军内变，韩遂并掌边章、北宫伯玉十万部众进围陇西狄道，太守李相如举城联韩遂。',
      category: 'war',
      locationId: 'jincheng',
    },
  ],
  187: [
    {
      year: 187,
      month: '六月',
      title: '张纯张举联乌桓乱幽州 · 孙坚任长沙太守',
      description: '中山相张纯与泰山太守张举联乌桓丘力居攻略蓟县、右北平；长沙区星起事，孙坚赴任长沙太守旬月讨平越境零桂之贼，封乌程侯；士燮出守交趾。',
      category: 'war',
      locationId: 'changsha',
    },
  ],
  188: [
    {
      year: 188,
      month: '三月',
      title: '废史立牧：刘虞牧幽 · 刘焉入益',
      description: '太常刘焉奏请改刺史为军政合一之“州牧”，刘虞赴幽州抚定乌桓、刘焉入益州绵竹图谋割据，地方藩镇化自此成定局。',
      category: 'politics',
      locationId: 'mianzhu',
    },
    {
      year: 188,
      month: '八月',
      title: '汉灵帝置西园八校尉',
      description: '灵帝于洛阳西园置上军校尉蹇硕、中军校尉袁绍、典军校尉曹操等八校尉，统属宦官蹇硕以分大将军何进兵权。',
      category: 'politics',
      locationId: 'luoyang',
    },
  ],
  189: [
    {
      year: 189,
      month: '四至八月',
      title: '灵帝崩逝与十常侍诛何进',
      description: '汉灵帝崩，少帝刘辩即位；大将军何进听袁绍计密召并州牧董卓进京胁太后诛宦官，八月何进谋泄入宫被张让等斩杀，袁绍袁术攻宫尽诛宦官。',
      category: 'politics',
      locationId: 'luoyang',
    },
    {
      year: 189,
      month: '九月',
      title: '董卓入京吞并丁原吕布废立皇帝',
      description: '董卓迎驾北邙山，诱吕布杀执金吾丁原并其并州军，九月甲戌废少帝刘辩为弘农王、策立九岁陈留王刘协为汉献帝，袁绍曹操相继逃离洛阳。',
      category: 'politics',
      locationId: 'luoyang',
    },
  ],
  190: [
    {
      year: 190,
      month: '正月',
      title: '关东十八路诸侯会盟讨董',
      description: '袁绍、韩馥、曹操、孙坚、袁术、张邈、陶谦、孔融、公孙瓒等同举义兵讨伐董卓，推袁绍为盟主。',
      category: 'war',
      locationId: 'hulaoguan',
      campaignId: 'anti_dongzhuo_190',
    },
    {
      year: 190,
      month: '二至三月',
      title: '董卓焚洛阳迁都长安 · 曹操战汴水',
      description: '董卓强驱洛阳百万军民西入长安，焚烧宫庙陵寝；曹操孤军西进于荥阳汴水血战徐荣败绩。',
      category: 'war',
      locationId: 'changan',
      campaignId: 'anti_dongzhuo_190',
    },
    {
      year: 190,
      month: '秋',
      title: '刘表单骑入宜城抚定荆州',
      description: '汉廷拜刘表为荆州刺史，刘表单马入宜城联结蒯良、蒯越、蔡瑁诱诛宗贼五十五人，遂稳据荆襄八郡。',
      category: 'politics',
      locationId: 'xiangyang',
    },
  ],
  191: [
    {
      year: 191,
      month: '春至秋',
      title: '孙坚破董卓入洛阳 · 袁绍夺冀州破界桥',
      description: '孙坚于阳人斩华雄、破吕布进入洛阳修塞诸陵；七月袁绍胁迫韩馥让出冀州，冬于界桥以麴义强弩大破公孙瓒白马义从。',
      category: 'war',
      locationId: 'jieqiao',
      campaignId: 'anti_dongzhuo_190',
    },
    {
      year: 191,
      month: '冬',
      title: '孙坚陨命岘山 · 张鲁割据汉中',
      description: '孙坚奉袁术命跨汉水攻刘表，追击黄祖时于岘山竹林中暗箭身亡；同年张鲁袭杀汉中太守苏固，以五斗米道治汉中。',
      category: 'person',
      locationId: 'xiangyang',
    },
  ],
  192: [
    {
      year: 192,
      month: '四至六月',
      title: '王允吕布诛董卓 · 李傕郭汜破长安',
      description: '司徒王允与中郎将吕布于北掖门刺死董卓；六月董卓部将李傕、郭汜采贾诩计反攻陷长安，杀王允、挟献帝，吕布败奔关东。',
      category: 'politics',
      locationId: 'changan',
    },
    {
      year: 192,
      month: '冬',
      title: '曹操入主兖州收编三十万青州兵',
      description: '兖州刺史刘岱讨青州黄巾阵亡，济北相鲍信与陈宫迎曹操领兖州牧，曹操于寿张济北大破黄巾，受降卒三十余万、男女百余万口，精选劲锐号“青州兵”。',
      category: 'war',
      locationId: 'dongping',
    },
  ],
  193: [
    {
      year: 193,
      month: '春至秋',
      title: '匡亭败袁术与曹操初征徐州',
      description: '曹操于陈留匡亭大破袁术，袁术南走寿春；秋因前太尉曹嵩在泰山华县为陶谦部将张闿所杀，曹操大举征徐州连拔十余城，泗水为之不流。',
      category: 'war',
      locationId: 'pengcheng',
    },
    {
      year: 193,
      month: '冬',
      title: '公孙瓒杀幽州牧刘虞',
      description: '幽州牧刘虞讨公孙瓒不克被执，公孙瓒诬刘虞谋反将其杀害于蓟市，尽得幽州却大失塞北汉胡人心。',
      category: 'politics',
      locationId: 'jixian_you',
    },
  ],
  194: [
    {
      year: 194,
      month: '夏至冬',
      title: '吕布张邈袭兖州 · 陶谦三让徐州予刘备',
      description: '曹操再征徐州之际，陈宫说张邈迎吕布反曹，兖州郡县皆应，唯荀彧程昱死保鄄城、范、东阿三城待曹操回师；冬陶谦病卒，遗命迎刘备领徐州牧；同年益州刘焉卒，子刘璋继立。',
      category: 'war',
      locationId: 'puyang',
    },
  ],
  195: [
    {
      year: 195,
      month: '夏至秋',
      title: '曹操平兖州 · 孙策渡江 · 献帝东逃',
      description: '曹操于巨野、定陶连破吕布收复兖州，吕布东投刘备驻小沛；孙策自历阳渡牛渚大破刘繇开基江东；长安李傕郭汜内哄，汉献帝历尽艰险东奔弘农河东。',
      category: 'war',
      locationId: 'niuzhu',
      campaignId: 'sunce_jiangdong_195',
    },
  ],
  196: [
    {
      year: 196,
      month: '八月',
      title: '曹操迎汉献帝迁都许昌并兴屯田',
      description: '曹操采荀彧、毛玠“奉天子以令不臣，修耕植以蓄军资”大计，自洛阳废墟迎汉献帝迁都颍川许县，改元建安，任枣祗任峻大兴许下屯田。',
      category: 'politics',
      locationId: 'xuchang',
    },
    {
      year: 196,
      month: '六至九月',
      title: '吕布袭下邳辕门射戟 · 孙策平吴郡会稽',
      description: '刘备拒袁术于盱眙淮阴，吕布乘虚袭取下邳虏刘备家眷，旋于辕门百步射戟解纪灵围刘备之危；江东孙策连克严白虎与会稽王朗。',
      category: 'war',
      locationId: 'xiapi',
      campaignId: 'sunce_jiangdong_195',
    },
  ],
  197: [
    {
      year: 197,
      month: '正月至春',
      title: '张绣宛城夜袭曹营 · 袁术寿春僭号称帝',
      description: '张绣降曹复反夜袭宛城，曹操长子曹昂、侄曹安民及猛将典韦战死；袁术于寿春建号“仲氏”称帝，孙策致书绝交，曹操东讨袁术克陈县汝南。',
      category: 'war',
      locationId: 'wancheng',
    },
  ],
  198: [
    {
      year: 198,
      month: '九至十二月',
      title: '下邳决水白门楼擒杀吕布',
      description: '曹操亲征徐州，用荀攸郭嘉策引沂泗水灌下邳，吕布穷蹙出降被缢杀于白门楼，陈宫高顺赴死，张辽归曹；同年李傕伏诛，关中渐安。',
      category: 'war',
      locationId: 'xiapi',
      campaignId: 'xiapi_lvbu_198',
    },
  ],
  199: [
    {
      year: 199,
      month: '三至十一月',
      title: '袁绍灭公孙瓒 · 袁术呕血死 · 张绣降曹 · 孙策取庐江豫章',
      description: '袁绍掘地道攻陷易京灭公孙瓒尽据河北四州；袁术穷途呕血死于寿春；刘备借讨袁术脱离许都重夺徐州；冬张绣用贾诩计降曹，孙策破皖城刘勋并收降豫章华歆。',
      category: 'war',
      locationId: 'yijing',
    },
  ],
  200: [
    {
      year: 200,
      month: '正至五月',
      title: '衣带诏案与白马延津斩颜良文丑',
      description: '董承衣带诏事泄被诛，曹操闪电东征破刘备俘关羽；四月袁绍十万大军攻白马，关羽万众刺颜良报曹公恩后千里寻兄；五月孙策遇许贡门客刺伤卒，十八岁孙权继统江东。',
      category: 'war',
      locationId: 'baimajin',
      campaignId: 'guandu_200',
    },
    {
      year: 200,
      month: '十月',
      title: '官渡决战曹操夜袭焚毁乌巢',
      description: '两军相持官渡百日粮尽之际，许攸奔曹献策，曹操亲率五千精骑夜袭乌巢烧尽袁军万乘粮车，张郃高览降曹，袁绍仅率八百骑渡河北遁。',
      category: 'war',
      locationId: 'wuchao',
      campaignId: 'guandu_200',
    },
  ],
  201: [
    {
      year: 201,
      month: '四至九月',
      title: '仓亭再破袁绍 · 刘备南依刘表屯新野',
      description: '曹操于东郡仓亭再破袁绍军；随后南击汝南刘备，刘备奔荆州襄阳，刘表厚礼待之令屯北境门户新野。',
      category: 'diplomacy',
      locationId: 'xinye',
    },
  ],
  202: [
    {
      year: 202,
      month: '五月',
      title: '袁绍病逝邺城 · 袁谭袁尚争位内战',
      description: '袁绍忧愤发病薨于邺城，审配逢纪矫遗命立少子袁尚，长子袁谭愤屯黎阳；夏侯惇于禁南攻新野，刘备于博望坡设伏火烧夏侯惇营。',
      category: 'politics',
      locationId: 'yecheng',
    },
  ],
  203: [
    {
      year: 203,
      month: '春至秋',
      title: '曹操采郭嘉策北还坐观二袁自斗 · 孙权西征黄祖',
      description: '曹操攻黎阳迫二袁暂时联手，郭嘉献“急之则相持，缓之而后争”之计南还，袁尚袁谭果大打出手，袁谭败奔南皮遣辛毗乞援于曹；江东孙权率水师西讨江夏黄祖。',
      category: 'war',
      locationId: 'nanpi',
    },
  ],
  204: [
    {
      year: 204,
      month: '八月',
      title: '曹操决漳水攻拔河北王都邺城',
      description: '曹操围邺城筑长围引漳水灌城，袁尚自平原回救惨败北奔中山，审配城破正冠北向死节，曹操自领冀州牧；辽东公孙度卒，子公孙康立并析乐浪南境置带方郡。',
      category: 'war',
      locationId: 'yecheng',
    },
  ],
  205: [
    {
      year: 205,
      month: '正月至夏',
      title: '南皮斩袁谭定青州 · 黑山张燕十万降曹',
      description: '曹操冒严寒急攻勃海南皮，亲执桴鼓督虎豹骑斩袁谭平定青州；黑山军统帅张燕率十万众出太行归降，幽州鲜于辅亦率境归附。',
      category: 'war',
      locationId: 'nanpi',
    },
  ],
  206: [
    {
      year: 206,
      month: '正至三月',
      title: '曹操破壶关平并州斩高干',
      description: '曹操越太行山亲围上党壶关三月破之，高干南逃荆州途中被捕斩，并州全境归曹；曹军继凿平虏渠、泉州渠通海运。',
      category: 'war',
      locationId: 'huguan',
    },
  ],
  207: [
    {
      year: 207,
      month: '八至冬',
      title: '白狼山斩蹋顿一统北方 · 三顾茅庐隆中对',
      description: '曹操用田畴向导自卢龙塞奇袭白狼山斩蹋顿平乌桓，公孙康献二袁首级（归途郭嘉病逝于易县）；同年冬刘备三访襄阳隆中，二十七岁的诸葛亮纵论天下大势献《隆中对》。',
      category: 'war',
      locationId: 'bailangshan',
      campaignId: 'bailangshan_207',
    },
  ],
  208: [
    {
      year: 208,
      month: '春至八月',
      title: '孙权破江夏斩黄祖 · 曹操任丞相南下收荆州',
      description: '孙权甘宁凌统攻破江夏夏口斩世仇黄祖；曹操罢三公自为汉丞相挥师南征，八月荆州牧刘表病卒，次子刘琮举州请降。',
      category: 'politics',
      locationId: 'xiangyang',
      campaignId: 'chibi_208',
    },
    {
      year: 208,
      month: '九至十二月',
      title: '当阳长坂血战与赤壁火烧乌林大捷',
      description: '刘备败走当阳长坂退夏口，诸葛亮使柴桑联孙抗曹；冬十二月周瑜黄盖借东南风火烧赤壁乌林曹营，曹操败走华容道，刘备乘势南收荆南四郡。',
      category: 'war',
      locationId: 'chibi',
      campaignId: 'chibi_208',
    },
  ],
  209: [
    {
      year: 209,
      month: '十二月',
      title: '周瑜苦战拔江陵 · 刘备领荆州牧娶孙夫人',
      description: '周瑜与曹仁在江陵浴血攻防逾年，周瑜中箭督战迫使曹仁弃城北撤；刘备尽定长沙、零陵、桂阳、武陵四郡治油江口（改名公安），孙权进妹固好。',
      category: 'war',
      locationId: 'jiangling',
    },
  ],
  210: [
    {
      year: 210,
      month: '冬',
      title: '周瑜卒于巴丘 · 孙权借荆州 · 铜雀台成 · 士燮附吴',
      description: '周瑜筹划入蜀道病逝巴丘（年三十六），鲁肃接掌江东兵权力劝孙权将南郡江陵借予刘备共拒曹操；曹操于邺城筑铜雀台作《让县自明本志令》；交趾士燮归附孙权。',
      category: 'diplomacy',
      locationId: 'gong_an',
    },
  ],
  211: [
    {
      year: 211,
      month: '七至十二月',
      title: '潼关渭南破马超韩遂 · 刘备入川驻葭萌',
      description: '曹操渡蒲坂津筑渭南冰城，用贾诩离间计大破马超韩遂十万关西联军收复长安；冬益州牧刘璋遣法正迎刘备率庞统黄忠入川北驻葭萌关；步骘出刺交州镇番禺。',
      category: 'war',
      locationId: 'tongguan',
      campaignId: 'tongguan_211',
    },
  ],
  212: [
    {
      year: 212,
      month: '十至十二月',
      title: '孙权改秣陵为建业筑濡须坞 · 刘备夺涪城 · 荀彧忧卒',
      description: '孙权迁治秣陵改名建业筑石头城，采吕蒙策夹水筑濡须坞；曹操南征孙权，尚书令荀彧因反对曹操进爵魏公忧薨于寿春；十二月刘备斩杨怀高沛夺涪城与刘璋决裂。',
      category: 'politics',
      locationId: 'jianye',
      campaignId: 'liubei_yizhou_211',
    },
  ],
  213: [
    {
      year: 213,
      month: '春至秋',
      title: '曹操受封魏公 · 濡须口对峙 · 马超败走陇上',
      description: '曹操春攻濡须坞见吴军整肃叹“生子当如孙仲谋”退兵，五月受封魏公加九锡建魏国于邺；马超袭占冀县旋遭杨阜姜叙及夏侯渊击溃南奔张鲁；蜀中庞统攻雒城阵亡。',
      category: 'war',
      locationId: 'ruxukou',
    },
  ],
  214: [
    {
      year: 214,
      month: '五月及冬',
      title: '刘备会师成都平定益州 · 夏侯渊荡平陇右宋建韩遂',
      description: '诸葛亮张飞赵云溯江入川与刘备、马超合围成都，刘璋开城出降，刘备领益州牧；冬夏侯渊攻灭枹罕三十载割据之宋建并大破韩遂，凉州悉平。',
      category: 'war',
      locationId: 'chengdu',
      campaignId: 'liubei_yizhou_211',
    },
  ],
  215: [
    {
      year: 215,
      month: '三至十一月',
      title: '曹操平汉中降张鲁 · 孙刘湘水划界 · 张辽威震逍遥津',
      description: '曹操破阳平关迫降张鲁取汉中；孙权索荆州与刘备剑拔弩张，闻曹取汉中遂以湘水为界平分荆州（江夏长沙桂阳属孙，南郡零陵武陵属刘）；八月孙权十万围合肥，张辽率八百死士冲阵至孙权麾下大破吴军于逍遥津。',
      category: 'war',
      locationId: 'xiaoyaojin',
    },
  ],
  216: [
    {
      year: 216,
      month: '五至七月',
      title: '曹操进爵魏王 · 分南匈奴为五部',
      description: '汉献帝册封曹操为魏王，设天子旌旗；七月南匈奴单于呼厨泉入邺朝见被曹操留驻邺都，命右贤王去卑归监并州匈奴五部。',
      category: 'politics',
      locationId: 'yecheng',
    },
  ],
  217: [
    {
      year: 217,
      month: '春至冬',
      title: '濡须再战孙曹议和 · 鲁肃病逝 · 刘备进兵汉中',
      description: '曹操四十万南击濡须口，甘宁百骑夜劫曹营，孙权遣使请和；江东战略家鲁肃病逝，吕蒙代镇陆口；冬刘备纳法正策北进阳平关开启汉中之战。',
      category: 'war',
      locationId: 'yangpingguan',
      campaignId: 'hanzhong_217',
    },
  ],
  218: [
    {
      year: 218,
      month: '正月至秋',
      title: '吉本耿纪许都起事败亡 · 汉中阳平拉锯苦战',
      description: '太医令吉本、少府耿纪等在许昌讨曹不克被夷族；刘备与夏侯渊、张郃相持于阳平关，诸葛亮自成都调发足食足兵全力增援。',
      category: 'war',
      locationId: 'hanzhong',
      campaignId: 'hanzhong_217',
    },
  ],
  219: [
    {
      year: 219,
      month: '正至七月',
      title: '定军山黄忠斩夏侯渊 · 刘备进位汉中王',
      description: '正月法正指授黄忠自定军山俯冲阵斩曹军主帅夏侯渊；五月曹操亲征无功退兵，刘封孟达取上庸房陵，七月刘备于沔阳设坛自称汉中王。',
      category: 'war',
      locationId: 'dingjunshan',
      campaignId: 'hanzhong_217',
    },
    {
      year: 219,
      month: '八至十二月',
      title: '关羽水淹七军威震华夏 · 吕蒙白衣渡江袭荆州',
      description: '关羽北围襄樊乘汉水暴涨擒于禁斩庞德，震动许洛；十月徐晃正面破围、吕蒙白衣渡江偷袭江陵公安，关羽退走麦城于临沮殉国，吕蒙旋亦病卒。',
      category: 'war',
      locationId: 'fancheng',
      campaignId: 'xiangfan_219',
    },
  ],
  220: [
    {
      year: 220,
      month: '正月及十月',
      title: '曹操逝世与曹丕受禅建曹魏 · 九品中正制创立',
      description: '正月魏王曹操病逝于洛阳（年六十六），世子曹丕嗣位，采陈群议立“九品官人法”，孟达以上庸降魏；十月汉献帝刘协禅位于曹丕，改元黄初，东汉灭亡、曹魏正式建立。',
      category: 'politics',
      locationId: 'luoyang',
    },
  ],
  221: [
    {
      year: 221,
      month: '四至七月',
      title: '刘备成都称帝建蜀汉 · 举兵东征伐吴（张飞遇害）',
      description: '刘备于成都武担山之南即皇帝位，国号汉（史称蜀汉），改元章武；七月亲统大军伐孙权复荆州之仇，车骑将军张飞发阆中前夕为帐下范强、张达刺杀；孙权迁治鄂县改名武昌并向曹魏称臣受封吴王。',
      category: 'politics',
      locationId: 'chengdu',
      campaignId: 'yiling_221',
    },
  ],
  222: [
    {
      year: 222,
      month: '闰六月至十月',
      title: '陆逊夷陵火烧连营大破蜀军 · 孙权建元黄武抗魏',
      description: '陆逊于夷陵猇亭坚守半年后乘暑热顺风火攻连破蜀军四十余营，刘备败退永安白帝城；十月孙权拒遣质子、独立建元“黄武”，击退曹丕曹休曹真三路伐吴大军。',
      category: 'war',
      locationId: 'yiling',
      campaignId: 'yiling_221',
    },
  ],
  223: [
    {
      year: 223,
      month: '四至十一月',
      title: '白帝城托孤诸葛亮 · 邓芝使吴重修孙刘盟好',
      description: '四月昭烈帝刘备崩于永安宫，临终嘱诸葛亮“君才十倍曹丕，必能安国，终定大事”；五月后主刘禅即位封诸葛亮武乡侯领益州牧，南中雍闿孟获叛乱；冬邓芝出使武昌与孙权恢复蜀吴同盟。',
      category: 'diplomacy',
      locationId: 'yong_an',
    },
  ],
  224: [
    {
      year: 224,
      month: '八月',
      title: '曹丕初征广陵临江望叹而还',
      description: '魏文帝曹丕统舟师十余万自谯循涡入淮至广陵，徐盛植木衣苇作百里假城疑兵，适江水盛涨，曹丕叹“魏虽有武骑千群，无所用之”引还。',
      category: 'war',
      locationId: 'guangling',
    },
  ],
  225: [
    {
      year: 225,
      month: '三至秋',
      title: '诸葛亮五月渡泸七擒孟获平定南中',
      description: '诸葛亮率马忠、李恢三路南征，采马谡“攻心为上”方略七擒七纵孟获，南中四郡心服平定，移劲卒组“无当飞军”充实北伐实力。',
      category: 'war',
      locationId: 'jianning',
      campaignId: 'nanzhong_225',
    },
  ],
  226: [
    {
      year: 226,
      month: '五月及冬',
      title: '魏文帝曹丕崩曹叡即位 · 士燮逝世交州直属孙吴',
      description: '魏文帝曹丕病崩（年四十），太子曹叡即位（魏明帝）命曹真、陈群、司马懿辅政；统治交趾四十年的九旬士燮病逝，吴将吕岱讨平士徽兄弟，孙氏直接控扼南海与交趾全境。',
      category: 'politics',
      locationId: 'longbian',
    },
  ],
  227: [
    {
      year: 227,
      month: '三月及十二月',
      title: '诸葛亮呈《出师表》屯汉中 · 孟达上庸反魏',
      description: '诸葛亮上千古名篇《前出师表》北驻汉中沔阳筹备北伐；十二月新城太守孟达于上庸举兵反魏归蜀，司马懿自宛城不待奏报昼夜急驰讨之。',
      category: 'politics',
      locationId: 'hanzhong',
    },
  ],
  228: [
    {
      year: 228,
      month: '正至八月',
      title: '司马懿斩孟达 · 诸葛亮一出祁山失街亭 · 石亭大捷',
      description: '正月司马懿八日兵临上庸斩孟达；春诸葛亮一出祁山，天水南安安定三郡应蜀（收降姜维），马谡违命败于街亭；八月鄱阳太守周鲂诈降诱魏大司马曹休深入皖城石亭，陆逊朱桓全琮合击大破魏军；冬诸葛亮再出散关围陈仓郝昭。',
      category: 'war',
      locationId: 'jieting',
      campaignId: 'zhuge_beifa_228',
    },
  ],
  229: [
    {
      year: 229,
      month: '四至九月',
      title: '孙权正式称帝迁都建业 · 蜀汉攻克武都阴平',
      description: '春诸葛亮三伐遣陈式攻取武都、阴平二郡；四月孙权于武昌即皇帝位建立东吴（改元黄龙），蜀汉遣卫尉陈震赴吴贺帝号并约中分天下，九月孙权迁都建业。',
      category: 'politics',
      locationId: 'jianye',
      campaignId: 'zhuge_beifa_228',
    },
  ],
  230: [
    {
      year: 230,
      month: '二月及秋',
      title: '卫温诸葛直万人远航夷洲 · 曹真子午道伐蜀遇雨还',
      description: '孙权遣将军卫温、诸葛直率甲士万人浮海求夷洲（今台湾），载夷洲数千人还，创大陆政权经略台湾最早信史；秋曹真、司马懿三路伐汉中，值三十日霖雨栈道断绝而撤。',
      category: 'war',
      locationId: 'yizhou_island',
    },
  ],
  231: [
    {
      year: 231,
      month: '二至六月',
      title: '诸葛亮四出祁山卤城大捷与木门道射杀张郃',
      description: '曹真病卒，司马懿始统关陇魏军。诸葛亮以木牛运粮四出祁山，于卤城大破司马懿获甲首三千；六月因李严诈称粮尽退军，于木门道设伏万弩射杀追击之魏车骑将军张郃。',
      category: 'war',
      locationId: 'qishan',
      campaignId: 'zhuge_beifa_228',
    },
  ],
  232: [
    {
      year: 232,
      month: '春至秋',
      title: '诸葛亮于黄沙劝农练兵造流马 · 孙权通使辽东公孙渊',
      description: '诸葛亮休士劝农于汉中黄沙督造流马、演练八阵图；孙权不听虞翻等谏，遣太常张弥、执金吾许晏浮海封辽东公孙渊为燕王。',
      category: 'diplomacy',
      locationId: 'xiangping',
    },
  ],
  233: [
    {
      year: 233,
      month: '春至冬',
      title: '公孙渊斩吴使献首于魏 · 庲降都督马忠平南夷刘胄',
      description: '公孙渊畏曹魏陆路讨伐，诱斩东吴使臣张弥许晏送首洛阳，孙权大怒欲亲征辽东为群臣泣谏乃止；蜀汉马忠张嶷讨平南中叛帅刘胄。',
      category: 'diplomacy',
      locationId: 'xiangping',
    },
  ],
  234: [
    {
      year: 234,
      month: '二至八月',
      title: '秋风五丈原诸葛亮星陨 · 孙权五路响应攻合肥新城',
      description: '诸葛亮统十万大军五伐驻渭南五丈原屯田，孙权率十万攻合肥新城策应（为满宠魏叡所却）；八月诸葛亮病逝五丈原（年五十四），姜维杨仪整旗退军惊走司马懿，旋诛争权之魏延。',
      category: 'person',
      locationId: 'wuzhangyuan',
      campaignId: 'zhuge_beifa_228',
    },
  ],
  235: [
    {
      year: 235,
      month: '春至夏',
      title: '蒋琬接掌蜀汉国政 · 曹魏刺杀鲜卑霸主轲比能',
      description: '蒋琬继诸葛亮为尚书令、大将军镇抚蜀汉，朝野晏然；魏幽州刺史王雄遣勇士韩龙刺死控弦十万之鲜卑大人轲比能，北疆大安。',
      category: 'politics',
      locationId: 'chengdu',
    },
  ],
  236: [
    {
      year: 236,
      title: '张嶷抚定武都氏王符健 · 东吴铸大钱',
      description: '蜀汉抚戎将军张嶷恩威并施招纳武都氐王符健率户归附；孙权于江东铸一当五百大钱。',
      category: 'politics',
      locationId: 'wudu',
    },
  ],
  237: [
    {
      year: 237,
      month: '七月',
      title: '辽东公孙渊败毌丘俭自立燕王改元绍汉',
      description: '幽州刺史毌丘俭讨辽东遇辽水暴涨退军，公孙渊遂于襄平自立为燕王、建元绍汉，诱鲜卑扰曹魏北边。',
      category: 'war',
      locationId: 'xiangping',
    },
  ],
  238: [
    {
      year: 238,
      month: '六至八月',
      title: '司马懿千里奔袭百日平定辽东公孙渊',
      description: '太尉司马懿统牛金、胡遵四万步骑孤军远征，声东击西越辽水直扑襄平，顶三十日大雨围城破敌斩公孙渊父子，辽东四郡及海路收复之乐浪、带方重归中原版图。',
      category: 'war',
      locationId: 'xiangping',
    },
  ],
  239: [
    {
      year: 239,
      month: '正月',
      title: '魏明帝曹叡崩逝 · 曹爽司马懿受遗诏辅齐王曹芳',
      description: '三十六岁的魏明帝曹叡病笃，自辽东急召司马懿入京，与大将军曹爽同受遗诏辅佐八岁养子齐王曹芳；同年倭女王卑弥呼遣难升米使带方朝献曹魏。',
      category: 'politics',
      locationId: 'luoyang',
    },
  ],
  240: [
    {
      year: 240,
      title: '张嶷越嶲平叛兴盐铁 · 姜维初出陇西拒郭淮',
      description: '张嶷出任越嶲太守历三年绥服诸夷、重通定笮盐铁；姜维出陇西与郭淮交锋。',
      category: 'politics',
      locationId: 'yuexi',
    },
  ],
  241: [
    {
      year: 241,
      month: '四至五月',
      title: '东吴四路北伐芍陂樊城 · 邓艾兴淮南大屯田',
      description: '东吴全琮攻芍陂、朱然围樊城、诸葛瑾取柤中，司马懿率军疾救樊城击退朱然；同年采尚书郎邓艾《济河论》开广淮阳百尺二渠，淮南积粟三千万斛为灭吴张本。',
      category: 'war',
      locationId: 'shouchun',
    },
  ],
  242: [
    {
      year: 242,
      month: '正月',
      title: '东吴二宫之争发端 · 蒋琬移屯涪县',
      description: '孙权立孙和为太子，复宠鲁王孙霸礼秩略等，朝臣全琮步骘与陆逊诸葛恪分裂倾轧（二宫之争）；蜀汉大司马蒋琬自汉中移驻涪县。',
      category: 'politics',
      locationId: 'jianye',
    },
  ],
  243: [
    {
      year: 243,
      month: '冬',
      title: '费祎迁大将军录尚书事 · 司马懿转太傅实权被夺',
      description: '蒋琬固疾让权于费祎、姜维；洛阳曹爽重用何晏、邓飏、丁谧尊司马懿为无实权太傅，“正始之音”玄学盛行。',
      category: 'politics',
      locationId: 'luoyang',
    },
  ],
  244: [
    {
      year: 244,
      month: '三至八月',
      title: '兴势之战王平费祎大挫曹爽 · 毌丘俭初破高句丽',
      description: '曹爽夏侯玄发六七万众入骆谷伐蜀，蜀汉镇北大将军王平据兴势山死拒，费祎自成都驰援三路反击，曹爽狼狈逃还威望扫地；秋毌丘俭出玄菟沸流水大破高句丽东川王，攻陷丸都城。',
      category: 'war',
      locationId: 'hanzhong',
    },
  ],
  245: [
    {
      year: 245,
      month: '春至冬',
      title: '东吴丞相陆逊愤卒 · 毌丘俭再征丸都刻石纪功',
      description: '陆逊因上疏谏止二宫之争遭孙权累遣中使责让，愤恚病卒（年六十三）；毌丘俭遣王颀追高句丽王过沃沮千余里至肃慎南界刻石而还；冬蜀汉名相蒋琬病逝。',
      category: 'person',
      locationId: 'wandu',
    },
  ],
  246: [
    {
      year: 246,
      month: '秋',
      title: '蜀汉大赦孟光责费祎 · 董允逝世黄皓渐起',
      description: '蜀汉侍中董允刚正匡主使宦官黄皓畏不敢动，是岁蒋琬与董允相继辞世，陈祗代侍中与黄皓表里，蜀政始萌隐忧。',
      category: 'politics',
      locationId: 'chengdu',
    },
  ],
  247: [
    {
      year: 247,
      month: '五月',
      title: '司马懿装病退居避曹爽 · 姜维出陇西迎羌帅迷当',
      description: '司马懿称风疾笃重退居不出，李胜来探时故意滴粥错语麻痹曹爽；凉州汶山诸羌叛魏，卫将军姜维出陇西接应迷当等部迁居蜀境。',
      category: 'politics',
      locationId: 'luoyang',
    },
  ],
  248: [
    {
      year: 248,
      month: '五月',
      title: '费祎出驻汉中节制姜维 · 交州陆胤平九真夷贼',
      description: '大将军费祎出屯汉中，裁抑姜维每次北伐兵力不过万人（“吾等不如丞相亦已远矣”）；东吴交州刺史陆胤恩信招纳交趾九真五万余家。',
      category: 'politics',
      locationId: 'hanzhong',
    },
  ],
  249: [
    {
      year: 249,
      month: '正月及秋',
      title: '高平陵之变司马懿夺权诛曹爽 · 姜维曲城战郭淮陈泰',
      description: '正月初六曹爽兄弟奉魏帝曹芳出洛阳谒明帝高平陵，司马懿闪电起事占武库、闭城门矫太后诏免曹爽，曹爽弃桓范下策投降被诛夷三族，曹魏军政自此归司马氏；秋姜维北伐筑曲城受阻于陈泰邓艾。',
      category: 'politics',
      locationId: 'gaopingling',
    },
  ],
  250: [
    {
      year: 250,
      month: '八月及冬',
      title: '孙权废孙和赐死孙霸立幼子孙亮 · 王昶袭江陵',
      description: '孙权以雷霆手段终结二宫之争，废太子孙和、赐鲁王孙霸死、诛党附大臣，立八岁幼子孙亮为太子；冬魏将王昶攻拔江陵外围。',
      category: 'politics',
      locationId: 'jianye',
    },
  ],
  251: [
    {
      year: 251,
      month: '四至八月',
      title: '淮南一叛：司马懿袭平太尉王凌旋病逝洛阳',
      description: '太尉王凌在寿春密谋废曹芳立年长多才之楚王曹彪，司马懿率中军乘水道九日突抵百尺迫降王凌（王凌饮药自尽）；八月司马懿病逝（年七十三），长子抚军大将军司马师执政。',
      category: 'war',
      locationId: 'shouchun',
    },
  ],
  252: [
    {
      year: 252,
      month: '四月及十二月',
      title: '吴大帝孙权崩逝 · 丁奉雪中短兵获东兴大捷',
      description: '四月七十一岁的孙权驾崩建业，少主孙亮即位，太傅诸葛恪辅政；十二月魏胡遵诸葛诞七万攻东兴堤，老将丁奉率三千轻兵冒雪卸甲奋短刀突入魏营斩首数万。',
      category: 'war',
      locationId: 'dongxing',
      campaignId: 'huainan_dongxing_252',
    },
  ],
  253: [
    {
      year: 253,
      month: '正至十月',
      title: '费祎遇刺亡 · 诸葛恪围合肥新城惨败被孙峻诛杀',
      description: '元旦岁首蜀汉大将军费祎于汉中寿宴被魏降人郭修刺杀，姜维始握全军；诸葛恪恃东兴之胜发二十万围合肥新城，守将张特死守三月致吴军疫病大溃，十月孙峻设伏酒宴诛杀诸葛恪专吴政。',
      category: 'politics',
      locationId: 'hefei',
      campaignId: 'huainan_dongxing_252',
    },
  ],
  254: [
    {
      year: 254,
      month: '九月',
      title: '司马师废齐王曹芳立高贵乡公曹髦 · 姜维拔狄道河关',
      description: '司马师诛李丰、夏侯玄、张缉，废魏帝曹芳为齐王，迎立十四岁才气英发之高贵乡公曹髦；姜维出陇西攻克狄道、河关（老将张嶷力战斩徐质同归于尽）。',
      category: 'politics',
      locationId: 'luoyang',
    },
  ],
  255: [
    {
      year: 255,
      month: '正月及八月',
      title: '淮南二叛毌丘俭文钦败亡 · 司马师卒昭继 · 姜维洮西大捷',
      description: '毌丘俭、文钦于寿春讨司马师，文鸯单骑惊营致司马师目瘤崩裂病卒于许昌，弟司马昭接掌大将军；八月姜维于狄道洮西大破雍州刺史王经斩首数万，陈泰邓艾星夜解狄道之围。',
      category: 'war',
      locationId: 'didao',
      campaignId: 'huainan_dongxing_252',
    },
  ],
  256: [
    {
      year: 256,
      month: '七月及九月',
      title: '邓艾段谷大败姜维 · 东吴孙峻卒从弟孙綝专权',
      description: '姜维与镇西大将军胡济期会不至，于天水段谷遭邓艾阻击惨败，自请贬为后将军；东吴权臣孙峻暴死，堂弟孙綝继掌大权诛杀滕胤、吕据。',
      category: 'war',
      locationId: 'jixian',
    },
  ],
  257: [
    {
      year: 257,
      month: '五月',
      title: '淮南三叛：诸葛诞据寿春抗司马昭二十六万大军',
      description: '征东大将军诸葛诞杀扬州刺史乐綝，敛淮南十几万众并迎东吴文钦全怿三万援军坚守寿春；司马昭奉魏帝曹髦督二十六万大军筑重围困之，姜维出秦川骆谷牵制长城邓艾司马望。',
      category: 'war',
      locationId: 'shouchun',
      campaignId: 'huainan_dongxing_252',
    },
  ],
  258: [
    {
      year: 258,
      month: '二月及九至十二月',
      title: '寿春陷落诸葛诞殉节 · 吴景帝孙休即位丁奉智诛孙綝',
      description: '二月司马昭攻破寿春，诸葛诞及麾下数百死士慷慨就义；九月东吴权臣孙綝废孙亮为会稽王、迎立琅邪王孙休（吴景帝），十二月孙休联老将丁奉、张布于腊会擒斩孙綝；同年姜维改汉中实兵据险法为“敛兵聚谷”。',
      category: 'politics',
      locationId: 'shouchun',
      campaignId: 'huainan_dongxing_252',
    },
  ],
  259: [
    {
      year: 259,
      month: '春',
      title: '曹魏分荆州置二都督筹备南略 · 王平之后汉中防务改制',
      description: '司马昭分置都督襄阳与新野诸军事经略荆襄；蜀汉因黄皓弄权朝政渐浊，诸葛瞻董厥共掌尚书事。',
      category: 'politics',
      locationId: 'xiangyang',
    },
  ],
  260: [
    {
      year: 260,
      month: '五月',
      title: '高贵乡公曹髦拔剑讨司马昭遇弑南阙',
      description: '魏帝曹髦愤叹“司马昭之心，路人所知也”，亲率僮仆数百拔剑自云龙门讨司马昭，中护军贾充指使成济抽戈刺弑曹髦于车下；司马昭诛成济顶罪，立燕王宇之子陈留王曹奂（魏元帝）。',
      category: 'politics',
      locationId: 'luoyang',
    },
  ],
  261: [
    {
      year: 261,
      title: '鲜卑拓跋力微遣子沙漠汗入魏为质 · 蜀追谥关张庞马黄',
      description: '塞北鲜卑拓跋部大人力微遣世子沙漠汗入洛阳朝贡通好；蜀后主追谥关羽壮缪侯、张飞桓侯、马超威侯、庞统靖侯、黄忠刚侯。',
      category: 'diplomacy',
      locationId: 'luoyang',
    },
  ],
  262: [
    {
      year: 262,
      month: '十月',
      title: '姜维侯和败于邓艾退屯沓中 · 司马昭定计伐蜀',
      description: '姜维出侯和为邓艾所破，因痛恨黄皓专权欲诛之未果，惧祸不敢还成都而屯田陇右沓中；冬司马昭力排众议与钟会定三路伐蜀方略。',
      category: 'war',
      locationId: 'didao',
    },
  ],
  263: [
    {
      year: 263,
      month: '八至十一月',
      title: '钟会扣剑阁 · 邓艾偷渡阴平灭蜀汉 · 交趾吕兴叛吴',
      description: '司马昭发十八万大军伐蜀，姜维巧脱桥头据剑阁挡住钟会十余万主力；邓艾自阴平裹毡滚崖奇袭江油、于绵竹斩诸葛瞻父子兵临成都，十一月后主刘禅出降，蜀汉亡；同年交趾郡吏吕兴杀太守孙谞归附曹魏。',
      category: 'war',
      locationId: 'jiange',
      campaignId: 'wei_conquers_shu_263',
    },
  ],
  264: [
    {
      year: 264,
      month: '正至七月',
      title: '成都兵变钟会姜维邓艾俱亡 · 罗宪死守永安 · 孙皓即位',
      description: '正月钟会受姜维策动诬陷收捕邓艾并在成都谋反，姜维欲借机复汉，魏兵哗变杀钟会、姜维，卫瓘复袭杀邓艾父子；巴东太守罗宪以二千孤军抗击东吴陆抗三万围攻半年保住三峡门户；司马昭进爵晋王，东吴景帝孙休崩，群臣迎立乌程侯孙皓。',
      category: 'politics',
      locationId: 'chengdu',
    },
  ],
  265: [
    {
      year: 265,
      month: '八月及十二月',
      title: '晋王司马昭卒 · 司马炎受魏禅称帝建立西晋',
      description: '八月晋王司马昭病逝，世子司马炎嗣位；十二月丙寅，魏元帝曹奂禅让帝位于司马炎，国号晋（史称西晋），改元泰始，大封宗室二十七王。',
      category: 'politics',
      locationId: 'luoyang',
    },
  ],
  266: [
    {
      year: 266,
      month: '十月',
      title: '孙皓一度迁都武昌旋还建业 · 倭国遣使朝晋',
      description: '吴主孙皓强迁都武昌苦役荆扬百姓，右丞相陆凯切谏，次年复还建业大起昭明宫；倭女王台与遣使重译朝贡西晋。',
      category: 'politics',
      locationId: 'jianye',
    },
  ],
  267: [
    {
      year: 267,
      title: '西晋立皇太子司马衷并颁泰始律令',
      description: '晋武帝不听卫瓘等微讽立暗弱嫡长子司马衷为皇太子；贾充、杜预等修成《泰始律》二千九百余条颁行天下。',
      category: 'politics',
      locationId: 'luoyang',
    },
  ],
  268: [
    {
      year: 268,
      month: '十月',
      title: '东吴施绩丁奉攻江夏合淝无功 · 交趾晋吴激战',
      description: '孙皓遣丁奉、诸葛靓攻合肥，万彧攻襄阳皆为晋军击退；东吴刘俊等讨交趾晋军杨稷毛炅大败阵亡。',
      category: 'war',
      locationId: 'hefei',
    },
  ],
  269: [
    {
      year: 269,
      month: '二月',
      title: '羊祜出镇襄阳怀柔吴境 · 陆凯临终直谏孙皓',
      description: '晋武帝决计灭吴，拜尚书左仆射羊祜都督荆州诸军事镇襄阳，开垦军田八百顷、轻戍怀远；东吴左丞相陆凯病卒前上二十事痛陈孙皓弊政。',
      category: 'politics',
      locationId: 'xiangyang',
    },
  ],
  270: [
    {
      year: 270,
      month: '六月',
      title: '秃发树机能万斛堆大败晋军掀河西鲜卑大起义',
      description: '河西鲜卑首领秃发树机能起兵反晋，于万斛堆击杀秦州刺史胡烈，继破凉州刺史苏愉于金山，陇右河西震动，牵制西晋灭吴步伐近十年。',
      category: 'war',
      locationId: 'guzang',
    },
  ],
  271: [
    {
      year: 271,
      month: '春至夏',
      title: '孙皓西游华里败还 · 陶璜奇兵收复交趾三郡',
      description: '孙皓率大军携后宫数千车乘冒大雪西上华里欲袭洛阳，士卒怨叛乃还；苍梧太守陶璜自海道凿渠夜袭董元，浴血攻克龙编擒晋将杨稷毛炅，交趾九真日南复归东吴。',
      category: 'war',
      locationId: 'longbian',
    },
  ],
  272: [
    {
      year: 272,
      month: '八至十二月',
      title: '西陵之战：东吴名将陆抗破步阐退羊祜大军',
      description: '东吴西陵督步阐疑惧孙皓举城降晋，大司马陆抗疾筑严围内困步阐、外御羊祜五万援军，设计诱破晋荆州刺史杨肇，克西陵诛步阐，其后与羊祜保境息民演“羊陆之交”佳话。',
      category: 'war',
      locationId: 'yiling',
    },
  ],
  273: [
    {
      year: 273,
      month: '春',
      title: '王濬迁益州刺史于蜀中大造连舫楼船',
      description: '羊祜密表荐巴郡太守王濬监益州诸军事，于成都岷江大造方百二十步、受二千余人、上可驰马往来之巨型连舫战舰，顺流木柿蔽江而下震骇东吴建平太守吾彦。',
      category: 'politics',
      locationId: 'chengdu',
    },
  ],
  274: [
    {
      year: 274,
      month: '秋',
      title: '东吴最后的军事柱石陆抗病逝',
      description: '大司马、荆州牧陆抗病笃上疏力请孙皓重防西陵建平、勿信巫祝酷刑，旋卒（年四十九），东吴长江上游防线自此失魂。',
      category: 'person',
      locationId: 'jiangling',
    },
  ],
  275: [
    {
      year: 275,
      title: '孙皓迷信天册瑞应苛政愈烈 · 晋军屡战河西',
      description: '吴郡掘地得银尺，孙皓大赦改元天册，诛杀忠谏大臣贺邵、韦昭等，江南民心沸怨。',
      category: 'politics',
      locationId: 'jianye',
    },
  ],
  276: [
    {
      year: 276,
      month: '十月',
      title: '羊祜上《请伐吴疏》 · 孙皓封禅国山立天玺碑',
      description: '羊祜进爵南城侯（固辞），上疏痛陈“孙皓暴虐过刘禅，吴人困苦甚巴蜀，若孙皓死更立令主则难图”，唯贾充荀勖以凉州未平力阻；孙皓遣兼司徒董朝封禅阳羡国山。',
      category: 'politics',
      locationId: 'xiangyang',
    },
  ],
  277: [
    {
      year: 277,
      month: '秋至冬',
      title: '文鸯都督凉秦雍讨破树机能 · 吴将夏祥扰江夏',
      description: '西晋假节遣名将文俶（文鸯）督凉、秦、雍诸军进击秃发树机能，降胡二十万口，名震天下。',
      category: 'war',
      locationId: 'anding',
    },
  ],
  278: [
    {
      year: 278,
      month: '六月及十一月',
      title: '杜预羊祜王濬联请伐吴 · 羊祜临终举杜预自代',
      description: '十一月羊祜病重还洛阳，举荐尚书杜预继镇襄阳而薨（年五十八），南州百姓罢市巷哭、吴守边将士亦为之泣下，襄阳岘山立“堕泪碑”。',
      category: 'person',
      locationId: 'xiangyang',
    },
  ],
  279: [
    {
      year: 279,
      month: '正至十一月',
      title: '马隆奇阵收复凉州 · 西晋二十万六路大举伐吴',
      description: '秃发树机能陷凉州姑臧，武威太守马隆募勇士三千五百人以扁箱车与隘道布磁石吸铁甲奇计转战千里斩树机能收复河西；十一月晋武帝采杜预王濬张华力请，发兵二十余万分六路全面伐吴！',
      category: 'war',
      locationId: 'guzang',
      campaignId: 'jin_conquers_wu_280',
    },
  ],
  280: [
    {
      year: 280,
      month: '二月',
      title: '王濬巨炬熔断横江铁锁 · 杜预势如破竹定荆湘',
      description: '王濬巴蜀楼船水师以大筏拔铁锥、麻油巨炬烧断西陵铁锁，旬月连克夷陵、乐乡、江陵、武昌；杜预高呼“势如破竹”席卷湘交广诸郡。',
      category: 'war',
      locationId: 'yiling',
      campaignId: 'jin_conquers_wu_280',
    },
    {
      year: 280,
      month: '三月壬申',
      title: '张悌板桥殉国 · 王濬楼船入石头城孙皓降晋天下一统',
      description: '吴丞相张悌渡江力战死于板桥；三月十五日王濬八万舟师扬帆直指建业石头城，孙皓自缚请降，东吴四州四十三郡五十二万三千户尽入西晋，百年三国乱世终归大一统！',
      category: 'politics',
      locationId: 'jianye',
      campaignId: 'jin_conquers_wu_280',
    },
  ],
};

// ============================================================================
// 预计算 180–280 全部 101 年标准节点归属矩阵（O(1) 毫秒级查询）
// ============================================================================
const PRECOMPUTED_CANONICAL_OWNERS: Record<number, Record<string, string>> = (() => {
  const result: Record<number, Record<string, string>> = {};
  const running: Record<string, string> = {};

  for (let y = MIN_YEAR; y <= MAX_YEAR; y++) {
    const actions = YEARLY_DELTAS[y];
    if (actions) {
      for (const act of actions) {
        if (act.kind === 'set') {
          for (const id of act.ids) {
            running[id] = act.factionId;
          }
        } else {
          for (const id of Object.keys(running)) {
            if (running[id] === act.fromFactionId) {
              running[id] = act.toFactionId;
            }
          }
        }
      }
    }
    result[y] = { ...running };
  }
  return result;
})();

function getEraDefaultFaction(year: number): string {
  if (year < 220) return 'han';
  if (year < 265) return 'wei';
  return 'jin';
}

function resolveDynamicFactionNaming(
  factionId: string,
  year: number,
  defaultName: string,
  defaultBanner: string,
): { currentName: string; currentBanner: string } {
  if (factionId === 'liuzhang') {
    return year < 194
      ? { currentName: '刘焉', currentBanner: '焉' }
      : { currentName: '刘璋', currentBanner: '璋' };
  }
  if (factionId === 'sun') {
    if (year <= 191) return { currentName: '孙坚', currentBanner: '孙' };
    if (year <= 199) return { currentName: '孙策', currentBanner: '孙' };
    if (year <= 221) return { currentName: '孙权', currentBanner: '孙' };
    return { currentName: '吴王·孙权', currentBanner: '孙' };
  }
  if (factionId === 'mateng') {
    return year <= 210
      ? { currentName: '马腾', currentBanner: '马' }
      : { currentName: '马超', currentBanner: '马' };
  }
  if (factionId === 'gongsundu') {
    if (year >= 237) return { currentName: '燕国·公孙渊', currentBanner: '燕' };
    if (year >= 228) return { currentName: '辽东·公孙渊', currentBanner: '公' };
    if (year >= 220) return { currentName: '辽东·公孙恭', currentBanner: '公' };
    if (year >= 204) return { currentName: '辽东·公孙康', currentBanner: '公' };
    return { currentName: '辽东·公孙度', currentBanner: '公' };
  }
  if (factionId === 'huainan_rebel') {
    if (year <= 252) return { currentName: '淮南·王凌', currentBanner: '叛' };
    if (year <= 256) return { currentName: '淮南·毌丘俭', currentBanner: '叛' };
    return { currentName: '淮南·诸葛诞', currentBanner: '叛' };
  }
  if (factionId === 'xianbei' && year >= 270 && year <= 279) {
    return { currentName: '河西鲜卑·秃发树机能', currentBanner: '鲜' };
  }
  return { currentName: defaultName, currentBanner: defaultBanner };
}

function resolveCompleteOwnersForYear(
  year: number,
  locations: FallbackLocMeta[],
): Record<string, string> {
  const base = PRECOMPUTED_CANONICAL_OWNERS[year] ?? PRECOMPUTED_CANONICAL_OWNERS[MIN_YEAR];
  const owners: Record<string, string> = {};

  // 第一轮：直接命中标准差分表
  for (const loc of locations) {
    const direct = base[loc.id];
    if (direct && FACTION_MAP[direct]) {
      owners[loc.id] = direct;
    }
  }

  // 统计各州当前占主导地位的势力，用于未知扩展节点兜底
  const provinceCounts = new Map<ProvinceId, Map<string, number>>();
  for (const loc of locations) {
    const owner = owners[loc.id];
    if (!owner) continue;
    let map = provinceCounts.get(loc.province);
    if (!map) {
      map = new Map<string, number>();
      provinceCounts.set(loc.province, map);
    }
    map.set(owner, (map.get(owner) ?? 0) + (loc.isTerritorySeed ? 3 : 1));
  }

  const dominantByProvince = new Map<ProvinceId, string>();
  for (const [prov, counts] of provinceCounts.entries()) {
    let bestFaction = getEraDefaultFaction(year);
    let bestScore = -1;
    for (const [fid, score] of counts.entries()) {
      if (score > bestScore) {
        bestScore = score;
        bestFaction = fid;
      }
    }
    dominantByProvince.set(prov, bestFaction);
  }

  // 第二轮安全兜底：parentCityId -> 同州主导势力 -> 时代默认正朔，确保 0 无主节点
  const fallbackDefault = getEraDefaultFaction(year);
  for (const loc of locations) {
    if (owners[loc.id]) continue;
    if (loc.parentCityId && owners[loc.parentCityId]) {
      owners[loc.id] = owners[loc.parentCityId];
    } else if (loc.parentCityId && base[loc.parentCityId] && FACTION_MAP[base[loc.parentCityId]]) {
      owners[loc.id] = base[loc.parentCityId];
    } else {
      owners[loc.id] = dominantByProvince.get(loc.province) ?? fallbackDefault;
    }
  }

  return owners;
}

// Memoization 缓存池：无参缓存 + 按 locations 数组引用 WeakMap 缓存
const defaultYearCache = new Map<number, YearWorldState>();
const locationsYearCache = new WeakMap<LocationNode[], Map<number, YearWorldState>>();
const defaultHistoryCache = new Map<string, OwnershipSpan[]>();
const locationsHistoryCache = new WeakMap<LocationNode[], Map<string, OwnershipSpan[]>>();

export function getYearState(year: number, locations?: LocationNode[]): YearWorldState {
  const clampedYear = Math.max(MIN_YEAR, Math.min(MAX_YEAR, Math.round(year)));
  const hasCustomLocations = Boolean(locations && locations.length > 0);

  if (hasCustomLocations && locations) {
    let subCache = locationsYearCache.get(locations);
    if (!subCache) {
      subCache = new Map<number, YearWorldState>();
      locationsYearCache.set(locations, subCache);
    }
    const cached = subCache.get(clampedYear);
    if (cached) return cached;

    const computed = buildYearWorldState(clampedYear, locations);
    subCache.set(clampedYear, computed);
    return computed;
  }

  const cachedDefault = defaultYearCache.get(clampedYear);
  if (cachedDefault) return cachedDefault;

  const computedDefault = buildYearWorldState(clampedYear, CANONICAL_LOC_META);
  defaultYearCache.set(clampedYear, computedDefault);
  return computedDefault;
}

function buildYearWorldState(year: number, locs: FallbackLocMeta[]): YearWorldState {
  const locationOwners = resolveCompleteOwnersForYear(year, locs);

  const locById = new Map<string, FallbackLocMeta>();
  let totalTerritorySeeds = 0;
  for (const loc of locs) {
    locById.set(loc.id, loc);
    if (loc.isTerritorySeed) totalTerritorySeeds++;
  }
  const denominator = totalTerritorySeeds > 0 ? totalTerritorySeeds : Math.max(1, locs.length);

  // 聚合当前活跃势力数据
  const bucketMap = new Map<
    string,
    { locationIds: string[]; seedCount: number; provinces: Set<ProvinceId> }
  >();

  for (const loc of locs) {
    const fid = locationOwners[loc.id];
    let bucket = bucketMap.get(fid);
    if (!bucket) {
      bucket = { locationIds: [], seedCount: 0, provinces: new Set<ProvinceId>() };
      bucketMap.set(fid, bucket);
    }
    bucket.locationIds.push(loc.id);
    if (loc.isTerritorySeed) bucket.seedCount++;
    bucket.provinces.add(loc.province);
  }

  const activeFactions: ActiveFactionStat[] = [];
  for (const [fid, bucket] of bucketMap.entries()) {
    const faction = FACTION_MAP[fid];
    if (!faction) continue;

    const rulerSpan =
      faction.rulers.find((r) => year >= r.from && year <= r.to) ??
      faction.rulers[faction.rulers.length - 1];

    // 优先选择当前年份配置且仍在己方控制下的治所，否则取己方重要领地首城
    const matchedCapitalSpan = faction.capitals.find(
      (c) => year >= c.from && year <= c.to && locationOwners[c.locationId] === fid,
    ) ?? faction.capitals.find((c) => year >= c.from && year <= c.to);

    const fallbackSeedId =
      bucket.locationIds.find((id) => locById.get(id)?.isTerritorySeed) ?? bucket.locationIds[0];
    const capitalId =
      matchedCapitalSpan && locationOwners[matchedCapitalSpan.locationId] === fid
        ? matchedCapitalSpan.locationId
        : fallbackSeedId;

    const capitalName = capitalId ? locById.get(capitalId)?.name : undefined;
    const territoryCount = bucket.seedCount > 0 ? bucket.seedCount : bucket.locationIds.length;
    const sharePercent = Math.round((territoryCount / denominator) * 1000) / 10;

    const { currentName, currentBanner } = resolveDynamicFactionNaming(
      fid,
      year,
      faction.name,
      faction.bannerChar,
    );

    activeFactions.push({
      faction,
      currentName,
      currentBanner,
      ruler: rulerSpan?.ruler ?? faction.name,
      rulerTitle: rulerSpan?.title,
      capitalId,
      capitalName,
      territoryCount,
      totalLocationsCount: bucket.locationIds.length,
      sharePercent,
      locationIds: bucket.locationIds,
      provinces: Array.from(bucket.provinces),
    });
  }

  activeFactions.sort(
    (a, b) =>
      b.territoryCount - a.territoryCount ||
      b.totalLocationsCount - a.totalLocationsCount ||
      a.faction.id.localeCompare(b.faction.id),
  );

  const yearEvents = YEAR_CHRONICLES[year] ?? [];
  const activeCampaigns = CAMPAIGNS.filter((c) => year >= c.startYear && year <= c.endYear);

  return {
    year,
    ganzhi: computeGanzhi(year),
    eraText: computeEraText(year),
    headline: computeYearHeadline(year),
    locationOwners,
    activeFactions,
    yearEvents,
    activeCampaigns,
  };
}

// ============================================================================
// 单城池 180–280 百年归属变迁时间轴（供右侧考据抽屉渲染色彩条与一键跳转）
// ============================================================================
export function getLocationOwnershipHistory(
  locationId: string,
  locations?: LocationNode[],
): OwnershipSpan[] {
  const hasCustomLocations = Boolean(locations && locations.length > 0);

  if (hasCustomLocations && locations) {
    let subCache = locationsHistoryCache.get(locations);
    if (!subCache) {
      subCache = new Map<string, OwnershipSpan[]>();
      locationsHistoryCache.set(locations, subCache);
    }
    const cached = subCache.get(locationId);
    if (cached) return cached;

    const spans = buildOwnershipHistory(locationId, locations);
    subCache.set(locationId, spans);
    return spans;
  }

  const cachedDefault = defaultHistoryCache.get(locationId);
  if (cachedDefault) return cachedDefault;

  const spans = buildOwnershipHistory(locationId, undefined);
  defaultHistoryCache.set(locationId, spans);
  return spans;
}

function buildOwnershipHistory(
  locationId: string,
  locations?: LocationNode[],
): OwnershipSpan[] {
  const spans: OwnershipSpan[] = [];

  for (let y = MIN_YEAR; y <= MAX_YEAR; y++) {
    const state = getYearState(y, locations);
    const fid = state.locationOwners[locationId] ?? getEraDefaultFaction(y);
    const fdef = FACTION_MAP[fid] ?? FACTION_MAP[getEraDefaultFaction(y)];

    const prev = spans[spans.length - 1];
    if (prev && prev.factionId === fdef.id) {
      prev.toYear = y;
    } else {
      spans.push({
        fromYear: y,
        toYear: y,
        factionId: fdef.id,
        factionName: fdef.name,
        color: fdef.color,
        bannerChar: fdef.bannerChar,
      });
    }
  }

  return spans;
}
