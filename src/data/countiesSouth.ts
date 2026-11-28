import type { SubCountyNode } from '../types/sanguo';

export const SOUTH_COUNTIES: SubCountyNode[] = [
  // ============================================================================
  // 1. 荆州刺史部 (jingzhou) — 襄阳、南阳(宛/新野)、南郡、江夏、夏口、长沙、零陵、桂阳、武陵、上庸、房陵
  // ============================================================================
  // 襄阳 · 襄阳郡 ([112.14, 32.01])
  {
    id: 'c_yicheng',
    name: '宜城',
    unitType: 'houguo',
    parentLocationId: 'xiangyang',
    coords: [112.26, 31.71],
    modernName: '湖北省襄阳市宜城市郑集镇楚皇城遗址',
    note: '楚鄢都故址，刘表单骑入宜城定荆州，马良、马谡“马氏五常”故里（襄阳宜城人），列侯国！'
  },
  {
    id: 'c_ruoxian',
    name: '鄀',
    unitType: 'xian',
    parentLocationId: 'xiangyang',
    coords: [112.38, 31.48],
    modernName: '湖北省襄阳市宜城市东南小河镇南故鄀城',
    note: '古鄀国都，汉水西岸襄阳下江陵水陆驿道要邑'
  },
  {
    id: 'c_zhuyang',
    name: '筑阳',
    unitType: 'houguo',
    parentLocationId: 'xiangyang',
    coords: [111.66, 32.26],
    modernName: '湖北省襄阳市谷城县城关镇东筑阳故城',
    note: '东汉列侯国（光武封吴汉曾涉筑阳），控汉水与南河交汇西翼门户'
  },
  {
    id: 'c_zhonglu',
    name: '中庐',
    unitType: 'houguo',
    parentLocationId: 'xiangyang',
    coords: [111.92, 31.88],
    modernName: '湖北省襄阳市襄城区西南欧庙镇中庐故城',
    note: '古庐戎国，东汉列侯国，蒯越、蒯良（中庐人）及诸葛亮隆中躬耕近邻！'
  },
  {
    id: 'c_shan_du',
    name: '山都',
    unitType: 'houguo',
    parentLocationId: 'xiangyang',
    coords: [111.88, 32.28],
    modernName: '湖北省襄阳市襄州区西北古山都城',
    note: '东汉列侯国，北控均水河口屏护襄阳西北'
  },

  // 宛城 · 南阳郡 ([112.53, 33.00])
  {
    id: 'c_guanjun',
    name: '冠军',
    unitType: 'yi',
    parentLocationId: 'wancheng',
    coords: [111.96, 32.78],
    modernName: '河南省南阳市邓州市西北张村镇冠军故城',
    note: '汉武帝褒霍去病功冠三军特置冠军侯国，东汉定为长公主汤沐邑！'
  },
  {
    id: 'c_wuyin',
    name: '舞阴',
    unitType: 'yi',
    parentLocationId: 'wancheng',
    coords: [113.18, 32.92],
    modernName: '河南省驻马店市泌阳县西北赊湾镇舞阴故城',
    note: '光武帝女舞阴长公主刘义王汤沐邑（岑彭曾封舞阴侯）'
  },
  {
    id: 'c_luyang',
    name: '鲁阳',
    unitType: 'yi',
    parentLocationId: 'wancheng',
    coords: [112.88, 33.74],
    modernName: '河南省平顶山市鲁山县鲁阳街道',
    note: '东汉鲁阳长公主汤沐邑，袁术曾表孙坚驻鲁阳讨董，曹魏司徒韩暨故里！'
  },
  {
    id: 'c_nieyang',
    name: '涅阳',
    unitType: 'yi',
    parentLocationId: 'wancheng',
    coords: [112.16, 33.04],
    modernName: '河南省南阳市镇平县南侯集镇涅阳故城',
    note: '光武帝女涅阳长公主汤沐邑，控湍水河谷通道'
  },
  {
    id: 'c_li_yi',
    name: '郦',
    unitType: 'yi',
    parentLocationId: 'wancheng',
    coords: [112.38, 33.24],
    modernName: '河南省南阳市南召县南皇路店镇古城村',
    note: '审食其初封故地，光武帝长女刘黄（湖阳/郦邑公主）汤沐重邑'
  },
  {
    id: 'c_yexian_yi',
    name: '叶',
    unitType: 'yi',
    parentLocationId: 'wancheng',
    coords: [113.28, 33.52],
    modernName: '河南省平顶山市叶县南旧县乡古叶城',
    note: '楚叶公好龙故邑，东汉长公主汤沐邑，扼方城北口宛许孔道'
  },
  {
    id: 'c_rangxian',
    name: '穰',
    unitType: 'xian',
    parentLocationId: 'wancheng',
    coords: [112.09, 32.69],
    modernName: '河南省南阳市邓州市花洲街道',
    note: '张济自关中南攻穰城中流矢死、张绣屯穰城与曹操拉锯名邑！'
  },
  {
    id: 'c_anzhong',
    name: '安众',
    unitType: 'houguo',
    parentLocationId: 'wancheng',
    coords: [112.34, 32.92],
    modernName: '河南省南阳市卧龙区西南青华镇杨官寺',
    note: '汉宗室安众侯国，曹操自宛退军遭张绣刘表合击、奇兵大破敌追于安众险道！'
  },

  // 新野 · 南阳南境 ([112.36, 32.52])
  {
    id: 'c_yuyang_yi',
    name: '淯阳',
    unitType: 'yi',
    parentLocationId: 'xinye',
    coords: [112.48, 32.72],
    modernName: '河南省南阳市新野县北汉华街道北淯水畔',
    note: '光武帝女淯阳长公主刘礼刘汤沐邑（窦宪妻），淯水（白河）航道要津'
  },
  {
    id: 'c_jiyang',
    name: '棘阳',
    unitType: 'houguo',
    parentLocationId: 'xinye',
    coords: [112.56, 32.64],
    modernName: '河南省南阳市新野县东北前高庙乡古棘阳城',
    note: '灭蜀统帅曹魏太尉邓艾故里（义阳棘阳人），岑彭故乡，东汉列侯国！'
  },
  {
    id: 'c_huyang',
    name: '湖阳',
    unitType: 'yi',
    parentLocationId: 'xinye',
    coords: [112.78, 32.42],
    modernName: '河南省南阳市唐河县南湖阳镇',
    note: '光武帝大姐湖阳长公主刘黄汤沐邑（董宣强项令格杀湖阳公主苍头典源）！'
  },
  {
    id: 'c_caiyang',
    name: '蔡阳',
    unitType: 'houguo',
    parentLocationId: 'xinye',
    coords: [112.75, 32.13],
    modernName: '湖北省襄阳市枣阳市西南吴店镇春陵白水旁',
    note: '光武帝龙兴春陵白水乡所在，东汉列侯国，魏延、杨仪南阳义阳活动圈'
  },
  {
    id: 'c_suixian',
    name: '随',
    unitType: 'xian',
    parentLocationId: 'xinye',
    coords: [113.38, 31.72],
    modernName: '湖北省随州市曾都区古城',
    note: '古曾随侯国，控随枣走廊沟通南阳与江夏之战略要道'
  },

  // 江陵 · 南郡 ([112.20, 30.35])
  {
    id: 'c_yidao',
    name: '夷道',
    unitType: 'dao',
    parentLocationId: 'jiangling',
    coords: [111.45, 30.39],
    modernName: '湖北省宜昌市宜都市陆城街道清江入长江口',
    note: '主武落钟离山廪君蛮夷之县曰道，夷陵之战吴将孙桓拒刘备被重围于夷道城！'
  },
  {
    id: 'c_zhijiang',
    name: '枝江',
    unitType: 'houguo',
    parentLocationId: 'jiangling',
    coords: [111.82, 30.43],
    modernName: '湖北省宜昌市枝江市马家店街道百里洲北',
    note: '蜀汉霍峻、霍弋父子与董和、董允父子故里（南郡枝江人），东汉列侯国！'
  },
  {
    id: 'c_zhouling',
    name: '州陵',
    unitType: 'houguo',
    parentLocationId: 'jiangling',
    coords: [113.36, 30.04],
    modernName: '湖北省荆州市洪湖市东北曹市镇州陵故城',
    note: '东汉南郡属列侯国，云梦泽南缘长江水师屯泊重地'
  },
  {
    id: 'c_wuxian_sanxia',
    name: '巫',
    unitType: 'xian',
    parentLocationId: 'yong_an',
    coords: [109.88, 31.07],
    modernName: '重庆市巫山县巫峡镇大宁河口',
    note: '本属南郡西极境，建安后改隶宜都/固陵巴东及吴建平郡，控长江巫峡天险！'
  },
  {
    id: 'c_henshan',
    name: '佷山',
    unitType: 'xian',
    parentLocationId: 'jiangling',
    coords: [111.12, 30.46],
    modernName: '湖北省宜昌市长阳土家族自治县东津洋口清江北岸',
    note: '清江中游险邑，章武元年马良自佷山通道入武陵招五溪蛮沙摩柯助汉处！'
  },
  {
    id: 'c_zigui',
    name: '秭归',
    unitType: 'xian',
    parentLocationId: 'jiangling',
    coords: [110.72, 30.98],
    modernName: '湖北省宜昌市秭归县归州镇屈原故里',
    note: '屈原王昭君故里，刘备东征前锋先拔秭归抚五溪蛮大本营'
  },
  {
    id: 'c_linju',
    name: '临沮',
    unitType: 'houguo',
    parentLocationId: 'jiangling',
    coords: [111.64, 31.12],
    modernName: '湖北省宜昌市远安县西北洋坪镇（接南漳东漳乡）',
    note: '东汉列侯国，建安二十四年冬关羽、关平自麦城突围至临沮漳乡遇害成仁处！'
  },
  {
    id: 'c_dangyang',
    name: '当阳',
    unitType: 'xian',
    parentLocationId: 'jiangling',
    coords: [111.86, 30.88],
    modernName: '湖北省宜昌市当阳市东玉阳山北故城',
    note: '长坂坡与麦城母县，沮水漳水汇流重邑'
  },
  {
    id: 'c_bianxian_nj',
    name: '编',
    unitType: 'xian',
    parentLocationId: 'jiangling',
    coords: [112.22, 30.92],
    modernName: '湖北省荆门市东宝区东南牌楼镇界山村编县故城',
    note: '控襄阳南下江陵之荆门山隘口官道驿县'
  },

  // 江夏 · 江夏郡 ([113.69, 31.26])
  {
    id: 'c_jingling',
    name: '竟陵',
    unitType: 'houguo',
    parentLocationId: 'jiangxia',
    coords: [113.02, 30.65],
    modernName: '湖北省天门市竟陵街道（钟惺谭元春故城）',
    note: '汉水与巾水要冲，东汉列侯国，刘表初入荆州单骑赴宜城前鲁肃文聘交锋南翼'
  },
  {
    id: 'c_pingchun',
    name: '平春',
    unitType: 'houguo',
    parentLocationId: 'jiangxia',
    coords: [114.08, 31.82],
    modernName: '河南省信阳市平桥区西南平昌关镇古平春城',
    note: '扼“义阳三关”（武胜关、平靖关、黄岘关）大别山险口，东汉列侯国'
  },
  {
    id: 'c_xiling_jx',
    name: '西陵',
    unitType: 'xian',
    parentLocationId: 'jiangxia',
    coords: [114.80, 30.84],
    modernName: '湖北省武汉市新洲区西邾城/仓埠西陵故城',
    note: '《后汉书·郡国志》东汉江夏郡原治，控举水入江通道'
  },
  {
    id: 'c_mengxian',
    name: '鄳',
    unitType: 'xian',
    parentLocationId: 'jiangxia',
    coords: [114.18, 32.12],
    modernName: '河南省信阳市罗山县西南周党镇故鄳城',
    note: '大别山北麓冥阨塞（平靖关）险县，魏吴江夏边防拉锯点'
  },

  // 夏口 · 江夏重镇/武昌 ([114.31, 30.55])
  {
    id: 'c_exian_wuchang',
    name: '鄂',
    unitType: 'xian',
    parentLocationId: 'xiakou',
    coords: [114.89, 30.40],
    modernName: '湖北省鄂州市鄂城区古武昌城',
    note: '孙权黄初二年筑城改鄂县为“武昌”（以武而昌）定为东吴行都及称帝初都！'
  },
  {
    id: 'c_shaxian',
    name: '沙羡',
    unitType: 'xian',
    parentLocationId: 'xiakou',
    coords: [114.12, 30.28],
    modernName: '湖北省武汉市江夏区金口街道古沙羡城',
    note: '黄祖屯水师蒙冲处，赤壁乌林与鲁肃屯陆口皆在古沙羡县境！'
  },
  {
    id: 'c_yangxin',
    name: '下雉',
    unitType: 'xian',
    parentLocationId: 'xiakou',
    coords: [115.22, 29.88],
    modernName: '湖北省黄石市阳新县东南富水河畔故下雉城',
    note: '盛产铜铁矿冶（大冶铜绿山），孙权铸剑造甲与甘宁屯兵重邑'
  },
  {
    id: 'c_qichun',
    name: '蕲春',
    unitType: 'xian',
    parentLocationId: 'xiakou',
    coords: [115.44, 30.24],
    modernName: '湖北省黄冈市蕲春县北蕲州镇西北故城',
    note: '魏置蕲春郡（晋宗叛吴降魏驻此，黄武二年贺齐夜袭生擒晋宗收复蕲春）！'
  },

  // 长沙 · 长沙郡 ([112.98, 28.20])
  {
    id: 'c_xiangnan',
    name: '湘南',
    unitType: 'houguo',
    parentLocationId: 'changsha',
    coords: [112.82, 27.72],
    modernName: '湖南省湘潭市湘潭县西南射埠镇湘南故城',
    note: '东汉长沙列侯国，统辖衡山北麓湘江航道'
  },
  {
    id: 'c_yiyang',
    name: '益阳',
    unitType: 'houguo',
    parentLocationId: 'changsha',
    coords: [112.36, 28.58],
    modernName: '湖南省益阳市赫山区东十里山故城',
    note: '资水下流咽喉，建安二十年关羽三万人屯益阳与鲁肃“单刀赴会”历史现场，列侯国！'
  },
  {
    id: 'c_chaling',
    name: '茶陵',
    unitType: 'houguo',
    parentLocationId: 'changsha',
    coords: [113.54, 26.79],
    modernName: '湖南省株洲市茶陵县云阳街道东',
    note: '炎帝陵与洣水河谷重邑，东汉列侯国，控湘赣罗霄山隘道'
  },
  {
    id: 'c_ancheng',
    name: '安成',
    unitType: 'houguo',
    parentLocationId: 'changsha',
    coords: [114.28, 27.32],
    modernName: '江西省吉安市安福县西洲湖镇故安成城',
    note: '东汉长沙属列侯国，吴孙皓置安成郡沟通湘东与豫章庐陵'
  },
  {
    id: 'c_liandao',
    name: '连道',
    unitType: 'dao',
    parentLocationId: 'changsha',
    coords: [111.98, 27.73],
    modernName: '湖南省娄底市娄星区西涟水北岸古连道城',
    note: '《后汉书·郡国志》长沙郡辖梅山蛮夷之“道”，产精铁矿冶'
  },
  {
    id: 'c_youxian',
    name: '攸',
    unitType: 'xian',
    parentLocationId: 'changsha',
    coords: [113.39, 27.01],
    modernName: '湖南省株洲市攸县东北网岭镇故攸城',
    note: '长沙东翼通豫章萍乡芦溪古道要邑'
  },
  {
    id: 'c_luoxian_miluo',
    name: '罗',
    unitType: 'xian',
    parentLocationId: 'changsha',
    coords: [112.92, 28.82],
    modernName: '湖南省岳阳市汨罗市西北屈子祠镇古罗城',
    note: '屈原沉汨罗江古罗子国，洞庭南岸水陆冲要'
  },

  // 零陵 · 零陵郡 ([111.61, 26.22])
  {
    id: 'c_xiangxiang',
    name: '湘乡',
    unitType: 'houguo',
    parentLocationId: 'lingling',
    coords: [112.52, 27.73],
    modernName: '湖南省湘潭市湘乡市望春门街道',
    note: '蜀汉大司马贤相蒋琬故里（零陵湘乡人），东汉列侯国！'
  },
  {
    id: 'c_zhengyang',
    name: '烝阳',
    unitType: 'houguo',
    parentLocationId: 'lingling',
    coords: [112.38, 26.92],
    modernName: '湖南省衡阳市衡阳县西金兰镇北（接邵东界）',
    note: '蜀汉尚书令刘巴故里（零陵烝阳人，代法正掌机密制《蜀科》），东汉列侯国！'
  },
  {
    id: 'c_yingdao',
    name: '营道',
    unitType: 'dao',
    parentLocationId: 'lingling',
    coords: [111.60, 25.53],
    modernName: '湖南省永州市道县西北潇水西岸营道故城',
    note: '九嶷山舜帝陵北麓瑶蛮聚居古道，控萌渚岭入贺州苍梧走廊'
  },
  {
    id: 'c_lengdao',
    name: '冷道',
    unitType: 'dao',
    parentLocationId: 'lingling',
    coords: [111.98, 25.62],
    modernName: '湖南省永州市宁远县东湾井镇冷水铺故城',
    note: '《郡国志》零陵郡主九嶷山溪峒蛮夷之县道'
  },
  {
    id: 'c_shi_an',
    name: '始安',
    unitType: 'houguo',
    parentLocationId: 'lingling',
    coords: [110.29, 25.27],
    modernName: '广西壮族自治区桂林市秀峰/叠彩区古城',
    note: '控秦凿湘漓“灵渠”南口，东汉列侯国，吴甘露元年分置始安郡（桂林前身）！'
  },

  // 桂阳 · 桂阳郡 ([113.03, 25.79])
  {
    id: 'c_leiyang',
    name: '耒阳',
    unitType: 'xian',
    parentLocationId: 'guiyang',
    coords: [112.86, 26.42],
    modernName: '湖南省衡阳市耒阳市蔡子池街道',
    note: '造纸术蔡伦故里，庞统初任耒阳令“百日不理事、半日决遣百务”佳话名县！'
  },
  {
    id: 'c_qujiang',
    name: '曲江',
    unitType: 'xian',
    parentLocationId: 'guiyang',
    coords: [113.59, 24.80],
    modernName: '广东省韶关市浈江/曲江区北江畔',
    note: '五岭南麓粤北门户（吴置始兴郡治），桂阳直下番禺北江航道起点'
  },
  {
    id: 'c_bianxian_gy',
    name: '便',
    unitType: 'xian',
    parentLocationId: 'guiyang',
    coords: [113.15, 26.15],
    modernName: '湖南省郴州市永兴县便江街道',
    note: '耒水与便江交汇银铅矿冶名邑，赵云领桂阳太守巡抚北界'
  },
  {
    id: 'c_linwu',
    name: '临武',
    unitType: 'xian',
    parentLocationId: 'guiyang',
    coords: [112.56, 25.28],
    modernName: '湖南省郴州市临武县舜峰镇',
    note: '骑田岭与萌渚岭间连州古道北口，通交州番禺捷径'
  },

  // 武陵 · 武陵郡 ([111.69, 29.03]) & 汉寿 ([111.98, 28.90])
  {
    id: 'c_chanling',
    name: '孱陵',
    unitType: 'houguo',
    parentLocationId: 'wuling',
    coords: [112.06, 29.88],
    modernName: '湖北省荆州市公安县西南章田寺乡孱陵故城',
    note: '东吴大都督吕蒙受封“孱陵侯”食邑，刘备公安营母县，列侯国！'
  },
  {
    id: 'c_chenyang',
    name: '辰阳',
    unitType: 'xian',
    parentLocationId: 'wuling',
    coords: [110.35, 28.22],
    modernName: '湖南省怀化市沅陵与辰溪交界沅水北岸',
    note: '“武陵五溪蛮”之辰溪、雄溪聚居心脏，盛产辰州朱砂，沙摩柯起兵腹地！'
  },
  {
    id: 'c_youyang',
    name: '酉阳',
    unitType: 'xian',
    parentLocationId: 'wuling',
    coords: [110.12, 28.88],
    modernName: '湖南省湘西州古丈/永顺东酉水河谷',
    note: '五溪蛮酉溪要冲，西溯酉水通巴郡涪陵、黔中之山地秘道'
  },
  {
    id: 'c_lingyang_wl',
    name: '零阳',
    unitType: 'xian',
    parentLocationId: 'wuling',
    coords: [111.13, 29.43],
    modernName: '湖南省张家界市慈利县东北零阳镇澧水畔',
    note: '澧水河谷重邑，蜀吴天门山（吴永安六年嵩梁山洞开置天门郡）奇胜地'
  },

  // 上庸 ([110.31, 32.22]) & 房陵 ([110.74, 32.06])
  {
    id: 'c_xicheng',
    name: '西城',
    unitType: 'xian',
    parentLocationId: 'shangyong',
    coords: [109.02, 32.69],
    modernName: '陕西省安康市汉滨区西北汉江北岸西城故址',
    note: '“东三郡”之西城郡（魏兴郡）治所，申仪据守截断汉中与上庸水路重城！'
  },
  {
    id: 'c_wuxian_sy',
    name: '钖',
    unitType: 'xian',
    parentLocationId: 'shangyong',
    coords: [110.48, 32.83],
    modernName: '湖北省十堰市郧阳区西柳陂镇汉江北岸（古钖穴）',
    note: '春秋钖穴名邑，控汉水中游郧阳峡谷通南阳武当水道'
  },
  {
    id: 'c_suiling_fl',
    name: '绥阳',
    unitType: 'xian',
    parentLocationId: 'fangling',
    coords: [110.52, 31.78],
    modernName: '湖北省十堰市房县西南九道乡（接神农架北）',
    note: '房陵南越荆山通秭归宜都之深山险县，孟达北伐房陵进兵路线'
  },
  {
    id: 'c_jukou',
    name: '沮阳',
    unitType: 'xian',
    parentLocationId: 'fangling',
    coords: [111.38, 31.62],
    modernName: '湖北省襄阳市保康县南马桥镇沮水源头',
    note: '荆山主峰景山沮水发源地，产良铜绿松石，通当阳临沮山径'
  },

  // ============================================================================
  // 2. 扬州刺史部 (yangzhou) — 建业(丹阳)、寿春、合肥、皖城、吴县、会稽、柴桑、南昌、京口、新都、建安、临海
  // ============================================================================
  // 建业 · 丹阳郡 ([118.79, 32.04])
  {
    id: 'c_wanling',
    name: '宛陵',
    unitType: 'houguo',
    parentLocationId: 'jianye',
    coords: [118.75, 30.95],
    modernName: '安徽省宣城市宣州区城区',
    note: '《后汉书·郡国志》东汉丹阳郡法定本治，孙策太守吴景、孙翊（遇害于宛陵）驻地，列侯国！'
  },
  {
    id: 'c_jurong',
    name: '句容',
    unitType: 'houguo',
    parentLocationId: 'jianye',
    coords: [119.16, 31.95],
    modernName: '江苏省镇江市句容市华阳街道',
    note: '茅山道教名邑，东汉列侯国，建业东郊近畿重县'
  },
  {
    id: 'c_hushu',
    name: '湖熟',
    unitType: 'houguo',
    parentLocationId: 'jianye',
    coords: [118.96, 31.82],
    modernName: '江苏省南京市江宁区东南湖熟街道',
    note: '秦淮河膏腴稻区，东汉列侯国，东吴设“湖熟督”屯田拱卫建业南门！'
  },
  {
    id: 'c_wuhu',
    name: '芜湖',
    unitType: 'xian',
    parentLocationId: 'jianye',
    coords: [118.38, 31.33],
    modernName: '安徽省芜湖市镜湖区东鸡毛山故城',
    note: '青弋江入长江要冲，黄盖初任春谷长、周瑜丧还孙权素服迎于芜湖之重邑！'
  },
  {
    id: 'c_jingxian',
    name: '泾',
    unitType: 'xian',
    parentLocationId: 'jianye',
    coords: [118.41, 30.69],
    modernName: '安徽省宣城市泾县泾川镇西',
    note: '太史慈自泾县进兵与孙策大战神亭后复受命讨泾县山越祖郎之地！'
  },
  {
    id: 'c_liyang_dy',
    name: '历阳',
    unitType: 'houguo',
    parentLocationId: 'jianye',
    coords: [118.31, 31.72],
    modernName: '安徽省马鞍山市和县历阳镇',
    note: '江北渡采石牛渚总桥头堡，孙策会周瑜于历阳誓师渡江开基之地，列侯国！'
  },

  // 寿春 · 九江郡/淮南郡 ([116.78, 32.58])
  {
    id: 'c_yinling',
    name: '阴陵',
    unitType: 'xian',
    parentLocationId: 'shouchun',
    coords: [117.56, 32.68],
    modernName: '安徽省滁州市定远县西北靠山乡阴陵故城',
    note: '项羽迷道阴陵古址，东吴开国重臣蒋钦、周泰共同故里（九江下蔡/阴陵邻境）！'
  },
  {
    id: 'c_xiacai',
    name: '下蔡',
    unitType: 'xian',
    parentLocationId: 'shouchun',
    coords: [116.60, 32.70],
    modernName: '安徽省淮南市凤台县城关镇淮河北岸',
    note: '古州来蔡国，蒋钦、周泰（九江下蔡人，水战虎臣）故里，控淮水硖石北口！'
  },
  {
    id: 'c_dangtu',
    name: '当涂',
    unitType: 'yi',
    parentLocationId: 'shouchun',
    coords: [117.16, 32.92],
    modernName: '安徽省蚌埠市怀远县东南荆山涡口古涂山城',
    note: '大禹会诸侯娶涂山氏圣邑，东汉皇室汤沐邑，袁术据谶“代汉者当涂高”僭号借口！'
  },
  {
    id: 'c_zhongli',
    name: '钟离',
    unitType: 'houguo',
    parentLocationId: 'shouchun',
    coords: [117.55, 32.91],
    modernName: '安徽省滁州市凤阳县东北临淮关镇故钟离城',
    note: '淮水南岸军事重镇，东汉列侯国（鲁肃、钟离牧家族渊源名城）'
  },
  {
    id: 'c_chengde',
    name: '成德',
    unitType: 'xian',
    parentLocationId: 'shouchun',
    coords: [116.96, 32.22],
    modernName: '安徽省淮南市寿县东南瓦埠湖东岸成德故城',
    note: '东汉扬州刺史刘馥初至单马立足、连接合肥与寿春之芍陂东翼重邑'
  },

  // 合肥 · 淮南南境 ([117.25, 31.87])
  {
    id: 'c_逡遒',
    name: '逡遒',
    unitType: 'xian',
    parentLocationId: 'hefei',
    coords: [117.52, 31.82],
    modernName: '安徽省合肥市肥东县南长临河镇北（施水入巢湖口）',
    note: '合肥顺南淝河入巢湖咽喉，孙权屡次围合肥水师登陆集结处'
  },
  {
    id: 'c_juchao',
    name: '居巢',
    unitType: 'houguo',
    parentLocationId: 'hefei',
    coords: [117.86, 31.60],
    modernName: '安徽省合肥市巢湖市卧牛山街道',
    note: '亚父范增故里，曹操征孙权驻军居巢（命张辽李典乐进留守合肥前本营），列侯国！'
  },
  {
    id: 'c_quanyang',
    name: '全椒',
    unitType: 'xian',
    parentLocationId: 'hefei',
    coords: [118.27, 32.09],
    modernName: '安徽省滁州市全椒县襄河镇',
    note: '江淮分水岭滁河上游要邑，魏军自滁口出江通道'
  },

  // 皖城 · 庐江郡 ([116.58, 30.63])
  {
    id: 'c_shuxian_lj',
    name: '舒',
    unitType: 'xian',
    parentLocationId: 'wancheng_lujiang',
    coords: [117.02, 31.26],
    modernName: '安徽省合肥市庐江县西南柯坦/城关古舒城',
    note: '《郡国志》东汉庐江郡本治，东吴大都督周瑜故里（庐江舒县人，与孙策同年总角好）！'
  },
  {
    id: 'c_liuan',
    name: '六安',
    unitType: 'houguo',
    parentLocationId: 'wancheng_lujiang',
    coords: [116.51, 31.74],
    modernName: '安徽省六安市裕安区北故六城',
    note: '皋陶封地古六国，曹魏庐江郡北治，满宠、贾逵屯兵拒吴重镇，列侯国'
  },
  {
    id: 'c_xunyang_lj',
    name: '寻阳',
    unitType: 'xian',
    parentLocationId: 'wancheng_lujiang',
    coords: [115.86, 29.92],
    modernName: '湖北省黄冈市黄梅县西南蔡山镇寻阳故城（长江北岸）',
    note: '汉三国寻阳在江北（非江南柴桑），周瑜鲁肃吕蒙先后受领寻阳屯田食邑！'
  },
  {
    id: 'c_longshu',
    name: '龙舒',
    unitType: 'houguo',
    parentLocationId: 'wancheng_lujiang',
    coords: [116.82, 31.38],
    modernName: '安徽省六安市舒城县西龙河口镇',
    note: '大别山东麓列侯国，曹休十万大军下石亭进军孔道'
  },

  // 吴县 · 吴郡 ([120.62, 31.30])
  {
    id: 'c_fuchun',
    name: '富春',
    unitType: 'houguo',
    parentLocationId: 'wuxian',
    coords: [119.95, 30.05],
    modernName: '浙江省杭州市富阳区富春街道',
    note: '孙坚、孙策、孙权家族故里（吴郡富春人，孙武后裔），东汉列侯国！'
  },
  {
    id: 'c_wucheng',
    name: '乌程',
    unitType: 'houguo',
    parentLocationId: 'wuxian',
    coords: [120.09, 30.89],
    modernName: '浙江省湖州市吴兴区南云巢故城',
    note: '孙坚讨区星首封“乌程侯”、末帝孙皓即位前封乌程侯食邑，太湖南岸列侯国！'
  },
  {
    id: 'c_yangxian_wx',
    name: '阳羡',
    unitType: 'houguo',
    parentLocationId: 'wuxian',
    coords: [119.82, 31.36],
    modernName: '江苏省无锡市宜兴市宜城街道南',
    note: '周处“除三害”故里（吴兴/阳羡人），太湖西岸山越归化重镇，东汉列侯国！'
  },
  {
    id: 'c_wuxi',
    name: '无锡',
    unitType: 'houguo',
    parentLocationId: 'wuxian',
    coords: [120.30, 31.57],
    modernName: '江苏省无锡市梁溪区惠山麓古城',
    note: '泰伯奔吴梅里故墟，东汉列侯国，江南江南运河枢纽'
  },
  {
    id: 'c_haiyan',
    name: '海盐',
    unitType: 'xian',
    parentLocationId: 'wuxian',
    coords: [120.94, 30.53],
    modernName: '浙江省嘉兴市平湖市东南乍浦/海盐界故邑',
    note: '孙坚早年任盐渎、海盐司马起家之地，陆逊早年出任海昌屯田都尉邻邑！'
  },
  {
    id: 'c_youquan',
    name: '由拳',
    unitType: 'xian',
    parentLocationId: 'wuxian',
    coords: [120.75, 30.75],
    modernName: '浙江省嘉兴市南湖区南城南街道',
    note: '吴王孙权黄龙三年因由拳野稻自生改名禾兴，赤乌五年改名“嘉兴”沿用至今！'
  },
  {
    id: 'c_yuhang',
    name: '余杭',
    unitType: 'xian',
    parentLocationId: 'wuxian',
    coords: [119.94, 30.27],
    modernName: '浙江省杭州市余杭区余杭街道苕溪南',
    note: '凌操、凌统父子故里（吴郡余杭人，江表虎臣），天目山苕溪水路门户！'
  },
  {
    id: 'c_qiantang',
    name: '钱唐',
    unitType: 'xian',
    parentLocationId: 'wuxian',
    coords: [120.15, 30.25],
    modernName: '浙江省杭州市西湖区灵隐孤山麓古钱唐城',
    note: '钱塘江口名邑，全琮、全柔父子故里（吴郡钱唐人，尚孙权女鲁班）！'
  },

  // 京口 · 毗陵/曲阿 ([119.45, 32.19])
  {
    id: 'c_qu_a',
    name: '曲阿',
    unitType: 'xian',
    parentLocationId: 'jingkou',
    coords: [119.58, 31.99],
    modernName: '江苏省镇江市丹阳市云阳街道',
    note: '扬州刺史刘繇治所，孙策神亭岭酣战太史慈及东吴老臣丁奉邻近驻防名邑！'
  },
  {
    id: 'c_piling',
    name: '毗陵',
    unitType: 'xian',
    parentLocationId: 'jingkou',
    coords: [119.97, 31.78],
    modernName: '江苏省常州市钟楼区季子庙古毗陵城',
    note: '季札延陵封邑，东吴设毗陵典农校尉屯田万顷供建业京口军粮'
  },
  {
    id: 'c_jintan',
    name: '云阳',
    unitType: 'yi',
    parentLocationId: 'jingkou',
    coords: [119.56, 31.73],
    modernName: '江苏省常州市金坛区尧塘街道破岗渎口',
    note: '孙权赤乌八年派陈勋凿破岗渎沟通秦淮与太湖之汤沐漕邑'
  },

  // 会稽 · 会稽郡 ([120.58, 30.00])
  {
    id: 'c_zhuji',
    name: '诸暨',
    unitType: 'xian',
    parentLocationId: 'kuaiji',
    coords: [120.24, 29.71],
    modernName: '浙江省绍兴市诸暨市暨阳街道西施故里',
    note: '越国古都与西施故里，控浦阳江翻越会稽山脉通道'
  },
  {
    id: 'c_shangyu',
    name: '上虞',
    unitType: 'xian',
    parentLocationId: 'kuaiji',
    coords: [120.87, 30.03],
    modernName: '浙江省绍兴市上虞区丰惠镇故上虞城',
    note: '舜禹相会古邑，王充《论衡》故里与曹娥碑（邯郸淳曹操蔡邕题“黄绢幼妇”绝妙好辞）名城！'
  },
  {
    id: 'c_wushang',
    name: '乌伤',
    unitType: 'xian',
    parentLocationId: 'kuaiji',
    coords: [120.08, 29.30],
    modernName: '浙江省金华市义乌市稠城街道（颜乌负土筑墓群乌助衔得名）',
    note: '东吴名臣骆统故里（会稽乌伤人，凌统后领兵抚民贤将），浙中金衢盆地枢纽！'
  },
  {
    id: 'c_yuyao',
    name: '余姚',
    unitType: 'xian',
    parentLocationId: 'kuaiji',
    coords: [121.15, 30.05],
    modernName: '浙江省宁波市余姚市凤山街道',
    note: '东吴狂直名儒虞翻故里（会稽余姚人，注《易》名重天下）及钟离牧（山阴/余姚界）近邑！'
  },
  {
    id: 'c_yin_nb',
    name: '句章',
    unitType: 'xian',
    parentLocationId: 'kuaiji',
    coords: [121.42, 29.92],
    modernName: '浙江省宁波市江北区慈城镇南城山渡句章故城',
    note: '勾践筑城海防良港，东吴通辽东与百济海路北港'
  },

  // 柴桑 · 寻阳彭蠡 ([115.98, 29.71])
  {
    id: 'c_pengze',
    name: '彭泽',
    unitType: 'xian',
    parentLocationId: 'chaisang',
    coords: [116.55, 29.89],
    modernName: '江西省九江市湖口县东（接彭泽西南）古彭泽城',
    note: '彭蠡泽（鄱阳湖）入长江锁钥，周瑜精兵驻彭泽回袭皖城、吕范领彭泽太守重镇！'
  },
  {
    id: 'c_poyang',
    name: '鄱阳',
    unitType: 'xian',
    parentLocationId: 'chaisang',
    coords: [116.68, 29.00],
    modernName: '江西省上饶市鄱阳县鄱阳镇（古番君吴芮都）',
    note: '建安十五年孙权分豫章置鄱阳郡治，步骘、周鲂（断发诈降曹休）先后任鄱阳太守！'
  },
  {
    id: 'c_yugan',
    name: '余汗',
    unitType: 'xian',
    parentLocationId: 'chaisang',
    coords: [116.69, 28.69],
    modernName: '江西省上饶市余干县玉亭镇（即余干）',
    note: '信江入鄱阳湖口粮仓，周瑜驻鄱阳余汗操练水师筹粮抗曹基地'
  },
  {
    id: 'c_lichun_ay',
    name: '艾',
    unitType: 'houguo',
    parentLocationId: 'chaisang',
    coords: [114.56, 29.04],
    modernName: '江西省九江市修水县西渣津镇龙冈坪古艾城',
    note: '控幕阜山修水上游通长沙夏口山道，东汉列侯国'
  },

  // 南昌 · 豫章郡 ([115.89, 28.68])
  {
    id: 'c_haihun',
    name: '海昏',
    unitType: 'houguo',
    parentLocationId: 'nanchang',
    coords: [115.72, 29.06],
    modernName: '江西省南昌市新建区东北铁河乡紫金城（海昏侯刘贺墓地）',
    note: '西汉昌邑王刘贺封海昏侯国，东汉列侯国，太史慈建昌都尉治海昏成功拒退刘磐黄忠！'
  },
  {
    id: 'c_linchuan',
    name: '临汝',
    unitType: 'xian',
    parentLocationId: 'nanchang',
    coords: [116.36, 27.98],
    modernName: '江西省抚州市临川区西上顿渡镇（吴太平二年置临川郡治）',
    note: '抚河流域膏腴稻米之乡，东吴置临川郡治所（即临川）'
  },
  {
    id: 'c_luling',
    name: '石阳',
    unitType: 'xian',
    parentLocationId: 'nanchang',
    coords: [115.08, 27.22],
    modernName: '江西省吉安市吉水县东北乌江镇（孙策置庐陵郡治西昌/石阳）',
    note: '孙策分豫章置庐陵郡核心，孙辅、步骘、吕岱经略赣中南连接交广重镇'
  },
  {
    id: 'c_ganxian',
    name: '赣',
    unitType: 'xian',
    parentLocationId: 'nanchang',
    coords: [115.18, 27.28],
    modernName: '江西省吉安市青原/泰和赣水南道驿城',
    note: '章贡合流赣水上游走廊，翻越大庾岭梅关入南海番禺孔道'
  },
  {
    id: 'c_yichun_yz',
    name: '宜春',
    unitType: 'houguo',
    parentLocationId: 'nanchang',
    coords: [114.39, 27.81],
    modernName: '江西省宜春市袁州区秀江畔',
    note: '西汉长沙定王子刘成封宜春侯国，吴孙权改名宜阳，袁水贯通赣湘要邑'
  },

  // 新都 · 新都郡 ([118.44, 29.87])
  {
    id: 'c_shixin',
    name: '始新',
    unitType: 'xian',
    parentLocationId: 'xindu_she',
    coords: [118.76, 29.62],
    modernName: '浙江省杭州市淳安县西威坪镇（千岛湖底古始新城）',
    note: '贺齐平山越立新都郡之郡治所在，新安江水运枢纽！'
  },
  {
    id: 'c_yixian',
    name: '黟',
    unitType: 'xian',
    parentLocationId: 'xindu_she',
    coords: [117.94, 29.92],
    modernName: '安徽省黄山市黟县碧阳镇东古黟城',
    note: '黄山西麓深山古邑，陈仆、祖山二万户山越盘踞林历山为贺齐攻拔处！'
  },
  {
    id: 'c_suian',
    name: '遂安',
    unitType: 'xian',
    parentLocationId: 'xindu_she',
    coords: [118.88, 29.46],
    modernName: '浙江省杭州市淳安县西南狮城镇（水下狮城）',
    note: '建安十三年分歙县南乡置新定/遂安县，控武强溪山谷'
  },

  // 建安 · 建安郡 ([118.32, 27.04])
  {
    id: 'c_houguan',
    name: '侯官',
    unitType: 'xian',
    parentLocationId: 'jian_an',
    coords: [119.30, 26.08],
    modernName: '福建省福州市鼓楼区冶山古冶城',
    note: '东吴典船校尉驻地与全国最大远洋海船官营造船厂，福州前身！'
  },
  {
    id: 'c_jianping_wy',
    name: '建平',
    unitType: 'xian',
    parentLocationId: 'jian_an',
    coords: [118.03, 27.32],
    modernName: '福建省南平市建阳区潭城街道',
    note: '武夷山南麓崇阳溪要冲，连接豫章铅山分水关入闽山道'
  },
  {
    id: 'c_nanping_fj',
    name: '南平',
    unitType: 'xian',
    parentLocationId: 'jian_an',
    coords: [118.18, 26.64],
    modernName: '福建省南平市延平区三江汇流口',
    note: '建溪、富屯溪、沙溪三江合流成闽江总口，贺齐平闽南下水寨'
  },

  // 临海 · 临海郡 ([121.39, 28.68])
  {
    id: 'c_yongning_wz',
    name: '永宁',
    unitType: 'xian',
    parentLocationId: 'linhai',
    coords: [120.66, 28.01],
    modernName: '浙江省温州市鹿城区瓯江北岸江心屿对岸',
    note: '东汉顺帝分章安东瓯乡置永宁县（温州前身），浙南造船海港名邑'
  },
  {
    id: 'c_songyang',
    name: '松阳',
    unitType: 'xian',
    parentLocationId: 'linhai',
    coords: [119.85, 28.46],
    modernName: '浙江省丽水市莲都/松阳瓯江谷地',
    note: '瓯江上游处州盆地首邑，沟通会稽乌伤与闽北山越通道'
  },
  {
    id: 'c_ninghai',
    name: '宁海',
    unitType: 'xian',
    parentLocationId: 'linhai',
    coords: [121.43, 29.29],
    modernName: '浙江省宁波市宁海县跃龙街道东白峤',
    note: '三门湾北岸海防要县，连接会稽句章与临海章安驿道'
  },

  // ============================================================================
  // 3. 益州刺史部 (yizhou) — 成都、汉中、绵竹、江州、阆中、梓潼、永安、犍为、牂牁、越嶲、朱提、建宁、永昌、阴平
  // ============================================================================
  // 成都 · 蜀郡 ([104.06, 30.66])
  {
    id: 'c_pixian',
    name: '郫',
    unitType: 'xian',
    parentLocationId: 'chengdu',
    coords: [103.88, 30.81],
    modernName: '四川省成都市郫都区郫筒街道（望帝杜宇故都）',
    note: '古蜀望帝杜宇、丛帝开明都城，扬雄故里，都江堰内江灌溉核心名邑'
  },
  {
    id: 'c_xindu_shu',
    name: '新都',
    unitType: 'houguo',
    parentLocationId: 'chengdu',
    coords: [104.16, 30.83],
    modernName: '四川省成都市新都区新都街道',
    note: '古蜀三都之一，汉列侯国，金牛道入成都北郊最后门户'
  },
  {
    id: 'c_guangdu',
    name: '广都',
    unitType: 'xian',
    parentLocationId: 'chengdu',
    coords: [104.05, 30.48],
    modernName: '四川省成都市双流区东南华阳街道古城',
    note: '古蜀三都之一，产绿盐井与锦帛，蒋琬曾任广都长遇刘备诸葛亮赏识拔擢之地！'
  },
  {
    id: 'c_linqiong',
    name: '临邛',
    unitType: 'xian',
    parentLocationId: 'chengdu',
    coords: [103.46, 30.41],
    modernName: '四川省成都市邛崃市临邛街道',
    note: '卓文君司马相如当垆卖酒故里，汉代著名火井煮盐与冶铁重镇，南通严道灵关'
  },
  {
    id: 'c_jiangyuan',
    name: '江原',
    unitType: 'yi',
    parentLocationId: 'chengdu',
    coords: [103.65, 30.58],
    modernName: '四川省成都市崇州市东南江源镇故城',
    note: '文井江与味江沃野皇室食邑，蜀汉常播忠义名邑'
  },
  {
    id: 'c_jiandi_dao',
    name: '湔氐道',
    unitType: 'dao',
    parentLocationId: 'chengdu',
    coords: [103.58, 32.15],
    modernName: '四川省阿坝州松潘县南镇江关/茂县北岷江上游',
    note: '秦汉置湔氐蛮夷道，控岷江发源地羊膊岭（玉垒北源），羁縻冉駹氐羌！'
  },
  {
    id: 'c_wenjiang_dao',
    name: '汶江道',
    unitType: 'dao',
    parentLocationId: 'chengdu',
    coords: [103.85, 31.68],
    modernName: '四川省阿坝州茂县凤仪镇（东汉蜀郡北部/汶山郡治）',
    note: '主冉駹夷之县道，蜀汉置汶山郡，王平、姜维招募“无当飞军”青羌劲卒之地！'
  },
  {
    id: 'c_mianshi_dao',
    name: '绵虒道',
    unitType: 'dao',
    parentLocationId: 'chengdu',
    coords: [103.59, 31.48],
    modernName: '四川省阿坝州汶川县威州镇西南绵虒镇',
    note: '岷江与杂谷脑河交汇峡谷蛮夷道，西控雪山羌寨屏护都江堰水源'
  },
  {
    id: 'c_yandao',
    name: '严道',
    unitType: 'dao',
    parentLocationId: 'chengdu',
    coords: [102.84, 29.80],
    modernName: '四川省雅安市荥经县严道街道古城坪',
    note: '秦灭严王置严道，邓通铜山铸钱故地，控大相岭（邛崃山）入越嶲咽喉！'
  },
  {
    id: 'c_lingguan_dao',
    name: '灵关道',
    unitType: 'dao',
    parentLocationId: 'chengdu',
    coords: [102.90, 30.28],
    modernName: '四川省雅安市宝兴县南灵关镇',
    note: '司马相如通西南夷凿灵关险道，控青衣江上游通笮都牦牛羌境'
  },

  // 汉中 · 汉中郡 ([107.02, 33.07])
  {
    id: 'c_baozhong',
    name: '褒中',
    unitType: 'xian',
    parentLocationId: 'hanzhong',
    coords: [106.86, 33.20],
    modernName: '陕西省汉中市汉台区西北河东店镇（石门栈道南口）',
    note: '扼褒斜栈道南口与石门隧道（世界最早人工交通隧洞），诸葛亮北伐出斜谷总集结地！'
  },
  {
    id: 'c_mianyang_hz',
    name: '沔阳',
    unitType: 'houguo',
    parentLocationId: 'hanzhong',
    coords: [106.68, 33.16],
    modernName: '陕西省汉中市勉县武侯镇汉江北岸沔阳故城',
    note: '刘备设坛进位汉中王、诸葛亮开丞相府驻军屯粮及武侯祠墓所在名邑，列侯国！'
  },
  {
    id: 'c_chenggu',
    name: '成固',
    unitType: 'houguo',
    parentLocationId: 'hanzhong',
    coords: [107.33, 33.16],
    modernName: '陕西省汉中市城固县博望街道',
    note: '丝路开拓者张骞故里，控傥骆道与子午道南口（汉城、乐城魏延诸葛亮筑城处），列侯国！'
  },
  {
    id: 'c_an_yang_hz',
    name: '安阳',
    unitType: 'xian',
    parentLocationId: 'hanzhong',
    coords: [107.98, 33.02],
    modernName: '陕西省汉中市西乡县东北子午镇汉江渡口',
    note: '控子午道南端午口渡津，王平建兴八年死守南围拒曹真子午道大军前哨'
  },
  {
    id: 'c_nanxiang_hz',
    name: '南乡',
    unitType: 'yi',
    parentLocationId: 'hanzhong',
    coords: [107.25, 32.95],
    modernName: '陕西省汉中市西乡县城关镇牧马河畔',
    note: '蜀汉析成固南境置南乡邑（张飞长女敬哀皇后及次女张皇后曾涉汉中汤沐封赏）'
  },

  // 绵竹 · 广汉郡 ([104.20, 31.32])
  {
    id: 'c_shifang',
    name: '什邡',
    unitType: 'houguo',
    parentLocationId: 'mianzhu',
    coords: [104.17, 31.13],
    modernName: '四川省德阳市什邡市方亭街道（雍齿封汁方侯国）',
    note: '汉高祖封宿怨雍齿以安功臣之汁方（什邡）侯国，控章山湔水山口'
  },
  {
    id: 'c_qixian_gh',
    name: '郪',
    unitType: 'yi',
    parentLocationId: 'mianzhu',
    coords: [105.08, 31.08],
    modernName: '四川省绵阳市三台县南郪江镇古郪王城',
    note: '东汉初广汉郡原治所，郪江流域盐井丝绸重邑与王侯汤沐食邑'
  },
  {
    id: 'c_xindu_deyang',
    name: '德阳',
    unitType: 'xian',
    parentLocationId: 'mianzhu',
    coords: [105.42, 30.62],
    modernName: '四川省遂宁市船山区东南龙凤镇古德阳城（涪江要津）',
    note: '汉德阳县在遂宁涪江畔（非今德阳市），邓芝早年入蜀任郫邸阁督前寓居广汉德阳！'
  },

  // 江州 · 巴郡 ([106.58, 29.56])
  {
    id: 'c_dianjiang',
    name: '垫江',
    unitType: 'xian',
    parentLocationId: 'jiangzhou',
    coords: [106.27, 29.97],
    modernName: '重庆市合川区合阳城街道（嘉陵江涪江渠江三江汇口）',
    note: '汉垫江即今重庆合川三江口！刘备入川与归驻涪水、姜维退保巴蜀水陆总枢纽！'
  },
  {
    id: 'c_fuling',
    name: '枳',
    unitType: 'xian',
    parentLocationId: 'jiangzhou',
    coords: [107.39, 29.70],
    modernName: '重庆市涪陵区敦仁街道乌江入长江口（东侧连涪陵彭水）',
    note: '楚巴枳邑，控乌江（涪陵水）汇入长江口，蜀汉设涪陵郡统领丹兴劲卒！'
  },
  {
    id: 'c_linjiang_zhong',
    name: '临江',
    unitType: 'xian',
    parentLocationId: 'jiangzhou',
    coords: [108.03, 30.29],
    modernName: '重庆市忠县忠州街道（严颜巴郡故里祠庙所在）',
    note: '老将严颜故里（巴郡临江人，“断头将军”忠州得名之源），产柑橘井盐！'
  },
  {
    id: 'c_pingdu_fengdu',
    name: '平都',
    unitType: 'xian',
    parentLocationId: 'jiangzhou',
    coords: [107.73, 29.86],
    modernName: '重庆市丰都县名山街道长江北岸',
    note: '阴长生王方平修道名山，江州下永安三峡之长江大驿'
  },

  // 阆中 · 巴西郡 ([105.97, 31.58])
  {
    id: 'c_anhan',
    name: '安汉',
    unitType: 'houguo',
    parentLocationId: 'langzhong',
    coords: [106.08, 30.84],
    modernName: '四川省南充市顺庆区北舞凤街道古安汉城',
    note: '蜀汉镇北将军王平封“安汉侯”食邑，黄权、谯周（巴西西充国/安汉邻境）故乡圈！'
  },
  {
    id: 'c_dangqu',
    name: '宕渠',
    unitType: 'houguo',
    parentLocationId: 'langzhong',
    coords: [106.95, 30.92],
    modernName: '四川省达州市渠县东北土溪镇城坝遗址（板楯賨人王城）',
    note: '王平故里（巴西宕渠人），建安二十年张飞于宕渠八濛山大破魏名将张郃决胜地，列侯国！'
  },
  {
    id: 'c_xichongguo',
    name: '西充国',
    unitType: 'xian',
    parentLocationId: 'langzhong',
    coords: [105.89, 31.26],
    modernName: '四川省南充市南部县西南楠木镇故城',
    note: '蜀汉大儒谯周与名臣黄权（巴西阆中/西充国界）、马忠（巴西阆中人）桑梓沃邑'
  },
  {
    id: 'c_xuanhan',
    name: '宣汉',
    unitType: 'xian',
    parentLocationId: 'langzhong',
    coords: [107.56, 31.22],
    modernName: '四川省达州市通川区东罗江口',
    note: '大巴山南麓州河要冲，北越荔枝古道通汉中洋县西城'
  },

  // 梓潼 · 梓潼郡 ([105.16, 31.64])
  {
    id: 'c_fucheng',
    name: '涪',
    unitType: 'xian',
    parentLocationId: 'zitong',
    coords: [104.75, 31.47],
    modernName: '四川省绵阳市涪城区芙蓉溪汇涪江口',
    note: '刘备刘璋涪城欢会百日富乐山、庞统献三策袭斩杨怀高沛之入蜀转折重城！'
  },
  {
    id: 'c_baishui',
    name: '白水',
    unitType: 'xian',
    parentLocationId: 'zitong',
    coords: [105.58, 32.55],
    modernName: '四川省广元市青川县东北沙州镇白水关遗址',
    note: '扼白龙江与金牛道入蜀第一关“白水关”，姜维甩脱诸葛绪自白水疾入剑阁险口！'
  },

  // 永安 · 巴东郡 ([109.53, 31.04])
  {
    id: 'c_quren',
    name: '朐忍',
    unitType: 'xian',
    parentLocationId: 'yong_an',
    coords: [108.69, 30.93],
    modernName: '重庆市云阳县双江街道西旧县坪（张桓侯庙对岸）',
    note: '巴东名邑（音蠢闰），坐拥云安大盐场，张飞遇害后头葬阆中或云阳庙祀重镇'
  },
  {
    id: 'c_beijing_bd',
    name: '北井',
    unitType: 'xian',
    parentLocationId: 'yong_an',
    coords: [109.78, 31.42],
    modernName: '重庆市巫溪县城厢镇大宁河盐场',
    note: '大宁河宝源山天然盐泉重县，连通房陵上庸与永安三峡山道'
  },
  {
    id: 'c_yangqu_bd',
    name: '羊渠',
    unitType: 'xian',
    parentLocationId: 'yong_an',
    coords: [108.42, 30.78],
    modernName: '重庆市万州区长滩/武陵镇长江畔（孙吴省入南浦）',
    note: '永安西翼水师储粮屯戍站，罗宪拒吴后方依托'
  },

  // 犍为 · 犍为郡 ([103.87, 30.20])
  {
    id: 'c_bodao',
    name: '僰道',
    unitType: 'dao',
    parentLocationId: 'jianwei',
    coords: [104.64, 28.76],
    modernName: '四川省宜宾市翠屏区金沙江与岷江合流万里长江第一城',
    note: '主西南僰人蛮夷之大“道”，秦开“五尺道”入滇起点，诸葛亮南征安上水路总口！'
  },
  {
    id: 'c_nanan_jw',
    name: '南安',
    unitType: 'houguo',
    parentLocationId: 'jianwei',
    coords: [103.76, 29.56],
    modernName: '四川省乐山市市中区岷江大渡河青衣江三江口',
    note: '蜀汉直臣费诗故里（犍为南安人，封关羽前使荆州），控三江汇流井盐冶铁，列侯国！'
  },
  {
    id: 'c_zizhong',
    name: '资中',
    unitType: 'xian',
    parentLocationId: 'jianwei',
    coords: [104.85, 29.78],
    modernName: '四川省内江市资中县重龙镇沱江畔',
    note: '苌弘与王褒故里，控沱江（中水）贯通成都与巴郡江州东大路'
  },
  {
    id: 'c_niubing',
    name: '牛鞞',
    unitType: 'xian',
    parentLocationId: 'jianwei',
    coords: [104.55, 30.39],
    modernName: '四川省成都市简阳市简城街道沱江渡口',
    note: '蜀汉镇军将军宗预晚年镇东通道与东汉董和初治益州要冲'
  },
  {
    id: 'c_qingyi_dao',
    name: '汉嘉',
    unitType: 'dao',
    parentLocationId: 'jianwei',
    coords: [102.92, 30.14],
    modernName: '四川省雅安市芦山县芦阳街道（原青衣道，阳嘉二年改汉嘉）',
    note: '本名青衣道（主青衣羌夷），蜀汉置汉嘉郡，黄元建兴初曾据汉嘉叛乱为陈曶讨平！'
  },

  // 牂牁 · 牂牁郡 ([107.50, 27.03])
  {
    id: 'c_pingyi_dao',
    name: '平夷道',
    unitType: 'dao',
    parentLocationId: 'zangke',
    coords: [105.92, 27.18],
    modernName: '贵州省毕节市黔西/大方北乌江赤水间',
    note: '控赤水河与乌江上游卢鹿诸夷之山地要道，马忠平牂牁西联朱提通道'
  },
  {
    id: 'c_tanzhi_dao',
    name: '谈指道',
    unitType: 'dao',
    parentLocationId: 'zangke',
    coords: [106.25, 26.02],
    modernName: '贵州省安顺市紫云/长顺北盘江（牂牁江）东源',
    note: '主夜郎遗裔濮僚蛮夷之古道，东吴由郁林溯牂牁江购蜀马必经水道！'
  },
  {
    id: 'c_wulian',
    name: '毋敛',
    unitType: 'xian',
    parentLocationId: 'zangke',
    coords: [107.52, 25.83],
    modernName: '贵州省黔南州独山县北兔场镇毋敛故城',
    note: '东汉西南名儒尹珍（字道真，从许慎受五经归教南域文化始祖）故里！'
  },
  {
    id: 'c_biejie_ye',
    name: '夜郎',
    unitType: 'xian',
    parentLocationId: 'zangke',
    coords: [106.68, 26.25],
    modernName: '贵州省安顺市普定/长顺交界古夜郎邑',
    note: '汉灭夜郎王兴后所置夜郎县，牂牁中部大姓聚邑'
  },

  // 越嶲 · 越嶲郡 ([102.26, 27.88])
  {
    id: 'c_maoniudao',
    name: '旄牛道',
    unitType: 'dao',
    parentLocationId: 'yuexi',
    coords: [102.35, 29.35],
    modernName: '四川省雅安市汉源县清溪镇（大相岭南麓古牦牛城）',
    note: '主牦牛羌叟之咽喉险道，张嶷越嶲太守打通古旄牛道恢复成都直驿之奇功地！'
  },
  {
    id: 'c_huiwu',
    name: '会无',
    unitType: 'xian',
    parentLocationId: 'yuexi',
    coords: [102.25, 26.66],
    modernName: '四川省凉山州会理市城关街道',
    note: '盛产铜铁白银与良漆，诸葛亮驻军会无整师南渡泸水之大营！'
  },
  {
    id: 'c_dingzuo',
    name: '定莋',
    unitType: 'xian',
    parentLocationId: 'yuexi',
    coords: [101.50, 27.43],
    modernName: '四川省凉山州盐源县盐井街道',
    note: '坐拥南中第一盐池与铁矿，叟豪狼岑独占盐铁被太守张嶷单骑诛服收归官营！'
  },
  {
    id: 'c_tai_deng',
    name: '台登',
    unitType: 'xian',
    parentLocationId: 'yuexi',
    coords: [102.30, 28.42],
    modernName: '四川省凉山州冕宁县泸沽镇安宁河畔',
    note: '产天然精铁（火烧成铁），诸葛亮南征首战诱斩越嶲夷王高定之前线要县！'
  },

  // 朱提 · 朱提郡 ([103.72, 27.34])
  {
    id: 'c_tanglang',
    name: '堂琅',
    unitType: 'xian',
    parentLocationId: 'zhuti',
    coords: [103.30, 26.42],
    modernName: '云南省昆明市东川区西北会泽娜姑镇（古堂琅铜山）',
    note: '冠绝两汉三国之东川堂琅巨型铜矿产地，蜀汉铸造“直百五铢”核心钱源！'
  },
  {
    id: 'c_nanchang_zt',
    name: '南广',
    unitType: 'xian',
    parentLocationId: 'zhuti',
    coords: [104.58, 28.15],
    modernName: '云南省昭通市盐津县豆沙关（五尺道石门关秦汉刻石址）',
    note: '扼南广水与五尺道“石门关”一夫当关悬崖绝径，蜀汉延熙中特置南广郡！'
  },
  {
    id: 'c_han_yang_zt',
    name: '汉阳',
    unitType: 'xian',
    parentLocationId: 'zhuti',
    coords: [104.24, 27.12],
    modernName: '贵州省毕节市威宁县草海东岸汉城遗址',
    note: '蜀汉首任庲降都督邓方驻治南昌/汉阳，控滇东北高原牧马草场'
  },

  // 建宁 · 建宁郡/益州郡 ([103.79, 25.50])
  {
    id: 'c_dianchi_xian',
    name: '滇池',
    unitType: 'xian',
    parentLocationId: 'jianning',
    coords: [102.74, 24.68],
    modernName: '云南省昆明市晋宁区晋城镇（石寨山古滇王金印出土地）',
    note: '古滇国都城与东汉益州郡旧治，雍闿孟获起兵与诸葛亮滇池会师决胜名邑！'
  },
  {
    id: 'c_yu_yuan',
    name: '俞元',
    unitType: 'xian',
    parentLocationId: 'jianning',
    coords: [102.91, 24.58],
    modernName: '云南省玉溪市澄江市右所镇抚仙湖北岸',
    note: '蜀汉庲降都督李恢故里（建宁俞元人，单骑说马超、中路破昆明功勋卓著）！'
  },
  {
    id: 'c_jianling_yn',
    name: '建伶',
    unitType: 'xian',
    parentLocationId: 'jianning',
    coords: [102.68, 25.08],
    modernName: '云南省昆明市五华/盘龙区昆明坝子北',
    note: '昆明池北岸大姓爨氏、孟氏聚居沃邑，李恢被围于昆明突起大破叛夷处'
  },
  {
    id: 'c_nongdong',
    name: '弄栋',
    unitType: 'xian',
    parentLocationId: 'jianning',
    coords: [102.18, 25.70],
    modernName: '云南省楚雄州姚安县栋川镇北旧城',
    note: '诸葛亮析建宁、永昌置“云南郡”（云南作为政区专名始于蜀汉建兴三年225年！）核心重县'
  },

  // 永昌 · 永昌郡 ([99.16, 25.12])
  {
    id: 'c_bonandao',
    name: '博南道',
    unitType: 'dao',
    parentLocationId: 'yongchang',
    coords: [99.53, 25.46],
    modernName: '云南省大理州永平县西南博南镇曲硐（兰津古渡霁虹桥东）',
    note: '《汉武开博南歌》“渡兰仓，为他人”西南丝路极险古道，吕凯断博南道拒雍闿忠节要塞！'
  },
  {
    id: 'c_ailao',
    name: '哀牢',
    unitType: 'xian',
    parentLocationId: 'yongchang',
    coords: [99.32, 24.85],
    modernName: '云南省保山市施甸县甸阳镇东哀牢故城',
    note: '哀牢王柳貌率五十五万口内属置县，产琥珀琉璃光珠孔雀翡翠'
  },
  {
    id: 'c_yeyu',
    name: '叶榆',
    unitType: 'xian',
    parentLocationId: 'yongchang',
    coords: [100.16, 25.70],
    modernName: '云南省大理白族自治州大理市喜洲镇故叶榆城（洱海西岸）',
    note: '苍山洱海（叶榆泽）首善名邑，蜀汉云南郡东重镇，吕凯受封云南太守辖境！'
  },
  {
    id: 'c_嶲tang',
    name: '嶲唐',
    unitType: 'xian',
    parentLocationId: 'yongchang',
    coords: [99.38, 25.88],
    modernName: '云南省大理州云龙县西南旧州镇澜沧江畔',
    note: '澜沧江盐井峡谷重镇，汉军击破封离哀牢夷驻屯古塞'
  },

  // 阴平 · 阴平郡 ([104.68, 32.95])
  {
    id: 'c_yinping_dao',
    name: '阴平道',
    unitType: 'dao',
    parentLocationId: 'yinping',
    coords: [104.82, 32.78],
    modernName: '甘肃省陇南市文县城关镇东南玉垒关西',
    note: '主白马氐羌之县道，景耀六年邓艾率万余精卒翻摩天岭“偷渡阴平”凿山架栈起点！'
  },
  {
    id: 'c_gangshidao',
    name: '刚氐道',
    unitType: 'dao',
    parentLocationId: 'yinping',
    coords: [104.55, 32.42],
    modernName: '四川省绵阳市平武县龙安镇东涪江源（古刚氏道）',
    note: '主涪水上游刚氐部族之深山险道，邓艾奇兵潜行七百里无人区穿越带！'
  },
  {
    id: 'c_dianshidao',
    name: '甸氐道',
    unitType: 'dao',
    parentLocationId: 'yinping',
    coords: [104.12, 33.16],
    modernName: '四川省阿坝州九寨沟县东北双河白水江谷地（古甸氏道）',
    note: '控白水江源甸氐、白马氐通道，姜维自沓中东撤阴平桥头必经边道！'
  },

  // ============================================================================
  // 4. 交州刺史部 (jiaozhou) — 番禺(南海)、广信(苍梧)、合浦、郁林、龙编(交趾)、九真、日南、朱崖
  // ============================================================================
  // 番禺 · 南海郡 ([113.26, 23.13])
  {
    id: 'c_boluo',
    name: '博罗',
    unitType: 'xian',
    parentLocationId: 'panyu',
    coords: [114.28, 23.17],
    modernName: '广东省惠州市博罗县罗阳街道罗浮山南麓',
    note: '道教第七洞天罗浮山名邑，东江水路屏护番禺东门'
  },
  {
    id: 'c_zengcheng',
    name: '增城',
    unitType: 'xian',
    parentLocationId: 'panyu',
    coords: [113.86, 23.29],
    modernName: '广东省广州市增城区东北正果镇古增城址',
    note: '建安六年东汉末交州新析置古县，因昆仑增城阆风嘉名立邑'
  },
  {
    id: 'c_longchuan',
    name: '龙川',
    unitType: 'xian',
    parentLocationId: 'panyu',
    coords: [114.78, 23.82],
    modernName: '广东省河源市东源/龙川佗城东江航道',
    note: '秦龙川令赵佗龙兴古邑，控东江上游接赣闽山道要塞'
  },
  {
    id: 'c_sihui',
    name: '四会',
    unitType: 'xian',
    parentLocationId: 'panyu',
    coords: [112.69, 23.35],
    modernName: '广东省肇庆市四会市城中街道（西、北、绥、龙江四水会流）',
    note: '四水交汇咽喉，步骘自苍梧广信顺流东下番禺首克要津'
  },
  {
    id: 'c_zhongsu',
    name: '中宿',
    unitType: 'xian',
    parentLocationId: 'panyu',
    coords: [113.02, 23.72],
    modernName: '广东省清远市清城区西北飞来峡镇中宿峡',
    note: '控北江浈水出五岭南下广州之飞来峡天险锁钥'
  },

  // 广信 · 苍梧郡 ([111.30, 23.48])
  {
    id: 'c_fengchuan',
    name: '封阳',
    unitType: 'xian',
    parentLocationId: 'guangxin',
    coords: [111.52, 23.68],
    modernName: '广东省肇庆市封开县北渔涝镇贺江畔（连封川江口）',
    note: '贺江水运咽喉，连接零陵萌渚岭古道与西江广信之北门'
  },
  {
    id: 'c_gaoyao',
    name: '高要',
    unitType: 'xian',
    parentLocationId: 'guangxin',
    coords: [112.45, 23.03],
    modernName: '广东省肇庆市端州/高要区羚羊峡口',
    note: '扼西江三峡羚羊峡险道，产端石铜铁，苍梧与南海分界雄县'
  },
  {
    id: 'c_duanxi',
    name: '端溪',
    unitType: 'xian',
    parentLocationId: 'guangxin',
    coords: [111.78, 23.14],
    modernName: '广东省肇庆市德庆县德城街道西江北岸',
    note: '西江黄金水道中枢，士燮家族苍梧世系渊源重邑'
  },
  {
    id: 'c_mengling',
    name: '猛陵',
    unitType: 'xian',
    parentLocationId: 'guangxin',
    coords: [110.95, 23.58],
    modernName: '广西壮族自治区梧州市藤县东北濛江镇浔江口',
    note: '东汉名将袁安曾议边政要地，控浔江与蒙江交汇口'
  },

  // 合浦 · 合浦郡 ([109.20, 21.67])
  {
    id: 'c_xuwen',
    name: '徐闻',
    unitType: 'xian',
    parentLocationId: 'hepu',
    coords: [110.16, 20.33],
    modernName: '广东省湛江市徐闻县西南二桥村汉港遗址',
    note: '《汉书·地理志》所载中国海上丝绸之路官方最南始发港，渡琼州海峡治珠崖母港！'
  },
  {
    id: 'c_gaoliang',
    name: '高凉',
    unitType: 'xian',
    parentLocationId: 'guangxin',
    coords: [111.75, 22.16],
    modernName: '广东省阳江市阳东区北大八镇高凉故城',
    note: '建安二十五年孙权置高凉郡治，吕岱、陆胤抚定高凉渠帅重镇！'
  },
  {
    id: 'c_linyun',
    name: '临允',
    unitType: 'xian',
    parentLocationId: 'hepu',
    coords: [110.55, 22.25],
    modernName: '广东省茂名市信宜市西南北流江源通道',
    note: '控合浦东通高凉苍梧山海走廊之要冲古邑'
  },
  {
    id: 'c_hepu_sai',
    name: '平山',
    unitType: 'xian',
    parentLocationId: 'hepu',
    coords: [109.68, 22.02],
    modernName: '广西壮族自治区钦州市浦北县东北泉水镇故城',
    note: '东吴析合浦北境置平山县，护卫南流江入海珠池防线'
  },
  {
    id: 'c_zhulu',
    name: '朱卢',
    unitType: 'xian',
    parentLocationId: 'hepu',
    coords: [110.08, 22.38],
    modernName: '广西壮族自治区玉林市州佩（南流江上游鬼门关通道）',
    note: '控郁江连接合浦北部湾海口之“鬼门关”南流江陆水联运咽喉！'
  },

  // 郁林 · 郁林郡 ([109.60, 23.10])
  {
    id: 'c_alin',
    name: '阿林',
    unitType: 'xian',
    parentLocationId: 'yulin',
    coords: [110.08, 23.38],
    modernName: '广西壮族自治区贵港市桂平市东南寻旺乡黔郁交汇处',
    note: '郁江与黔江合流成浔江总口，陆绩治郁林水师巡江要邑'
  },
  {
    id: 'c_guilin_yl',
    name: '潭中',
    unitType: 'xian',
    parentLocationId: 'yulin',
    coords: [109.41, 24.31],
    modernName: '广西壮族自治区柳州市城中/马鞍山柳江湾',
    note: '控柳江（潭水）通黔南牂牁水道，吴凤凰三年分郁林置桂林郡要地'
  },
  {
    id: 'c_zengshi',
    name: '增食',
    unitType: 'xian',
    parentLocationId: 'yulin',
    coords: [108.62, 23.18],
    modernName: '广西壮族自治区南宁市宾阳县东北高田（接上林东红水河）',
    note: '东吴使臣自交州溯红水河（牂牁水）赴蜀汉买马通使之西路大站'
  },
  {
    id: 'c_lingfang',
    name: '领方',
    unitType: 'xian',
    parentLocationId: 'yulin',
    coords: [108.92, 23.22],
    modernName: '广西壮族自治区南宁市宾阳县西南新桥镇古领方城',
    note: '郁林西境平原粮仓，吴改临浦郡障护邕江谷地'
  },

  // 龙编 · 交趾郡 ([106.06, 21.10])
  {
    id: 'c_leilou',
    name: '羸𨻻',
    unitType: 'houguo',
    parentLocationId: 'longbian',
    coords: [106.24, 20.98],
    modernName: '越南北宁省顺成县东陇溪古羸𨻻城址',
    note: '交趾古治重邑，士燮开府讲学、中原名士许靖程秉荟萃之文化首邑，汉封列侯邑'
  },
  {
    id: 'c_miling',
    name: '麊冷',
    unitType: 'xian',
    parentLocationId: 'longbian',
    coords: [105.72, 21.18],
    modernName: '越南河内市麊冷县红河北岸夏雷乡',
    note: '控红河（富良江）出云南河口入三角洲顶点，东汉马援铸铜柱平征侧古县，吴置新兴郡'
  },
  {
    id: 'c_fengxi',
    name: '封溪',
    unitType: 'houguo',
    parentLocationId: 'longbian',
    coords: [105.85, 21.14],
    modernName: '越南河内市东英县古螺城遗址（安阳王螺城）',
    note: '马援奏分西于县所置封溪重邑，城郭九重螺垣，陶璜破晋将杨稷外围重镇，列侯邑'
  },
  {
    id: 'c_jiaoxing',
    name: '苟漏',
    unitType: 'xian',
    parentLocationId: 'longbian',
    coords: [105.58, 20.92],
    modernName: '越南河内市石室县底江谷地',
    note: '产红河优质丹砂与细葛，晋将毛炅、董元屯兵拒吴陶璜激战县'
  },

  // 九真 · 九真郡 ([105.78, 19.81])
  {
    id: 'c_jufeng',
    name: '居风',
    unitType: 'xian',
    parentLocationId: 'jiuzhen',
    coords: [105.62, 19.95],
    modernName: '越南清化省东山县马江右岸（东吴改名移风县）',
    note: '铜鼓文化重镇，东吴改居风为“移风”，赵妪起事与陆胤恩信招抚核心邑！'
  },
  {
    id: 'c_xianhuan',
    name: '咸驩',
    unitType: 'xian',
    parentLocationId: 'jiuzhen',
    coords: [105.48, 18.96],
    modernName: '越南乂安省演州县西蓝江平原古咸驩城',
    note: '九真南境大邑，控蓝江平原通日南横山关海滨走廊'
  },
  {
    id: 'c_wubian',
    name: '无编',
    unitType: 'xian',
    parentLocationId: 'jiuzhen',
    coords: [105.82, 20.12],
    modernName: '越南清化省河中县扁山隘口',
    note: '交趾南入九真之神投海口天险门户'
  },

  // 日南 · 日南郡 ([107.12, 16.78])
  {
    id: 'c_zhuwu',
    name: '朱吾',
    unitType: 'xian',
    parentLocationId: 'rinan',
    coords: [106.62, 17.48],
    modernName: '越南广平省洞海市南日丽江口',
    note: '北依横山关要塞，日南北部海港重镇'
  },
  {
    id: 'c_bijing',
    name: '比景',
    unitType: 'xian',
    parentLocationId: 'rinan',
    coords: [106.88, 17.08],
    modernName: '越南广治省永灵县贤良江北（日中立表影在表南比景得名）',
    note: '汉武帝取“日中头下立影当身下”奇观命名比景，东吴海使康泰朱应经行良港！'
  },
  {
    id: 'c_lurong',
    name: '卢容',
    unitType: 'xian',
    parentLocationId: 'rinan',
    coords: [107.58, 16.48],
    modernName: '越南承天顺化省顺化市北香江入海口',
    note: '产紫磨黄金与玳瑁香药，大秦（罗马）与天竺商船停泊贸易海口！'
  },

  // 朱崖 · 珠崖郡 ([110.35, 19.99])
  {
    id: 'c_dan_er',
    name: '儋耳',
    unitType: 'xian',
    parentLocationId: 'zhuya',
    coords: [109.32, 19.68],
    modernName: '海南省儋州市中和镇古儋州城址',
    note: '汉武帝置儋耳郡故治，赤乌五年孙权命陆凯为除儋耳太守跨海登陆抚定名邑！'
  },
  {
    id: 'c_玳瑁_zy',
    name: '玳瑁',
    unitType: 'xian',
    parentLocationId: 'zhuya',
    coords: [110.48, 19.25],
    modernName: '海南省琼海市博鳌万泉河口古邑',
    note: '因盛产南海极品玳瑁与大贝得名，珠崖东海岸重邑'
  },

  // 夷洲 · 扬州海表 ([120.95, 23.75])
  {
    id: 'c_yizhou_anchorage',
    name: '山夷聚',
    unitType: 'dao',
    parentLocationId: 'yizhou_island',
    coords: [120.32, 23.08],
    modernName: '台湾省台南市安平至嘉南平原西岸古港湾',
    note: '黄龙二年卫温、诸葛直万人船队登岸夷洲驻泊与沈莹《临海水土志》所载山夷大聚！'
  }
];
