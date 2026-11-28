import type { SubCountyNode } from '../types/sanguo';

export const NORTH_COUNTIES: SubCountyNode[] = [
  // ============================================================================
  // 1. 司隶校尉部 (sili) — 河南尹、京兆尹、河内、河东、弘农、左冯翊、右扶风、平阳
  // ============================================================================
  // 洛阳 · 河南尹 ([112.62, 34.72])
  {
    id: 'c_yanshi',
    name: '偃师',
    unitType: 'xian',
    parentLocationId: 'luoyang',
    coords: [112.82, 34.73],
    modernName: '河南省洛阳市偃师区',
    note: '古西亳尸乡，洛阳东郊首邑，曹魏太学与首阳山陵寝要地'
  },
  {
    id: 'c_gong',
    name: '巩',
    unitType: 'xian',
    parentLocationId: 'luoyang',
    coords: [112.98, 34.78],
    modernName: '河南省郑州市巩义市孝义街道西南',
    note: '伊洛入河之口，东周巩伯故国，钟会伐蜀后姜维密谋复汉旧闻重邑'
  },
  {
    id: 'c_chenggao',
    name: '成皋',
    unitType: 'xian',
    parentLocationId: 'luoyang',
    coords: [113.32, 34.81],
    modernName: '河南省郑州市荥阳市汜水镇东',
    note: '虎牢关所依托之名县，曹操讨董荥阳汴水交战之所'
  },
  {
    id: 'c_xinzheng',
    name: '新郑',
    unitType: 'xian',
    parentLocationId: 'luoyang',
    coords: [113.72, 34.39],
    modernName: '河南省郑州市新郑市',
    note: '春秋郑韩故都，河南尹东南门户'
  },
  {
    id: 'c_zhongmou',
    name: '中牟',
    unitType: 'xian',
    parentLocationId: 'luoyang',
    coords: [114.01, 34.62],
    modernName: '河南省郑州市中牟县东',
    note: '曹操刺董出奔被县吏执而义释之地，官渡古战场母县'
  },
  {
    id: 'c_mi',
    name: '密',
    unitType: 'xian',
    parentLocationId: 'luoyang',
    coords: [113.42, 34.48],
    modernName: '河南省郑州市新密市东南大隗镇',
    note: '大郐山麓要邑，东汉太傅卓茂仁政教化名县'
  },
  {
    id: 'c_pingyin',
    name: '平阴',
    unitType: 'yi',
    parentLocationId: 'luoyang',
    coords: [112.42, 34.86],
    modernName: '河南省洛阳市孟津区东北白鹤镇',
    note: '汉皇室汤沐邑，控黄河小平津南岸，董卓夜袭王匡渡河处'
  },

  // 长安 · 京兆尹 ([108.88, 34.33])
  {
    id: 'c_xinfeng',
    name: '新丰',
    unitType: 'yi',
    parentLocationId: 'changan',
    coords: [109.24, 34.39],
    modernName: '陕西省西安市临潼区新丰街道',
    note: '汉太上皇汤沐邑，鸿门宴故址，长安东门驰道首站'
  },
  {
    id: 'c_duling',
    name: '杜陵',
    unitType: 'yi',
    parentLocationId: 'changan',
    coords: [109.04, 34.16],
    modernName: '陕西省西安市雁塔区曲江东南三兆村',
    note: '汉宣帝陵邑与皇后汤沐邑，京兆杜氏（杜畿、杜恕、杜预）世家望族祖籍'
  },
  {
    id: 'c_lantian',
    name: '蓝田',
    unitType: 'xian',
    parentLocationId: 'changan',
    coords: [109.32, 34.15],
    modernName: '陕西省西安市蓝田县西白鹿原北',
    note: '秦岭峣关蓝田关北口，产美玉，曹操遣刘雄鸣招抚关中要邑'
  },
  {
    id: 'c_zhengxian',
    name: '郑',
    unitType: 'xian',
    parentLocationId: 'changan',
    coords: [109.72, 34.51],
    modernName: '陕西省渭南市华州区北',
    note: '郑桓公始封故都，渭水南岸通潼关重镇'
  },
  {
    id: 'c_huayin',
    name: '华阴',
    unitType: 'xian',
    parentLocationId: 'changan',
    coords: [110.08, 34.56],
    modernName: '陕西省渭南市华阴市太华山北',
    note: '西岳华山脚下，四世三公杨震、杨彪、杨修家族故里，潼关后卫'
  },

  // 河内 · 河内郡 ([113.30, 35.08])
  {
    id: 'c_wenxian',
    name: '温',
    unitType: 'xian',
    parentLocationId: 'henei',
    coords: [113.08, 34.94],
    modernName: '河南省焦作市温县西南招贤镇',
    note: '司马懿、司马师、司马昭、司马炎家族故里（温县孝敬里），西晋龙兴祖地'
  },
  {
    id: 'c_shan_zhi',
    name: '轵',
    unitType: 'xian',
    parentLocationId: 'henei',
    coords: [112.66, 35.07],
    modernName: '河南省济源市南轵城镇',
    note: '扼“太行八陉”第一陉轵关陉出口，通河东并州咽喉'
  },
  {
    id: 'c_yewang',
    name: '野王',
    unitType: 'xian',
    parentLocationId: 'henei',
    coords: [112.94, 35.14],
    modernName: '河南省焦作市沁阳市城区',
    note: '扼太行陉与天井关南口，沁水水利膏腴雄县'
  },
  {
    id: 'c_xiuwu',
    name: '修武',
    unitType: 'yi',
    parentLocationId: 'henei',
    coords: [113.45, 35.24],
    modernName: '河南省焦作市修武县城关',
    note: '汉修武长公主汤沐邑，韩延寿治绩与竹林七贤山阳故墟邻邑'
  },
  {
    id: 'c_ji',
    name: '汲',
    unitType: 'xian',
    parentLocationId: 'henei',
    coords: [114.02, 35.41],
    modernName: '河南省新乡市卫辉市西南汲城村',
    note: '古牧野之战地，西晋汲冢竹书纪年出土名县'
  },
  {
    id: 'c_qinshui',
    name: '沁水',
    unitType: 'yi',
    parentLocationId: 'henei',
    coords: [112.56, 35.22],
    modernName: '河南省济源市东北克井镇沁水故城',
    note: '汉明帝女沁水长公主汤沐邑（窦宪夺沁水公主园田典故地）'
  },

  // 河东 · 河东郡 ([111.12, 35.15])
  {
    id: 'c_xieliang',
    name: '解',
    unitType: 'xian',
    parentLocationId: 'hedong',
    coords: [110.86, 34.93],
    modernName: '山西省运城市盐湖区解州镇（古解良）',
    note: '关羽故里（河东解良人），坐拥解池天然盐赋重镇'
  },
  {
    id: 'c_wenxi',
    name: '闻喜',
    unitType: 'xian',
    parentLocationId: 'hedong',
    coords: [111.22, 35.36],
    modernName: '山西省运城市闻喜县桐城镇',
    note: '河东裴氏（裴潜、裴秀、裴松之）宰相世家祖籍，汉武帝闻破南越改名'
  },
  {
    id: 'c_fenshui_hedong',
    name: '汾阴',
    unitType: 'xian',
    parentLocationId: 'hedong',
    coords: [110.58, 35.34],
    modernName: '山西省运城市万荣县西南荣河镇庙前村',
    note: '汾水汇入黄河交口后土祠所在，徐晃渡河策应之北翼'
  },
  {
    id: 'c_jiangxian',
    name: '绛',
    unitType: 'yi',
    parentLocationId: 'hedong',
    coords: [111.52, 35.58],
    modernName: '山西省运城市新绛县南泉掌镇',
    note: '春秋晋都故绛，周勃封绛侯食邑，东汉设绛邑（县邑）'
  },
  {
    id: 'c_yishi',
    name: '猗氏',
    unitType: 'xian',
    parentLocationId: 'hedong',
    coords: [110.72, 35.16],
    modernName: '山西省运城市临猗县南牛杜镇猗氏故城',
    note: '猗顿畜牧盐铁致富故地，曹魏名将徐晃（河东杨县/猗氏邻境）活动圈'
  },

  // 弘农 · 弘农郡 ([110.87, 34.48])
  {
    id: 'c_shanxian',
    name: '陕',
    unitType: 'xian',
    parentLocationId: 'hongnong',
    coords: [111.18, 34.76],
    modernName: '河南省三门峡市湖滨区陕州故城',
    note: '周公召公分陕而治古邑，献帝东归自茅津渡河处'
  },
  {
    id: 'c_mianchi',
    name: '渑池',
    unitType: 'xian',
    parentLocationId: 'hongnong',
    coords: [111.76, 34.76],
    modernName: '河南省三门峡市渑池县城关',
    note: '秦赵渑池之会故地，崤山北道东段驿站重县'
  },
  {
    id: 'c_xinan_han',
    name: '新安',
    unitType: 'xian',
    parentLocationId: 'hongnong',
    coords: [112.14, 34.73],
    modernName: '河南省洛阳市新安县城关镇',
    note: '汉武帝东移汉函谷关所在，拱卫洛阳西门六十里要塞'
  },
  {
    id: 'c_lushi',
    name: '卢氏',
    unitType: 'xian',
    parentLocationId: 'hongnong',
    coords: [111.04, 34.05],
    modernName: '河南省三门峡市卢氏县城关',
    note: '洛水上游熊耳深山险县，南通商洛武关道'
  },

  // 左冯翊 ([109.82, 34.78])
  {
    id: 'c_wannian',
    name: '万年',
    unitType: 'yi',
    parentLocationId: 'fengyi',
    coords: [109.26, 34.64],
    modernName: '陕西省西安市阎良区武屯街道栎阳故城',
    note: '汉太上皇万年陵汤沐邑，秦献公孝公旧都栎阳'
  },
  {
    id: 'c_gaoling',
    name: '高陵',
    unitType: 'xian',
    parentLocationId: 'fengyi',
    coords: [109.08, 34.54],
    modernName: '陕西省西安市高陵区鹿苑街道西南',
    note: '东汉左冯翊原郡治，泾渭分明交汇要冲'
  },
  {
    id: 'c_chiyang',
    name: '池阳',
    unitType: 'xian',
    parentLocationId: 'fengyi',
    coords: [108.92, 34.63],
    modernName: '陕西省咸阳市泾阳县西北云阳镇',
    note: '郑国渠与白渠渠首所在，关中渭北粮仓命脉'
  },
  {
    id: 'c_pinyang',
    name: '频阳',
    unitType: 'xian',
    parentLocationId: 'fengyi',
    coords: [109.32, 34.88],
    modernName: '陕西省渭南市富平县东北美原镇',
    note: '秦名将王翦故里，控渭北高原通北地郡孔道'
  },
  {
    id: 'c_xiayang',
    name: '夏阳',
    unitType: 'xian',
    parentLocationId: 'fengyi',
    coords: [110.42, 35.38],
    modernName: '陕西省渭南市韩城市南芝川镇少梁故城',
    note: '史圣司马迁故里，控龙门禹门口黄河西岸渡津'
  },

  // 右扶风 ([108.28, 34.28])
  {
    id: 'c_meiyang',
    name: '美阳',
    unitType: 'yi',
    parentLocationId: 'fufeng',
    coords: [107.88, 34.43],
    modernName: '陕西省宝鸡市扶风县北法门镇美阳故城',
    note: '周原岐阳古邑，东汉皇室汤沐邑，马超韩遂关西兵源重地'
  },
  {
    id: 'c_maoling',
    name: '茂陵',
    unitType: 'yi',
    parentLocationId: 'fufeng',
    coords: [108.57, 34.34],
    modernName: '陕西省咸阳市兴平市东北南位镇茂陵',
    note: '汉武帝茂陵邑及马援、马腾、马超扶风茂陵家族本贯！'
  },
  {
    id: 'c_meixian_wu',
    name: '郿',
    unitType: 'xian',
    parentLocationId: 'fufeng',
    coords: [107.76, 34.29],
    modernName: '陕西省宝鸡市眉县东常兴镇郿城址',
    note: '法正故里，董卓筑“万岁坞”（郿坞）积粟三十年及司马懿屯军拒蜀重镇'
  },
  {
    id: 'c_yongxian',
    name: '雍',
    unitType: 'xian',
    parentLocationId: 'fufeng',
    coords: [107.39, 34.52],
    modernName: '陕西省宝鸡市凤翔区南古城村秦雍城',
    note: '秦国三百年故都，关中西翼战略支点'
  },
  {
    id: 'c_qianxian',
    name: '汧',
    unitType: 'xian',
    parentLocationId: 'fufeng',
    coords: [106.92, 34.62],
    modernName: '陕西省宝鸡市陇县南城关镇',
    note: '扼陇山关（大震关）东口，阻击羌氐与蜀军自天水东下第一关县'
  },

  // 平阳 · 平阳郡 ([111.48, 36.06])
  {
    id: 'c_yangxian',
    name: '杨',
    unitType: 'xian',
    parentLocationId: 'pingyang',
    coords: [111.69, 36.26],
    modernName: '山西省临汾市洪洞县东南范村故杨城',
    note: '曹魏五子良将徐晃故里（河东杨县人），献帝东归封徐晃都亭侯之乡'
  },
  {
    id: 'c_xiangling',
    name: '襄陵',
    unitType: 'xian',
    parentLocationId: 'pingyang',
    coords: [111.42, 35.89],
    modernName: '山西省临汾市襄汾县北邓庄镇',
    note: '晋襄公陵邑，贾逵家族（河东襄陵人，西晋开国元勋贾充父）故里'
  },
  {
    id: 'c_huoze',
    name: '濩泽',
    unitType: 'houguo',
    parentLocationId: 'pingyang',
    coords: [112.38, 35.48],
    modernName: '山西省晋城市阳城县西固隆乡泽城',
    note: '东汉列侯国，控中条与王屋山通道'
  },

  // ============================================================================
  // 2. 豫州刺史部 (yuzhou) — 颍川、沛国、陈国、汝南、梁国、小沛
  // ============================================================================
  // 许昌 · 颍川郡 ([113.95, 34.02])
  {
    id: 'c_yangzhai',
    name: '阳翟',
    unitType: 'xian',
    parentLocationId: 'xuchang',
    coords: [113.47, 34.16],
    modernName: '河南省许昌市禹州市钧台街道',
    note: '夏启钧台故都，东汉颍川郡本治，郭嘉、辛毗、徐庶故里！'
  },
  {
    id: 'c_yingyin',
    name: '颍阴',
    unitType: 'houguo',
    parentLocationId: 'xuchang',
    coords: [113.86, 33.84],
    modernName: '河南省许昌市魏都区西南（古颍阴城）',
    note: '荀彧、荀攸、荀谌叔侄及陈群（许/颍阴交界）世家故里，东汉列侯国！'
  },
  {
    id: 'c_linying',
    name: '临颍',
    unitType: 'xian',
    parentLocationId: 'xuchang',
    coords: [113.94, 33.80],
    modernName: '河南省漯河市临颍县西北固厢乡',
    note: '颍水南道重邑，司马懿讨王凌曾进驻临颍受降'
  },
  {
    id: 'c_yanling',
    name: '鄢陵',
    unitType: 'xian',
    parentLocationId: 'xuchang',
    coords: [114.19, 34.10],
    modernName: '河南省许昌市鄢陵县西北古城村',
    note: '郑伯克段于鄢古邑，曹操次子黄须儿曹彰初封鄢陵侯食邑'
  },
  {
    id: 'c_xiangcheng',
    name: '襄城',
    unitType: 'xian',
    parentLocationId: 'xuchang',
    coords: [113.49, 33.85],
    modernName: '河南省许昌市襄城县城关镇',
    note: '汝水要津，扼许都通南阳宛城之方城北口'
  },
  {
    id: 'c_kunyang',
    name: '昆阳',
    unitType: 'xian',
    parentLocationId: 'xuchang',
    coords: [113.36, 33.62],
    modernName: '河南省平顶山市叶县城关街道',
    note: '光武帝刘秀昆阳大战破王莽四十二万大军名城，许都西南门户'
  },
  {
    id: 'c_wuyang_hou',
    name: '舞阳',
    unitType: 'houguo',
    parentLocationId: 'xuchang',
    coords: [113.61, 33.45],
    modernName: '河南省漯河市舞阳县西北北舞渡南',
    note: '樊哙舞阳侯故国，司马懿封舞阳宣文侯食邑！'
  },
  {
    id: 'c_lunshi',
    name: '纶氏',
    unitType: 'yi',
    parentLocationId: 'xuchang',
    coords: [112.92, 34.38],
    modernName: '河南省郑州市登封市西南颍阳镇',
    note: '嵩山南麓皇室汤沐邑，控少室山险道'
  },

  // 谯县 · 沛国 ([115.78, 33.87])
  {
    id: 'c_zan',
    name: '酂',
    unitType: 'houguo',
    parentLocationId: 'qiaoxian',
    coords: [116.16, 34.08],
    modernName: '河南省商丘市永城市西酂城镇',
    note: '萧何初封酂侯故国，东汉列侯国，涡水漕运重镇'
  },
  {
    id: 'c_xiangxian',
    name: '相',
    unitType: 'xian',
    parentLocationId: 'qiaoxian',
    coords: [116.76, 33.98],
    modernName: '安徽省淮北市相山区相山麓',
    note: '东汉沛国国都治所，桓谭故里，曹魏封沛穆王曹林藩都'
  },
  {
    id: 'c_kuxian',
    name: '苦',
    unitType: 'xian',
    parentLocationId: 'qiaoxian',
    coords: [115.42, 33.88],
    modernName: '河南省周口市鹿邑县东太清宫镇',
    note: '老子李耳诞生地厉乡曲仁里，东汉桓帝敕建老子祠名县'
  },
  {
    id: 'c_zhuyi',
    name: '竹邑',
    unitType: 'houguo',
    parentLocationId: 'qiaoxian',
    coords: [116.95, 33.76],
    modernName: '安徽省宿州市埇桥区北符离集镇',
    note: '东汉列侯国，扼睢水蕲水南通淮南要道'
  },

  // 陈县 · 陈国 ([114.88, 33.73])
  {
    id: 'c_yangxia',
    name: '阳夏',
    unitType: 'xian',
    parentLocationId: 'chenxian',
    coords: [114.91, 34.04],
    modernName: '河南省周口市太康县城关回族镇',
    note: '曹魏名臣袁涣及东晋陈郡谢氏祖籍，许都东路重邑'
  },
  {
    id: 'c_xihua',
    name: '西华',
    unitType: 'xian',
    parentLocationId: 'chenxian',
    coords: [114.52, 33.78],
    modernName: '河南省周口市西华县南女娲城址',
    note: '邓艾开颍水淮阳渠万顷军屯核心基地'
  },
  {
    id: 'c_xiang_chen',
    name: '项',
    unitType: 'xian',
    parentLocationId: 'chenxian',
    coords: [114.96, 33.45],
    modernName: '河南省周口市沈丘县西槐店镇南',
    note: '项氏发祥古项国，司马师讨毌丘俭屯兵项城决胜之地'
  },
  {
    id: 'c_changping',
    name: '长平',
    unitType: 'houguo',
    parentLocationId: 'chenxian',
    coords: [114.66, 33.92],
    modernName: '河南省周口市西华县东北长平故城',
    note: '西汉卫青封长平侯故国，东汉列侯国（陈国属邑）'
  },

  // 汝南 · 汝南郡 ([114.63, 32.96])
  {
    id: 'c_shaoling',
    name: '召陵',
    unitType: 'houguo',
    parentLocationId: 'runan',
    coords: [114.18, 33.58],
    modernName: '河南省漯河市召陵区东老窝镇',
    note: '《说文解字》许慎故里，齐桓公召陵之盟古地，东汉列侯国'
  },
  {
    id: 'c_ruyang',
    name: '汝阳',
    unitType: 'xian',
    parentLocationId: 'runan',
    coords: [114.36, 33.61],
    modernName: '河南省周口市商水县西北汤庄乡',
    note: '“四世三公”袁安、袁绍、袁术家族故里（汝南汝阳人）！'
  },
  {
    id: 'c_langling',
    name: '朗陵',
    unitType: 'houguo',
    parentLocationId: 'runan',
    coords: [113.88, 32.74],
    modernName: '河南省驻马店市确山县西南朗陵城',
    note: '东汉列侯国，荀淑曾任朗陵侯相（时称荀朗陵），陈群早年避乱处'
  },
  {
    id: 'c_yang_an',
    name: '阳安',
    unitType: 'houguo',
    parentLocationId: 'runan',
    coords: [114.03, 32.80],
    modernName: '河南省驻马店市确山县北竹沟东',
    note: '东汉列侯国，曹魏李通领阳安都尉大破刘辟、拒袁绍诱招重镇'
  },
  {
    id: 'c_xiping_hou',
    name: '西平',
    unitType: 'houguo',
    parentLocationId: 'runan',
    coords: [114.02, 33.38],
    modernName: '河南省驻马店市西平县柏城镇西',
    note: '冶铁淬剑名城（棠溪宝剑），东汉列侯国，曹操亲征刘备袁谭前驻兵处'
  },
  {
    id: 'c_shenyang',
    name: '慎阳',
    unitType: 'houguo',
    parentLocationId: 'runan',
    coords: [114.36, 32.63],
    modernName: '河南省驻马店市正阳县北傅寨乡',
    note: '东汉名士黄宪（叔度，“汪汪若千顷陂”）故里，列侯国'
  },
  {
    id: 'c_xinyang_hou',
    name: '新阳',
    unitType: 'houguo',
    parentLocationId: 'runan',
    coords: [114.98, 33.12],
    modernName: '安徽省阜阳市界首市北胡集镇',
    note: '东汉汝南列侯国，颍水通淮中游要邑'
  },
  {
    id: 'c_xinxi',
    name: '新息',
    unitType: 'xian',
    parentLocationId: 'runan',
    coords: [114.74, 32.35],
    modernName: '河南省信阳市息县城郊',
    note: '马援封新息侯故邑，曹魏移汝南郡治于此以控淮水上游'
  },

  // 睢阳 · 梁国 ([115.65, 34.38])
  {
    id: 'c_dangshan',
    name: '砀',
    unitType: 'xian',
    parentLocationId: 'suiyang',
    coords: [116.35, 34.42],
    modernName: '安徽省宿州市砀山县东南毛城集',
    note: '汉高祖斩白蛇隐芒砀山名邑，盛产文石与劲卒'
  },
  {
    id: 'c_ningling',
    name: '宁陵',
    unitType: 'houguo',
    parentLocationId: 'suiyang',
    coords: [115.32, 34.45],
    modernName: '河南省商丘市宁陵县城关镇',
    note: '战国信陵君无忌封邑，东汉列侯国，吕布东奔过此'
  },
  {
    id: 'c_yucheng',
    name: '虞',
    unitType: 'xian',
    parentLocationId: 'suiyang',
    coords: [115.86, 34.40],
    modernName: '河南省商丘市虞城县北利民镇',
    note: '夏禹封商均于虞古国，汴水东下徐州咽喉'
  },

  // 小沛 · 沛国北 ([116.93, 34.73])
  {
    id: 'c_feng',
    name: '丰',
    unitType: 'yi',
    parentLocationId: 'xiaopei',
    coords: [116.59, 34.70],
    modernName: '江苏省徐州市丰县凤城街道',
    note: '汉高祖刘邦诞生地中阳里，两汉奉为粉榆社皇室汤沐邑（丰邑）！'
  },
  {
    id: 'c_xiao',
    name: '萧',
    unitType: 'houguo',
    parentLocationId: 'xiaopei',
    coords: [116.95, 34.18],
    modernName: '安徽省宿州市萧县龙城镇',
    note: '古萧国，东汉列侯国，扼彭城西南大山口'
  },

  // ============================================================================
  // 3. 兖州刺史部 (yanzhou) — 山阳、陈留、东郡、鄄城、济阴、泰山、鲁国、东平
  // ============================================================================
  // 昌邑 · 山阳郡 ([116.12, 35.22])
  {
    id: 'c_gaoping_sy',
    name: '高平',
    unitType: 'houguo',
    parentLocationId: 'changyi',
    coords: [116.62, 35.24],
    modernName: '山东省济宁市微山县西北两城镇（接邹城西南）',
    note: '东汉列侯国，“建安七子”王粲（山阳高平人）及魏讽、满宠（昌邑人）邻邑'
  },
  {
    id: 'c_juye',
    name: '巨野',
    unitType: 'xian',
    parentLocationId: 'changyi',
    coords: [116.06, 35.39],
    modernName: '山东省菏泽市巨野县南巨野故城',
    note: '古大野泽获麟之地，李典从父李乾战死薛兰李封巨野之役战场'
  },
  {
    id: 'c_fangyu',
    name: '方与',
    unitType: 'xian',
    parentLocationId: 'changyi',
    coords: [116.58, 34.99],
    modernName: '山东省济宁市鱼台县北王鲁镇',
    note: '扼菏水入泗水航道口，曹操征徐州水陆转运县'
  },
  {
    id: 'c_huling',
    name: '湖陆',
    unitType: 'xian',
    parentLocationId: 'changyi',
    coords: [116.68, 35.12],
    modernName: '山东省济宁市鱼台县东南张黄镇',
    note: '本名湖陵，刘表（山阳高平人）宗族世居山阳东境重邑'
  },

  // 陈留 · 陈留郡 ([114.53, 34.66])
  {
    id: 'c_junyi',
    name: '浚仪',
    unitType: 'yi',
    parentLocationId: 'chenliu',
    coords: [114.32, 34.80],
    modernName: '河南省开封市龙亭/祥符区西北古大梁城',
    note: '战国魏都大梁，东汉长公主汤沐邑，曹操引鸿沟汴水通漕起点'
  },
  {
    id: 'c_yongqiu',
    name: '雍丘',
    unitType: 'xian',
    parentLocationId: 'chenliu',
    coords: [114.78, 34.55],
    modernName: '河南省开封市杞县城关镇',
    note: '夏后氏杞国故都，蔡邕、蔡文姬故里（陈留圉县，紧邻雍丘南），曹植曾封雍丘王！'
  },
  {
    id: 'c_suanzao',
    name: '酸枣',
    unitType: 'xian',
    parentLocationId: 'chenliu',
    coords: [114.25, 35.05],
    modernName: '河南省新乡市延津县西南小店镇酸枣故城',
    note: '初平元年关东诸侯张邈、刘岱、曹操酸枣会盟誓师讨董圣地'
  },
  {
    id: 'c_waihuang',
    name: '外黄',
    unitType: 'xian',
    parentLocationId: 'chenliu',
    coords: [115.02, 34.62],
    modernName: '河南省商丘市民权县西北内黄集外黄故城',
    note: '张耳陈余故迹，曹操初起兵己吾（紧邻外黄南宁陵西）练兵之乡'
  },
  {
    id: 'c_xiangyi',
    name: '襄邑',
    unitType: 'xian',
    parentLocationId: 'chenliu',
    coords: [115.08, 34.43],
    modernName: '河南省商丘市睢县城关镇',
    note: '东汉朝廷织造天子衮冕锦绣之服官所在，典韦故里（陈留己吾）紧接其东'
  },

  // 濮阳 · 东郡 ([115.03, 35.68])
  {
    id: 'c_baima',
    name: '白马',
    unitType: 'xian',
    parentLocationId: 'puyang',
    coords: [114.72, 35.52],
    modernName: '河南省安阳市滑县东老庙乡白马故城',
    note: '东郡太守刘延坚守、关羽策马斩颜良解围之黄河名县'
  },
  {
    id: 'c_dunqiu',
    name: '顿丘',
    unitType: 'xian',
    parentLocationId: 'puyang',
    coords: [115.08, 35.89],
    modernName: '河南省濮阳市清丰县西南古城村',
    note: '曹操早年出任顿丘令政绩斐然，华歆（平原高唐人）青年游学邻境'
  },
  {
    id: 'c_dongwuyang',
    name: '东武阳',
    unitType: 'xian',
    parentLocationId: 'puyang',
    coords: [115.65, 36.08],
    modernName: '山东省聊城市莘县朝城镇',
    note: '曹操领东郡太守初驻治所，臧洪守东武阳孤城抗袁绍一年壮烈殉节处！'
  },
  {
    id: 'c_liaocheng',
    name: '聊城',
    unitType: 'xian',
    parentLocationId: 'puyang',
    coords: [115.92, 36.46],
    modernName: '山东省聊城市东昌府区西北古聊城',
    note: '鲁仲连射书救聊城名邑，控济漯平原交通要冲'
  },

  // 鄄城 · 济阴北 ([115.51, 35.56])
  {
    id: 'c_fanxian',
    name: '范',
    unitType: 'xian',
    parentLocationId: 'juancheng',
    coords: [115.75, 35.82],
    modernName: '山东省聊城市阳谷县西南张秋镇范城址',
    note: '吕布袭兖州时程昱说靳允死守保住曹军渡河退路之“三城”之一！'
  },
  {
    id: 'c_dong_e',
    name: '东阿',
    unitType: 'xian',
    parentLocationId: 'juancheng',
    coords: [116.12, 36.18],
    modernName: '山东省聊城市阳谷县东北阿城镇',
    note: '程昱故里，兖州不失“三城”之一，曹植晚年曾封东阿王'
  },
  {
    id: 'c_linpu',
    name: '廪丘',
    unitType: 'xian',
    parentLocationId: 'juancheng',
    coords: [115.86, 35.64],
    modernName: '山东省菏泽市郓城县西北陈坡乡廪丘故城',
    note: '春秋齐晋交兵重镇，曹操鲍信破黄巾于寿张廪丘间'
  },

  // 定陶 · 济阴郡 ([115.57, 35.07])
  {
    id: 'c_chengshi',
    name: '乘氏',
    unitType: 'houguo',
    parentLocationId: 'dingtao',
    coords: [115.42, 35.25],
    modernName: '山东省菏泽市牡丹区西沙土镇',
    note: '曹魏名将李典故里（山阳巨野/乘氏宗豪），吕布曾驻兵受李乾李整抗击处，列侯国'
  },
  {
    id: 'c_yuanqu',
    name: '冤句',
    unitType: 'xian',
    parentLocationId: 'dingtao',
    coords: [115.26, 35.14],
    modernName: '山东省菏泽市东明县东南小井镇',
    note: '济阴西境要县，曹操自陈留东击定陶吕布进军首站'
  },
  {
    id: 'c_chengyang_jy',
    name: '成阳',
    unitType: 'xian',
    parentLocationId: 'dingtao',
    coords: [115.72, 35.34],
    modernName: '山东省菏泽市牡丹区东北胡集镇尧陵村',
    note: '古尧陵所在（济阴成阳尧祠），汉室奉祀圣邑'
  },

  // 泰山 · 泰山郡 ([117.26, 36.22])
  {
    id: 'c_boxian',
    name: '博',
    unitType: 'xian',
    parentLocationId: 'taishan',
    coords: [117.08, 36.15],
    modernName: '山东省泰安市岱岳区东南旧县村',
    note: '泰山封禅登顶正南门户，鲍信早年募泰山精兵之地'
  },
  {
    id: 'c_liangfu',
    name: '梁父',
    unitType: 'houguo',
    parentLocationId: 'taishan',
    coords: [117.46, 35.98],
    modernName: '山东省泰安市新泰市西天宝镇梁甫故城',
    note: '封泰山禅梁父古礼圣地，诸葛亮隆中好为《梁父吟》典源，列侯国'
  },
  {
    id: 'c_juping',
    name: '巨平',
    unitType: 'houguo',
    parentLocationId: 'taishan',
    coords: [117.02, 35.98],
    modernName: '山东省泰安市宁阳县东北磁窑镇大汶口',
    note: '曹魏五子良将于禁故里（泰山巨平人），东汉列侯国！'
  },
  {
    id: 'c_yingxian',
    name: '嬴',
    unitType: 'xian',
    parentLocationId: 'taishan',
    coords: [117.58, 36.32],
    modernName: '山东省济南市莱芜区西北城子县村',
    note: '古嬴姓发源地，汶水上游冶铁重邑，入齐鲁艾山隘道'
  },
  {
    id: 'c_nancheng_ts',
    name: '南城',
    unitType: 'xian',
    parentLocationId: 'taishan',
    coords: [117.78, 35.42],
    modernName: '山东省临沂市平邑县南郑城镇',
    note: '西晋名将羊祜故里（泰山南城人，蔡邕外孙）！'
  },

  // 鲁县 · 鲁国 ([116.99, 35.60])
  {
    id: 'c_bianxian',
    name: '卞',
    unitType: 'xian',
    parentLocationId: 'luxian',
    coords: [117.39, 35.68],
    modernName: '山东省济宁市泗水县东卞桥镇',
    note: '泗水源头陪尾山麓，武宣卞皇后（曹丕曹植生母）宗源名邑'
  },
  {
    id: 'c_zou',
    name: '邹',
    unitType: 'xian',
    parentLocationId: 'luxian',
    coords: [117.06, 35.34],
    modernName: '山东省济宁市邹城市东南纪王城',
    note: '亚圣孟子故里，峄山秦刻石名邑'
  },
  {
    id: 'c_xue',
    name: '薛',
    unitType: 'xian',
    parentLocationId: 'luxian',
    coords: [117.12, 35.02],
    modernName: '山东省枣庄市滕州市南官桥镇薛国故城',
    note: '孟尝君封邑与奚仲造车故都，徐州名臣薛综祖籍鲁国薛县'
  },
  {
    id: 'c_fan_teng',
    name: '蕃',
    unitType: 'xian',
    parentLocationId: 'luxian',
    coords: [117.16, 35.16],
    modernName: '山东省枣庄市滕州市荆河街道',
    note: '古小邾国与滕国故地，兖徐官道冲衢'
  },

  // 东平 · 东平国 ([116.46, 35.92])
  {
    id: 'c_dongpinglu',
    name: '东平陆',
    unitType: 'houguo',
    parentLocationId: 'dongping',
    coords: [116.64, 35.72],
    modernName: '山东省济宁市汶上县北城关',
    note: '东汉列侯国，汶水通济水要冲，刘桢（东平宁阳邻境，“建安七子”）故乡圈'
  },
  {
    id: 'c_shouzhang',
    name: '寿张',
    unitType: 'xian',
    parentLocationId: 'dongping',
    coords: [116.15, 35.94],
    modernName: '山东省泰安市东平县西南老湖镇（古寿张东）',
    note: '初平三年曹操以寡破众收编三十万“青州兵”决胜县城！'
  },
  {
    id: 'c_xuchang_dp',
    name: '须昌',
    unitType: 'xian',
    parentLocationId: 'dongping',
    coords: [116.25, 36.06],
    modernName: '山东省泰安市东平县西北老湖水面西岸',
    note: '古须句国，济水安民亭漕运大渡'
  },

  // ============================================================================
  // 4. 冀州刺史部 (jizhou) — 魏郡、安平、常山、中山、勃海、河间、赵国、巨鹿、清河
  // ============================================================================
  // 邺城 · 魏郡 ([114.37, 36.28])
  {
    id: 'c_guantao',
    name: '馆陶',
    unitType: 'xian',
    parentLocationId: 'yecheng',
    coords: [115.28, 36.53],
    modernName: '河北省邯郸市馆陶县城关镇',
    note: '汉馆陶长公主旧邑，东汉黄河故道与卫河交汇漕运巨镇'
  },
  {
    id: 'c_neihuang',
    name: '内黄',
    unitType: 'xian',
    parentLocationId: 'yecheng',
    coords: [114.78, 35.96],
    modernName: '河南省安阳市市内黄县城关西',
    note: '曹操救白马后北上攻邺南翼屯粮要县'
  },
  {
    id: 'c_chiqiu',
    name: '斥丘',
    unitType: 'xian',
    parentLocationId: 'yecheng',
    coords: [114.88, 36.32],
    modernName: '河北省邯郸市成安县东南商城镇',
    note: '曹操引漳水开白沟经斥丘东北入清河之水利枢纽'
  },
  {
    id: 'c_wu_an',
    name: '武安',
    unitType: 'xian',
    parentLocationId: 'yecheng',
    coords: [114.18, 36.69],
    modernName: '河北省邯郸市武安市西南固镇',
    note: '白起封武安君故邑，太行东麓鼓山铁矿冶铸中心'
  },
  {
    id: 'c_longlv',
    name: '隆虑',
    unitType: 'yi',
    parentLocationId: 'yecheng',
    coords: [113.82, 36.06],
    modernName: '河南省安阳市林州市城郊（东汉避殇帝讳改林虑）',
    note: '东汉林虑长公主汤沐邑，背倚太行绝壁天平山险塞'
  },
  {
    id: 'c_fanyang_wei',
    name: '繁阳',
    unitType: 'xian',
    parentLocationId: 'yecheng',
    coords: [114.62, 35.84],
    modernName: '河南省安阳市内黄县东北梁庄镇繁阳故城',
    note: '延康元年十月曹丕筑受禅坛受汉献帝禅位登基之历史现场！'
  },
  {
    id: 'c_yin_an',
    name: '阴安',
    unitType: 'yi',
    parentLocationId: 'yecheng',
    coords: [115.05, 36.04],
    modernName: '河南省濮阳市清丰县北瓦屋头镇',
    note: '汉阴安长公主汤沐邑，袁绍谋臣审配（魏郡阴安人）故里！'
  },

  // 信都 · 安平国 ([115.56, 37.56])
  {
    id: 'c_guanjin',
    name: '观津',
    unitType: 'xian',
    parentLocationId: 'xindu',
    coords: [115.88, 37.62],
    modernName: '河北省衡水市武邑县东南审坡镇观津故城',
    note: '乐毅封望诸君及窦太后故里，曹魏名将牵招（安平观津人）故乡！'
  },
  {
    id: 'c_raoyang',
    name: '饶阳',
    unitType: 'xian',
    parentLocationId: 'xindu',
    coords: [115.73, 38.23],
    modernName: '河北省衡水市饶阳县西南故城',
    note: '滹沱河芜蒌亭光武帝豆粥佳话地，曹操开平虏渠起点'
  },
  {
    id: 'c_nan_gong',
    name: '南宫',
    unitType: 'xian',
    parentLocationId: 'xindu',
    coords: [115.39, 37.36],
    modernName: '河北省邢台市南宫市西北旧城',
    note: '冀中农桑大邑，袁尚与袁谭交兵争夺重镇'
  },

  // 真定 · 常山国 ([114.57, 38.14])
  {
    id: 'c_yuanshi',
    name: '元氏',
    unitType: 'xian',
    parentLocationId: 'zhending',
    coords: [114.45, 37.75],
    modernName: '河北省石家庄市元氏县西北故城村',
    note: '《后汉书·郡国志》常山国法定国都，汉三公碑林名邑'
  },
  {
    id: 'c_gaoyi',
    name: '高邑',
    unitType: 'xian',
    parentLocationId: 'zhending',
    coords: [114.61, 37.61],
    modernName: '河北省石家庄市高邑县东花园乡故城',
    note: '光武帝刘秀鄗南千秋亭即位处，东汉冀州刺史早年常驻治所，张郃曾封鄚侯/高邑界'
  },
  {
    id: 'c_duxiang',
    name: '都乡',
    unitType: 'houguo',
    parentLocationId: 'zhending',
    coords: [114.28, 37.86],
    modernName: '河北省石家庄市鹿泉区南铜冶镇西',
    note: '常山国属列侯国，控太行山东麓冶河谷口'
  },
  {
    id: 'c_lingshou',
    name: '灵寿',
    unitType: 'xian',
    parentLocationId: 'zhending',
    coords: [114.38, 38.31],
    modernName: '河北省石家庄市灵寿县西北故城村',
    note: '战国中山国古都，黑山军张燕自太行出击冀州前哨'
  },

  // 中山 · 中山国 ([114.99, 38.51])
  {
    id: 'c_wujixian',
    name: '毋极',
    unitType: 'xian',
    parentLocationId: 'zhongshan',
    coords: [114.97, 38.19],
    modernName: '河北省石家庄市无极县城关',
    note: '曹魏文昭甄皇后（甄宓，曹丕妻、魏明帝曹叡母）故里！'
  },
  {
    id: 'c_tangxian',
    name: '唐',
    unitType: 'xian',
    parentLocationId: 'zhongshan',
    coords: [114.98, 38.75],
    modernName: '河北省保定市唐县东固城村',
    note: '古尧封唐侯故邑，扼倒马关入代郡山道南口'
  },
  {
    id: 'c_anxi',
    name: '安喜',
    unitType: 'xian',
    parentLocationId: 'zhongshan',
    coords: [115.16, 38.48],
    modernName: '河北省保定市定州市东南安喜故城',
    note: '刘备讨黄巾有功初除安喜尉、怒鞭督邮弃官而去之传奇名县！'
  },

  // 南皮 · 勃海郡 ([116.70, 38.04])
  {
    id: 'c_zhangwu',
    name: '章武',
    unitType: 'xian',
    parentLocationId: 'nanpi',
    coords: [117.16, 38.32],
    modernName: '河北省沧州市黄骅市西北旧城镇',
    note: '东汉黄河故道入渤海海口重镇，曹操泛海运粮征辽西起点'
  },
  {
    id: 'c_gaocheng_bh',
    name: '高城',
    unitType: 'xian',
    parentLocationId: 'nanpi',
    coords: [117.22, 37.86],
    modernName: '河北省沧州市盐山县东南杨集乡高城址',
    note: '渤海盐铁官署所在，袁绍勃海起兵粮饷支柱'
  },
  {
    id: 'c_xiuxian',
    name: '修',
    unitType: 'yi',
    parentLocationId: 'nanpi',
    coords: [116.08, 37.66],
    modernName: '河北省衡水市景县南旧城（古蓨县）',
    note: '周亚夫封条侯故邑，东汉皇亲食邑，勃海西界冲要'
  },

  // 河间 · 河间国 ([116.22, 38.18])
  {
    id: 'c_maoxian',
    name: '鄚',
    unitType: 'xian',
    parentLocationId: 'hejian',
    coords: [116.08, 38.72],
    modernName: '河北省沧州市任丘市北鄚州镇',
    note: '曹魏五子良将张郃故里（河间鄚人，封鄚侯）！扁鹊祠名邑'
  },
  {
    id: 'c_gaoyang',
    name: '高阳',
    unitType: 'xian',
    parentLocationId: 'hejian',
    coords: [115.78, 38.68],
    modernName: '河北省保定市高阳县东旧城村',
    note: '北魏至唐高阳许氏（许攸河北族裔圈）与曹魏名臣邢颙（河间鄚/高阳界）活动地'
  },
  {
    id: 'c_wen_an',
    name: '文安',
    unitType: 'xian',
    parentLocationId: 'hejian',
    coords: [116.46, 38.86],
    modernName: '河北省廊坊市文安县东柳河镇',
    note: '九河下梢大泽重县，公孙瓒易京东翼屏障'
  },

  // 邯郸 · 赵国 ([114.48, 36.60])
  {
    id: 'c_bairen',
    name: '柏人',
    unitType: 'xian',
    parentLocationId: 'handan',
    coords: [114.68, 37.38],
    modernName: '河北省邢台市隆尧县西双碑乡柏人城',
    note: '汉高祖“柏人者，迫于人也”不宿而去典故名城，赵国北界要冲'
  },
  {
    id: 'c_xiangguo',
    name: '襄国',
    unitType: 'xian',
    parentLocationId: 'handan',
    coords: [114.50, 37.06],
    modernName: '河北省邢台市襄都区古襄国城',
    note: '战国赵信都、项羽立张耳为常山王都襄国，太行东麓大邑'
  },
  {
    id: 'c_yiyang_zhao',
    name: '易阳',
    unitType: 'xian',
    parentLocationId: 'handan',
    coords: [114.68, 36.75],
    modernName: '河北省邯郸市永年区西阳城固村',
    note: '曹操围邺时易阳令韩范举县归降获封关内侯示范河北之地'
  },

  // 巨鹿 · 巨鹿郡 ([115.10, 37.22])
  {
    id: 'c_guangzong',
    name: '广宗',
    unitType: 'xian',
    parentLocationId: 'julu',
    coords: [115.26, 37.08],
    modernName: '河北省邢台市威县东（接广宗东南）故广宗城',
    note: '张角、张梁黄巾主力大本营，卢植围城与皇甫嵩夜袭破张梁决战城！'
  },
  {
    id: 'c_xiaquyang',
    name: '下曲阳',
    unitType: 'xian',
    parentLocationId: 'julu',
    coords: [114.96, 37.60],
    modernName: '河北省石家庄市晋州市西鼓城村',
    note: '皇甫嵩斩黄巾地公将军张宝十余万众之终局战场，田丰故里（巨鹿人）'
  },
  {
    id: 'c_pingxiang',
    name: '巨鹿',
    unitType: 'xian',
    parentLocationId: 'julu',
    coords: [115.02, 37.04],
    modernName: '河北省邢台市平乡县西南平乡镇古巨鹿城',
    note: '项羽破釜沉舟巨鹿之战古县，大陆泽南岸要冲'
  },

  // 清河 · 清河国 ([115.68, 36.95])
  {
    id: 'c_dongwucheng',
    name: '东武城',
    unitType: 'houguo',
    parentLocationId: 'qinghe',
    coords: [115.96, 37.22],
    modernName: '山东省德州市武城县西饶阳店北',
    note: '曹魏名臣崔琰故里（清河东武城崔氏望族），东汉列侯国！'
  },
  {
    id: 'c_shuxian',
    name: '鄃',
    unitType: 'xian',
    parentLocationId: 'qinghe',
    coords: [116.12, 36.88],
    modernName: '山东省聊城市夏津县城关镇',
    note: '曹魏后将军朱灵故里（清河鄃县人），卫河古渡重邑'
  },

  // ============================================================================
  // 5. 徐州刺史部 (xuzhou) — 东海、下邳、彭城、广陵、琅邪
  // ============================================================================
  // 郯县 · 东海郡 ([118.35, 34.62])
  {
    id: 'c_quxian',
    name: '朐',
    unitType: 'xian',
    parentLocationId: 'tanxian',
    coords: [119.16, 34.56],
    modernName: '江苏省连云港市海州区锦屏山麓古朐城',
    note: '秦始皇立石东海胸山名邑，蜀汉重臣麋竺、麋芳故里（东海朐人，祖世货殖僮客万人）！'
  },
  {
    id: 'c_xiangben',
    name: '襄贲',
    unitType: 'xian',
    parentLocationId: 'tanxian',
    coords: [118.08, 34.78],
    modernName: '山东省临沂市兰陵县南长城镇襄贲故城',
    note: '东海西境粮仓要县，曹操征徐州军锋所经'
  },
  {
    id: 'c_lanling',
    name: '兰陵',
    unitType: 'xian',
    parentLocationId: 'tanxian',
    coords: [117.92, 34.86],
    modernName: '山东省临沂市兰陵县兰陵镇',
    note: '荀子任兰陵令终老名邑，萧氏与王肃（东海兰陵人，王朗子）故里！'
  },
  {
    id: 'c_feixian',
    name: '费',
    unitType: 'houguo',
    parentLocationId: 'tanxian',
    coords: [117.88, 35.28],
    modernName: '山东省临沂市费县西北上冶镇费城址',
    note: '曹操祖父曹腾封费亭侯、曹操袭爵费亭侯食邑，蜀汉贤相费祎家族远源名邑，列侯国！'
  },

  // 下邳 · 下邳国 ([117.95, 34.12])
  {
    id: 'c_huai_pu',
    name: '淮浦',
    unitType: 'xian',
    parentLocationId: 'xiapi',
    coords: [119.28, 33.82],
    modernName: '江苏省淮安市涟水县西涟城镇',
    note: '淮水入黄海河口重镇，陈登治东城广陵海道门户'
  },
  {
    id: 'c_xuyi',
    name: '盱眙',
    unitType: 'xian',
    parentLocationId: 'xiapi',
    coords: [118.52, 33.01],
    modernName: '江苏省淮安市盱眙县东北明祖陵北古县城',
    note: '楚义帝都城，刘备东拒袁术屯兵盱眙、吕布乘虚袭下邳之关键前线！'
  },
  {
    id: 'c_dongcheng',
    name: '东城',
    unitType: 'xian',
    parentLocationId: 'xiapi',
    coords: [117.78, 32.68],
    modernName: '安徽省滁州市定远县东南大桥镇东城遗址',
    note: '项羽乌江前东城快战故地，鲁肃故里（临淮东城人，家富散粮周瑜）！'
  },
  {
    id: 'c_qulv',
    name: '取虑',
    unitType: 'xian',
    parentLocationId: 'xiapi',
    coords: [117.65, 33.86],
    modernName: '江苏省徐州市睢宁县西南邱集镇',
    note: '睢水要津，曹操征陶谦连破取虑、睢陵、夏丘之地'
  },

  // 彭城 · 彭城国 ([117.18, 34.26])
  {
    id: 'c_liuxian',
    name: '留',
    unitType: 'xian',
    parentLocationId: 'pengcheng',
    coords: [116.99, 34.54],
    modernName: '江苏省徐州市沛县东南微山湖畔留城遗址',
    note: '张良遇汉高祖受封留侯故邑，小沛与彭城水陆咽喉'
  },
  {
    id: 'c_fuyang_pc',
    name: '傅阳',
    unitType: 'xian',
    parentLocationId: 'pengcheng',
    coords: [117.56, 34.62],
    modernName: '山东省枣庄市台儿庄区南侯孟村偪阳故城',
    note: '古偪阳国，彭城东北泗水运河门户'
  },
  {
    id: 'c_wuyuan_pc',
    name: '武原',
    unitType: 'xian',
    parentLocationId: 'pengcheng',
    coords: [117.68, 34.35],
    modernName: '江苏省徐州市邳州市西北泇口村',
    note: '东吴名臣严畯（彭城人）、诸葛瑾避乱江东前徐州腹地要邑'
  },

  // 广陵 · 广陵郡 ([119.42, 32.42])
  {
    id: 'c_jiangdu',
    name: '江都',
    unitType: 'xian',
    parentLocationId: 'guangling',
    coords: [119.58, 32.44],
    modernName: '江苏省扬州市江都区西南仙女镇南',
    note: '西汉江都易王故国，孙策母吴夫人早年客居江都结交张纮（广陵人）之地！'
  },
  {
    id: 'c_gaoyou',
    name: '高邮',
    unitType: 'xian',
    parentLocationId: 'guangling',
    coords: [119.44, 32.78],
    modernName: '江苏省扬州市高邮市高邮街道',
    note: '秦王政筑高台置邮亭得名，邗沟漕运中枢驿城'
  },
  {
    id: 'c_sheyang',
    name: '射阳',
    unitType: 'xian',
    parentLocationId: 'guangling',
    coords: [119.48, 33.24],
    modernName: '江苏省扬州市宝应县东北射阳湖镇',
    note: '“建安七子”陈琳（广陵射阳人）故里，广陵太守陈登驻治匡琦破孙策处！'
  },
  {
    id: 'c_tangyi',
    name: '堂邑',
    unitType: 'yi',
    parentLocationId: 'guangling',
    coords: [118.84, 32.36],
    modernName: '江苏省南京市六合区北长芦街道堂邑故城',
    note: '汉武帝姊堂邑长公主（馆陶公主刘嫖）汤沐邑，控滁河入江渡口'
  },

  // 琅邪 · 琅邪国 ([118.34, 35.10])
  {
    id: 'c_yangdu',
    name: '阳都',
    unitType: 'xian',
    parentLocationId: 'langya',
    coords: [118.42, 35.56],
    modernName: '山东省临沂市沂南县南砖埠镇阳都故城',
    note: '诸葛亮、诸葛瑾、诸葛诞、诸葛恪家族故里（琅邪阳都人）！'
  },
  {
    id: 'c_dongguan_ly',
    name: '莒',
    unitType: 'xian',
    parentLocationId: 'langya',
    coords: [118.83, 35.58],
    modernName: '山东省日照市莒县城阳街道',
    note: '古莒国故都（毋忘在莒），建安初曹操析琅邪齐北海置东莞郡治此'
  },
  {
    id: 'c_huaxian_ly',
    name: '华',
    unitType: 'xian',
    parentLocationId: 'langya',
    coords: [118.02, 35.34],
    modernName: '山东省临沂市费县东北方城镇华城址',
    note: '曹魏威虏将军臧霸故里（泰山/琅邪华县人），总督青徐名将桑梓！'
  },
  {
    id: 'c_langya_port',
    name: '琅邪',
    unitType: 'xian',
    parentLocationId: 'langya',
    coords: [119.86, 35.65],
    modernName: '山东省青岛市黄岛区西南琅琊镇夏河城',
    note: '越王勾践徙都、秦始皇筑琅邪台望海古港，青徐海道枢纽'
  },

  // ============================================================================
  // 6. 青州刺史部 (qingzhou) — 齐国、北海、东莱、济南、平原、乐安
  // ============================================================================
  // 临淄 · 齐国 ([118.33, 36.88])
  {
    id: 'c_ban_yang',
    name: '般阳',
    unitType: 'xian',
    parentLocationId: 'linzi',
    coords: [117.96, 36.64],
    modernName: '山东省淄博市淄川区般阳路街道',
    note: '孝水山谷矿冶重邑，控鲁山北麓入齐通道'
  },
  {
    id: 'c_linqu',
    name: '临朐',
    unitType: 'xian',
    parentLocationId: 'linzi',
    coords: [118.54, 36.51],
    modernName: '山东省潍坊市临朐县城关街道',
    note: '南扼齐鲁第一险关穆陵关北口，青徐咽喉'
  },
  {
    id: 'c_guangrao',
    name: '广饶',
    unitType: 'xian',
    parentLocationId: 'linzi',
    coords: [118.41, 37.06],
    modernName: '山东省东营市广饶县乐安街道',
    note: '巨洋水西滨海盐铁富邑，东吴名臣步骘早年避乱江东前齐地邻境'
  },

  // 北海 · 北海国 ([118.78, 36.68])
  {
    id: 'c_gaomi',
    name: '高密',
    unitType: 'houguo',
    parentLocationId: 'beihai',
    coords: [119.62, 36.36],
    modernName: '山东省潍坊市高密市西南姜庄镇故城',
    note: '经学宗师郑玄故里（孔融特立“郑公乡”表门），东汉邓禹高密元侯国！'
  },
  {
    id: 'c_jimo',
    name: '即墨',
    unitType: 'houguo',
    parentLocationId: 'beihai',
    coords: [120.18, 36.58],
    modernName: '山东省青岛市平度市东南古岘镇大朱毛村',
    note: '田单火牛阵破燕千古名城，东汉贾复即墨刚侯食邑（列侯国）！'
  },
  {
    id: 'c_chang_an_hou',
    name: '昌安',
    unitType: 'houguo',
    parentLocationId: 'beihai',
    coords: [119.35, 36.24],
    modernName: '山东省潍坊市安丘市东南城顶山',
    note: '东汉北海属列侯国，控潍水河谷南道'
  },
  {
    id: 'c_duchang',
    name: '都昌',
    unitType: 'xian',
    parentLocationId: 'beihai',
    coords: [119.40, 36.86],
    modernName: '山东省潍坊市昌邑市都昌街道',
    note: '北海相孔融被黄巾管亥重围、太史慈单骑突围请刘备解围之名城！'
  },
  {
    id: 'c_zhuxu',
    name: '朱虚',
    unitType: 'houguo',
    parentLocationId: 'beihai',
    coords: [118.68, 36.34],
    modernName: '山东省潍坊市临朐县东南庙山镇故朱虚城',
    note: '西汉朱虚侯刘章封国，管宁（北海朱虚人，辽东讲学高士）故里！'
  },
  {
    id: 'c_yingling',
    name: '营陵',
    unitType: 'xian',
    parentLocationId: 'beihai',
    coords: [119.02, 36.60],
    modernName: '山东省潍坊市昌乐县东南营丘镇',
    note: '姜太公初封营丘古址，王修（北海营陵人，哭葬袁谭忠臣）故里！'
  },

  // 东莱 · 东莱郡 ([120.52, 37.64])
  {
    id: 'c_yexian',
    name: '掖',
    unitType: 'houguo',
    parentLocationId: 'donglai',
    coords: [119.94, 37.18],
    modernName: '山东省烟台市莱州市文昌路街道',
    note: '西汉东莱郡旧治，东汉列侯国，胶莱海运重镇'
  },
  {
    id: 'c_mouping',
    name: '牟平',
    unitType: 'xian',
    parentLocationId: 'donglai',
    coords: [121.58, 37.39],
    modernName: '山东省烟台市牟平区宁海街道',
    note: '刘宠任东莱太守“一钱太守”清廉佳话地，北航辽东乐浪海港'
  },
  {
    id: 'c_qucheng',
    name: '曲成',
    unitType: 'houguo',
    parentLocationId: 'donglai',
    coords: [120.22, 37.38],
    modernName: '山东省烟台市招远市西北蚕庄镇西曲城',
    note: '曹魏征南将军王基（东莱曲成人）故里，东汉列侯国！'
  },
  {
    id: 'c_buye',
    name: '不夜',
    unitType: 'xian',
    parentLocationId: 'donglai',
    coords: [122.12, 37.28],
    modernName: '山东省威海市荣成市北埠柳镇不夜故城',
    note: '胶东极东成山头古邑，田豫于成山海口伏斩东吴使辽东周贺船队处！'
  },

  // 济南 · 济南国 ([117.34, 36.74])
  {
    id: 'c_licheng',
    name: '历城',
    unitType: 'xian',
    parentLocationId: 'jinan',
    coords: [117.02, 36.67],
    modernName: '山东省济南市历下区老城区',
    note: '大明湖趵突泉名邑，韩信袭齐历下城故址，西晋永嘉移济南治此'
  },
  {
    id: 'c_zouping',
    name: '邹平',
    unitType: 'xian',
    parentLocationId: 'jinan',
    coords: [117.72, 36.96],
    modernName: '山东省滨州市邹平市北孙镇故城',
    note: '伏生口传《尚书》故里，济水下游儒学名邑'
  },
  {
    id: 'c_dongchaoyang',
    name: '东朝阳',
    unitType: 'xian',
    parentLocationId: 'jinan',
    coords: [117.52, 36.88],
    modernName: '山东省济南市章丘区西北高官寨街道',
    note: '曹操任济南相整顿吏治、禁毁城阳景王淫祠核心辖县'
  },

  // 平原 · 平原郡 ([116.38, 37.12])
  {
    id: 'c_zhu_a',
    name: '祝阿',
    unitType: 'houguo',
    parentLocationId: 'pingyuan',
    coords: [116.78, 36.62],
    modernName: '山东省济南市长清区东北晏城北祝阿故城',
    note: '东汉列侯国，控制黄河与济水要津碻磝渡口'
  },
  {
    id: 'c_gaotang',
    name: '高唐',
    unitType: 'xian',
    parentLocationId: 'pingyuan',
    coords: [116.24, 36.86],
    modernName: '山东省聊城市高唐县东鱼丘湖街道',
    note: '曹魏太尉华歆（平原高唐人，“龙头”）故里！'
  },
  {
    id: 'c_ge_xian',
    name: '鬲',
    unitType: 'houguo',
    parentLocationId: 'pingyuan',
    coords: [116.52, 37.42],
    modernName: '山东省德州市陵城区东南神头镇',
    note: '古有鬲氏国，东方朔里籍邻境，东汉列侯国，神算管辂（平原人）故乡圈'
  },
  {
    id: 'c_厌ci',
    name: '厌次',
    unitType: 'houguo',
    parentLocationId: 'pingyuan',
    coords: [117.36, 37.38],
    modernName: '山东省滨州市惠民县东桑落墅镇',
    note: '东方朔故里，曹魏置乐陵国治所，列侯国'
  },

  // 乐安 · 乐安国 ([117.88, 37.13])
  {
    id: 'c_gaixian',
    name: '盖',
    unitType: 'xian',
    parentLocationId: 'le_an',
    coords: [118.18, 36.25],
    modernName: '山东省淄博市沂源县东南中庄镇故盖城',
    note: '沂水源头，曹魏典屯田名臣国渊（乐安盖县人）故里！'
  },
  {
    id: 'c_shouguang',
    name: '寿光',
    unitType: 'xian',
    parentLocationId: 'le_an',
    coords: [118.76, 36.89],
    modernName: '山东省潍坊市寿光市洛城街道',
    note: '古斟灌国，徐幹（北海/乐安剧寿光界，“建安七子”著《中论》）活动名邑'
  },
  {
    id: 'c_bochang',
    name: '博昌',
    unitType: 'xian',
    parentLocationId: 'le_an',
    coords: [118.12, 37.08],
    modernName: '山东省滨州市博兴县南寨郝镇博昌故城',
    note: '济水（小清河）通海航道重县，曹魏名臣任嘏故里'
  },

  // ============================================================================
  // 7. 凉州刺史部 (liangzhou) — 天水/汉阳、武威、陇西、安定、北地、金城、西平、张掖、酒泉、敦煌、武都
  // ============================================================================
  // 冀县 · 汉阳郡/天水郡 ([105.33, 34.75])
  {
    id: 'c_shanggui',
    name: '上邽',
    unitType: 'xian',
    parentLocationId: 'jixian',
    coords: [105.72, 34.58],
    modernName: '甘肃省天水市秦州区城关',
    note: '秦武公首置古县，曹魏移天水郡治此，诸葛亮北伐割上邽麦破郭淮司马懿之地！'
  },
  {
    id: 'c_xianqin',
    name: '显亲',
    unitType: 'houguo',
    parentLocationId: 'jixian',
    coords: [105.68, 34.92],
    modernName: '甘肃省天水市秦安县西北郭嘉镇显亲故城',
    note: '窦融封显亲侯故国，东汉列侯国，控葫芦河谷通街亭大道'
  },
  {
    id: 'c_xixian',
    name: '西',
    unitType: 'xian',
    parentLocationId: 'jixian',
    coords: [105.12, 34.18],
    modernName: '甘肃省陇南市礼县东北盐官镇西县故城',
    note: '秦先祖非子大骆西犬丘故邑，诸葛亮首次北伐拔西县千余家迁汉中之地！'
  },
  {
    id: 'c_huandao',
    name: '獂道',
    unitType: 'dao',
    parentLocationId: 'jixian',
    coords: [104.85, 34.73],
    modernName: '甘肃省天水市武山县东四门镇（古南安郡治）',
    note: '主獂戎蛮夷之县曰道，汉末析置南安郡，猛将庞德（南安獂道人）故里！'
  },
  {
    id: 'c_chengji',
    name: '成纪',
    unitType: 'xian',
    parentLocationId: 'jixian',
    coords: [105.56, 35.22],
    modernName: '甘肃省平凉市静宁县西南治平乡成纪故城',
    note: '伏羲诞生地与飞将军李广故里，天水北门要塞'
  },

  // 姑臧 · 武威郡 ([102.64, 37.93])
  {
    id: 'c_xianmei',
    name: '显美',
    unitType: 'xian',
    parentLocationId: 'guzang',
    coords: [102.18, 38.18],
    modernName: '甘肃省金昌市永昌县东南水源镇',
    note: '张既佯渡显美潜袭姑臧大破卢水胡之战役要冲'
  },
  {
    id: 'c_cangsong',
    name: '仓松',
    unitType: 'xian',
    parentLocationId: 'guzang',
    coords: [102.98, 37.45],
    modernName: '甘肃省武威市古浪县西古浪峡北',
    note: '扼乌鞘岭古浪峡丝路孔道，河西走廊东大门险县'
  },
  {
    id: 'c_lunjian',
    name: '鸾鸟',
    unitType: 'xian',
    parentLocationId: 'guzang',
    coords: [102.82, 37.62],
    modernName: '甘肃省武威市凉州区南张义堡',
    note: '东汉护羌校尉曾驻节重镇，祁连北麓牧马要地'
  },
  {
    id: 'c_xiutu',
    name: '休屠',
    unitType: 'xian',
    parentLocationId: 'guzang',
    coords: [102.85, 38.18],
    modernName: '甘肃省武威市凉州区北四坝镇休屠城',
    note: '匈奴休屠王祭天金人故地，石羊河下游农牧重邑'
  },

  // 狄道 · 陇西郡 ([103.86, 35.39])
  {
    id: 'c_xiangwu',
    name: '襄武',
    unitType: 'xian',
    parentLocationId: 'didao',
    coords: [104.62, 34.96],
    modernName: '甘肃省定西市陇西县东南文峰镇襄武故城',
    note: '曹魏后期陇西郡移治襄武，姜维嘉平六年破斩魏将徐质于襄武之地！'
  },
  {
    id: 'c_shidao',
    name: '氏道',
    unitType: 'dao',
    parentLocationId: 'didao',
    coords: [104.88, 34.12],
    modernName: '甘肃省陇南市礼县西北洮坪乡氏道故址',
    note: '《后汉书·郡国志》载氐羌杂居之蛮夷道，漾水西汉水源流通道'
  },
  {
    id: 'c_yudao',
    name: '予道',
    unitType: 'dao',
    parentLocationId: 'didao',
    coords: [103.56, 34.78],
    modernName: '甘肃省甘南州卓尼县东北洮河谷地',
    note: '东汉陇西郡统辖洮州诸羌之边防蛮夷道，姜维屯田沓中北路门户'
  },
  {
    id: 'c_shouyang_lx',
    name: '首阳',
    unitType: 'xian',
    parentLocationId: 'didao',
    coords: [104.22, 35.15],
    modernName: '甘肃省定西市渭源县东北清源镇',
    note: '渭水源头鸟鼠同穴山麓，通狄道与襄武之驿道枢轴'
  },
  {
    id: 'c_fu_han',
    name: '枹罕',
    unitType: 'xian',
    parentLocationId: 'didao',
    coords: [103.21, 35.60],
    modernName: '甘肃省临夏回族自治州临夏市城关',
    note: '宋建自号“河首平汉王”割据三十余年、建安十九年为夏侯渊攻灭之名城！'
  },

  // 安定 · 安定郡 ([107.12, 35.58])
  {
    id: 'c_chaona',
    name: '朝那',
    unitType: 'xian',
    parentLocationId: 'anding',
    coords: [106.68, 35.35],
    modernName: '甘肃省平凉市崆峒区西北峡门乡古朝那城',
    note: '皇甫嵩、皇甫谧叔侄家族故里（安定朝那人），控萧关古道！'
  },
  {
    id: 'c_gaoping_ad',
    name: '高平',
    unitType: 'xian',
    parentLocationId: 'anding',
    coords: [106.28, 36.01],
    modernName: '宁夏回族自治区固原市原州区城区',
    note: '“高平第一城”，控六盘山萧关与瓦亭关北口咽喉'
  },
  {
    id: 'c_wuzhi_dao',
    name: '乌枝',
    unitType: 'dao',
    parentLocationId: 'anding',
    coords: [106.56, 35.12],
    modernName: '甘肃省平凉市华亭市东安口镇（秦汉乌氏月氏道）',
    note: '秦乌氏倮畜牧通商戎王之地，汉置乌氏/月氏蛮夷道羁縻义渠诸戎'
  },
  {
    id: 'c_鶉yin',
    name: '鹑阴',
    unitType: 'xian',
    parentLocationId: 'jincheng',
    coords: [104.76, 36.55],
    modernName: '甘肃省白银市靖远县西北黄河渡口',
    note: '控靖远黄河古渡，张既潜渡鹯阴/鹑阴奇袭河西要津'
  },

  // 北地 · 北地郡 ([108.68, 35.06])
  {
    id: 'c_fuping_bd',
    name: '富平',
    unitType: 'xian',
    parentLocationId: 'beidi',
    coords: [109.16, 34.82],
    modernName: '陕西省渭南市富平县城关街道（侨置富平）',
    note: '汉张安世封富平侯名邑，北地郡内迁关中渭北侨治重县'
  },
  {
    id: 'c_lingzhou_bd',
    name: '灵州',
    unitType: 'xian',
    parentLocationId: 'beidi',
    coords: [107.88, 35.32],
    modernName: '甘肃省庆阳市宁县西焦村（北地灵州内徙侨聚）',
    note: '汉末壮节侯傅燮、蜀汉傅彤傅佥、曹魏傅嘏家族本贯（北地灵州人）！'
  },
  {
    id: 'c_chudao',
    name: '除道',
    unitType: 'dao',
    parentLocationId: 'beidi',
    coords: [108.45, 35.58],
    modernName: '陕西省延安市黄陵县西南子午岭南麓',
    note: '秦汉北地郡控扼桥山子午岭林胡义渠遗部之边防道'
  },

  // 金城 · 金城郡 ([103.82, 36.06])
  {
    id: 'c_yunwu',
    name: '允吾',
    unitType: 'xian',
    parentLocationId: 'jincheng',
    coords: [102.86, 36.33],
    modernName: '青海省海东市民和回族土族自治县东北下川口村',
    note: '《后汉书·郡国志》金城郡本治（音铅牙），湟水入黄河交汇锁钥'
  },
  {
    id: 'c_yuzhong',
    name: '榆中',
    unitType: 'xian',
    parentLocationId: 'jincheng',
    coords: [104.12, 35.85],
    modernName: '甘肃省兰州市榆中县城关镇',
    note: '蒙恬逐戎“列榆为塞”，曹魏移金城郡治榆中以固陇西门户'
  },
  {
    id: 'c_zhijie',
    name: '枝阳',
    unitType: 'xian',
    parentLocationId: 'jincheng',
    coords: [103.32, 36.73],
    modernName: '甘肃省兰州市永登县城关镇庄浪河畔',
    note: '金城北上乌鞘岭武威之庄浪河谷必经驿站'
  },
  {
    id: 'c_haomen',
    name: '浩亹',
    unitType: 'xian',
    parentLocationId: 'jincheng',
    coords: [103.18, 36.52],
    modernName: '甘肃省兰州市红古区海石湾东大通河口',
    note: '浩亹水（大通河）峡谷险要，霍去病与赵充国屯田破羌名邑'
  },

  // 西平 · 西平郡 ([101.78, 36.62])
  {
    id: 'c_poqiang',
    name: '破羌',
    unitType: 'xian',
    parentLocationId: 'xiping',
    coords: [102.42, 36.48],
    modernName: '青海省海东市乐都区东老鸦城遗址',
    note: '汉宣帝神爵二年赵充国破先零羌置县，湟水中游军屯重镇'
  },
  {
    id: 'c_linqiang_dao',
    name: '临羌道',
    unitType: 'dao',
    parentLocationId: 'xiping',
    coords: [101.25, 36.69],
    modernName: '青海省西宁市湟源县东和平乡古临羌城',
    note: '西控日月山西海（青海湖）与西王母石室盐池之极西护羌边道'
  },
  {
    id: 'c_anyidao',
    name: '安夷道',
    unitType: 'dao',
    parentLocationId: 'xiping',
    coords: [102.08, 36.50],
    modernName: '青海省海东市平安区平安镇',
    note: '主湟中大小榆谷诸羌归化之边邑，郝昭讨平西平叛羌通道'
  },

  // 张掖 · 张掖郡 ([100.45, 38.93])
  {
    id: 'c_shandan',
    name: '删丹',
    unitType: 'xian',
    parentLocationId: 'zhangye',
    coords: [101.08, 38.78],
    modernName: '甘肃省张掖市山丹县清泉镇',
    note: '坐拥祁连山北麓皇家大马营草原与焉支山，青龙三年玄石图涌现地'
  },
  {
    id: 'c_juyan',
    name: '屋兰',
    unitType: 'xian',
    parentLocationId: 'zhangye',
    coords: [100.78, 38.82],
    modernName: '甘肃省张掖市甘州区东碱滩镇古城',
    note: '扼黑河东岸丝路古道，守护张掖东门之屯田障塞'
  },
  {
    id: 'c_lixuan_dao',
    name: '骊靬',
    unitType: 'dao',
    parentLocationId: 'zhangye',
    coords: [101.68, 38.22],
    modernName: '甘肃省金昌市永昌县南者来寨遗址',
    note: '汉安置西域骊靬（大秦/塞琉古遗风）与胡戎内附部众之奇特蛮夷道'
  },

  // 酒泉 · 酒泉郡 ([98.51, 39.74])
  {
    id: 'c_biaoshi',
    name: '表氏',
    unitType: 'xian',
    parentLocationId: 'jiuquan',
    coords: [99.62, 39.42],
    modernName: '甘肃省张掖市高台县西骆驼城遗址',
    note: '酒泉东境丝路大驿，烈士庞淯与烈女赵娥（酒泉表氏人）故里！'
  },
  {
    id: 'c_yumen_xian',
    name: '玉门',
    unitType: 'xian',
    parentLocationId: 'jiuquan',
    coords: [97.56, 39.98],
    modernName: '甘肃省酒泉市玉门市赤金镇（汉罢玉门关屯徙民置县）',
    note: '汉收罢西域屯兵所置玉门县（非敦煌玉门关），控石油水（赤金河）绿洲'
  },
  {
    id: 'c_shatou',
    name: '沙头',
    unitType: 'xian',
    parentLocationId: 'jiuquan',
    coords: [96.95, 40.32],
    modernName: '甘肃省酒泉市瓜州县东北布隆吉尔北',
    note: '疏勒河中游戈壁绿洲驿城，曹魏后析置晋昌郡'
  },

  // 敦煌 · 敦煌郡 ([94.66, 40.14])
  {
    id: 'c_xiaogu',
    name: '效谷',
    unitType: 'xian',
    parentLocationId: 'dunhuang',
    coords: [95.22, 40.28],
    modernName: '甘肃省酒泉市敦煌市东北甜水井北效谷故城',
    note: '汉武帝渔泽尉崔不意教民耕种岁收大效得名“效谷”，仓慈屯田粮仓'
  },
  {
    id: 'c_longle',
    name: '龙勒',
    unitType: 'xian',
    parentLocationId: 'dunhuang',
    coords: [94.12, 39.88],
    modernName: '甘肃省酒泉市敦煌市西南南湖乡阳关遗址东',
    note: '统辖阳关与玉门关两关都尉，渥洼池产天马传奇古县！'
  },
  {
    id: 'c_ming_an',
    name: '冥安',
    unitType: 'xian',
    parentLocationId: 'dunhuang',
    coords: [95.78, 40.52],
    modernName: '甘肃省酒泉市瓜州县南锁阳城镇东',
    note: '因冥水（疏勒河）得名，草圣索靖（敦煌龙勒/冥安大族）家族活动邑'
  },

  // 武都 · 武都郡 ([105.68, 33.74])
  {
    id: 'c_gudao',
    name: '故道',
    unitType: 'dao',
    parentLocationId: 'wudu',
    coords: [106.52, 33.91],
    modernName: '陕西省宝鸡市凤县凤州镇故道城',
    note: '陈仓故道咽喉蛮夷道，汉高祖暗度陈仓与曹操南征张鲁必经山城！'
  },
  {
    id: 'c_qiangdao',
    name: '羌道',
    unitType: 'dao',
    parentLocationId: 'wudu',
    coords: [104.39, 34.04],
    modernName: '甘肃省陇南市宕昌县城关镇东南',
    note: '主白水参狼诸羌之蛮夷道，姜维屯田沓中与北出陇西核心走廊！'
  },
  {
    id: 'c_wududao',
    name: '武都道',
    unitType: 'dao',
    parentLocationId: 'wudu',
    coords: [105.28, 33.98],
    modernName: '甘肃省陇南市西和县西南洛峪镇',
    note: '仇池山百顷氐王杨氏（杨千万、杨驹）世居大本营，武都白马氐道'
  },
  {
    id: 'c_juxian',
    name: '沮',
    unitType: 'xian',
    parentLocationId: 'wudu',
    coords: [106.12, 33.36],
    modernName: '陕西省汉中市略阳县东接官亭镇沮县故城',
    note: '嘉陵江与东汉水（沮水）源头要塞，诸葛亮筑武兴城驻防处'
  },
  {
    id: 'c_hechi',
    name: '河池',
    unitType: 'xian',
    parentLocationId: 'wudu',
    coords: [106.08, 33.85],
    modernName: '甘肃省陇南市徽县城关镇西',
    note: '青泥岭险隘北口，建安二十年曹操亲击氐王窦茂屠河池破群氐之地'
  },

  // ============================================================================
  // 8. 并州刺史部 (bingzhou) — 太原、上党、雁门、云中、五原、西河、新兴
  // ============================================================================
  // 晋阳 · 太原郡 ([112.48, 37.71])
  {
    id: 'c_jinyang_qi',
    name: '祁',
    unitType: 'xian',
    parentLocationId: 'jinyang',
    coords: [112.33, 37.36],
    modernName: '山西省晋中市祁县东南古县镇祁城村',
    note: '“海内冠冕”太原祁县王氏（司徒王允、并州王凌、王浑、王昶）世家故里！'
  },
  {
    id: 'c_zhongdu',
    name: '中都',
    unitType: 'xian',
    parentLocationId: 'jinyang',
    coords: [112.18, 37.24],
    modernName: '山西省晋中市平遥县西南岳壁乡西游驾村',
    note: '孔子曾任中都宰古名邑，曹魏辅政大臣孙资（太原中都人）故里！'
  },
  {
    id: 'c_jiexiu',
    name: '界休',
    unitType: 'xian',
    parentLocationId: 'jinyang',
    coords: [111.92, 37.03],
    modernName: '山西省晋中市介休市东南宋古乡',
    note: '介子推绵山隐居与郭林宗（郭泰，东汉名士领袖）故里，控雀鼠谷北口！'
  },
  {
    id: 'c_yuci',
    name: '榆次',
    unitType: 'xian',
    parentLocationId: 'jinyang',
    coords: [112.75, 37.68],
    modernName: '山西省晋中市榆次区西北古榆次城',
    note: '涂水入汾要冲，东通太行井陉道之晋阳东翼门户'
  },
  {
    id: 'c_yangqu',
    name: '阳曲',
    unitType: 'xian',
    parentLocationId: 'jinyang',
    coords: [112.67, 38.06],
    modernName: '山西省太原市阳曲县黄寨镇（汉末南移太原北）',
    note: '曹魏征西将军郭淮、镇东将军毌丘俭（河东闻喜/太原阳曲郭氏）故里！'
  },

  // 上党 · 上党郡 ([112.88, 36.12])
  {
    id: 'c_lu_xian',
    name: '潞',
    unitType: 'xian',
    parentLocationId: 'shangdang',
    coords: [113.32, 36.35],
    modernName: '山西省长治市潞城区东北古城村',
    note: '古赤狄潞子婴儿国，浊漳水上游上党东北部重镇'
  },
  {
    id: 'c_gaoping_sd',
    name: '泫氏',
    unitType: 'xian',
    parentLocationId: 'shangdang',
    coords: [112.92, 35.80],
    modernName: '山西省晋城市高平市东城街街道（古长平）',
    note: '战国长平之战古战场，南下天井关俯冲河内洛阳之大道要邑'
  },
  {
    id: 'c_tunliu',
    name: '屯留',
    unitType: 'xian',
    parentLocationId: 'shangdang',
    coords: [112.89, 36.32],
    modernName: '山西省长治市屯留区麟绛街道南故城',
    note: '绛水河谷粮产县，黑山张燕与张杨早年转战之地'
  },
  {
    id: 'c_涅shi',
    name: '涅氏',
    unitType: 'xian',
    parentLocationId: 'shangdang',
    coords: [112.86, 36.83],
    modernName: '山西省长治市武乡县西北故城镇',
    note: '控上党北通太原晋阳之山间走廊咽喉'
  },

  // 雁门 · 雁门郡 ([112.86, 39.46])
  {
    id: 'c_mayi',
    name: '马邑',
    unitType: 'xian',
    parentLocationId: 'yanmen',
    coords: [112.43, 39.32],
    modernName: '山西省朔州市朔城区城区（秦筑马邑城）',
    note: '曹魏五子良将之首张辽故里（雁门马邑人，汉马邑之谋聂壹后裔）！'
  },
  {
    id: 'c_guangwu',
    name: '广武',
    unitType: 'xian',
    parentLocationId: 'yanmen',
    coords: [112.76, 39.10],
    modernName: '山西省忻州市代县西阳明堡镇古城村',
    note: '扼雁门关南口，曹魏移雁门郡治于广武，牵招屯田御鲜卑帅府'
  },
  {
    id: 'c_fanzhi',
    name: '繁畤',
    unitType: 'xian',
    parentLocationId: 'yanmen',
    coords: [113.52, 39.56],
    modernName: '山西省大同市浑源县西南大磁窑镇',
    note: '北岳恒山脚下，东通代郡飞狐口之塞防重县'
  },
  {
    id: 'c_pingcheng',
    name: '平城',
    unitType: 'xian',
    parentLocationId: 'yanmen',
    coords: [113.30, 40.09],
    modernName: '山西省大同市平城区古城',
    note: '汉高祖白登之围古名城，东汉末属雁门/新兴北塞，拓跋鲜卑南下门户'
  },

  // 云中 · 云中郡 ([111.39, 40.42])
  {
    id: 'c_chengle',
    name: '成乐',
    unitType: 'xian',
    parentLocationId: 'yunzhong',
    coords: [111.82, 40.25],
    modernName: '内蒙古自治区呼和浩特市和林格尔县北土城子遗址（盛乐）',
    note: '即北魏发祥古都“盛乐”，甘露三年拓跋力微迁居定都于此！'
  },
  {
    id: 'c_shaling',
    name: '沙陵',
    unitType: 'xian',
    parentLocationId: 'yunzhong',
    coords: [111.25, 40.26],
    modernName: '内蒙古自治区呼和浩特市托克托县东南古城乡',
    note: '大黑河汇入黄河渡口，云中牧苑屯戍点'
  },
  {
    id: 'c_wuquan',
    name: '武泉',
    unitType: 'xian',
    parentLocationId: 'yunzhong',
    coords: [112.18, 40.72],
    modernName: '内蒙古自治区乌兰察布市卓资县西十八台镇',
    note: '阴山灰腾梁南麓草原隘口，通弹汗山鲜卑骑道'
  },

  // 九原 · 五原郡 ([109.86, 40.57])
  {
    id: 'c_linwo',
    name: '临沃',
    unitType: 'xian',
    parentLocationId: 'jiuyuan',
    coords: [109.28, 40.62],
    modernName: '内蒙古自治区巴彦淖尔市乌拉特前旗东沙德格苏木',
    note: '乌梁素海东后套引黄灌溉屯田县，秦汉五原塞防西翼'
  },
  {
    id: 'c_manbai',
    name: '曼柏',
    unitType: 'xian',
    parentLocationId: 'jiuyuan',
    coords: [110.12, 40.35],
    modernName: '内蒙古自治区鄂尔多斯市达拉特旗东北树林召镇',
    note: '黄河南岸度辽将军驻防军营，吕布早年从丁原戍边练骑之地'
  },
  {
    id: 'c_chengyi_wy',
    name: '成宜',
    unitType: 'xian',
    parentLocationId: 'jiuyuan',
    coords: [109.52, 40.68],
    modernName: '内蒙古自治区包头市九原区西哈林格尔镇',
    note: '控阴山昆都仑沟北塞长城关口'
  },

  // 西河 · 西河郡 ([111.14, 37.52])
  {
    id: 'c_zishi',
    name: '兹氏',
    unitType: 'xian',
    parentLocationId: 'xihe',
    coords: [111.78, 37.26],
    modernName: '山西省吕梁市汾阳市南三泉镇巩村故城',
    note: '曹魏黄初三年复置西河郡治所，匈奴左部刘豹驻牧核心重镇！'
  },
  {
    id: 'c_zhongyang',
    name: '中阳',
    unitType: 'xian',
    parentLocationId: 'xihe',
    coords: [111.18, 37.24],
    modernName: '山西省吕梁市中阳县宁乡镇（汉末自塞北内徙置）',
    note: '吕梁山腹地林木铁矿要邑，拱卫离石与汾州通道'
  },
  {
    id: 'c_linxian_xh',
    name: '蔺',
    unitType: 'xian',
    parentLocationId: 'xihe',
    coords: [110.82, 37.58],
    modernName: '山西省吕梁市柳林县北孟门镇黄河东岸',
    note: '战国蔺相如封邑故址，控晋陕峡谷孟门古渡'
  },

  // 新兴 · 新兴郡 ([112.73, 38.42])
  {
    id: 'c_dingxiang_qx',
    name: '定襄',
    unitType: 'xian',
    parentLocationId: 'xinxing',
    coords: [112.96, 38.55],
    modernName: '山西省忻州市定襄县晋昌镇',
    note: '曹操省塞北定襄郡南迁侨置县，滹沱河源头盆地沃邑'
  },
  {
    id: 'c_pingkou',
    name: '平寇',
    unitType: 'xian',
    parentLocationId: 'xinxing',
    coords: [113.22, 38.72],
    modernName: '山西省忻州市五台县台城镇西南',
    note: '五台山南麓要塞县，防御步度根、轲比能鲜卑南掠之东屏'
  },
  {
    id: 'c_guangmu',
    name: '广牧',
    unitType: 'xian',
    parentLocationId: 'xinxing',
    coords: [112.35, 38.58],
    modernName: '山西省忻州市静乐县北丰润镇（朔方广牧侨县）',
    note: '汉朔方广牧吏民内迁所置侨县，管涔山汾水源头马政牧场'
  },

  // ============================================================================
  // 9. 幽州刺史部 (youzhou) — 广阳/燕国、涿郡、渔阳、上谷、代郡、右北平、辽西、辽东、柳城、玄菟、乐浪、带方
  // ============================================================================
  // 蓟县 · 广阳郡/燕国 ([116.35, 39.89])
  {
    id: 'c_liangxiang',
    name: '良乡',
    unitType: 'xian',
    parentLocationId: 'jixian_you',
    coords: [116.14, 39.73],
    modernName: '北京市房山区良乡镇东固节村',
    note: '蓟城西南通涿郡大道首邑，圣水河谷粮产县'
  },
  {
    id: 'c_changping_bj',
    name: '昌平',
    unitType: 'xian',
    parentLocationId: 'jixian_you',
    coords: [116.20, 40.18],
    modernName: '北京市昌平区马池口镇土城村',
    note: '居庸关南口军都山麓驻军重邑，卢植曾隐居军都山著述于此！'
  },
  {
    id: 'c_guangyang_x',
    name: '广阳',
    unitType: 'xian',
    parentLocationId: 'jixian_you',
    coords: [116.18, 39.65],
    modernName: '北京市房山区长阳镇广阳城村',
    note: '永定河古渡口要县，阎柔（广阳人，护乌桓校尉）故里！'
  },

  // 涿县 · 涿郡/范阳郡 ([115.97, 39.49])
  {
    id: 'c_fanyang',
    name: '范阳',
    unitType: 'xian',
    parentLocationId: 'zhuoxian',
    coords: [115.72, 39.20],
    modernName: '河北省保定市定兴县西南固城镇',
    note: '秦蒯通说武臣降三十城名邑，曹魏改涿郡为范阳郡以此得名'
  },
  {
    id: 'c_gu_an',
    name: '故安',
    unitType: 'xian',
    parentLocationId: 'zhuoxian',
    coords: [115.42, 39.28],
    modernName: '河北省保定市易县东南贯城村燕下都遗址',
    note: '战国燕下都武阳台，荆轲易水悲歌故地，袁绍将崔巨业围故安败绩处'
  },
  {
    id: 'c_qiuxian',
    name: '遒',
    unitType: 'xian',
    parentLocationId: 'zhuoxian',
    coords: [115.68, 39.42],
    modernName: '河北省保定市涞水县北永阳镇北秋兰村',
    note: '拒马河出太行山口要邑，曹魏重臣高柔与西晋祖逖（范阳遒县人）故里'
  },

  // 渔阳 · 渔阳郡 ([116.82, 40.36])
  {
    id: 'c_hunu',
    name: '狐奴',
    unitType: 'xian',
    parentLocationId: 'yuyang',
    coords: [116.68, 40.16],
    modernName: '北京市顺义区东北木林镇狐奴山麓',
    note: '幽州牧刘虞与张纯战后由鲜于辅、田豫督屯开稻田八千余顷名邑！'
  },
  {
    id: 'c_lu_yuyang',
    name: '潞',
    unitType: 'xian',
    parentLocationId: 'yuyang',
    coords: [116.68, 39.92],
    modernName: '北京市通州区潞城镇古城村',
    note: '潮白河（鲍丘水）漕运枢纽，鲜于辅阎柔破公孙瓒将邹丹斩首二万处'
  },
  {
    id: 'c_yongnu',
    name: '雍奴',
    unitType: 'xian',
    parentLocationId: 'yuyang',
    coords: [117.02, 39.42],
    modernName: '天津市武清区东北泗村店镇旧城',
    note: '曹魏北疆柱石名将田豫故里（渔阳雍奴人，刘备泣别“恨不与君共成大事”）！'
  },
  {
    id: 'c_quanzhou_yy',
    name: '泉州',
    unitType: 'xian',
    parentLocationId: 'yuyang',
    coords: [117.16, 39.26],
    modernName: '天津市武清区西南城上村故泉州城',
    note: '曹操建安十一年开凿“泉州渠”自洵河入海运粮征乌桓之工程起点！'
  },

  // 上谷 · 上谷郡 ([115.62, 40.38])
  {
    id: 'c_ningcheng',
    name: '宁',
    unitType: 'xian',
    parentLocationId: 'shanggu',
    coords: [115.16, 40.52],
    modernName: '河北省张家口市宣化区西北庞家堡/万全境古宁城',
    note: '东汉护乌桓校尉常驻节府，乌桓、鲜卑与汉廷官方互市第一重镇！'
  },
  {
    id: 'c_panxian',
    name: '潘',
    unitType: 'xian',
    parentLocationId: 'shanggu',
    coords: [115.32, 40.25],
    modernName: '河北省张家口市涿鹿县西南保岱镇故潘城',
    note: '黄帝战蚩尤涿鹿古野，桑干河中游农牧要邑'
  },
  {
    id: 'c_guangning',
    name: '广宁',
    unitType: 'xian',
    parentLocationId: 'shanggu',
    coords: [115.22, 40.38],
    modernName: '河北省张家口市涿鹿县西张家堡镇',
    note: '上谷西屏代郡之通道障塞'
  },

  // 代郡 ([114.73, 39.88])
  {
    id: 'c_gaoliu',
    name: '高柳',
    unitType: 'xian',
    parentLocationId: 'daijun',
    coords: [114.12, 40.22],
    modernName: '山西省大同市阳高县西北古城镇高柳遗址',
    note: '东汉代郡本治，直面北三百里弹汗山鲜卑王庭之塞防最前线！'
  },
  {
    id: 'c_macheng',
    name: '马城',
    unitType: 'xian',
    parentLocationId: 'daijun',
    coords: [114.56, 40.48],
    modernName: '河北省张家口市怀安县北渡口堡乡马城址',
    note: '太和二年田豫被轲比能三万骑围困七日、设奇烟突围名战之地！'
  },
  {
    id: 'c_sanggan',
    name: '桑干',
    unitType: 'xian',
    parentLocationId: 'daijun',
    coords: [114.38, 40.12],
    modernName: '河北省张家口市阳原县东大田洼乡北桑干故城',
    note: '桑干河谷冲要，曹彰一日夜追击乌桓二百里必经古塞'
  },

  // 右北平 ([118.12, 39.78])
  {
    id: 'c_wuzhong',
    name: '无终',
    unitType: 'xian',
    parentLocationId: 'youbeiping',
    coords: [117.42, 40.04],
    modernName: '天津市蓟州区渔阳镇古城',
    note: '古无终子国，义士田畴故里（右北平无终人），曹操北征乌桓进驻问计处！'
  },
  {
    id: 'c_xuwu',
    name: '徐无',
    unitType: 'xian',
    parentLocationId: 'youbeiping',
    coords: [117.95, 40.18],
    modernName: '河北省唐山市遵化市西党峪镇徐无山麓',
    note: '田畴率五千家入徐无山耕学自治、导曹操奇出卢龙塞出发地，程普（右北平土垠人）邻邑'
  },
  {
    id: 'c_pinggang_dao',
    name: '平刚道',
    unitType: 'dao',
    parentLocationId: 'youbeiping',
    coords: [118.68, 40.76],
    modernName: '河北省承德市平泉市南平房满族乡（西汉右北平故治道）',
    note: '燕山北麓卢龙古道深入老哈河草原羁縻乌桓、鲜卑之边塞古道'
  },

  // 辽西 · 辽西郡 ([118.89, 39.89])
  {
    id: 'c_lingzhi',
    name: '令支',
    unitType: 'xian',
    parentLocationId: 'liaoxi',
    coords: [118.68, 40.02],
    modernName: '河北省唐山市迁安市西赵店子镇古令支城',
    note: '古孤竹国（伯夷叔齐故国），白马将军公孙瓒与东吴名将韩当共同故里（辽西令支人）！'
  },
  {
    id: 'c_linyu',
    name: '临渝',
    unitType: 'xian',
    parentLocationId: 'liaoxi',
    coords: [119.58, 40.02],
    modernName: '河北省秦皇岛市山海关区西北石河镇（近碣石海滨）',
    note: '控榆关（山海关前身）与碣石山，曹操征乌桓凯旋赋《观沧海》途经县'
  },
  {
    id: 'c_haiyang_lx',
    name: '海阳',
    unitType: 'xian',
    parentLocationId: 'liaoxi',
    coords: [118.76, 39.66],
    modernName: '河北省唐山市滦南县北城兆村故海阳城',
    note: '滦河入渤海三角洲盐铁大邑'
  },

  // 柳城 · 辽西属国/昌黎 ([120.45, 41.55])
  {
    id: 'c_tuhedao',
    name: '徒河道',
    unitType: 'dao',
    parentLocationId: 'liucheng',
    coords: [121.12, 41.14],
    modernName: '辽宁省锦州市古塔区西北女儿河畔徒河故城',
    note: '辽西属国统领乌桓及后来慕容鲜卑（慕容廆先世居徒河之青山）之蛮夷道！'
  },
  {
    id: 'c_bin_tu',
    name: '宾徒',
    unitType: 'xian',
    parentLocationId: 'liucheng',
    coords: [120.92, 41.42],
    modernName: '辽宁省锦州市义县西南大凌河谷',
    note: '大凌河下游咽喉，连接柳城与辽东襄平之边道要邑'
  },

  // 襄平 · 辽东郡 ([123.17, 41.27])
  {
    id: 'c_liaosui',
    name: '辽队',
    unitType: 'xian',
    parentLocationId: 'xiangping',
    coords: [122.68, 41.12],
    modernName: '辽宁省鞍山市海城市西牛庄镇辽河渡口（古辽隧）',
    note: '景初二年公孙渊大将卑衍、杨祚筑围二十里拒司马懿渡辽水之前线名城！'
  },
  {
    id: 'c_xi_anping',
    name: '西安平',
    unitType: 'xian',
    parentLocationId: 'xiangping',
    coords: [124.36, 40.18],
    modernName: '辽宁省丹东市振安区九连城镇叆河口',
    note: '鸭绿江入海口咽喉，高句丽王位宫寇西安平引发毌丘俭东征丸都之导火索！'
  },
  {
    id: 'c_tashi',
    name: '沓氏',
    unitType: 'xian',
    parentLocationId: 'xiangping',
    coords: [122.18, 40.08],
    modernName: '辽宁省营口市盖州市南熊岳（连大连金州沓津北道）',
    note: '辽东半岛西岸良港通道，东吴嘉禾二年船队与中原流民跨海登陆门户！'
  },
  {
    id: 'c_xiandu',
    name: '险渎',
    unitType: 'dao',
    parentLocationId: 'xiangping',
    coords: [122.36, 41.38],
    modernName: '辽宁省鞍山市台安县东南富家镇孙城子遗址',
    note: '卫满朝鲜旧王险城故址，东汉辽东属国都尉统辖夫黎乌桓之重道！'
  },

  // 玄菟 · 玄菟郡 ([123.62, 41.82])
  {
    id: 'c_wangping_xt',
    name: '望平',
    unitType: 'xian',
    parentLocationId: 'xuantu',
    coords: [123.02, 42.12],
    modernName: '辽宁省沈阳市新民市东北辽河东岸前当堡',
    note: '辽河中游北控夫余南来贡道之重邑'
  },
  {
    id: 'c_houcheng_xt',
    name: '候城',
    unitType: 'xian',
    parentLocationId: 'xuantu',
    coords: [123.88, 42.26],
    modernName: '辽宁省铁岭市银州区南懿路城址',
    note: '玄菟北塞障城，王颀北通夫余粮资补给站'
  },
  {
    id: 'c_gaoxian_xt',
    name: '高显',
    unitType: 'xian',
    parentLocationId: 'xuantu',
    coords: [124.16, 41.85],
    modernName: '辽宁省抚顺市顺城区前甸镇浑河北岸',
    note: '浑河谷地东进高句丽沸流水之出兵前哨'
  },

  // 乐浪 · 乐浪郡 ([125.75, 39.00])
  {
    id: 'c_suicheng',
    name: '遂成',
    unitType: 'xian',
    parentLocationId: 'lelang',
    coords: [125.48, 38.78],
    modernName: '朝鲜南浦特别市江西郡大同江口南岸',
    note: '秦长城东端碣石遂成古传海港，刘昕跨海收复乐浪登陆门户'
  },
  {
    id: 'c_niangti',
    name: '黏蝉',
    unitType: 'xian',
    parentLocationId: 'lelang',
    coords: [125.32, 38.94],
    modernName: '朝鲜平安南道龙冈郡城岘里（存东汉元和二年黏蝉神祠碑）',
    note: '朝鲜半岛现存最早汉文石刻《黏蝉县神祠碑》所在地，海盐海港名县'
  },
  {
    id: 'c_浿shui',
    name: '浿水',
    unitType: 'xian',
    parentLocationId: 'lelang',
    coords: [126.15, 39.26],
    modernName: '朝鲜平安南道成川郡沸流江谷地',
    note: '控大同江（古浿水）上游通高句丽与东濊山道'
  },

  // 带方 · 带方郡 ([125.78, 38.48])
  {
    id: 'c_hanzikuang',
    name: '含资',
    unitType: 'xian',
    parentLocationId: 'daifang',
    coords: [126.26, 38.22],
    modernName: '朝鲜黄海北道瑞兴郡礼成江上游',
    note: '控礼成江驿道，连接乐浪带方与马韩辰韩腹地要邑'
  },
  {
    id: 'c_haidong_liekou',
    name: '列口',
    unitType: 'xian',
    parentLocationId: 'daifang',
    coords: [125.25, 38.42],
    modernName: '朝鲜黄海南道殷栗郡西北大同江入海口南岬',
    note: '列水（大同江）入黄海海港，魏使梯儁、张政护送亲魏倭王卑弥呼使团启航港！'
  },
  {
    id: 'c_nanxin_df',
    name: '南新',
    unitType: 'xian',
    parentLocationId: 'daifang',
    coords: [125.62, 38.02],
    modernName: '朝鲜黄海南道海州市北首阳山麓',
    note: '带方郡南境海防重镇，镇抚三韩诸部落前哨'
  }
];
