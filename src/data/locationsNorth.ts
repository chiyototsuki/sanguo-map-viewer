import type { LocationNode } from '../types/sanguo';

export const NORTH_LOCATIONS: LocationNode[] = [
  // ============================================================================
  // 1. 司隶校尉部 (sili · 司隶) — 18 处
  // ============================================================================
  {
    id: 'luoyang',
    name: '洛阳',
    aliases: ['雒阳', '京洛', '东都', '河南尹治'],
    type: 'capital',
    province: 'sili',
    provinceName: '司隶',
    commandery: '河南尹',
    modernName: '河南省洛阳市洛龙区白马寺镇东汉魏故城',
    modernProvince: '河南',
    coords: [112.62, 34.72],
    importance: 5,
    isTerritorySeed: true,
    strategicNote: '北依邙山，南望伊阙，东据虎牢，西控函谷，河洛四塞之中原帝都。',
    description:
      '东汉、曹魏及西晋三朝帝都，司隶校尉部与河南尹治所。《后汉书·郡国志》载河南尹领二十一城，洛阳居天下之中，漕运四通，北控孟津、东扼成皋虎牢、西屏崤函、南蔽伊阙龙门。董卓焚城西迁后一度残破，曹丕受禅复营洛阳宫室，遂再为北方政治与礼乐中枢。',
    historicalEvents: [
      { year: 189, title: '何进召外兵与董卓入洛', description: '大将军何进谋诛宦官遇害，袁绍等尽诛常侍，并州牧董卓乘乱率凉州兵入据洛阳，废少帝立献帝。' },
      { year: 190, title: '火烧洛阳迁都长安', description: '关东诸侯联军讨董，董卓强徙洛阳数百万生民西入长安，焚毁宫庙官府，二百年东都化为焦土。' },
      { year: 220, title: '曹丕受禅定都洛阳', description: '魏王曹丕于繁阳受汉禅即皇帝位，改元黄初，修复洛阳南北宫，正式定都洛阳。' },
      { year: 265, title: '司马炎代魏建晋', description: '晋王司马炎受魏元帝曹奂禅让，建国号晋，改元泰始，仍以洛阳为统一全国之帝都。' }
    ],
    notableFigures: ['刘宏', '董卓', '曹操', '曹丕', '司马懿', '司马炎']
  },
  {
    id: 'changan',
    name: '长安',
    aliases: ['西京', '咸阳南', '京兆尹治'],
    type: 'capital',
    province: 'sili',
    provinceName: '司隶',
    commandery: '京兆尹',
    modernName: '陕西省西安市未央区汉长安城遗址',
    modernProvince: '陕西',
    coords: [108.88, 34.33],
    importance: 5,
    isTerritorySeed: true,
    strategicNote: '左据函潼，右阻陇坂，南屏终南秦岭，北控泾渭平原，关中四塞霸王之都。',
    description:
      '西汉故都，东汉称西京，为京兆尹治所，与左冯翊、右扶风合称“三辅”。地处渭水南岸关中平原核心，南接子午、傥骆、褒斜诸谷通汉中，东以潼关、函谷关锁钥中原，西连陇右凉州。汉末献帝曾迁都于此，曹魏时期置雍州刺史及征西、镇西将军重兵坐镇，为防御蜀汉北伐之关中总枢。',
    historicalEvents: [
      { year: 192, title: '王允吕布诛董卓与李郭犯阙', description: '司徒王允联结吕布诛杀董卓，旋遭凉州部曲李傕、郭汜反攻破城，王允殉国，三辅大乱。' },
      { year: 195, title: '汉献帝东归洛阳', description: '李傕、郭汜火并劫掠长安，献帝刘协在杨奉、董承护卫下艰险东出关中。' },
      { year: 211, title: '曹操平定关中收长安', description: '曹操于潼关渭南大破马超、韩遂关西联军，收复长安，奠定曹魏经略西北之根基。' },
      { year: 228, title: '夏侯楙镇长安与魏延子午谷奇谋', description: '诸葛亮首次北伐时，魏延曾献策率精兵五千由子午谷奇袭长安，诸葛亮以悬危未纳。' }
    ],
    notableFigures: ['董卓', '王允', '吕布', '钟繇', '夏侯渊', '郭淮']
  },
  {
    id: 'henei',
    name: '河内',
    aliases: ['怀县', '野王', '河内郡'],
    type: 'commandery',
    province: 'sili',
    provinceName: '司隶',
    commandery: '河内郡',
    modernName: '河南省焦作市武陟县西南小虹桥乡故怀城',
    modernProvince: '河南',
    coords: [113.30, 35.08],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '北背太行八陉，南临黄河孟津，扼并冀下洛阳之咽喉，富庶甲于河北。',
    description:
      '东汉司隶河内郡治怀县，领十八县，户口殷繁。《史记》称“昔唐人都河东，殷人都河内”，其地北倚太行山天井关、轵关，南隔黄河与洛阳、荥阳相望。汉末讨董之役袁绍曾屯兵河内，其后曹操得太守张杨旧境，遂以河内为经营河北与拱卫洛阳之粮仓重郡。',
    historicalEvents: [
      { year: 190, title: '袁绍王匡屯兵河内讨董', description: '关东义军起兵，盟主袁绍与河内太守王匡进驻河内怀县、河阳津，遥逼洛阳。' },
      { year: 199, title: '曹操收抚河内平眭固', description: '张杨遇刺后部将眭固欲附袁绍，曹操遣史涣、曹仁渡河于犬城击破眭固，尽收河内郡，拔司马懿入仕。' },
      { year: 238, title: '司马懿温县故里显赫', description: '河内温县司马氏一门自防、朗、懿三代崛起，终由此基业掌控曹魏朝柄。' }
    ],
    notableFigures: ['王匡', '张杨', '司马懿', '司马师', '司马昭', '山涛']
  },
  {
    id: 'hedong',
    name: '河东',
    aliases: ['安邑', '解池', '河东郡'],
    type: 'commandery',
    province: 'sili',
    provinceName: '司隶',
    commandery: '河东郡',
    modernName: '山西省运城市夏县西北禹王城遗址',
    modernProvince: '山西',
    coords: [111.12, 35.15],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '东阻中条王屋，西俯黄河蒲坂，坐拥解池盐利，关中与晋阳间之战略枢轴。',
    description:
      '司隶河东郡治安邑，领二十城，表里山河，古称尧舜禹旧都核心。郡南坐拥天下闻名的解池盐场，财赋丰饶；西临蒲坂津直拊关中左冯翊之背，北通平阳、太原。杜畿任河东太守十六年，劝耕讲武，曹操征马超及平定汉中军粮多赖河东转输。',
    historicalEvents: [
      { year: 191, title: '牛辅渡河掠安邑', description: '董卓女婿牛辅屯兵安邑，遣李傕、郭汜破白波黄巾，河东屡遭兵燹。' },
      { year: 205, title: '杜畿单骑入治河东', description: '高干举并州反，河东卫固、范先响应，杜畿只身赴郡以智计分化叛党，稳固河东十六载。' },
      { year: 211, title: '曹军借道河东渡蒲坂', description: '潼关之战中徐晃、朱灵率精兵自河东蒲坂津潜渡黄河西岸结营，奠定夹击马超之胜局。' }
    ],
    notableFigures: ['关羽', '徐晃', '卫觊', '杜畿', '贾逵']
  },
  {
    id: 'hongnong',
    name: '弘农',
    aliases: ['弘农郡', '桃林塞', '灵宝'],
    type: 'commandery',
    province: 'sili',
    provinceName: '司隶',
    commandery: '弘农郡',
    modernName: '河南省三门峡市灵宝市函谷关镇南弘农故城',
    modernProvince: '河南',
    coords: [110.87, 34.48],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '挟崤山函谷之险，控两京东西孔道，洛阳西大门与关中东藩。',
    description:
      '司隶弘农郡治弘农县，地处豫西崤函峡谷地带，北临黄河，南依崤山、秦岭余脉。自西汉武帝元鼎四年置郡以来，即为沟通长安与洛阳两京之咽喉走廊。弘农杨氏（杨震至杨彪、杨修四世太尉）世代望族出于本郡华阴，汉末献帝东归及曹军西征皆经此地。',
    historicalEvents: [
      { year: 190, title: '少帝刘辩薨于弘农', description: '董卓废少帝刘辩为弘农王，关东起兵后遣李儒鸩杀刘辩于阁上。' },
      { year: 195, title: '献帝东归曹阳弘农之战', description: '汉献帝东归途中于弘农东涧、曹阳遭李傕、郭汜追兵围击，百官死伤惨重，仅以身渡河入安邑。' },
      { year: 209, title: '张既经略弘农通道关西', description: '曹操将讨关中诸将，先整饬弘农驿道漕仓，以为西进潼关之后盾。' }
    ],
    notableFigures: ['杨彪', '杨修', '张济', '张绣', '董承']
  },
  {
    id: 'fengyi',
    name: '左冯翊',
    aliases: ['冯翊', '临晋', '高陵', '冯翊郡'],
    type: 'commandery',
    province: 'sili',
    provinceName: '司隶',
    commandery: '左冯翊',
    modernName: '陕西省渭南市大荔县东南临晋故城（东汉治高陵）',
    modernProvince: '陕西',
    coords: [109.82, 34.78],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '襟带洛渭二水，东扼蒲津朝邑，北屏北地羌胡，长安东北之门户。',
    description:
      '三辅之一，东汉治高陵县，曹魏去“左”字改称冯翊郡并移治临晋（今陕西大荔）。辖境涵盖渭北洛水流域沃野，东隔黄河与河东蒲坂津对峙，北接北地郡防御步度根、匈奴与羌胡部落。郑浑任左冯翊时兴修郑白渠水利，使渭北荒原复为良田。',
    historicalEvents: [
      { year: 199, title: '钟繇镇抚三辅收冯翊', description: '曹操表钟繇以侍中守司隶校尉持节督关中，招纳冯翊流民，稳定渭北局势。' },
      { year: 212, title: '郑浑讨平梁兴残部', description: '马超余党梁兴钞掠冯翊诸县，左冯翊郑浑组织吏民筑垒坚壁，会同夏侯渊斩杀梁兴。' }
    ],
    notableFigures: ['钟繇', '郑浑', '严干', '李义']
  },
  {
    id: 'fufeng',
    name: '右扶风',
    aliases: ['扶风', '槐里', '眉县', '郿坞', '扶风郡'],
    type: 'commandery',
    province: 'sili',
    provinceName: '司隶',
    commandery: '右扶风',
    modernName: '陕西省咸阳市兴平市东南槐里故城（兼辖眉县郿坞）',
    modernProvince: '陕西',
    coords: [108.28, 34.28],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '西控陈仓散关，南临斜谷五丈原，关中西部屏藩与魏蜀陇关拉锯前线。',
    description:
      '三辅西翼重郡，东汉治槐里，曹魏改为扶风郡，辖槐里、郿县、雍县、汧县等关中西部要地。董卓曾于境内郿县筑“万岁坞”积谷三十年；蜀汉诸葛亮多次北伐出斜谷、据五丈原、攻陈仓，皆在扶风郡境展开殊死较量。扶风马氏（马援后裔马腾、马超）与法正皆籍贯本郡。',
    historicalEvents: [
      { year: 192, title: '皇甫嵩攻破郿坞', description: '董卓伏诛后，皇甫嵩率军攻克右扶风郿坞，尽收董氏所聚黄金白银与粮秣。' },
      { year: 197, title: '马腾驻兵槐里与钟繇结好', description: '马腾自凉州东进屯驻右扶风槐里，经钟繇说服遣子马超助曹军讨击袁绍部将郭援。' },
      { year: 234, title: '司马懿屯郿县御蜀军', description: '诸葛亮第五次北伐由斜谷出武功五丈原，司马懿背渭水据守扶风郿县相持百余日。' }
    ],
    notableFigures: ['马腾', '马超', '马岱', '法正', '皇甫嵩', '董卓']
  },
  {
    id: 'pingyang',
    name: '平阳',
    aliases: ['平阳郡', '尧都', '临汾'],
    type: 'commandery',
    province: 'sili',
    provinceName: '司隶',
    commandery: '平阳郡',
    modernName: '山西省临汾市尧都区西南金殿镇故城',
    modernProvince: '山西',
    coords: [111.48, 36.06],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '据汾水河谷中枢，北接太原西河，南下安邑蒲坂，并司走廊与匈奴内附重镇。',
    description:
      '原属河东郡北部都尉辖区，东汉献帝兴平二年（195年）至曹魏黄初年间析河东郡北部置平阳郡，治平阳县。地处临汾盆地沃野，扼汾河通道南北冲要。汉献帝东归曾暂驻安邑、闻喜，南匈奴呼厨泉单于留居邺城后，右贤王去卑与左部帅刘豹等部众亦多散居平阳、西河一带，为日后永嘉之乱埋下伏笔。',
    historicalEvents: [
      { year: 188, title: '白波谷黄巾起事', description: '郭太等率白波黄巾起于西河平阳间白波谷，聚众十余万，攻略太原、河东。' },
      { year: 202, title: '钟繇马超平阳破郭援高干', description: '袁绍外甥高干与袁尚部将郭援联结南匈奴单于进逼平阳，钟繇遣庞德、马超力战斩郭援，南单于呼厨泉请降。' },
      { year: 216, title: '曹操分匈奴五部居汾晋', description: '曹操留南单于呼厨泉于邺，命右贤王去卑监领五部匈奴分居平阳、太原、西河诸郡。' }
    ],
    notableFigures: ['呼厨泉', '去卑', '庞德', '贾逵', '刘渊']
  },
  {
    id: 'hulaoguan',
    name: '虎牢关',
    aliases: ['汜水关', '成皋关', '旋门关'],
    type: 'pass',
    province: 'sili',
    provinceName: '司隶',
    commandery: '河南尹',
    modernName: '河南省郑州市荥阳市西北汜水镇虎牢关村',
    modernProvince: '河南',
    coords: [113.21, 34.85],
    importance: 5,
    isTerritorySeed: false,
    parentCityId: 'luoyang',
    strategicNote: '北濒黄河绝壁，南连嵩岳群峰，一夫当关以蔽洛阳东门之天下雄关。',
    description:
      '古成皋之地，因周穆王畜虎于此得名虎牢，东汉置成皋关，唐避讳亦称武牢，世称汜水关。关城耸立于邙山余脉黄土断崖之上，北临滚滚黄河，西距洛阳百余里，自楚汉相争以来即为关东兵马西向洛阳必争之第一险隘。汉灵帝中平元年置八关都尉，成皋居其首。',
    historicalEvents: [
      { year: 184, title: '汉灵帝置八关都尉守成皋', description: '黄巾起义震动京畿，灵帝以何进为大将军，置函谷、伊阙、广成、大谷、辕辕、旋门（成皋）、小平津、孟津八关都尉拱卫洛阳。' },
      { year: 190, title: '关东联军与董卓军旋门成皋交锋', description: '孙坚、曹操等讨董联军与董卓部将徐荣、吕布在荥阳、成皋（虎牢）、梁东一带连番激战，《演义》化为三英战吕布经典名篇。' }
    ],
    notableFigures: ['吕布', '孙坚', '曹操', '徐荣', '何进']
  },
  {
    id: 'hanguguan',
    name: '函谷关',
    aliases: ['秦函谷关', '汉函谷关', '崤函'],
    type: 'pass',
    province: 'sili',
    provinceName: '司隶',
    commandery: '弘农郡',
    modernName: '河南省三门峡市灵宝市北函谷关镇（汉关在洛阳新安）',
    modernProvince: '河南',
    coords: [111.06, 34.64],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'hongnong',
    strategicNote: '车不方轨，马不并辔，深险如函，锁钥崤山古道之千年雄关。',
    description:
      '战国秦置函谷关于灵宝王垛村，汉武帝元鼎三年东移至新安县置汉函谷关，两关之间绵延三百里统称“崤函古道”。道路穿行于黄土深谷绝壁间，深险如函，故名函谷。东汉末年八关都尉首列函谷，建安年间黄河岸塌、古道北移后，防务重心渐与西侧潼关并重。',
    historicalEvents: [
      { year: 184, title: '置函谷关都尉', description: '灵帝设八关都尉以严京师西防，函谷关列八关之首。' },
      { year: 191, title: '董卓西退闭函谷拒诸侯', description: '孙坚攻破洛阳修塞诸陵，董卓退入函谷关西，凭崤函之险阻绝关东诸侯追击。' },
      { year: 215, title: '曹操西征张鲁经崤函', description: '曹操自洛阳、许都西向陈仓征讨汉中张鲁，大军循崤函驰道西入关中。' }
    ],
    notableFigures: ['董卓', '曹操', '曹植', '徐晃']
  },
  {
    id: 'tongguan',
    name: '潼关',
    aliases: ['桃林塞', '冲关'],
    type: 'pass',
    province: 'sili',
    provinceName: '司隶',
    commandery: '弘农郡',
    modernName: '陕西省渭南市潼关县北港口镇潼关古城',
    modernProvince: '陕西',
    coords: [110.25, 34.61],
    importance: 5,
    isTerritorySeed: false,
    parentCityId: 'hongnong',
    strategicNote: '黄河自北南折东流，渭洛汇入，南倚秦岭麒麟山，百二重关入秦第一锁钥。',
    description:
      '东汉末年于古桃林塞西端创建之天下巨防，因潼水得名。此处黄河由南北流向骤折向东，北望河东风陵渡，南倚秦岭绝壁，一线羊肠山路嵌于河山之间，战略地位取代旧函谷关而成为关中正东门户。建安十六年曹操破马超、韩遂之渭南潼关大战即决胜于此。',
    historicalEvents: [
      { year: 211, title: '潼关渭南大战', description: '马超、韩遂率关西十部十万大军屯据潼关，曹操亲临前线，从娄圭计筑沙城浇水结冰成垒，用贾诩离间计大破联军。' },
      { year: 228, title: '曹真增兵潼关备蜀', description: '诸葛亮出祁山震动三辅，魏明帝曹叡西幸长安，调关东精锐由潼关源源入援关陇。' }
    ],
    notableFigures: ['曹操', '马超', '韩遂', '许褚', '贾诩', '徐晃']
  },
  {
    id: 'wuguan',
    name: '武关',
    aliases: ['南关', '少习关', '商洛道'],
    type: 'pass',
    province: 'sili',
    provinceName: '司隶',
    commandery: '京兆尹',
    modernName: '陕西省商洛市丹凤县东武关镇',
    modernProvince: '陕西',
    coords: [110.58, 33.66],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'changan',
    strategicNote: '秦岭东南门户，与函谷、散关、萧关并称关中四塞，通荆襄南阳之捷径。',
    description:
      '位于商洛山中丹江北岸少习山峡谷，为“关中四塞”之南关。自春秋战国秦楚交兵、刘邦由宛城奇袭武关入咸阳以来，向为连接关中长安与荆州南阳盆地之武关道咽喉。汉末李傕之乱及曹魏防备荆襄北上，皆在武关派驻劲卒扼守。',
    historicalEvents: [
      { year: 196, title: '张济自关中南出武关入穰城', description: '关中饥荒，董卓旧部张济率部众经武关南下荆州南阳就食，攻穰城中流矢亡，侄张绣继统其众。' },
      { year: 219, title: '关羽威震华夏震动武关', description: '关羽水淹七军围襄樊，南阳梁、郏、陆浑群盗遥受关羽印号，曹魏急固武关以卫关中南翼。' }
    ],
    notableFigures: ['张济', '张绣', '贾诩', '曹仁']
  },
  {
    id: 'mengjin',
    name: '孟津',
    aliases: ['富平津', '河阳津', '小平津'],
    type: 'ferry',
    province: 'sili',
    provinceName: '司隶',
    commandery: '河南尹',
    modernName: '河南省洛阳市孟津区东扣马镇黄河古渡',
    modernProvince: '河南',
    coords: [112.58, 34.87],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'luoyang',
    strategicNote: '黄河出峡入平原之首渡，北接河内怀县，南叩洛阳北邙，洛阳北门命脉。',
    description:
      '相传周武王伐纣会八百诸侯于孟津，故又称盟津，晋杜预建河桥后亦称富平津。黄河至此河床展宽、水势稍缓，与西侧小平津同为洛阳北渡河内、并冀之首要津渡。汉末八关都尉特设孟津、小平津二都尉，足见其对帝都安危之攸关。',
    historicalEvents: [
      { year: 189, title: '崔钧等并河内兵临孟津', description: '关东起兵讨董前夕，北军与河内诸部陈兵孟津河岸以窥洛阳。' },
      { year: 191, title: '董卓夜袭河阳津破王匡', description: '河内太守王匡屯兵河阳（孟津对岸）欲渡，董卓以疑兵诱敌，精骑自小平津潜渡绕后全歼王匡军。' },
      { year: 274, title: '杜预建议架造富平津黄河浮桥', description: '西晋名臣杜预主持于孟津富平津修筑横跨黄河之大型舟桥，贯通河内与洛阳大道。' }
    ],
    notableFigures: ['董卓', '王匡', '何进', '杜预']
  },
  {
    id: 'pubanjin',
    name: '蒲坂津',
    aliases: ['蒲津渡', '风陵渡', '夏阳津'],
    type: 'ferry',
    province: 'sili',
    provinceName: '司隶',
    commandery: '河东郡',
    modernName: '山西省运城市永济市蒲州镇西黄河古渡',
    modernProvince: '山西',
    coords: [110.28, 34.83],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'hedong',
    strategicNote: '沟通河东安邑与关中冯翊之黄河大津，绕开潼关正面天险之奇兵渡口。',
    description:
      '位于河东郡蒲坂县城西黄河东岸，与西岸左冯翊临晋（朝邑）隔河相望，南距潼关风陵渡仅数十里。潼关正面重兵坚守时，自蒲坂津架浮桥西渡入冯翊，即可包抄潼关守军后路，曹操平定关中一役正是由此打开突破口。',
    historicalEvents: [
      { year: 202, title: '马超庞德渡蒲坂援钟繇', description: '郭援攻河东，钟繇协调关中马腾部由蒲坂津东渡会战平阳。' },
      { year: 211, title: '徐晃朱灵奇渡蒲坂津', description: '曹操以大军正面吸引马超紧守潼关，暗遣徐晃、朱灵率四千精卒抢渡蒲坂津筑堑，随后曹军主力由蒲坂北渡循河西下，迫马超退守渭南。' }
    ],
    notableFigures: ['曹操', '徐晃', '朱灵', '马超', '韩遂']
  },
  {
    id: 'wuzhangyuan',
    name: '五丈原',
    aliases: ['武功五丈原', '斜谷口'],
    type: 'battlefield',
    province: 'sili',
    provinceName: '司隶',
    commandery: '右扶风',
    modernName: '陕西省宝鸡市岐山县蔡家坡镇南五丈原',
    modernProvince: '陕西',
    coords: [107.64, 34.21],
    importance: 5,
    isTerritorySeed: false,
    parentCityId: 'fufeng',
    strategicNote: '南倚秦岭褒斜道北口，北俯渭水与武功平原，居高临下屯田久驻之高台原。',
    description:
      '位于秦岭北麓斜水出山汇入渭水处西侧黄土台原，高出渭河谷地百余米，东西狭处仅五丈，原顶平坦开阔可容十万兵马屯驻。蜀汉建兴十二年（234年），丞相诸葛亮统十万大军由褒斜道北出据守五丈原，分兵渭滨屯田，与司马懿对峙百余日，终病逝于原上军营，留下“星落秋风五丈原”之千古悲歌。',
    historicalEvents: [
      { year: 234, title: '诸葛亮出斜谷据五丈原分兵渭滨屯田', description: '建兴十二年春诸葛亮统十万大军由褒斜道出据五丈原，与司马懿背水相持，分兵渭滨屯田久驻，居民安堵军无私焉。' },
      { year: 234, title: '星陨秋风五丈原与死诸葛走生仲达', description: '诸葛亮遣使送巾帼妇人衣激司马懿出战未果；八月诸葛亮积劳病逝军中，杨仪、姜维反旗鸣鼓整军徐退，司马懿畏伏奔还。' }
    ],
    notableFigures: ['诸葛亮', '司马懿', '姜维', '魏延', '杨仪', '郭淮']
  },
  {
    id: 'sanguan',
    name: '大散关',
    aliases: ['散关', '陈仓故道口'],
    type: 'pass',
    province: 'sili',
    provinceName: '司隶',
    commandery: '右扶风',
    modernName: '陕西省宝鸡市渭滨区西南秦岭大散岭',
    modernProvince: '陕西',
    coords: [107.01, 34.26],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'fufeng',
    strategicNote: '扼秦岭西端故道（陈仓道）分水岭，连接关中宝鸡与汉中、武都之咽喉险关。',
    description:
      '“关中四塞”之西关，坐落于宝鸡西南秦岭大散岭脊，北瞰渭水陈仓，南循嘉陵江上游故道水直通武都、汉中。山势高峻而坡度较褒斜栈道平缓，利于粮车大军通行，曹操征张鲁、诸葛亮二出散关围陈仓皆以此关为进退枢纽。',
    historicalEvents: [
      { year: 215, title: '曹操出散关破武都氐进征张鲁', description: '曹操自陈仓进出大散关，经河池破氐王窦茂，顺故道南下攻克阳平关。' },
      { year: 228, title: '诸葛亮二伐出散关围陈仓', description: '建兴六年冬，诸葛亮乘曹休石亭新败，引兵数万疾出大散关进围陈仓，与郝昭激战二十余日粮尽退军，斩追将王双。' }
    ],
    notableFigures: ['曹操', '诸葛亮', '郝昭', '王双', '张郃']
  },
  {
    id: 'ziwugu',
    name: '子午谷',
    aliases: ['子午道口', '杜陵南谷'],
    type: 'pass',
    province: 'sili',
    provinceName: '司隶',
    commandery: '京兆尹',
    modernName: '陕西省西安市长安区子午街道秦岭北口',
    modernProvince: '陕西',
    coords: [108.90, 34.04],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'changan',
    strategicNote: '北口距长安城仅数十里，纵贯秦岭六百六十里悬崖栈道，最险亦最近之奇袭间道。',
    description:
      '秦岭中段纵贯南北之古栈道北口（南曰午口在洋县东，北曰子口在长安南），全长六百六十余里。出北口即直抵京兆杜陵、樊川，一日可达长安城下，然谷中悬崖峭壁、桥梁屡毁、泥淖难行。魏延“子午谷奇谋”与曹真伐蜀走子午道遇霖雨折返，使其成为三国军事史上最具争议之传奇险道。',
    historicalEvents: [
      { year: 228, title: '魏延献子午谷奇谋', description: '诸葛亮第一次北伐前汉中军事会议上，魏延请精兵五千负粮五千自褒中循秦岭东入子午谷，期十日抵长安，诸葛亮虑其危而不用。' },
      { year: 230, title: '曹真由子午道伐蜀遇雨退军', description: '曹魏大司马曹真率主力由长安入子午谷南征汉中，值连绵秋雨三十余日，栈道断绝，被迫撤回。' }
    ],
    notableFigures: ['魏延', '诸葛亮', '曹真', '夏侯楙']
  },
  {
    id: 'gaopingling',
    name: '高平陵',
    aliases: ['大石山', '洛水浮桥南'],
    type: 'battlefield',
    province: 'sili',
    provinceName: '司隶',
    commandery: '河南尹',
    modernName: '河南省洛阳市汝阳县北蔡店乡大石山（洛阳城南）',
    modernProvince: '河南',
    coords: [112.56, 34.55],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'luoyang',
    strategicNote: '洛阳城南洛水外魏明帝陵寝，高平陵之变扭转曹魏与司马氏国运之历史拐点。',
    description:
      '位于汉魏洛阳城南伊水、洛水之南的大石山，为魏明帝曹叡陵寝高平陵所在。正始十年（249年）正月，大将军曹爽奉少帝曹芳出洛阳城南谒高平陵，太傅司马懿乘虚发动政变，关闭洛阳城门、占领武库并屯兵洛水浮桥，一举诛灭曹爽与何晏等集团，自此曹魏军政大权尽归司马氏。',
    historicalEvents: [
      { year: 239, title: '魏明帝曹叡崩于洛阳营葬高平陵', description: '景初三年正月魏明帝曹叡托孤于曹爽、司马懿，崩后依大石山规制安葬于洛南高平陵。' },
      { year: 249, title: '高平陵之变司马氏夺掌曹魏朝权', description: '司马懿趁曹爽兄弟扈从魏帝曹芳出城祭扫高平陵之机起兵控制洛阳武库与洛水浮桥，桓范劝曹爽幸许昌未果，曹爽投降被夷三族。' }
    ],
    notableFigures: ['司马懿', '司马师', '司马昭', '曹爽', '桓范', '蒋济']
  },

  // ============================================================================
  // 2. 豫州刺史部 (yuzhou · 豫州) — 8 处
  // ============================================================================
  {
    id: 'xuchang',
    name: '许昌',
    aliases: ['许都', '许县', '颍川郡'],
    type: 'capital',
    province: 'yuzhou',
    provinceName: '豫州',
    commandery: '颍川郡',
    modernName: '河南省许昌市建安区张潘镇汉魏许都故城',
    modernProvince: '河南',
    coords: [113.95, 34.02],
    importance: 5,
    isTerritorySeed: true,
    strategicNote: '居豫州腹心，颍水漕运贯通淮泗，屯田百万斛，曹操“奉天子以令不臣”之霸业王都。',
    description:
      '东汉豫州颍川郡名邑，汉称许县。颍川士风冠绝天下，荀氏、陈氏、钟氏、郭嘉皆出颍川。建安元年（196年）曹操迎汉献帝都许，始称许都，并推行军民屯田，岁得谷百万斛；曹丕代汉后因“汉亡于许，魏基昌于许”改名许昌，与洛阳、邺城、长安、谯并列曹魏五都。',
    historicalEvents: [
      { year: 196, title: '曹操迎汉献帝都许并兴屯田', description: '曹操从荀彧、毛玠策迎奉献帝自洛阳迁都许县，改元建安，任枣祗、任峻于许下大兴屯田。' },
      { year: 200, title: '许都衣带诏风波与关羽挂印封金', description: '董承等谋诛曹操事泄被诛；同年曹操东征刘备擒关羽归许，后关羽得知刘备在袁军，封金挂印离许北去。' },
      { year: 221, title: '魏文帝改许县为许昌', description: '曹丕以许县为魏室受命兴昌之地，诏改许县为许昌县，列为五都之一。' }
    ],
    notableFigures: ['曹操', '刘协', '荀彧', '荀攸', '郭嘉', '陈群']
  },
  {
    id: 'qiaoxian',
    name: '谯县',
    aliases: ['谯郡', '沛国', '亳州'],
    type: 'major_city',
    province: 'yuzhou',
    provinceName: '豫州',
    commandery: '沛国',
    modernName: '安徽省亳州市谯城区',
    modernProvince: '安徽',
    coords: [115.78, 33.87],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '涡水通淮之枢纽，曹氏夏侯氏龙兴桑梓，曹魏东南伐吴屯粮练水军之陪都。',
    description:
      '东汉属豫州沛国，建安末析置谯郡，治谯县，曹魏列为“五都”之先人旧里。谯县乃曹操、曹仁、曹洪、夏侯惇、夏侯渊、许褚及神医华佗故乡，曹魏宗室勋贵根基所在。涡水经城下东南汇入淮水，曹丕、曹叡多次自洛阳、许昌浮颍入淮，驻跸谯宫督师南征东吴。',
    historicalEvents: [
      { year: 190, title: '曹仁夏侯氏于谯沛聚兵助曹操', description: '曹操起兵讨董，族弟曹仁、曹洪及夏侯惇、夏侯渊于谯、沛间招集壮士数千人相从，成为曹军最早嫡系班底。' },
      { year: 202, title: '曹操军谯下令抚恤阵亡将士', description: '官渡胜后曹操返驻故乡谯县，感念宗族子弟与义兵死难，下令厚恤孤寡并建精舍延师讲学。' },
      { year: 225, title: '曹丕自谯循涡入淮伐吴', description: '魏文帝曹丕幸谯大阅水舟十余万，顺涡水入淮至广陵临江观兵。' }
    ],
    notableFigures: ['曹操', '曹丕', '夏侯惇', '夏侯渊', '许褚', '华佗']
  },
  {
    id: 'chenxian',
    name: '陈县',
    aliases: ['陈国', '陈郡', '宛丘'],
    type: 'commandery',
    province: 'yuzhou',
    provinceName: '豫州',
    commandery: '陈国',
    modernName: '河南省周口市淮阳区宛丘故城',
    modernProvince: '河南',
    coords: [114.88, 33.73],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '扼蔡水、颍水交汇漕渠，西屏许都，南控汝颍，东连梁沛之豫东要冲。',
    description:
      '东汉豫州陈国都城，汉明帝子陈敬王刘羡封国，献帝建安二年废国为陈郡，曹魏封曹植为陈王（陈思王）复为陈国。地处黄淮平原腹地，水陆坦荡，汉灵帝宠王刘宠善弩射，黄巾乱时拥强弩数万保境安民，后为袁术遣客刺杀，曹操遂收陈地为许都东翼屏障。',
    historicalEvents: [
      { year: 184, title: '陈王刘宠强弩震黄巾', description: '豫州黄巾蜂起，陈王刘宠与国相骆俊率强弩数万屯兵都亭，群盗莫敢犯陈国界，四方归附者十余万户。' },
      { year: 197, title: '袁术刺杀刘宠骆俊破陈国', description: '袁术求粮于陈国被拒，遣客张闿伪装诈杀陈王刘宠与国相骆俊，陈国大乱，旋为曹操平定。' },
      { year: 232, title: '曹植改封陈王卒于陈', description: '魏明帝太和六年封叔父曹植为陈王，曹植抑郁卒于任所，谥曰思，世称陈思王。' }
    ],
    notableFigures: ['刘宠', '骆俊', '袁术', '曹植', '袁涣']
  },
  {
    id: 'runan',
    name: '汝南',
    aliases: ['平舆', '新息', '西平', '汝南郡'],
    type: 'commandery',
    province: 'yuzhou',
    provinceName: '豫州',
    commandery: '汝南郡',
    modernName: '河南省驻马店市平舆县北古槐镇平舆故城（魏治新息）',
    modernProvince: '河南',
    coords: [114.63, 32.96],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '豫州第一大郡，北拱许昌，南接荆州江夏与淮南寿春，四世三公袁氏故里。',
    description:
      '东汉豫州雄郡，治平舆（曹魏移治新息），领三十七城、户四十余万，有鸿隙大陂水利灌溉，富甲中原，“汝南月旦评”（许劭、许靖）与“四世三公”汝南汝阳袁氏名动海内。汉末黄巾刘辟、龚都盘踞于此，官渡之战期间刘备曾受袁绍命两度南下汝南袭扰许都后方。',
    historicalEvents: [
      { year: 184, title: '波才彭脱汝南黄巾蜂起', description: '汝南黄巾彭脱与颍川波才呼应，皇甫嵩、朱俊会同骑都尉曹操于汝颍间讨平之。' },
      { year: 196, title: '许劭月旦评与汝南名士南迁', description: '曾评曹操为“治世之能臣，乱世之奸雄”的汝南名士许劭避乱南依刘繇，卒于豫章。' },
      { year: 201, title: '曹操亲征汝南破刘备龚都', description: '官渡战后曹操南击汝南，刘备与黄巾余部刘辟、龚都不敌，刘备自此南投荆州刘表。' }
    ],
    notableFigures: ['袁绍', '袁术', '许劭', '许靖', '吕蒙', '刘辟']
  },
  {
    id: 'suiyang',
    name: '睢阳',
    aliases: ['梁国', '梁郡', '宋城', '商丘'],
    type: 'commandery',
    province: 'yuzhou',
    provinceName: '豫州',
    commandery: '梁国',
    modernName: '河南省商丘市睢阳区古城南',
    modernProvince: '河南',
    coords: [115.65, 34.38],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '据汴水、睢水咽喉，西承陈留，东达彭城，北望济阴，豫兖徐三州交汇重镇。',
    description:
      '东汉豫州刺史部与梁国治所（《后汉书·郡国志》载梁国领九城，刺史治谯或睢阳），地处汴渠漕道中段，为中原通往徐淮之必经大道。汉初七国之乱梁孝王坚守睢阳以蔽关东，汉末曹操东征陶谦、吕布及袁术北上争徐豫，皆视梁国睢阳为粮道枢纽。',
    historicalEvents: [
      { year: 190, title: '豫州刺史孔伷起兵讨董', description: '豫州刺史孔伷自豫东举兵响应袁绍讨伐董卓。' },
      { year: 193, title: '曹操经梁国东征徐州陶谦', description: '曹操因父曹嵩遇害，率大军由兖州经梁国睢水东下攻徐州，连拔十余城。' },
      { year: 197, title: '曹操破袁术部将桥蕤于蕲阳梁东', description: '袁术僭号后北侵陈梁，曹操亲征于梁国东境击斩桥蕤等四将，袁术狼狈渡淮南逃。' }
    ],
    notableFigures: ['孔伷', '曹操', '桥蕤', '曹彰']
  },
  {
    id: 'xiaopei',
    name: '小沛',
    aliases: ['沛县', '沛邑', '留沛'],
    type: 'commandery',
    province: 'yuzhou',
    provinceName: '豫州',
    commandery: '沛国',
    modernName: '江苏省徐州市沛县微山湖西岸',
    modernProvince: '江苏',
    coords: [116.93, 34.73],
    importance: 3,
    isTerritorySeed: true,
    parentCityId: 'qiaoxian',
    strategicNote: '汉高祖龙兴之地，紧邻徐州彭城西北门户，四战平畴之精兵屯戍前哨。',
    description:
      '汉高祖刘邦故里沛县，为别于沛国治所相县、谯县，世称“小沛”。行政上属豫州沛国最北端飞地，地理上紧扼徐州彭城西北五十公里泗水通道，实为徐州北屏。兴平至建安初年，刘备与吕布先后互为表里屯驻小沛与徐州，纪灵辕门射戟、高顺攻破小沛皆发生于此。',
    historicalEvents: [
      { year: 194, title: '陶谦表刘备豫州刺史屯小沛', description: '徐州牧陶谦以豫州刺史印表刘备屯军小沛，为徐州西北藩篱，后陶谦病笃让徐州于刘备。' },
      { year: 196, title: '吕布辕门射戟解小沛之围', description: '吕布袭取下邳后反客为主，令刘备还屯小沛；袁术遣纪灵率三万兵攻刘备，吕布于辕门百五十步射中画戟小支解围。' },
      { year: 198, title: '高顺破小沛与曹操东征', description: '吕布复与袁术通好，遣高顺、张辽攻破小沛，夏侯惇往救伤一目，刘备败投曹操共灭吕布。' },
      { year: 200, title: '曹操东征破刘备收小沛', description: '刘备据徐州反曹并自屯小沛，曹操闪电亲征击溃小沛，刘备北奔袁绍。' }
    ],
    notableFigures: ['刘备', '吕布', '关羽', '张飞', '高顺', '张辽']
  },
  {
    id: 'guandu',
    name: '官渡',
    aliases: ['官渡水', '鸿沟中牟'],
    type: 'battlefield',
    province: 'yuzhou',
    provinceName: '豫州',
    commandery: '河南尹/颍川北界',
    modernName: '河南省郑州市中牟县东北官渡镇',
    modernProvince: '河南',
    coords: [114.08, 34.75],
    importance: 5,
    isTerritorySeed: false,
    parentCityId: 'xuchang',
    strategicNote: '扼鸿沟官渡水要冲，北拒黄河延津来敌，南卫许都百五十里门户，北方定鼎决战地。',
    description:
      '位于中牟县东北鸿沟（官渡水）畔，地处黄河南岸冲积平原，为河北大军渡白马、延津后南攻许都之最后一道防线。建安五年（200年），曹操以两万精兵筑垒坚守官渡，抗击袁绍十万大军相持半年，终因许攸夜奔献计奇袭乌巢焚粮，大破袁军主力，奠定统一中国北方之大局。',
    historicalEvents: [
      { year: 199, title: '曹操进军官渡预筑坚垒备御袁绍', description: '建安四年秋曹操预判袁绍必大举南下，亲统主力进屯官渡水畔缮治壁垒沟堑，屏卫许都北门。' },
      { year: 200, title: '官渡决战霹雳车守营与大破袁绍十万众', description: '袁绍起高橹、掘地道猛攻官渡曹营，曹操以发石车及长堑死守百日，十月夜烧乌巢粮屯，张郃高览降曹，袁军土崩瓦解。' }
    ],
    notableFigures: ['曹操', '袁绍', '荀攸', '许攸', '张辽', '张郃']
  },
  {
    id: 'changshe',
    name: '长社',
    aliases: ['长葛', '颍川长社'],
    type: 'battlefield',
    province: 'yuzhou',
    provinceName: '豫州',
    commandery: '颍川郡',
    modernName: '河南省许昌市长葛市东老城镇长社故城',
    modernProvince: '河南',
    coords: [113.96, 34.26],
    importance: 3,
    isTerritorySeed: false,
    parentCityId: 'xuchang',
    strategicNote: '颍川北境平川草莽，黄巾波才围皇甫嵩、曹操初显兵威之火攻古战场。',
    description:
      '东汉颍川郡长社县，北接中牟，南距许县仅五十里。中平元年（184年）夏，颍川黄巾渠帅波才率十余万众围困中郎将朱俊、皇甫嵩于长社孤城。皇甫嵩乘夜大风纵火奇袭依草结营之黄巾军，适逢骑都尉曹操率援军赶到，三路合击斩首数万，扭转中原平叛战局。',
    historicalEvents: [
      { year: 184, title: '波才十万黄巾败朱俊围皇甫嵩于长社', description: '颍川黄巾波才击挫右中郎将朱俊，进而合十余万众围左中郎将皇甫嵩于长社城，汉军兵少城中惊恐。' },
      { year: 184, title: '长社火攻曹操会师三面合击大破波才', description: '皇甫嵩趁夜疾风令军士束炬乘城出击，火烧依草结营之波才大寨，骑都尉曹操率精骑适至夹击，斩首数万级。' }
    ],
    notableFigures: ['皇甫嵩', '朱俊', '曹操', '波才']
  },

  // ============================================================================
  // 3. 兖州刺史部 (yanzhou · 兖州) — 11 处
  // ============================================================================
  {
    id: 'changyi',
    name: '昌邑',
    aliases: ['山阳郡', '金乡'],
    type: 'major_city',
    province: 'yanzhou',
    provinceName: '兖州',
    commandery: '山阳郡',
    modernName: '山东省济宁市巨野县东南昌邑镇（近金乡西北）',
    modernProvince: '山东',
    coords: [116.12, 35.22],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '居巨野泽南、菏水要冲，东汉兖州刺史部治所，曹操入主兖州之法定首府。',
    description:
      '《后汉书·郡国志》载兖州山阳郡治昌邑县，领十城，且为东汉兖州刺史治所。地处鲁西南巨野泽与泗水、菏水航道交汇处，四通八达。初平三年（192年）兖州刺史刘岱战死于青州黄巾，治中万潜、鲍信迎曹操领兖州牧于昌邑；后张邈、陈宫迎吕布袭兖州亦曾据昌邑为大本营。',
    historicalEvents: [
      { year: 190, title: '山阳太守袁遗与刘岱会盟讨董', description: '兖州刺史刘岱与山阳太守袁遗自昌邑举兵西进酸枣会盟。' },
      { year: 192, title: '鲍信万潜赴东郡迎曹操领兖州牧', description: '刘岱讨青州黄巾阵亡，兖州官属自昌邑迎曹操入主兖州，收编青州兵三十万男女。' },
      { year: 195, title: '曹操攻拔定陶昌邑尽复兖州', description: '曹操击败吕布后乘胜收复山阳昌邑诸城，正式获汉室实授兖州牧。' }
    ],
    notableFigures: ['曹操', '刘岱', '鲍信', '吕布', '满宠', '王粲']
  },
  {
    id: 'chenliu',
    name: '陈留',
    aliases: ['酸枣', '己吾', '陈留郡'],
    type: 'major_city',
    province: 'yanzhou',
    provinceName: '兖州',
    commandery: '陈留郡',
    modernName: '河南省开封市祥符区东南陈留镇',
    modernProvince: '河南',
    coords: [114.53, 34.66],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '天下冲衢，汴水鸿沟锁钥，曹操己吾起兵之地与关东诸侯酸枣会盟故址。',
    description:
      '东汉兖州西部首郡，治陈留县，领十七城（含酸枣、封丘、外黄、考城、己吾）。地当河济汴泗水网总汇，素称“四通五达之郊”。初平元年（190年）曹操散家财于陈留己吾首举义旗，关东牧守张邈、刘岱、桥瑁等十余万人会盟于郡境酸枣；典韦、蔡邕、阮瑀亦皆陈留名彦。',
    historicalEvents: [
      { year: 189, title: '曹操至陈留己吾散家财起兵', description: '曹操逃离洛阳至陈留，得卫兹资助，于己吾招募五千义兵首倡讨董。' },
      { year: 190, title: '关东诸侯酸枣会盟', description: '陈留太守张邈、兖州刺史刘岱、东郡太守桥瑁等屯酸枣盟誓讨董，因畏董卓强兵久留不进，唯曹操孤军西击荥阳。' },
      { year: 194, title: '张邈于陈留叛曹迎吕布', description: '曹操再征徐州，故友陈留太守张邈听陈宫之谋迎吕布反兖州，兖州诸城皆应，唯鄄城、范、东阿三城坚守。' }
    ],
    notableFigures: ['曹操', '张邈', '卫兹', '典韦', '蔡邕', '蔡琰']
  },
  {
    id: 'puyang',
    name: '濮阳',
    aliases: ['东郡', '帝丘', '顿丘'],
    type: 'major_city',
    province: 'yanzhou',
    provinceName: '兖州',
    commandery: '东郡',
    modernName: '河南省濮阳市濮阳县西南古城',
    modernProvince: '河南',
    coords: [115.03, 35.68],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '枕东汉黄河故道南岸，跨河控白马黎阳，兖冀交界第一军事雄镇。',
    description:
      '古颛顼遗墟帝丘，春秋卫都，东汉兖州东郡治所，领十五城，辖跨黄河两岸之白马、东阿、聊城、顿丘诸邑。初平二年曹操大破黑山军于东郡被表为东郡太守，发迹于此；兴平元年吕布据濮阳与曹操鏖战百余日，曹操夜袭西营陷火海，赖典韦死战救出，史称濮阳之战。',
    historicalEvents: [
      { year: 191, title: '曹操大破黑山于毒领东郡太守', description: '黑山贼于毒、白绕十余万众略东武阳，曹操引兵直捣西山贼本营，破走黑山，袁绍表曹操为东郡太守治东武阳、濮阳。' },
      { year: 194, title: '濮阳鏖兵与火烧曹孟德', description: '吕布屯濮阳，城中大姓田氏伪降内应，曹操夜入城遭吕布四面纵火伏击，坠马烧伤左手掌，司马楼异、典韦冒死护主突围。' }
    ],
    notableFigures: ['曹操', '吕布', '陈宫', '典韦', '乐进', '桥瑁']
  },
  {
    id: 'juancheng',
    name: '鄄城',
    aliases: ['甄城', '范县东阿一线'],
    type: 'commandery',
    province: 'yanzhou',
    provinceName: '兖州',
    commandery: '济阴郡',
    modernName: '山东省菏泽市鄄城县旧城镇',
    modernProvince: '山东',
    coords: [115.51, 35.56],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '背靠黄河，东连范县、东阿，荀彧程昱死守保住曹氏霸业火种之根本重城。',
    description:
      '汉属兖州济阴郡北境要邑，紧邻东郡范县与东阿。曹操领兖州牧后将家眷与留守中枢置于鄄城。兴平元年（194年）吕布乘虚袭卷兖州，八十余城望风响应，独荀彧、夏侯惇镇守鄄城，程昱、靳允死守范县与东阿，力保三城不失，使曹操得以回师反败为胜。曹植曾封鄄城王。',
    historicalEvents: [
      { year: 194, title: '荀彧程昱力保鄄城三城', description: '张邈、陈宫迎吕布袭兖州，诈称曹操欲将兵助徐州求入鄄城，荀彧识破奸计勒兵固守，召夏侯惇诛内应，联结程昱稳守范、东阿亢父险道。' },
      { year: 221, title: '曹植贬封鄄城侯旋进鄄城王', description: '曹丕即位后封弟曹植于鄄城，曹植自洛返藩途经洛水作千古名篇《洛神赋》。' }
    ],
    notableFigures: ['荀彧', '程昱', '夏侯惇', '曹操', '曹植']
  },
  {
    id: 'dingtao',
    name: '定陶',
    aliases: ['济阴郡', '陶丘', '曹州'],
    type: 'commandery',
    province: 'yanzhou',
    provinceName: '兖州',
    commandery: '济阴郡',
    modernName: '山东省菏泽市定陶区西北仿山镇故城',
    modernProvince: '山东',
    coords: [115.57, 35.07],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '古称“天下之中”，济水菏水交汇商都，曹操设伏击溃吕布收复兖州之决胜地。',
    description:
      '东汉兖州济阴郡治所，领十一城。范蠡曾以“定陶为天下之中，诸侯四通，货物所交易”隐居致富号陶朱公。汉末济阴粮丰民殷，兴平二年（195年）夏，曹操趁麦熟引兵围攻定陶，设奇兵于长堤树林大破吕布、陈宫、薛兰、李封主力，一战扫平兖州群敌。',
    historicalEvents: [
      { year: 194, title: '吕布自濮阳东退据守济阴定陶', description: '濮阳蝗灾饥馑后吕布移屯乘氏、定陶，遣薛兰、李封屯巨野互为犄角抗拒曹操。' },
      { year: 195, title: '定陶之战曹操设伏长堤大破吕布', description: '吕布救薛兰不克，复与陈宫合万余人来战定陶；曹操伏兵堤南林间，诱吕布渡堤半济猛击，吕布夜弃兖州东奔刘备。' }
    ],
    notableFigures: ['曹操', '吕布', '陈宫', '李典', '乐进']
  },
  {
    id: 'taishan',
    name: '泰山',
    aliases: ['奉高', '博县', '梁父', '泰山郡'],
    type: 'commandery',
    province: 'yanzhou',
    provinceName: '兖州',
    commandery: '泰山郡',
    modernName: '山东省泰安市泰山区东邱家店镇故奉高城',
    modernProvince: '山东',
    coords: [117.26, 36.22],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '五岳独尊东岳脚下，扼鲁中群山隘口，臧霸等泰山诸将聚众雄踞之山地劲郡。',
    description:
      '东汉兖州泰山郡治奉高县，领十二城，环绕东岳泰山与鲁中南山地。泰山民风剽悍尚武，汉末黄巾起后，孙观、吴敦、尹礼、昌豨等结聚山谷，与琅邪开阳臧霸合称“泰山诸将”，游刃于陶谦、吕布、曹操之间；建安三年归附曹操后，受命专督青、徐两州军务二十余年。',
    historicalEvents: [
      { year: 189, title: '泰山太守应劭讨破黄巾保境', description: '著名学者应劭任泰山太守，大破入侵之青州黄巾三十万众，郡境独安。' },
      { year: 198, title: '臧霸率泰山诸将归附曹操', description: '吕布败亡后，臧霸感曹操厚遇，招诱孙观、吴敦、尹礼尽归曹氏，曹操割青徐委之以屏东方。' },
      { year: 206, title: '于禁夏侯渊讨平昌豨泰山之叛', description: '泰山帅昌豨屡叛，于禁围攻东海泰山诸屯，昌豨以降旧友于禁求生，于禁挥泪依法斩之。' }
    ],
    notableFigures: ['臧霸', '应劭', '鲍信', '于禁', '孙观', '羊祜']
  },
  {
    id: 'luxian',
    name: '鲁县',
    aliases: ['曲阜', '鲁国', '鲁郡'],
    type: 'commandery',
    province: 'yanzhou',
    provinceName: '兖州',
    commandery: '鲁国',
    modernName: '山东省济宁市曲阜市鲁城街道',
    modernProvince: '山东',
    coords: [116.99, 35.60],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '周公孔子圣人礼乐故都，东依沂蒙，西控泗水，连接兖州与徐州之文化与交通重镇。',
    description:
      '古鲁国都城曲阜，东汉属豫州（部分时期改隶兖州），领六城，曹魏改为鲁郡。城中孔庙阙里为天下儒宗圣地，泗水、洙水环流城北。汉末孔融为孔子二十世孙，曹丕黄初二年特下诏修葺孔子庙、封孔子后裔孔羡为宗圣侯以收天下士心。',
    historicalEvents: [
      { year: 193, title: '曹操东征破泗水诸屯经鲁境', description: '曹操自兖州循泗水东击徐州陶谦，鲁国与任城当兵锋要道。' },
      { year: 221, title: '魏文帝诏修曲阜孔庙封宗圣侯', description: '曹丕即位之初诏令鲁郡修起旧庙，置百户吏卒守卫，封孔子二十一世孙孔羡为宗圣侯。' }
    ],
    notableFigures: ['孔融', '孔羡', '王朗', '麋竺']
  },
  {
    id: 'dongping',
    name: '东平',
    aliases: ['无盐', '寿张', '东平国'],
    type: 'commandery',
    province: 'yanzhou',
    provinceName: '兖州',
    commandery: '东平国',
    modernName: '山东省泰安市东平县东宿城镇无盐故城',
    modernProvince: '山东',
    coords: [116.46, 35.92],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '襟带汶水、济水与大野泽北口，拱卫兖州东翼、阻击青州黄巾南下之锁钥。',
    description:
      '东汉兖州东平国，治无盐县，辖寿张、东平陆、须昌等七城。汶水自泰山来会济水于安民亭，水陆兼济。初平三年（192年）百万青州黄巾转入兖州杀刘岱，曹操受迎率小部队星夜驰入东平寿张，经旬日苦战设奇伏收降三十万众，创立威震天下之“青州兵”。',
    historicalEvents: [
      { year: 184, title: '东平相程昱设计保东阿拒黄巾', description: '黄巾起事，东阿县丞王度响应，东平名士程昱说县令薛房登仓山张旗鸣鼓，保城待援。' },
      { year: 192, title: '寿张之战曹操收编三十万青州兵', description: '曹操于东平寿张以寡敌众，昼夜设奇攻破青州黄巾营垒，受降卒三十余万、男女百余万口，择精锐号“青州兵”。' }
    ],
    notableFigures: ['程昱', '曹操', '鲍信', '刘桢']
  },
  {
    id: 'baimajin',
    name: '白马津',
    aliases: ['白马县', '黎阳南岸'],
    type: 'ferry',
    province: 'yanzhou',
    provinceName: '兖州',
    commandery: '东郡',
    modernName: '河南省安阳市滑县东北白马墙村古黄河渡口',
    modernProvince: '河南',
    coords: [114.68, 35.58],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'puyang',
    strategicNote: '东汉黄河故道南北第一要津，与河北黎阳隔河对峙，关羽万众中斩颜良名战之地。',
    description:
      '东郡白马县西北临河古渡，与黄河北岸冀州魏郡黎阳隔水相望，自秦汉以来即为河北兵马南渡中原之正道津口。建安五年（200年）春，袁绍大军屯黎阳，遣大将颜良渡河围刘延于白马；曹操用荀攸声东击西之计佯渡延津，旋率轻兵疾驰救白马，关羽策马刺颜良于万众之中，遂解白马之围。',
    historicalEvents: [
      { year: 191, title: '东郡太守王肱败于白马', description: '黑山贼攻东郡，太守王肱于白马不敌，曹操引兵赴援击破之。' },
      { year: 200, title: '白马之战关羽斩颜良', description: '曹操分兵西向延津诱袁绍西应，自率张辽、关羽轻骑奔袭白马，关羽望见颜良麾盖，策马突阵斩其首而还。' }
    ],
    notableFigures: ['关羽', '张辽', '曹操', '荀攸', '颜良', '刘延']
  },
  {
    id: 'yanjin',
    name: '延津',
    aliases: ['酸枣北津', '灵昌津'],
    type: 'ferry',
    province: 'yanzhou',
    provinceName: '兖州',
    commandery: '陈留郡',
    modernName: '河南省新乡市延津县西北石婆固镇古黄河渡口',
    modernProvince: '河南',
    coords: [114.21, 35.15],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'chenliu',
    strategicNote: '白马津西侧黄河大渡，南通酸枣官渡，曹操以辎重饵兵大破文丑追骑之奇谋渡口。',
    description:
      '位于陈留酸枣县北黄河故道南岸，西接河内，东呼白马，南循官渡水直通中牟、许昌。白马解围后曹操徙民沿河西撤，袁绍渡河追击至延津南阪。曹操驻营南阪，令人解鞍放马、委弃辎重于道以乱敌阵，趁文丑、刘备骑兵争抢财物之际率不满六百骑纵击，临阵斩杀河北名将文丑。',
    historicalEvents: [
      { year: 190, title: '酸枣关东联军分屯延津严防董卓河路', description: '讨董诸侯会师酸枣，北临延津设戍，扼控黄河渡口以通河北袁绍声气。' },
      { year: 200, title: '延津南阪曹操弃辎重饵敌斩文丑', description: '袁绍遣文丑、刘备率五六千骑追曹军至延津南，曹操从荀攸计以辎重诱敌散乱，纵不满六百精骑反击大破之，文丑阵亡。' }
    ],
    notableFigures: ['曹操', '荀攸', '徐晃', '张辽', '文丑', '刘备']
  },
  {
    id: 'wuchao',
    name: '乌巢',
    aliases: ['乌巢泽', '故市乌巢'],
    type: 'battlefield',
    province: 'yanzhou',
    provinceName: '兖州',
    commandery: '陈留郡',
    modernName: '河南省新乡市封丘县与延津县东北交界古乌巢泽',
    modernProvince: '河南',
    coords: [114.55, 35.24],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'chenliu',
    strategicNote: '官渡战线袁军大营后方四十里屯粮重地，一把大火焚尽袁绍十万大军命脉之转折战场。',
    description:
      '位于酸枣故市东北、延津与白马之间的低洼水泽台地。建安五年十月，袁绍遣淳于琼等督万人护送粮车万余乘屯积于袁营北四十里之乌巢，营垒疏懈。许攸自袁营投曹献策，曹操尽留荀攸、曹洪守营，亲率五千步骑打袁军旗号衔枚夜行，围营纵火，斩淳于琼，烧尽袁军粮谷，直接促成官渡全胜。',
    historicalEvents: [
      { year: 200, title: '淳于琼督万余兵护万乘粮车屯驻乌巢', description: '袁绍大军后勤转输汇于故市乌巢，沮授谏请增派蒋奇别军于外以绝曹军钞略，袁绍固执不听。' },
      { year: 200, title: '许攸夜奔献计曹操五千轻骑火烧乌巢', description: '曹操纳许攸奇谋亲率五千精锐假袁军旗号夜袭乌巢，四面纵火斩淳于琼尽焚粮屯，张郃高览遂降，袁军全线崩溃。' }
    ],
    notableFigures: ['曹操', '许攸', '张辽', '乐进', '淳于琼', '袁绍']
  },

  // ============================================================================
  // 4. 冀州刺史部 (jizhou · 冀州) — 12 处
  // ============================================================================
  {
    id: 'yecheng',
    name: '邺城',
    aliases: ['邺都', '魏郡', '铜雀台', '漳水北'],
    type: 'capital',
    province: 'jizhou',
    provinceName: '冀州',
    commandery: '魏郡',
    modernName: '河北省邯郸市临漳县西南香菜营乡邺城遗址',
    modernProvince: '河北',
    coords: [114.37, 36.28],
    importance: 5,
    isTerritorySeed: true,
    strategicNote: '西倚太行，北枕漳水，控驭河北千里沃野，袁绍霸府与曹操魏王王都。',
    description:
      '东汉冀州牧与魏郡治所，战国西门豹治邺兴修漳水十二渠，沃野殷富，户数冠于河北。初平二年袁绍胁韩馥取冀州以邺为大本营，虎踞四州；建安九年（204年）曹操引漳水灌城拔邺，遂营建中轴对称之邺北城，筑铜雀、金凤、冰井三台，受封魏公、魏王，使邺城成为建安文学与北方军政最高中心。',
    historicalEvents: [
      { year: 191, title: '袁绍胁韩馥入主邺城领冀州牧', description: '袁绍用逢纪、荀谌计引公孙瓒南下威逼，冀州牧韩馥怯惧让位于袁绍，袁氏遂据邺城雄视河北。' },
      { year: 204, title: '曹操决漳水破邺城', description: '曹操围攻审配死守之邺城半载，开凿长堑引漳水灌城，城中饿死者过半，袁尚来救大败，东门开，审配面北慷慨就戮。' },
      { year: 210, title: '筑铜雀台与颁《求贤令》', description: '曹操于邺城西北隅筑铜雀台，曹氏父子与“建安七子”登台赋诗，同年颁布《求贤令》广揽天下奇才。' },
      { year: 213, title: '曹操进爵魏公建魏国于邺', description: '汉献帝策封曹操为魏公，加九锡，以冀州魏郡等十郡建魏国，立宗庙社稷于邺城。' }
    ],
    notableFigures: ['曹操', '袁绍', '审配', '沮授', '田丰', '曹丕']
  },
  {
    id: 'xindu',
    name: '信都',
    aliases: ['安平国', '冀州', '长乐'],
    type: 'commandery',
    province: 'jizhou',
    provinceName: '冀州',
    commandery: '安平国',
    modernName: '河北省衡水市冀州区旧城',
    modernProvince: '河北',
    coords: [115.56, 37.56],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '居滹沱、漳水冲积扇腹心，冀中粮仓重镇，联通邺城与勃海、幽州之孔道。',
    description:
      '东汉冀州安平国都城，领十三城，地处河北平原中部水网枢纽，素以织锦桑麻与仓廪充实著称（汉光武帝刘秀曾凭信都、和戎兵马中兴）。汉末冀州牧最初或治高邑、邺城，袁绍兼领冀州后以信都为拱卫河北腹地、调度勃海与清河粮赋之核心大郡。',
    historicalEvents: [
      { year: 184, title: '安平国人囚王响应张角黄巾', description: '巨鹿张角起义，邻郡安平百姓生擒安平王刘续响应黄巾，震动河北。' },
      { year: 204, title: '曹操平邺后安平诸县望风归附', description: '邺城攻克后，信都及冀州中部郡国官吏纷纷遣使诣曹操大营奉迎。' }
    ],
    notableFigures: ['袁绍', '牵招', '崔琰', '李孚']
  },
  {
    id: 'zhending',
    name: '真定',
    aliases: ['常山国', '元氏', '正定'],
    type: 'commandery',
    province: 'jizhou',
    provinceName: '冀州',
    commandery: '常山国',
    modernName: '河北省石家庄市正定县东新城铺镇东古城',
    modernProvince: '河北',
    coords: [114.57, 38.14],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '西扼太行井陉关口，南临滹沱河渡，屏护冀北并阻击黑山、并州铁骑之军事名城。',
    description:
      '东汉冀州常山国重邑（《郡国志》常山国治元氏，真定紧扼滹沱河渡与井陉大道，曹魏晋渐为郡国军政重心），领十三城。西接太行山井陉关，北连中山国，太行黑山军张燕百余万众常出没于常山、真定山谷间。蜀汉五虎上将“常山赵子龙”赵云即本国真定县人。',
    historicalEvents: [
      { year: 191, title: '赵云率常山义从归公孙瓒结识刘备', description: '常山郡吏民推赵云率本郡义从军投奔白马将军公孙瓒，与时为平原相之刘备深相结纳。' },
      { year: 193, title: '袁绍联吕布大破常山黑山军', description: '袁绍与客将吕布入常山山谷连战十余日，击破黑山帅张燕精兵万余、骑数千。' },
      { year: 205, title: '黑山帅张燕自常山举众十万降曹', description: '曹操北平冀州，黑山军首领张燕遣使自常山奉表归顺，封平北将军、安国亭侯。' }
    ],
    notableFigures: ['赵云', '张燕', '袁绍', '吕布', '夏侯惇']
  },
  {
    id: 'zhongshan',
    name: '中山',
    aliases: ['卢奴', '定州', '中山国'],
    type: 'commandery',
    province: 'jizhou',
    provinceName: '冀州',
    commandery: '中山国',
    modernName: '河北省保定市定州市城区',
    modernProvince: '河北',
    coords: [114.99, 38.51],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '冀北通幽州涿郡之走廊咽喉，背太行飞狐陉，当燕赵南北用兵冲途。',
    description:
      '东汉冀州中山国治卢奴县，领十三城，为西汉中山靖王刘胜封国旧壤，刘备每自称“中山靖王之后”即源出于此。其地北隔易水与幽州涿郡相接，西北通太行飞狐口入代郡，袁绍与公孙瓒争夺冀幽霸权时，中山卢奴与唐县、博陵一带屡为两军铁骑拉锯前沿。',
    historicalEvents: [
      { year: 192, title: '袁绍追击公孙瓒过中山崔巨业阵亡', description: '界桥胜后袁绍遣将崔巨业围故安不拔，南退至中山博陵巨马水遭公孙瓒三万步骑大破。' },
      { year: 204, title: '袁尚兵败自邺北走中山', description: '曹操攻邺击溃袁尚援军，袁尚夜遁走中山卢奴，复为袁谭追袭遂北奔幽州乌桓。' }
    ],
    notableFigures: ['刘备', '甄宓', '袁尚', '公孙瓒', '田豫']
  },
  {
    id: 'nanpi',
    name: '南皮',
    aliases: ['勃海郡', '渤海', '章武'],
    type: 'major_city',
    province: 'jizhou',
    provinceName: '冀州',
    commandery: '勃海郡',
    modernName: '河北省沧州市南皮县东北古城',
    modernProvince: '河北',
    coords: [116.70, 38.04],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '东濒渤海盐铁之饶，南接平原青州，袁绍起兵发祥地与曹操斩袁谭平冀东之坚城。',
    description:
      '东汉冀州勃海郡治南皮县，领八城，地处东汉黄河故道入海口北侧滨海平原，兼擅鱼盐农桑之利。董卓入洛时袁绍出奔冀州，董卓为怀柔拜袁绍为勃海太守、封邟乡侯，袁绍即以南皮为根基招兵买马起讨董义师；建安十年（205年）正月，曹操冒严寒急攻南皮，斩袁绍长子袁谭。',
    historicalEvents: [
      { year: 189, title: '袁绍拜勃海太守据南皮蓄势', description: '袁绍自洛阳出奔，获授勃海太守，于南皮广聚河北豪杰与部曲，次年举兵为关东盟主。' },
      { year: 205, title: '南皮之战曹操急鼓破袁谭', description: '袁谭背盟略取甘陵、安平退保南皮清河畔，曹军苦战伤亡甚重，曹操亲执桴鼓率虎豹骑曹纯死战破阵，斩袁谭于乱军。' }
    ],
    notableFigures: ['袁绍', '袁谭', '郭图', '曹操', '曹纯', '乐进']
  },
  {
    id: 'hejian',
    name: '河间',
    aliases: ['乐成', '武垣', '河间国'],
    type: 'commandery',
    province: 'jizhou',
    provinceName: '冀州',
    commandery: '河间国',
    modernName: '河北省沧州市献县东南河城街镇乐成故城',
    modernProvince: '河北',
    coords: [116.22, 38.18],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '处滹沱、易水九河下梢，西连中山，北接幽州易京，河北名将张郃桑梓重郡。',
    description:
      '东汉冀州河间国治乐成县，领十一城（含鄚县、高阳、文安、束州）。因居黄河故道与滹沱、漳水诸河之间得名河间。地势平坦多陂淀水泽，北界紧邻公孙瓒经营之易京防线。曹魏五子良将之一张郃（河间鄚县人）及袁绍手下河北上将颜良、文丑多活跃于此域。',
    historicalEvents: [
      { year: 184, title: '张郃于河间应募讨黄巾', description: '黄巾起事，河间鄚人张郃应募从军，以功授军司马属韩馥，后归袁绍、曹操，历仕四朝名震陇蜀。' },
      { year: 206, title: '曹操凿平虏泉州二渠经河间北运', description: '为远征柳城乌桓，曹操从董昭议，自呼洓水（滹沱）经河间入泒水开凿平虏渠，打通河北内河军粮水运。' }
    ],
    notableFigures: ['张郃', '董昭', '邢颙', '公孙瓒']
  },
  {
    id: 'handan',
    name: '邯郸',
    aliases: ['赵国', '丛台'],
    type: 'commandery',
    province: 'jizhou',
    provinceName: '冀州',
    commandery: '赵国',
    modernName: '河北省邯郸市邯山区赵王城旁汉邯郸故城',
    modernProvince: '河北',
    coords: [114.48, 36.60],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '古赵都会，北障邢襄，南护邺都三十里近畿，冶铁饶富之冀南名城。',
    description:
      '战国赵都，东汉冀州赵国治所，领五城。地处太行山东麓滏阳河出山口，铁矿冶铸自汉代闻名天下，南距魏郡邺城仅数十里，构成邺都正北最近之坚固卫城。建安九年曹操围邺时，分兵先拔邯郸，切断黑山与冀北袁军南援邺城之通道。',
    historicalEvents: [
      { year: 193, title: '毒热黑山军袭邺北掠赵国', description: '黑山贼毒等于袁绍外征时袭破邺城杀魏郡太守栗成，转战邯郸、朝歌山谷，为袁绍回师击灭。' },
      { year: 204, title: '易阳令韩范梁岐举赵国诸邑降曹', description: '曹操北攻邺城，赵国邯郸及邻邑涉县、易阳相继归附，曹操厚待降令以孤立邺城。' }
    ],
    notableFigures: ['沮授', '毛玠', '曹洪', '刘劭']
  },
  {
    id: 'julu',
    name: '巨鹿',
    aliases: ['廮陶', '广宗', '平乡', '巨鹿郡'],
    type: 'commandery',
    province: 'jizhou',
    provinceName: '冀州',
    commandery: '巨鹿郡',
    modernName: '河北省邢台市宁晋县西南廮陶故城（兼辖广宗）',
    modernProvince: '河北',
    coords: [115.10, 37.22],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '大陆泽畔河北膏腴之地，张角太平道策源地与掀翻东汉王朝根基之黄巾首义中心。',
    description:
      '东汉冀州巨鹿郡治廮陶县，领十五城（含巨鹿、广宗、下曲阳）。本郡人张角创“太平道”，以符水救人，十余年间徒众数十万遍布青、徐、幽、冀、荆、扬、兖、豫八州。中平元年（184年）甲子岁，“苍天已死，黄天当立”大旗首举于巨鹿，卢植、董卓、皇甫嵩先后统大军与张角、张梁、张宝三兄弟血战于郡境广宗、下曲阳。',
    historicalEvents: [
      { year: 184, title: '张角于巨鹿首举黄巾大旗八州震动', description: '中平元年二月张角以“苍天已死，黄天当立”提前起义自称天公将军，卢植率北军五校围张角于巨鹿广宗。' },
      { year: 184, title: '皇甫嵩广宗下曲阳连破张梁张宝平定河北黄巾', description: '十月皇甫嵩乘隙夜袭广宗大破人公将军张梁（张角先病死），十一月复与郭典攻拔下曲阳斩地公将军张宝，京观筑于城南。' }
    ],
    notableFigures: ['张角', '张梁', '张宝', '卢植', '皇甫嵩', '田丰']
  },
  {
    id: 'qinghe',
    name: '清河',
    aliases: ['甘陵', '贝丘', '清河国'],
    type: 'commandery',
    province: 'jizhou',
    provinceName: '冀州',
    commandery: '清河国',
    modernName: '山东省聊城市临清市西北（接河北清河县东南）甘陵故城',
    modernProvince: '河北',
    coords: [115.68, 36.95],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '控清河（淇水下流）水运中枢，东接青州平原，西通邺都，党锢名士清议重镇。',
    description:
      '东汉冀州清河国（汉安帝父清河孝王刘庆封国，桓帝改名甘陵国，建安十一年复为清河郡），治甘陵县，领七城。东汉后期“甘陵南北部”党争即发端于此，清流士大夫崔琰（清河东武城人）、朱灵（清河鄃人）皆出本郡。曹操开白沟引淇水入清河后，甘陵更成为贯通中原与幽冀之黄金水道大站。',
    historicalEvents: [
      { year: 194, title: '朱灵率袁绍所遣清河兵留从曹操', description: '曹操征陶谦，袁绍遣清河人朱灵督三营助曹，朱灵叹“曹公乃真明主”，战罢率部留归曹营。' },
      { year: 204, title: '曹操拔邺辟清河崔琰为冀州别驾', description: '曹操领冀州牧，首辟名儒崔琰为别驾从事，崔琰直谏“奈何巡狩先计户口而不存恤凋残”，曹操改容谢之。' }
    ],
    notableFigures: ['崔琰', '朱灵', '袁谭', '管辂']
  },
  {
    id: 'liyang',
    name: '黎阳',
    aliases: ['黎阳津', '黎阳仓', '大伾山'],
    type: 'ferry',
    province: 'jizhou',
    provinceName: '冀州',
    commandery: '魏郡',
    modernName: '河南省鹤壁市浚县东大伾山北古黄河渡口',
    modernProvince: '河南',
    coords: [114.56, 35.69],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'yecheng',
    strategicNote: '黄河北岸第一桥头堡，与白马津隔河相望，冀州门户与历代国家巨型漕仓所在。',
    description:
      '属冀州魏郡最南端重邑，紧贴东汉黄河故道北岸大伾山麓，与南岸兖州白马津对峙。汉代设黎阳大仓并置黎阳营屯骑千人，袁绍南征官渡以此为全军渡河集结总基地；建安七年至八年曹操北伐袁谭、袁尚兄弟，亦先猛攻黎阳近一年，破黎阳而后长驱邺下。',
    historicalEvents: [
      { year: 199, title: '袁绍集结十万大军进驻黎阳', description: '袁绍灭公孙瓒后简精卒十万、骑万匹南进黎阳，准备渡河决战官渡。' },
      { year: 202, title: '曹操北渡河攻黎阳袁谭袁尚合兵相拒', description: '袁绍病死后曹操渡河攻黎阳，袁谭、袁尚暂释前嫌合守城外，相持自秋至次年春，后曹操听郭嘉“急之则相持，缓之则自争”之策撤军待变。' }
    ],
    notableFigures: ['袁绍', '袁谭', '袁尚', '曹操', '郭嘉', '逢纪']
  },
  {
    id: 'jieqiao',
    name: '界桥',
    aliases: ['清河界桥', '广宗东桥'],
    type: 'battlefield',
    province: 'jizhou',
    provinceName: '冀州',
    commandery: '巨鹿郡',
    modernName: '河北省邢台市威县北（接广宗东）古清河渡桥',
    modernProvince: '河北',
    coords: [115.36, 37.02],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'julu',
    strategicNote: '冀州巨鹿与清河交界水桥，麹义八百先登强弩大破公孙瓒白马义从之经典步骑决战地。',
    description:
      '位于巨鹿郡广宗县东二十里清河之上。初平三年（192年）春，公孙瓒挟大破青徐黄巾之威，陈步兵三万为方阵、两翼骑兵万匹、“白马义从”居中南下争冀州。袁绍大将麹义以八百先登死士伏于盾下、千张强弩齐发，一举射垮白马义从，临阵斩公孙瓒所署冀州刺史严纲，奠定袁绍河北霸主地位。',
    historicalEvents: [
      { year: 191, title: '公孙瓒借从弟越死大举南下与袁绍陈兵清河界桥', description: '公孙瓒怒怨袁绍，表列绍十罪，统步骑四万南下冀州，与袁绍主力对峙于广宗界桥。' },
      { year: 192, title: '界桥决战麹义八百先登强弩击溃白马义从', description: '公孙瓒精骑冲阵至数十步内，麹义八百先登壮士腾起大呼万弩俱发，大破白马义从斩严纲；袁绍遇险亦赖田丰弓弩手护卫脱困。' }
    ],
    notableFigures: ['袁绍', '公孙瓒', '麹义', '田丰', '严纲', '赵云']
  },
  {
    id: 'jingxingguan',
    name: '井陉关',
    aliases: ['土门关', '太行第五陉'],
    type: 'pass',
    province: 'jizhou',
    provinceName: '冀州',
    commandery: '常山国',
    modernName: '河北省石家庄市鹿泉区西土门关（接井陉县东）',
    modernProvince: '河北',
    coords: [114.13, 38.03],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'zhending',
    strategicNote: '太行八陉第五陉，车不方轨、骑不成列，沟通并州太原与冀州真定之咽喉险道。',
    description:
      '韩信“背水一战”破赵千古名关，位于常山真定西侧太行山脉绵水（冶河）峡谷之中，四面高平、中下如井，故名井陉。东出即一马平川之河北平原，西入直抵并州上艾、晋阳。曹操建安十一年西征并州高干、黑山张燕扼守太行山口，井陉关始终为控扼并冀往来之生死门户。',
    historicalEvents: [
      { year: 205, title: '张燕据黑山通井陉归顺曹操', description: '黑山军首领张燕控制常山井陉至上党太行诸谷，于曹操讨袁谭之际率十万众开山道降曹。' },
      { year: 206, title: '曹军分道经太行井陉合围并州高干', description: '高干闭壶关拒守，曹操亲征拔壶关，同时冀北兵马扼井陉断高干北走乌桓之路。' }
    ],
    notableFigures: ['张燕', '高干', '乐进', '李典']
  },

  // ============================================================================
  // 5. 徐州刺史部 (xuzhou · 徐州) — 6 处
  // ============================================================================
  {
    id: 'tanxian',
    name: '郯县',
    aliases: ['东海郡', '郯城'],
    type: 'major_city',
    province: 'xuzhou',
    provinceName: '徐州',
    commandery: '东海郡',
    modernName: '山东省临沂市郯城县北郯城故城',
    modernProvince: '山东',
    coords: [118.35, 34.62],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '扼沂水、沭水南下通道，东汉徐州刺史部与东海郡治所，北屏琅邪、南护下邳。',
    description:
      '古郯子国都，东汉徐州牧（刺史）及东海郡双重治所，领十三城。《三国志·陶谦传》载陶谦领徐州牧即驻节郯县。其地北承泰山、琅邪，南控下邳、淮泗，东海麋氏（麋竺、麋芳）巨富累亿、僮客万人即本郡朐县大族。曹操两征陶谦皆兵临郯城之下，因粮尽与兖州生变未克。',
    historicalEvents: [
      { year: 193, title: '曹操围陶谦于郯城因粮尽退兵', description: '曹操击破彭城陶谦主力，追至徐州治所郯城；陶谦固守不出，曹军攻之不拔，乃引兵略地而还。' },
      { year: 194, title: '刘备救郯与陶谦病逝让徐州', description: '曹操再攻郯县，刘备与孔融、田楷赴援，适吕布袭兖州曹操回师；同年冬陶谦病笃于郯，命麋竺迎刘备领徐州牧。' }
    ],
    notableFigures: ['陶谦', '刘备', '麋竺', '曹豹', '陈登', '徐璆']
  },
  {
    id: 'xiapi',
    name: '下邳',
    aliases: ['白门楼', '下邳国', '邳州'],
    type: 'major_city',
    province: 'xuzhou',
    provinceName: '徐州',
    commandery: '下邳国',
    modernName: '江苏省徐州市睢宁县西北古邳镇下邳故城',
    modernProvince: '江苏',
    coords: [117.95, 34.12],
    importance: 5,
    isTerritorySeed: true,
    strategicNote: '沂水、泗水交汇水城，刘备吕布徐州治所，曹操决沂泗淹城白门楼擒吕布之地。',
    description:
      '东汉徐州下邳国都城，领十七城，张良圯桥纳履、韩信受封楚王皆在此城。刘备领徐州牧及吕布袭徐州后，皆将州治由郯县南移至水陆更为冲要之下邳大城。建安三年（198年）冬，曹操从荀攸、郭嘉计决沂水、泗水灌下邳，吕布困守三月，部将侯成、宋宪、魏续缚陈宫降，吕布于白门楼就戮。',
    historicalEvents: [
      { year: 196, title: '吕布乘虚夜袭下邳夺徐州', description: '刘备东拒袁术于盱眙、淮阴，留张飞守下邳；张飞酒醉鞭挞曹豹，豹引吕布夜袭破城，虏刘备妻子。' },
      { year: 198, title: '水淹下邳与白门楼吕布殒命', description: '曹操率大军围吕布于下邳，决沂、泗二水灌城，十二月城破，吕布、陈宫、高顺于白门楼被处决，张辽归曹。' },
      { year: 200, title: '关羽屯土山约三事暂归曹操', description: '曹操东破刘备，进围守卫下邳刘备家眷之关羽，遣张辽劝说，关羽立“降汉不降曹”三约全义护嫂赴许。' }
    ],
    notableFigures: ['吕布', '陈宫', '高顺', '张辽', '刘备', '关羽']
  },
  {
    id: 'pengcheng',
    name: '彭城',
    aliases: ['徐州', '西楚故都', '彭城国'],
    type: 'major_city',
    province: 'xuzhou',
    provinceName: '徐州',
    commandery: '彭城国',
    modernName: '江苏省徐州市鼓楼/云龙区古城',
    modernProvince: '江苏',
    coords: [117.18, 34.26],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '九里山屏北，汴泗水交汇，南控江淮、北锁齐鲁、西通梁宋之南北必争四战雄城。',
    description:
      '古大彭氏国与西楚霸王项羽故都，东汉徐州彭城国治所，领八城，曹魏晋移徐州刺史治于此，自此“徐州”遂成彭城专名。城池四面环山带水，汴水自西来合泗水南入于淮，乃中原大军顺水南征淮南或江东兵马北伐中原之头号咽喉。',
    historicalEvents: [
      { year: 193, title: '彭城大战曹军破陶谦泗水为之不流', description: '曹操第一次征徐州，陶谦引军屯彭城相拒，曹军大破谦兵，杀伤万计，死者塞于泗水为之不流。' },
      { year: 200, title: '车胄被诛刘备据徐州彭城反曹', description: '刘备借截击袁术之机南下徐州，袭杀曹操所置徐州刺史车胄，留关羽守下邳，自联彭城、小沛举兵抗曹。' }
    ],
    notableFigures: ['陶谦', '曹操', '刘备', '车胄', '诸葛瑾', '严峻']
  },
  {
    id: 'guangling',
    name: '广陵',
    aliases: ['扬州江都', '射阳', '广陵郡'],
    type: 'commandery',
    province: 'xuzhou',
    provinceName: '徐州',
    commandery: '广陵郡',
    modernName: '江苏省扬州市邗江区蜀冈广陵故城',
    modernProvince: '江苏',
    coords: [119.42, 32.42],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '控邗沟入江总口，与江南京口、建业隔江对峙，魏吴江北东线百年争夺前哨。',
    description:
      '东汉属徐州刺史部最南端大郡（《郡国志》广陵郡领十一城，含广陵、江都、高邮、射阳、海西），紧临长江北岸与邗沟水道终点。陈珪、陈登父子治广陵大破孙策十万攻势，名震江淮；魏吴对峙时期，广陵滨江一带因地处水网前线一度成为军事缓冲区，魏文帝曹丕两度御驾临广陵观涛叹“天所以限南北也”。',
    historicalEvents: [
      { year: 199, title: '陈登匡琦城两破孙策大军', description: '广陵太守陈登治射阳、匡琦，孙策遣孙权、周泰跨江来攻，兵十倍于登；陈登闭门示弱，开门纵精兵火攻大破吴军。' },
      { year: 225, title: '魏文帝曹丕临广陵望江兴叹而还', description: '曹丕统舟师十余万循邗沟至广陵故城临江阅兵，时大寒冰舟不得入江，望东吴徐盛疑城连营数百里，叹息引军北还。' }
    ],
    notableFigures: ['陈登', '陈琳', '臧霸', '曹丕', '徐盛', '孙韶']
  },
  {
    id: 'langya',
    name: '琅邪',
    aliases: ['开阳', '临沂', '琅琊', '琅邪国'],
    type: 'commandery',
    province: 'xuzhou',
    provinceName: '徐州',
    commandery: '琅邪国',
    modernName: '山东省临沂市兰山区北古城（开阳故城）',
    modernProvince: '山东',
    coords: [118.34, 35.10],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '背依沂蒙山脉，东控黄海海防，诸葛氏与琅邪王氏世家祖籍之徐北重镇。',
    description:
      '东汉徐州琅邪国治开阳县（汉明帝子琅邪孝王刘京封国），领十三城，辖鲁东南沂水流域与滨海重地。琅邪世族冠冕甲于海内，诸葛亮、诸葛瑾、诸葛诞三兄弟（琅邪阳都人）分仕蜀吴魏被誉为“龙、虎、狗”，而“王与马，共天下”之琅邪临沂王氏（王祥、王览、王戎、王导）亦兴起于此。',
    historicalEvents: [
      { year: 193, title: '诸葛珪遗孤诸葛亮随叔父诸葛玄离琅邪南迁', description: '曹操征徐州兵燹波及琅邪、泰山，少年诸葛亮、诸葛均随叔父诸葛玄离开阳都故里，辗转豫章后隐居荆州隆中。' },
      { year: 198, title: '臧霸镇开阳督青徐诸郡', description: '琅邪华县人臧霸早年据开阳聚兵，归曹后被拜为琅邪相，长期坐镇开阳经略山东海岱。' }
    ],
    notableFigures: ['诸葛亮', '诸葛瑾', '诸葛诞', '臧霸', '王祥', '王戎']
  },
  {
    id: 'huaiyin',
    name: '淮阴',
    aliases: ['淮口', '泗口', '清口'],
    type: 'ferry',
    province: 'xuzhou',
    provinceName: '徐州',
    commandery: '下邳国/广陵界',
    modernName: '江苏省淮安市淮阴区西南码头镇淮阴故城',
    modernProvince: '江苏',
    coords: [119.02, 33.62],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'guangling',
    strategicNote: '泗水入淮之“泗口”与邗沟北口交汇处，“南船北马”转换咽喉，江淮东线水陆总锁钥。',
    description:
      '汉初淮阴侯韩信封邑，位于泗水汇入淮水南岸、紧接邗沟（山阳渎）北端入口。北方骑步自彭城、下邳顺泗水南下，或南方水师自长江入邗沟北上，皆必经淮阴泗口换乘集结。刘备拒袁术于淮阴石亭，邓艾于此大兴淮北屯田开广漕渠，西晋王浑、王濬灭吴东线粮船亦由此南运。',
    historicalEvents: [
      { year: 196, title: '刘备屯淮阴石亭拒袁术', description: '袁术自寿春顺淮东攻徐州，刘备率军于盱眙、淮阴相持月余，互有胜负。' },
      { year: 241, title: '邓艾建议开淮阳百尺二渠通淮阴漕运', description: '曹魏尚书郎邓艾巡视陈项至寿春、淮阴，主持兴修两淮军屯与漕渠，使十万大军南征粮运顺颍泗直达淮阴。' }
    ],
    notableFigures: ['刘备', '袁术', '陈登', '邓艾', '步骘']
  },

  // ============================================================================
  // 6. 青州刺史部 (qingzhou · 青州) — 6 处
  // ============================================================================
  {
    id: 'linzi',
    name: '临淄',
    aliases: ['齐国', '齐郡', '营丘'],
    type: 'major_city',
    province: 'qingzhou',
    provinceName: '青州',
    commandery: '齐国',
    modernName: '山东省淄博市临淄区齐都镇汉齐城遗址',
    modernProvince: '山东',
    coords: [118.33, 36.88],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '古齐国八百年巨都会，东汉青州刺史部治所，富擅海岱鱼盐桑麻之利。',
    description:
      '东汉青州刺史部与齐国双重治所，领六城，西濒系水、东临淄水，自春秋战国以来即为东方第一繁华大邑，“临淄之途，车毂击，人肩摩”。汉末青州黄巾百万席卷齐地，后袁绍长子袁谭出任青州刺史坐镇临淄，连克田楷、孔融，经营青州十余载，曹魏时封曹植等宗王并置青州刺史镇抚海岱。',
    historicalEvents: [
      { year: 193, title: '袁谭出任青州刺史自平原东拓临淄', description: '袁绍以其长子袁谭为青州刺史，袁谭由北境步步蚕食田楷，攻克临淄，威震海岱。' },
      { year: 203, title: '王修自青州临淄率吏民奔救袁谭', description: '袁谭与袁尚火并兵败平原，别驾王修自青州治所临淄率兵民星夜赴救，力劝兄弟睦邻。' },
      { year: 205, title: '王修举青州临淄仓谷归附曹操', description: '曹操斩袁谭于南皮后，留守青州治所临淄之王修诣军门请葬袁谭尸身，曹操义其忠节，拜司空掾兼督青州粮储。' }
    ],
    notableFigures: ['袁谭', '王修', '田楷', '臧霸', '左思']
  },
  {
    id: 'beihai',
    name: '北海',
    aliases: ['剧县', '营陵', '都昌', '北海国'],
    type: 'commandery',
    province: 'qingzhou',
    provinceName: '青州',
    commandery: '北海国',
    modernName: '山东省潍坊市昌乐县西北古城村故剧城',
    modernProvince: '山东',
    coords: [118.78, 36.68],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '东连胶莱，南通琅邪徐州，孔融兴学礼贤、太史慈单骑突围求救刘备之名郡。',
    description:
      '东汉青州北海国治剧县，领十八城（含营陵、都昌、高密、安丘、淳于）。孔子二十世孙“建安七子”孔融任北海相六年，立学校、表儒术、尊郑玄、举邴原，高朋满座，“座上客常满，樽中酒不空”。黄巾管亥围都昌，东莱义士太史慈单骑突围赴平原请刘备救援解围，传为千古美谈。',
    historicalEvents: [
      { year: 190, title: '孔融出任北海相兴学聚士', description: '孔融到任北海相，收合流散，起立学校，尊礼大儒郑玄，特设“郑公乡”，海岱清流咸归之。' },
      { year: 193, title: '管亥围北海与太史慈单骑请刘备', description: '黄巾管亥围孔融于都昌，太史慈连日于城外习射麻痹贼军后单骑突围，赴平原感召刘备遣精兵三千解围。' },
      { year: 196, title: '袁谭猛攻北海孔融城陷奔许都', description: '袁谭自春至夏急攻北海，城中流矢雨集，孔融仍读书谈笑自若，夜溃后只身奔许都任少府、太中大夫。' }
    ],
    notableFigures: ['孔融', '太史慈', '郑玄', '管宁', '邴原', '刘备']
  },
  {
    id: 'donglai',
    name: '东莱',
    aliases: ['黄县', '掖县', '牟平', '东莱郡'],
    type: 'commandery',
    province: 'qingzhou',
    provinceName: '青州',
    commandery: '东莱郡',
    modernName: '山东省烟台市龙口市东黄城集故黄县城（汉初治掖县）',
    modernProvince: '山东',
    coords: [120.52, 37.64],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '胶东半岛三面环海，北航渤海海峡直达辽东乐浪，三国跨海远征之海港重郡。',
    description:
      '东汉青州东莱郡治黄县，领十三城，据胶东半岛北端，跨海与辽东旅顺、沓氏隔海相望。东吴名将太史慈（东莱黄县人）、曹魏名将李乾与李典叔侄家族渊源及名臣王基（东莱曲城人）皆出于此。孙权跨海通好公孙渊、司马懿与毌丘俭备战辽东海路转运，东莱海口均为南北舟师必争之锚地。',
    historicalEvents: [
      { year: 186, title: '太史慈截州章名震东莱后避地辽东', description: '年二十一之东莱郡奏曹史太史慈智毁州章为郡争直，名闻海内，后避祸渡海赴辽东，受北海孔融厚赡其母。' },
      { year: 206, title: '曹操命何夔长广与乐进讨平东莱海贼管承', description: '海贼管承聚众三千余家盘踞东莱海岛，曹操遣乐进、李典越海进击破走之，海表悉平。' },
      { year: 232, title: '曹魏于东莱成山截击东吴使辽东船队', description: '孙权遣周贺、裴潜乘海船赴辽东结好公孙渊，返航经东莱成山遭魏汝南太守田豫设伏截杀。' }
    ],
    notableFigures: ['太史慈', '王基', '刘宠', '田豫', '管承']
  },
  {
    id: 'jinan',
    name: '济南',
    aliases: ['东平陵', '历城', '济南国'],
    type: 'commandery',
    province: 'qingzhou',
    provinceName: '青州',
    commandery: '济南国',
    modernName: '山东省济南市章丘区西北龙山街道东平陵故城',
    modernProvince: '山东',
    coords: [117.34, 36.74],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '南倚泰山群峰，北临济水巨航，控青州西大门与兖青通道之咽喉名国。',
    description:
      '东汉青州济南国治东平陵县，领十城（含历城、东朝阳、邹平、梁邹），因地处古济水之南得名济南。中平元年（184年）曹操初露锋芒出任济南相，雷厉风行奏免贪赃阿附权贵之长吏八人，禁绝城阳景王淫祠六百余所，奸宄逃窜，政教大行，一郡肃然。',
    historicalEvents: [
      { year: 184, title: '曹操任济南相禁断淫祠整肃吏治', description: '黄巾平叛有功，曹操迁济南相，治下十余县长吏多附贵戚贪污，曹操一举奏免八成，毁禁六百余祠，威名初著。' },
      { year: 192, title: '青州黄巾攻杀济南王刘赟', description: '青州黄巾大举攻陷济南，害济南王刘赟，旋即南越泰山西麓入兖州东平。' }
    ],
    notableFigures: ['曹操', '刘赟', '曹操旧吏', '臧霸']
  },
  {
    id: 'pingyuan',
    name: '平原',
    aliases: ['平原郡', '平原国', '高唐'],
    type: 'commandery',
    province: 'qingzhou',
    provinceName: '青州',
    commandery: '平原郡',
    modernName: '山东省德州市平原县西南王庙镇张官店平原故城',
    modernProvince: '山东',
    coords: [116.38, 37.12],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '跨东汉黄河故道，西接冀州清河勃海，东通青州腹地，刘备初试牧民抚众之发祥郡。',
    description:
      '东汉青州平原郡治平原县，领九城（含高唐、般县、鬲县、祝阿），地跨黄河故道南北两岸，实为青、冀二州交界之战略门户。初平二年（191年）公孙瓒表昔日同窗刘备为平原令、旋领平原相；刘备外御寇盗、内赈饥民，与关羽、张飞寝则同床、恩若兄弟，深得平原士庶死力拥戴。',
    historicalEvents: [
      { year: 191, title: '刘备领平原相外御群寇内得民心', description: '刘备守平原，郡民刘平耻为备下，使刺客往刺，客感刘备仁厚吐实而去，平原百姓感戴。' },
      { year: 192, title: '袁绍公孙瓒龙凑平原拉锯交兵', description: '界桥战后袁绍与公孙瓒、田楷、刘备在平原境龙凑一带连年对垒。' },
      { year: 203, title: '袁谭败保平原求救于曹操', description: '袁尚围攻兄长袁谭于平原城，袁谭势穷遣辛毗赴西平见曹操乞援，引发曹操北伐邺城。' }
    ],
    notableFigures: ['刘备', '关羽', '张飞', '袁谭', '辛毗', '管辂']
  },
  {
    id: 'le_an',
    name: '乐安',
    aliases: ['临济', '高苑', '千乘', '乐安国'],
    type: 'commandery',
    province: 'qingzhou',
    provinceName: '青州',
    commandery: '乐安国',
    modernName: '山东省淄博市高青县东南高城镇故临济城',
    modernProvince: '山东',
    coords: [117.88, 37.13],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '枕济水入海下流，北联勃海，南接临淄齐都，青州北部滨海农盐要郡。',
    description:
      '汉初千乘郡，东汉和帝永元七年改名乐安国，治临济县，领九城（含博昌、寿光、利县、益县）。其地北控黄河与济水入渤海三角洲湿地，东接潍淄平原，盛产海盐与桑麻。东吴开国元勋国渊（乐安盖人，仕魏）、曹魏名臣任嘏皆籍贯乐安。',
    historicalEvents: [
      { year: 193, title: '袁谭连破乐安诸屯合围北海', description: '袁谭自平原东进先下乐安诸县，切断田楷与孔融北路联系，继而夺取临淄。' },
      { year: 206, title: '乐安人国渊自辽东归曹典屯田户籍', description: '郑玄高足、乐安名士国渊避乱归来获曹操重用典屯田事，五年间仓廪丰实、百姓乐业。' }
    ],
    notableFigures: ['国渊', '任嘏', '袁谭', '孙观']
  },

  // ============================================================================
  // 10. 凉州刺史部 (liangzhou · 凉州) — 16 处
  // ============================================================================
  {
    id: 'jixian',
    name: '冀县',
    aliases: ['天水郡', '汉阳郡', '上邽'],
    type: 'major_city',
    province: 'liangzhou',
    provinceName: '凉州',
    commandery: '汉阳郡（天水郡）',
    modernName: '甘肃省天水市甘谷县新兴镇冀城址',
    modernProvince: '甘肃',
    coords: [105.33, 34.75],
    importance: 5,
    isTerritorySeed: true,
    strategicNote: '渭水上游陇右首府，东控陇山街亭，南连祁山卤城，姜维桑梓与北伐陇上核心重镇。',
    description:
      '西汉置天水郡，东汉明帝永平十七年改名汉阳郡，并为东汉凉州刺史部治所，曹魏复称天水郡，治冀县（辖上邽、陇县、显亲、西县等十三城）。地处渭河谷地陇右中枢，建安十八年马超围攻冀城杀凉州刺史韦康，杨阜、姜叙起兵卤城反超；蜀汉建兴六年诸葛亮初出祁山，天水、南安、安定三郡叛魏应亮，诸葛亮即于冀县收得“凉州上士”姜维。',
    historicalEvents: [
      { year: 213, title: '冀城之围韦康遇害与杨阜起兵讨马超', description: '马超率羌胡兵围冀城八月，救兵不至，刺史韦康开城降被马超所杀；参军杨阜、姜叙、尹奉等合谋于卤城、历城讨逐马超。' },
      { year: 228, title: '天水应诸葛亮北伐与收降姜维', description: '诸葛亮初出祁山，天水太守马遵出逃上邽，天水功曹姜维被疑不得入城，遂归附诸葛亮，获赞“敏于军事，既有胆义，深解兵意”。' }
    ],
    notableFigures: ['姜维', '马超', '杨阜', '韦康', '阎温', '庞德']
  },
  {
    id: 'guzang',
    name: '姑臧',
    aliases: ['武威郡', '凉州', '盖臧'],
    type: 'major_city',
    province: 'liangzhou',
    provinceName: '凉州',
    commandery: '武威郡',
    modernName: '甘肃省武威市凉州区城区',
    modernProvince: '甘肃',
    coords: [102.64, 37.93],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '河西走廊东端第一大都会，南倚祁连雪水，北控腾格里瀚海，曹魏西晋凉州刺史治所。',
    description:
      '东汉凉州武威郡治姑臧县，领十四城，因城形如卧龙又称卧龙城。祁连山冰雪融水石羊河灌溉出千里绿洲沃野，汉羌杂居、商旅辐辏，毒士贾诩（武威姑臧人）即出于此。曹魏黄初元年（220年）复置凉州刺史移治姑臧，张既、徐邈先后治凉，大破卢水胡、兴修盐池灌溉，使河西家给人足；西晋初鲜卑秃发树机能曾攻陷姑臧，咸宁五年马隆以偏箱车奇兵平定恢复。',
    historicalEvents: [
      { year: 220, title: '张既渡河耀武显美潜袭姑臧平河西', description: '卢水胡治元多等反于河西，凉州刺史张既佯渡显美，潜军由鹯阴直趋姑臧大破胡骑七千余首，河西底定。' },
      { year: 228, title: '徐邈治凉州姑臧广开水田通西域', description: '徐邈任凉州刺史驻姑臧十余年，广开水田、募贫民佃种，仓库盈溢，西域诸国复通朝贡。' },
      { year: 279, title: '马隆募勇士三千五百西讨收复姑臧', description: '秃发树机能据凉州十年，西晋武帝遣马隆用八阵图与偏箱车、磁石战法转战千里，斩树机能复平姑臧。' }
    ],
    notableFigures: ['贾诩', '张既', '徐邈', '张绣', '马隆', '秃发树机能']
  },
  {
    id: 'didao',
    name: '狄道',
    aliases: ['陇西郡', '临洮', '襄武'],
    type: 'commandery',
    province: 'liangzhou',
    provinceName: '凉州',
    commandery: '陇西郡',
    modernName: '甘肃省定西市临洮县洮阳镇',
    modernProvince: '甘肃',
    coords: [103.86, 35.39],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '扼洮水河谷要冲，西障枹罕羌戎，南拒姜维北伐，秦长城西起之地与陇西李氏祖庭。',
    description:
      '秦始皇万里长城西端起点，东汉凉州陇西郡治狄道县，领十一城（含安故、氐道、首阳、临洮、襄武）。地处洮河中游盆地，为防御河湟羌胡东侵及蜀汉姜维自洮西出击之战略锁钥。汉末宋建于郡西枹罕僭号“河首平汉王”三十余年为夏侯渊所灭；正元二年（255年）姜维于洮西大破王经后围困狄道孤城，陈泰、邓艾星夜举烽火救援解围。',
    historicalEvents: [
      { year: 214, title: '夏侯渊自狄道西击枹罕灭宋建', description: '夏侯渊率军过狄道猛攻枹罕，一月拔城斩宋建，遣张郃渡黄河入小湟中，河首诸羌尽降。' },
      { year: 255, title: '洮西大捷与陈泰智解狄道之围', description: '姜维于狄道城西洮水大破雍州刺史王经，毙伤魏军数万，进围狄道；魏征西将军陈泰潜行登山举火鸣鼓，迫姜维退兵钟堤。' }
    ],
    notableFigures: ['姜维', '夏侯渊', '陈泰', '邓艾', '王经', '李傕']
  },
  {
    id: 'anding',
    name: '安定',
    aliases: ['临泾', '高平', '朝那', '安定郡'],
    type: 'commandery',
    province: 'liangzhou',
    provinceName: '凉州',
    commandery: '安定郡',
    modernName: '甘肃省庆阳市镇原县南屯字镇临泾故城',
    modernProvince: '甘肃',
    coords: [107.12, 35.58],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '居泾水上游黄土高原，南控萧关瓦亭道，东护关中咸阳北翼之劲悍边郡。',
    description:
      '东汉凉州（魏隶雍州）安定郡治临泾县，领八城，地处六盘山东麓泾河源流。萧关与瓦亭险道皆在辖境，自汉文帝抗击匈奴以来即为拱卫长安西北之重防。汉末名将皇甫嵩、梁兴与胡遵、胡奋父子（安定临泾人），以及蜀汉勇将王平早年从征前线、张绣旧部胡车儿，多与安定尚武风气攸关。诸葛亮初出祁山时安定郡曾举郡归蜀。',
    historicalEvents: [
      { year: 211, title: '曹操平关中后迁安定杨秋归附', description: '潼关战后，曹操遣夏侯渊、张郃追讨马超余党安定杨秋，围安定，杨秋请降，复其爵位抚民。' },
      { year: 228, title: '安定郡响应诸葛亮北伐旋为张郃收复', description: '诸葛亮北出祁山，安定太守弃城东走，吏民迎蜀；街亭失守后诸葛亮拔西县千余家还汉中，曹魏复定安定。' }
    ],
    notableFigures: ['皇甫嵩', '皇甫谧', '胡遵', '胡烈', '王基', '杨秋']
  },
  {
    id: 'beidi',
    name: '北地',
    aliases: ['富平', '泥阳', '灵州', '北地郡'],
    type: 'commandery',
    province: 'liangzhou',
    provinceName: '凉州',
    commandery: '北地郡',
    modernName: '陕西省铜川市耀州区东南泥阳故城（东汉本治宁夏吴忠西南富平）',
    modernProvince: '陕西',
    coords: [108.68, 35.06],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '控泾洛上游铜川高原，北御朔方羌胡，南蔽三辅长安，傅燮傅佥忠烈世家故郡。',
    description:
      '秦置北地郡，东汉本治富平（今宁夏吴忠西南），领六城；永和以后因羌乱内徙寄治冯翊池阳、祋祤，曹魏正式定治泥阳（今陕西耀州区东南），改属雍州。其地扼守陕北高原南下关中之子午岭要隘，民风刚烈重义，汉末汉阳太守傅燮与蜀汉灭亡时血战阳安关殉国之傅佥、魏臣傅嘏，及蜀汉北地王刘谌封号皆系本郡。',
    historicalEvents: [
      { year: 187, title: '北地名臣傅燮死守汉阳殉节', description: '王国、韩遂围汉阳，北地灵州人傅燮拒绝弃城逃生，临阵战殁，谥壮节侯。' },
      { year: 219, title: '刘备封子刘谌后为北地王殉社稷', description: '北地向以忠烈闻名，景耀六年邓艾兵临成都刘禅降魏，北地王刘谌哭于昭烈庙先杀妻儿后自刎殉汉。' }
    ],
    notableFigures: ['傅燮', '傅彤', '傅佥', '傅嘏', '刘谌']
  },
  {
    id: 'jincheng',
    name: '金城',
    aliases: ['允吾', '榆中', '兰州', '金城郡'],
    type: 'commandery',
    province: 'liangzhou',
    provinceName: '凉州',
    commandery: '金城郡',
    modernName: '甘肃省兰州市城关/榆中（东汉治民和下川口允吾故城）',
    modernProvince: '甘肃',
    coords: [103.82, 36.06],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '控黄河、湟水、庄浪河三水交汇金城津，固若金汤，咽喉河西走廊与陇右之总锁钥。',
    description:
      '汉昭帝始元六年置金城郡，取“金城汤池”之意，东汉治允吾县，曹魏移治榆中（今兰州一带），领十城。黄河穿城而过，北通武威河西四郡，西溯湟水达西平青海，东连陇西天水。中平元年北宫伯玉、边章、韩遂（金城人）起兵金城掀动凉州三十年战乱，直至建安二十年韩遂死于金城方彻底平定。',
    historicalEvents: [
      { year: 184, title: '边章韩遂于金城起兵乱凉州', description: '湟中义从胡北宫伯玉与先零羌起事，劫金城人边章、韩遂为主帅，杀护羌校尉泠征、金城太守陈懿，进逼三辅。' },
      { year: 214, title: '夏侯渊长驱渡河逼金城破韩遂', description: '夏侯渊于长离击败韩遂羌众，进驻金城河岸，诸羌多叛韩遂归魏。' },
      { year: 215, title: '金城诸将麹演蒋石斩韩遂首诣曹操', description: '韩遂败退金城西平间，为其部曲麹演、蒋石等攻杀，传首正在汉中征张鲁之曹操大营。' }
    ],
    notableFigures: ['韩遂', '边章', '夏侯渊', '苏则', '牵招']
  },
  {
    id: 'xiping',
    name: '西平',
    aliases: ['西都', '破羌', '湟中', '西平郡'],
    type: 'commandery',
    province: 'liangzhou',
    provinceName: '凉州',
    commandery: '西平郡',
    modernName: '青海省西宁市城中区',
    modernProvince: '青海',
    coords: [101.78, 36.62],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '深入河湟谷地最西重镇，背靠日月山青海湖，羁縻羌胡部落之前哨边城。',
    description:
      '汉献帝建安中由金城郡西部析置西平郡，治西都县（今青海西宁），辖临羌、破羌、安夷四城。地处湟水河谷盆地，土地肥美宜牧宜农，为汉朝护羌校尉经略河湟诸羌之大本营。汉末麹演据西平反复叛服，曹魏苏则、郭淮、杜畿子杜恕等屡加镇抚，奠定中原王朝经营青海高原之根基。',
    historicalEvents: [
      { year: 220, title: '麹演据西平反叛苏则讨斩之', description: '西平豪强麹演联结张掖、酒泉叛乱，金城太守苏则勒兵讨破西平，麹演乞降后复谋乱被斩。' },
      { year: 227, title: '西平麹英反魏郝昭鹿磐讨平之', description: '西平人麹英杀临羌令、西都长举兵反，曹魏遣将军郝昭、鹿磐深入湟中击斩麹英。' }
    ],
    notableFigures: ['苏则', '郝昭', '郭淮', '麹演', '杜预']
  },
  {
    id: 'zhangye',
    name: '张掖',
    aliases: ['觻得', '永平', '甘州', '张掖郡'],
    type: 'commandery',
    province: 'liangzhou',
    provinceName: '凉州',
    commandery: '张掖郡',
    modernName: '甘肃省张掖市甘州区西北黑水国汉城遗址',
    modernProvince: '甘肃',
    coords: [100.45, 38.93],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '“张国臂掖，以通西域”，坐拥黑河绿洲与山丹皇家牧马场之河西腰膂。',
    description:
      '汉武帝元鼎六年置张掖郡，治觻得县（曹魏改名永平），领八城。“不望祁连山顶雪，错把张掖当江南”，黑河（弱水）滋养出河西走廊最丰饶之农牧绿洲，大马营草原自霍去病以来即为天下良马繁育地。曹魏黄初年间张掖柳谷涌现苍麟巨石瑞象（“大讨曹”后又现“司马氏兴”玄石图），轰动朝野。',
    historicalEvents: [
      { year: 220, title: '张进据张掖反魏武威太守毌丘兴张既平之', description: '张掖人张进执太守杜通响应麹演、黄华叛乱，凉州刺史张既会同武威兵攻拔张掖斩张进。' },
      { year: 235, title: '张掖柳谷献宝石图瑞轰动洛阳', description: '青龙三年张掖郡删丹县金山玄川溢涌宝石负图，状象灵龟麒麟凤凰，魏明帝颁诏天下以为大瑞。' }
    ],
    notableFigures: ['张既', '苏则', '毌丘兴', '韩遂']
  },
  {
    id: 'jiuquan',
    name: '酒泉',
    aliases: ['禄福', '福禄', '肃州', '酒泉郡'],
    type: 'commandery',
    province: 'liangzhou',
    provinceName: '凉州',
    commandery: '酒泉郡',
    modernName: '甘肃省酒泉市肃州区城区',
    modernProvince: '甘肃',
    coords: [98.51, 39.74],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '北控居延海塞防，西接嘉峪敦煌，丝路中西段交接重镇与狂草书圣张芝故里。',
    description:
      '汉武帝开河西四郡之一，因城下有泉味若美酒（相传霍去病倾御酒于泉与将士共饮）得名，治禄福县，领九城。北辖居延都尉防备北匈奴与鲜卑，西护丝绸之路畅通。“草圣”张芝、名将张猛（张奂子）及曹魏烈女庞娥亲（赵娥，手刃父仇载入《三国志·庞淯传》）皆酒泉著名人物。',
    historicalEvents: [
      { year: 210, title: '庞淯忠烈护主名动酒泉武威', description: '酒泉太守徐揖诛豪强黄昂，黄昂族众围城杀揖，主簿庞淯弃妻子夜越城求救于张掖、敦煌，敛葬故主，曹操辟为掾属。' },
      { year: 220, title: '酒泉黄华降魏河西丝路贯通', description: '张既击破张掖张进后，据酒泉之黄华惧威请降，河西诸郡尽归曹魏版图。' }
    ],
    notableFigures: ['庞淯', '赵娥', '张芝', '张既', '苏则']
  },
  {
    id: 'dunhuang',
    name: '敦煌',
    aliases: ['沙州', '效谷', '龙勒', '敦煌郡'],
    type: 'commandery',
    province: 'liangzhou',
    provinceName: '凉州',
    commandery: '敦煌郡',
    modernName: '甘肃省敦煌市党河西岸汉敦煌故城',
    modernProvince: '甘肃',
    coords: [94.66, 40.14],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '“敦，大也；煌，盛也”，华戎所交一都会，控玉门阳关以通西域三十六国之极西雄郡。',
    description:
      '河西四郡极西重镇，治敦煌县，领六城（含冥安、效谷、渊泉、广至、龙勒）。西辖玉门关与阳关，东接瓜州酒泉，乃中西丝路商胡使团汇集之国际大都会。汉末中原隔绝二十余年，敦煌大姓张、索、汜、宋共保孤郡；曹魏黄初三年（222年）名臣仓慈出任敦煌太守，抑豪强、抚贫弱、平市价护西域胡商，卒官时西域诸胡聚哭立祠。',
    historicalEvents: [
      { year: 222, title: '尹奉赴任敦煌太守张恭智迎破豪强', description: '曹魏初派尹奉为敦煌太守，盘踞城中之张进余党王秘阻挠，敦煌功曹张恭设计伏骑生擒王秘，迎尹奉入郡。' },
      { year: 227, title: '仓慈任敦煌太守惠及西域诸胡', description: '太和年间仓慈治敦煌，亲阅胡商货物以官府平价交易并护送出关，西域诸国争相入贡，威德并行。' }
    ],
    notableFigures: ['仓慈', '张恭', '索靖', '尹奉', '徐邈']
  },
  {
    id: 'wudu',
    name: '武都',
    aliases: ['下辨', '沮县', '河池', '武都郡'],
    type: 'commandery',
    province: 'liangzhou',
    provinceName: '凉州',
    commandery: '武都郡',
    modernName: '甘肃省陇南市成县西抛沙镇下辨故城',
    modernProvince: '甘肃',
    coords: [105.68, 33.74],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '襟带嘉陵江与白龙江峡谷，东连汉中散关，北通天水祁山，氐羌聚居之秦陇蜀三界枢纽。',
    description:
      '东汉属凉州刺史部东南隅重郡，治下辨县，领七城（含武都道、上禄、故道、河池、沮县）。白马氐、百顷氐王杨驹、千万、阿贵世代繁衍于郡境仇池山。建安二十三年刘备争汉中先遣张飞、马超、吴兰屯下辨为曹洪、曹休击退；蜀汉建兴七年（229年）诸葛亮遣陈式攻克武都、阴平二郡，从此划入蜀汉益州，成为北伐跳板。',
    historicalEvents: [
      { year: 218, title: '下辨之战曹洪曹休破吴兰张飞', description: '刘备进兵汉中前先遣张飞、马超、吴兰军下辨，曹操遣曹洪与参军曹休疾击破斩吴兰，张飞退保汉中西口。' },
      { year: 219, title: '曹操徙武都氐五万余落于扶风天水', description: '汉中失利后，曹操恐刘备北取武都以招氐人，命张既、郭淮迁武都氐五万余落出居关陇。' },
      { year: 229, title: '诸葛亮遣陈式收复武都阴平晋封丞相', description: '建兴七年春，陈式攻克武都、阴平，魏雍州刺史郭淮引兵来救遇诸葛亮亲驻建威而退，后主刘禅诏复诸葛亮丞相原职。' }
    ],
    notableFigures: ['诸葛亮', '陈式', '张飞', '曹休', '曹洪', '郭淮']
  },
  {
    id: 'jieting',
    name: '街亭',
    aliases: ['街泉亭', '略阳川', '陇城'],
    type: 'battlefield',
    province: 'liangzhou',
    provinceName: '凉州',
    commandery: '汉阳郡（天水郡）',
    modernName: '甘肃省天水市秦安县东北陇城镇',
    modernProvince: '甘肃',
    coords: [105.92, 35.03],
    importance: 5,
    isTerritorySeed: false,
    parentCityId: 'jixian',
    strategicNote: '扼关中翻越陇山关隘下入天水陇右之咽喉谷口，锁住魏军西援或断蜀军粮道之生死门。',
    description:
      '汉置街泉县，东汉省入略阳称街泉亭（简称街亭），位于陇山西麓清水河谷略阳川要冲，东承陇关大道直通关中长安，西通天水冀县与上邽。蜀汉建兴六年（228年）春，诸葛亮初出祁山威震关陇，遣参军马谡、副将王平统先锋守街亭以阻魏援；马谡违亮节度舍水上南山，被魏名将张郃绝其汲道大破之，导致首次北伐功败垂成，诸葛亮挥泪斩马谡。',
    historicalEvents: [
      { year: 228, title: '马谡违节度舍水上山张郃绝汲道大破街亭', description: '张郃率五万精骑自关中越陇山疾进街亭，围困登山不下据城之马谡军并断绝水源，蜀军大溃，陇右震动。' },
      { year: 228, title: '王平领千人鸣鼓自守全师而退诸葛亮挥泪斩马谡', description: '街亭败局中副将王平率所领千人鸣鼓列阵，张郃疑有伏兵不敢逼，王平徐徐收拢散卒还汉中；诸葛亮自贬三等并依法挥泪斩马谡。' }
    ],
    notableFigures: ['诸葛亮', '马谡', '王平', '张郃', '郭淮']
  },
  {
    id: 'chencang',
    name: '陈仓',
    aliases: ['陈仓城', '宝鸡', '陈仓道口'],
    type: 'pass',
    province: 'liangzhou',
    provinceName: '凉州',
    commandery: '右扶风/陇关东口',
    modernName: '陕西省宝鸡市陈仓区虢镇西陈仓故城',
    modernProvince: '陕西',
    coords: [107.36, 34.36],
    importance: 5,
    isTerritorySeed: false,
    parentCityId: 'jixian',
    strategicNote: '南控大散关故道，西扼渭水陇关峡谷，上下双城铁壁，郝昭千人拒诸葛亮数万众之名城。',
    description:
      '秦文公筑陈仓城，韩信“明修栈道，暗度陈仓”千古名地。行政上原属三辅右扶风西境，军事上扼守关中与陇右、汉中三叉路口，城分上下二城极尽险固。建兴六年（228年）冬，曹魏大司马曹真预判诸葛亮必攻陈仓，遣老将郝昭率千余人修城固守；诸葛亮果率数万大军携云梯、冲车、井阑猛攻二十余日竟不能克，粮尽引还。',
    historicalEvents: [
      { year: 189, title: '皇甫嵩董卓大破王国韩遂于陈仓', description: '凉州叛军王国围陈仓八十余日，郝昭前辈守将坚守不拔，皇甫嵩乘王国疲退追击连破之，斩首万余级。' },
      { year: 228, title: '陈仓攻防战郝昭千人拒蜀军二十余日', description: '诸葛亮以云梯火矢、百尺井阑、地道冲车昼夜攻城，郝昭以火箭焚梯、石磨碎车、城内重堑一一化解，威名震动天下。' }
    ],
    notableFigures: ['郝昭', '诸葛亮', '曹真', '王双', '皇甫嵩']
  },
  {
    id: 'qishan',
    name: '祁山',
    aliases: ['祁山堡', '卤城', '西汉水北'],
    type: 'pass',
    province: 'liangzhou',
    provinceName: '凉州',
    commandery: '汉阳郡（天水郡）',
    modernName: '甘肃省陇南市礼县东祁山镇祁山武侯祠堡址',
    modernProvince: '甘肃',
    coords: [105.28, 34.26],
    importance: 5,
    isTerritorySeed: false,
    parentCityId: 'jixian',
    strategicNote: '九州之名阻，天下之奇峻，孤峰耸立西汉水宽谷中央，蜀军北出陇右之桥头堡。',
    description:
      '位于西汉水北岸平川孤峰之上，岩壁四绝、顶平有泉，南通武都汉中大道平坦宽阔，北越分水岭即入天水冀县与上邽麦田，“祁山道”为蜀道中最平缓宜运粮车之坦途，故诸葛亮“六出祁山”（实为建兴六年、九年两次亲出祁山，姜维亦屡出祁山）必争此堡。建兴九年诸葛亮于祁山卤城大破司马懿，并设伏木门道射杀张郃。',
    historicalEvents: [
      { year: 228, title: '诸葛亮初出祁山戎阵整齐陇右震动', description: '建兴六年春诸葛亮亲统主力出祁山，南安、天水、安定三郡叛魏应亮，关中大震。' },
      { year: 231, title: '四伐围祁山卤城割麦破司马懿射杀张郃', description: '诸葛亮以木牛运粮再围祁山贾嗣、魏平，于卤城大破司马懿获甲首三千，退军时于木门谷万弩齐发射杀魏名将张郃。' }
    ],
    notableFigures: ['诸葛亮', '司马懿', '张郃', '姜维', '魏延', '王平']
  },
  {
    id: 'tielongshan',
    name: '铁笼山',
    aliases: ['渭源铁笼山', '牛头山'],
    type: 'battlefield',
    province: 'liangzhou',
    provinceName: '凉州',
    commandery: '陇西郡',
    modernName: '甘肃省定西市渭源县东南（接漳县界）铁笼山',
    modernProvince: '甘肃',
    coords: [104.22, 35.05],
    importance: 3,
    isTerritorySeed: false,
    parentCityId: 'didao',
    strategicNote: '扼渭水源头与洮水走廊山险，姜维合羌骑围困郭淮陈泰之陇西激战名山。',
    description:
      '位于陇西郡渭源与襄武、狄道之间崇山峻岭中，山势险峻如铁笼。曹魏嘉平五年（253年，蜀延熙十六年），蜀汉卫将军姜维率数万兵出石营经董亭围南安，魏陈泰进至洛门，姜维粮尽退还及嘉平初与郭淮、陈泰、徐质在牛头山、铁笼山一带连番设伏交兵，《演义》敷演为郭淮困铁笼山掘泉得水、司马昭败而复救之激战。',
    historicalEvents: [
      { year: 249, title: '姜维筑曲城与郭淮陈泰牛头铁笼相持', description: '姜维出陇西接应句安、李歆，与郭淮、陈泰在洮渭分水岭牛头山、铁笼山一线斗智机动撤还。' },
      { year: 253, title: '姜维围狄道南安与陈泰洛门铁笼对垒', description: '吴诸葛恪攻合肥新城，姜维呼应东吴率数万众自武都北出陇西，与陈泰相持至粮尽退回汉中。' }
    ],
    notableFigures: ['姜维', '陈泰', '郭淮', '司马昭', '徐质']
  },
  {
    id: 'yumenguan',
    name: '玉门关',
    aliases: ['小方盘城', '阳关北道'],
    type: 'pass',
    province: 'liangzhou',
    provinceName: '凉州',
    commandery: '敦煌郡',
    modernName: '甘肃省酒泉市敦煌市西北小方盘城遗址',
    modernProvince: '甘肃',
    coords: [93.86, 40.35],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'dunhuang',
    strategicNote: '“春风不度玉门关”，汉长城极西锁钥，和田美玉入华与丝路北道出入西域总门户。',
    description:
      '汉武帝开西域置玉门关，因西域于阗美玉经此输入中原得名，与南侧阳关同为敦煌西出楼兰、高昌、车师之国家边关。东汉建武及永平年间西域诸国数请开闭玉门关，班超“但愿生入玉门关”名垂青史；曹魏恢复西域戊己校尉后，大月氏王波调遣使入洛受封“亲魏大月氏王”，皆出入玉门关道。',
    historicalEvents: [
      { year: 222, title: '曹魏重开玉门关驿道迎西域鄯善龟兹朝贡', description: '黄初三年河西平定后，曹魏修复敦煌玉门关烽燧障塞，鄯善、龟兹、于阗王复遣使入关献方物。' },
      { year: 229, title: '大月氏使团入玉门关赴洛阳受封亲魏大月氏王', description: '远在葱岭以西之贵霜帝国（大月氏）王波调遣使经玉门关入朝，魏明帝册封其为亲魏大月氏王。' }
    ],
    notableFigures: ['仓慈', '徐邈', '张恭', '马隆']
  },

  // ============================================================================
  // 11. 并州刺史部 (bingzhou · 并州) — 9 处
  // ============================================================================
  {
    id: 'jinyang',
    name: '晋阳',
    aliases: ['太原郡', '并州', '龙城'],
    type: 'major_city',
    province: 'bingzhou',
    provinceName: '并州',
    commandery: '太原郡',
    modernName: '山西省太原市晋源区古城营村晋阳古城遗址',
    modernProvince: '山西',
    coords: [112.48, 37.71],
    importance: 5,
    isTerritorySeed: true,
    strategicNote: '襟四塞之要冲，控五原之都邑，东阻太行、西屏吕梁，并州刺史部千年霸府。',
    description:
      '赵简子、赵襄子肇基之坚城，东汉、曹魏、西晋并州刺史部及太原郡双重治所，领十六城。地处太原盆地北端汾水西岸，北控雁门句注塞，东通井陉下河北，南循汾河达河东洛阳。汉末丁原、吕布、张辽、高顺等并州铁骑名将云集于此；袁绍外甥高干牧并州十余年，曹魏则以梁习为并州刺史二十余载，招抚胡汉、劝农桑、威震北疆。',
    historicalEvents: [
      { year: 189, title: '并州刺史丁原率吕布张辽自晋阳赴洛阳', description: '大将军何进召并州牧丁原引并州劲骑入洛诛宦官，董卓诱吕布杀丁原，尽并并州精锐。' },
      { year: 206, title: '曹操平高干后任梁习为并州刺史治晋阳', description: '曹操底定并州，梁习单身赴晋阳，礼召豪右、送名胡豪强诣邺宿卫，整顿农桑，政为天下最。' },
      { year: 233, title: '并州晋阳发兵击破鲜卑轲比能犯塞', description: '鲜卑大人轲比能诱步度根犯并州陉北，魏骁骑将军秦朗自洛阳督并州晋阳诸军出塞大破之。' }
    ],
    notableFigures: ['吕布', '张辽', '高顺', '丁原', '高干', '梁习']
  },
  {
    id: 'shangdang',
    name: '上党',
    aliases: ['长子', '潞县', '天井关北', '上党郡'],
    type: 'commandery',
    province: 'bingzhou',
    provinceName: '并州',
    commandery: '上党郡',
    modernName: '山西省长治市长子县丹朱镇',
    modernProvince: '山西',
    coords: [112.88, 36.12],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '“地极高，与天为党”，高踞泽潞高原，俯瞰洛阳河内与邺都，天下脊梁要害。',
    description:
      '东汉并州上党郡治长子县（战国长平之战在郡境高平），领十三城。郡境高耸于太行山与太岳山之间，平均海拔千米以上，对南侧洛阳、河内与东侧邺城形成高屋建瓴之俯冲态势，素有“得上党则扼两京与河北之吭”之誉。汉末张杨、黑山军与袁氏高干先后争据，曹操亲攻三月拔壶关后方彻底掌控上党。',
    historicalEvents: [
      { year: 190, title: '上党太守张杨起兵壶关会讨董卓', description: '云中人张杨募上党山谷武勇数千人，出太行与袁绍、曹操合势讨董。' },
      { year: 205, title: '高干举上党反曹执上党太守举守壶关', description: '曹操北征乌桓前夕，并州刺史高干趁虚劫杀上党太守，发兵守壶关口以窥邺都后背。' }
    ],
    notableFigures: ['张杨', '高干', '陈泰', '鲍勋']
  },
  {
    id: 'yanmen',
    name: '雁门',
    aliases: ['阴馆', '广武', '马邑', '雁门郡'],
    type: 'commandery',
    province: 'bingzhou',
    provinceName: '并州',
    commandery: '雁门郡',
    modernName: '山西省朔州市山阴县东南夏屋城（三国魏移治代县西广武）',
    modernProvince: '山西',
    coords: [112.86, 39.46],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '横跨勾注山塞内外，桑干河上游名马铁骑产区，张辽故里与北疆第一劲防。',
    description:
      '秦汉北边名郡（李牧守雁门大破匈奴之地），东汉治阴馆县，领十四城（含马邑、繁畤、楼烦、广武、原平）；曹魏因边塞内缩移治勾注山南麓之广武县。曹魏五子良将之首张辽（雁门马邑人，聂壹后裔）与牵招镇守雁门十二年威服鲜卑轲比能，皆令雁门威名赫赫。',
    historicalEvents: [
      { year: 189, title: '雁门马邑青年张辽随丁原从军入中朝', description: '张辽年少为雁门郡吏，以武力过人应并州刺史丁原召募，开启纵横天下之戎马生涯。' },
      { year: 220, title: '牵招任雁门太守屯田缮兵震慑鲜卑', description: '牵招治雁门广武十余年，通河渠、训精骑、离间鲜卑轲比能与步度根，塞北胡骑不敢南牧。' }
    ],
    notableFigures: ['张辽', '牵招', '郭援', '苏双', '轲比能']
  },
  {
    id: 'yunzhong',
    name: '云中',
    aliases: ['盛乐', '沙陵', '云中郡'],
    type: 'commandery',
    province: 'bingzhou',
    provinceName: '并州',
    commandery: '云中郡',
    modernName: '内蒙古自治区呼和浩特市托克托县东北古城村',
    modernProvince: '内蒙古',
    coords: [111.39, 40.42],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '北依阴山大青山，南临黄河大几字东北折弯，土默川敕勒沃野之塞北名城。',
    description:
      '战国赵武灵王“胡服骑射”开拓之塞外名郡，东汉属并州，治云中县，领十一城（含成乐/盛乐、沙南、原阳）。地处水草丰美之土默川平原，与南匈奴、鲜卑游牧场犬牙交错。汉末羌胡交侵，建安二十年曹操省云中、定襄、五原、朔方四郡侨置新兴郡，而拓跋鲜卑力微遂于曹魏甘露三年（258年）迁居云中故盛乐城，肇兴北魏基业。',
    historicalEvents: [
      { year: 188, title: '云中人张杨以武勇拜武猛校尉', description: '并州云中豪杰张杨率塞上健儿入京隶属西园八校尉上军校尉蹇硕。' },
      { year: 215, title: '曹操省云中郡侨立平城新兴', description: '因塞外鲜卑强盛、汉户南迁，朝廷省云中等边郡户籍内附太原北境。' },
      { year: 258, title: '拓跋鲜卑大人力微进驻云中盛乐', description: '拓跋力微率部自漠北南迁定居云中盛乐故城，与曹魏、西晋通贡互市。' }
    ],
    notableFigures: ['张杨', '拓跋力微', '轲比能', '步度根']
  },
  {
    id: 'jiuyuan',
    name: '九原',
    aliases: ['五原郡', '曼柏', '河套北'],
    type: 'commandery',
    province: 'bingzhou',
    provinceName: '并州',
    commandery: '五原郡',
    modernName: '内蒙古自治区包头市九原区麻池镇汉城遗址',
    modernProvince: '内蒙古',
    coords: [109.86, 40.57],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '控阴山昆都仑山口与秦直道北端终点，俯临后套黄河，吕布龙兴桑梓之地。',
    description:
      '秦置九原郡（蒙恬筑长城、修秦直道自咸阳甘泉直抵九原），汉武帝改名五原郡，治九原县，领十城。“人中吕布，马中赤兔”之三国第一猛将吕布即五原郡九原县人，自幼生长于阴山黄河塞上胡汉骑射之乡，故弓马膂力冠绝当世，时号“飞将”。汉末边郡荒废后，其遗民内迁并州忻定盆地。',
    historicalEvents: [
      { year: 180, title: '五原九原少年吕布以弓马骁武闻名并州', description: '吕布生于五原九原塞防世家，善骑射，膂力过人，刺史丁原深器之署为主簿。' },
      { year: 215, title: '省五原郡九原户籍南迁置新兴郡', description: '建安二十年曹操整顿塞北边郡，将五原九原吏民内迁至太原北境侨置九原县。' }
    ],
    notableFigures: ['吕布', '李肃', '丁原', '去卑']
  },
  {
    id: 'xihe',
    name: '西河',
    aliases: ['离石', '兹氏', '美稷南', '西河郡'],
    type: 'commandery',
    province: 'bingzhou',
    provinceName: '并州',
    commandery: '西河郡',
    modernName: '山西省吕梁市离石区城区',
    modernProvince: '山西',
    coords: [111.14, 37.52],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '据吕梁山腹地，西临晋陕黄河峡谷，南匈奴左部驻牧与曹魏西河重郡。',
    description:
      '汉武帝元朔四年置西河郡，东汉初治平定（美稷附近），灵帝末南移离石县（今山西吕梁离石），曹魏黄初三年复置西河郡治兹氏/离石。郡境群山环抱、牧场广袤，南匈奴于夫罗、呼厨泉及左贤王刘豹长期驻牧离石、兹氏一带（后刘渊即起兵于离石左国城）。曹魏名臣裴潜、贾逵子贾充治理经略并州时皆重西河胡汉防务。',
    historicalEvents: [
      { year: 188, title: '南匈奴政变单于羌渠遇害于夫罗南下西河', description: '南匈奴右部反叛杀单于羌渠，其子于夫罗自立单于，率众自美稷南下驻留西河、河东间。' },
      { year: 222, title: '魏文帝复置西河郡治离石兹氏控驭匈奴五部', description: '黄初三年析太原西境复立西河郡，设匈奴中郎将监领左部刘豹等部落。' }
    ],
    notableFigures: ['于夫罗', '刘豹', '梁习', '陈泰', '孙资']
  },
  {
    id: 'xinxing',
    name: '新兴',
    aliases: ['九原侨县', '定襄', '忻州', '新兴郡'],
    type: 'commandery',
    province: 'bingzhou',
    provinceName: '并州',
    commandery: '新兴郡',
    modernName: '山西省忻州市忻府区城区',
    modernProvince: '山西',
    coords: [112.73, 38.42],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '居忻定盆地咽喉，北承雁门勾注塞，南护晋阳百四十里北门，塞北四郡内迁总聚邑。',
    description:
      '建安二十年（215年）曹操集云中、定襄、五原、朔方四边郡内迁吏民，于太原郡北境阳曲以北忻定盆地新设新兴郡，侨治九原县（今山西忻州），辖定襄、云中、广牧等侨县。此城南蔽并州首府晋阳，北援雁门关防线，成为曹魏、西晋时期并州中北部屯兵储粮与安置鲜卑匈奴降附之战略支点。',
    historicalEvents: [
      { year: 215, title: '曹操集塞下四郡户置新兴郡于忻川', description: '省云中、定襄、五原、朔方四郡，每郡置一县合立新兴郡，充实并州腹地人口与兵源。' },
      { year: 231, title: '鲜卑步度根保塞居太原新兴雁门间', description: '鲜卑大人步度根一度率众数万保太原、新兴、雁门诸郡，后受轲比能诱叛为秦朗击破。' }
    ],
    notableFigures: ['梁习', '步度根', '秦朗', '崔游']
  },
  {
    id: 'huguan',
    name: '壶关',
    aliases: ['壶口关', '羊肠坂', '太行壶关'],
    type: 'pass',
    province: 'bingzhou',
    provinceName: '并州',
    commandery: '上党郡',
    modernName: '山西省长治市壶关县东吾系山壶口故关',
    modernProvince: '山西',
    coords: [113.25, 36.11],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'shangdang',
    strategicNote: '山形似壶、两峰夹峙一线关门，东下羊肠坂直抵邺城，曹操叹《苦寒行》亲征攻拔之险关。',
    description:
      '位于上党高原东缘太行山悬崖缺口，关外即盘旋曲折之“太行羊肠坂”，东距冀州首府邺城仅百余里。若敌据壶关，一日可下山威胁邺城侧背。建安十一年（206年）正月，曹操冒风雪攀越羊肠坂亲征高干留守之壶关，作诗《苦寒行》“北上太行山，艰哉何巍巍！羊肠坂诘屈，车轮为之摧”，围攻三月筑土山掘地道方拔此关。',
    historicalEvents: [
      { year: 189, title: '张杨攻上党太守于壶关略诸县聚兵数千', description: '武猛校尉张杨奉诏归并州募兵，值何进被害，遂攻上党壶关留屯山谷，后出关会盟讨董。' },
      { year: 206, title: '曹操赋《苦寒行》亲督大军围攻三月拔壶关', description: '并州刺史高干留重兵死守壶关，乐进、李典久攻不下；曹操冒雪攀羊肠坂督战三月破关，从曹仁谏免屠城，高干南奔被斩。' }
    ],
    notableFigures: ['曹操', '曹仁', '乐进', '李典', '高干']
  },
  {
    id: 'yanmenguan',
    name: '雁门关',
    aliases: ['勾注塞', '西陉关', '句注山'],
    type: 'pass',
    province: 'bingzhou',
    provinceName: '并州',
    commandery: '雁门郡',
    modernName: '山西省忻州市代县北勾注山雁门关',
    modernProvince: '山西',
    coords: [112.87, 39.19],
    importance: 5,
    isTerritorySeed: false,
    parentCityId: 'yanmen',
    strategicNote: '“天下九塞，雁门为首”，横绝恒山与管涔山间勾注山脊，隔绝塞外铁骑南下中原之巨防。',
    description:
      '古称勾注塞（句注塞），因山势高峻、双峰夹峙，春来大雁南归亦须盘旋穿口而过得名雁门。《吕氏春秋》与《淮南子》皆列勾注为“天下九塞”之首。北控大同桑干河塞外草原，南蔽忻定盆地与晋阳重镇，自战国李牧、西汉卫青霍去病出塞至曹魏牵招、田豫御鲜卑，无不恃雁门天险为长城锁钥。',
    historicalEvents: [
      { year: 202, title: '郭援联结塞北胡骑逾勾注塞南下并州', description: '袁尚部将郭援与高干引塞北骑兵越勾注雁门南攻太原、平阳。' },
      { year: 228, title: '牵招扼勾注雁门驰援田豫马城之围', description: '鲜卑轲比能以三万骑围护乌桓校尉田豫于马城，雁门太守牵招整勒兵马出雁门塞张势西击，轲比能惊惧解围遁走。' }
    ],
    notableFigures: ['牵招', '田豫', '张辽', '轲比能']
  },

  // ============================================================================
  // 12. 幽州刺史部 (youzhou · 幽州) — 15 处
  // ============================================================================
  {
    id: 'jixian_you',
    name: '蓟县',
    aliases: ['蓟城', '广阳郡', '燕国', '幽州'],
    type: 'major_city',
    province: 'youzhou',
    provinceName: '幽州',
    commandery: '广阳郡（燕国）',
    modernName: '北京市西城区广安门一带古蓟城址',
    modernProvince: '北京',
    coords: [116.35, 39.89],
    importance: 5,
    isTerritorySeed: true,
    strategicNote: '北倚燕山居庸，西屏太行西山，东通辽海，南控华北平原，幽州刺史部千年都会。',
    description:
      '古燕国都城，东汉、曹魏、西晋幽州牧（刺史）及广阳郡（曹魏太和六年封曹宇为燕王改为燕国）双重治所，领五城。地处华北平原北端永定河冲积扇脊背，兼控塞北居庸道与辽西卢龙走廊。汉末皇室宗亲刘虞牧幽州坐镇蓟城，清廉仁厚，胡汉归心；后公孙瓒杀刘虞夺蓟，袁绍、曹操及魏名将王雄、毌丘俭、卫瓘相继镇蓟经略东北与漠南。',
    historicalEvents: [
      { year: 188, title: '宗室刘虞出任幽州牧镇蓟城平张纯之乱', description: '朝廷拜前甘陵相刘虞为幽州牧驻蓟城，设赏格招抚乌桓丘力居，叛首张纯被部下所杀，幽北罢兵。' },
      { year: 193, title: '公孙瓒攻蓟城害刘虞激起幽州反抗', description: '刘虞与公孙瓒和战政见相左，率十万众攻瓒失利奔居庸被执，于蓟市遇害；从事鲜于辅、阎柔招乌桓起兵复仇。' },
      { year: 205, title: '焦触张南逐袁熙袁尚举幽州蓟城降曹', description: '幽州部将焦触、张南反攻袁尚、袁熙于蓟，袁氏兄弟北奔三郡乌桓，幽州中枢归入曹操。' },
      { year: 244, title: '毌丘俭自幽州蓟城督师东征高句丽', description: '幽州刺史毌丘俭统步骑万人由蓟城出发东进玄菟，两征高句丽刻石纪功。' }
    ],
    notableFigures: ['刘虞', '公孙瓒', '鲜于辅', '阎柔', '田豫', '毌丘俭']
  },
  {
    id: 'zhuoxian',
    name: '涿县',
    aliases: ['涿郡', '范阳郡', '楼桑村'],
    type: 'commandery',
    province: 'youzhou',
    provinceName: '幽州',
    commandery: '涿郡（范阳郡）',
    modernName: '河北省保定市涿州市城区',
    modernProvince: '河北',
    coords: [115.97, 39.49],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '拒马河畔幽冀门户，天下冠盖冲途，蜀汉昭烈帝刘备与桓侯张飞龙兴桑梓。',
    description:
      '东汉幽州涿郡治涿县（曹魏黄初七年改名范阳郡），领七城（含遒县、故安、范阳、良乡、方城）。地当蓟城南下中山、河间之驿道首站，土地平旷，人物英杰辈出：蜀汉昭烈帝刘备（涿县楼桑村人）、车骑将军张飞、曹魏重臣卢植家族（涿县人，刘备与公孙瓒恩师）、蜀汉名臣简雍皆生于涿县。中平元年刘关张于涿县结集义勇讨黄巾，揭开三国风云序幕。',
    historicalEvents: [
      { year: 184, title: '刘备关羽张飞于涿县起义兵讨黄巾', description: '黄巾起事州郡各举义兵，涿县大桑树下青年刘备得中山大商张世平、苏双资助，合关羽、张飞及乡党义从从校尉邹靖讨贼有功。' },
      { year: 175, title: '刘备公孙瓒同师事涿县大儒卢植', description: '少年刘备与辽西公孙瓒共赴涿县九江太守卢植门下求学，结为同门昆弟。' }
    ],
    notableFigures: ['刘备', '张飞', '关羽', '卢植', '简雍', '卢毓']
  },
  {
    id: 'yuyang',
    name: '渔阳',
    aliases: ['潞县', '狐奴', '雍奴', '渔阳郡'],
    type: 'commandery',
    province: 'youzhou',
    provinceName: '幽州',
    commandery: '渔阳郡',
    modernName: '北京市密云区西南十里堡镇统军庄遗址',
    modernProvince: '北京',
    coords: [116.82, 40.36],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '北扼燕山古北口，控潮白河谷道，张飞狐奴种稻与汉魏渔阳突骑重镇。',
    description:
      '秦置渔阳郡，东汉属幽州，治渔阳县，领九城（含狐奴、潞县、雍奴、泉州、平谷）。北依燕山长城古北口险隘，自东汉光武帝凭“渔阳突骑”定天下以来，以精良边骑闻名。张纯、张举联结乌桓叛乱首发渔阳；刘虞任幽州牧时于渔阳狐奴开稻田八千余顷，流民归附百万，乌桓名帅阎柔（广阳人，长于乌桓鲜卑中）亦在渔阳潞县一带大破公孙瓒。',
    historicalEvents: [
      { year: 187, title: '张纯张举联乌桓于渔阳叛乱', description: '前中山相张纯与故泰山太守张举联结乌桓丘力居起兵渔阳，杀护乌桓校尉公綦稠，钞略幽冀青诸州。' },
      { year: 195, title: '鲜于辅阎柔引乌桓胡汉数万破公孙瓒于鲍丘潞水', description: '刘虞旧部鲜于辅奉阎柔为乌桓司马，合胡汉兵数万于渔阳鲍丘水大破公孙瓒所署渔阳太守邹丹，斩首二万余级。' }
    ],
    notableFigures: ['鲜于辅', '阎柔', '田豫', '张纯', '公孙瓒']
  },
  {
    id: 'shanggu',
    name: '上谷',
    aliases: ['沮阳', '宁城', '潘县', '上谷郡'],
    type: 'commandery',
    province: 'youzhou',
    provinceName: '幽州',
    commandery: '上谷郡',
    modernName: '河北省张家口市怀来县东南大古城村沮阳故城',
    modernProvince: '河北',
    coords: [115.62, 40.38],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '居怀来延庆山间盆地，东锁居庸关背，北开宁城胡汉互市之塞上锁钥。',
    description:
      '秦置上谷郡，东汉属幽州，治沮阳县，领八城（含居庸、潘县、宁城、广宁）。地处军都山与燕山怀抱之桑干河、洋河交汇谷地，辖境宁城为东汉护乌桓校尉治所及北方鲜卑、乌桓最大之官方通关互市重镇。曹魏任城威王曹彰（黄须儿）北征代北鲜卑，即自涿郡越居庸进驻上谷督战，威震漠南。',
    historicalEvents: [
      { year: 193, title: '刘虞北奔上谷居庸欲讨公孙瓒未克', description: '刘虞攻蓟失利，率余部北保上谷居庸县图谋再举，遭公孙瓒急攻城陷被执。' },
      { year: 207, title: '上谷乌桓大人难楼率九千余落归附曹操', description: '白狼山战后，上谷乌桓单于难楼与辽西普富卢纷纷奉表内附，精骑编入曹军。' }
    ],
    notableFigures: ['刘虞', '阎柔', '曹彰', '田豫', '难楼']
  },
  {
    id: 'daijun',
    name: '代郡',
    aliases: ['代县', '高柳', '马城', '桑干'],
    type: 'commandery',
    province: 'youzhou',
    provinceName: '幽州',
    commandery: '代郡',
    modernName: '河北省张家口市蔚县东北代王城镇代故城',
    modernProvince: '河北',
    coords: [114.73, 39.88],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '南扼太行飞狐陉，西通并州雁门平城，曹彰“黄须儿”纵骑大破代北乌桓之边防雄郡。',
    description:
      '战国赵代地，东汉属幽州刺史部最西边郡，初治高柳，汉末魏晋治代县（今河北蔚县东北），领十一城（含桑干、道人、马城、班氏）。南控“太行八陉”之飞狐陉直下中山国，北面直面鲜卑弹汗山王庭与代郡乌桓。建安二十三年（218年）代郡乌桓无臣氏（能臣氐）反叛，曹操次子鄢陵侯曹彰率轻骑一日夜追击二百里大破之，轲比能率数万骑观望畏惧请服。',
    historicalEvents: [
      { year: 218, title: '黄须儿曹彰北征代郡大破乌桓慑服轲比能', description: '代郡乌桓反，曹彰身先士卒，铠中数箭气益厉，乘胜逐北二百里斩首传捷，曹操喜捋其须曰“黄须儿竟大奇也”！' },
      { year: 228, title: '田豫于代郡马城以奇阵破鲜卑三万围骑', description: '护乌桓校尉田豫深入塞北还驻马城，轲比能率三万骑围城七日，司马彪载田豫设牛马粪火烟迷敌突围并与牵招合击退敌。' }
    ],
    notableFigures: ['曹彰', '田豫', '牵招', '裴潜', '轲比能']
  },
  {
    id: 'youbeiping',
    name: '右北平',
    aliases: ['土垠', '无终', '徐无山', '右北平郡'],
    type: 'commandery',
    province: 'youzhou',
    provinceName: '幽州',
    commandery: '右北平郡',
    modernName: '河北省唐山市丰润区东南银城铺镇土垠故城',
    modernProvince: '河北',
    coords: [118.12, 39.78],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '背倚燕山徐无山，南临渤海，扼卢龙塞西口，田畴隐居徐无山献道破乌桓之奇郡。',
    description:
      '飞将军李广威震匈奴之名郡，东汉幽州右北平郡治土垠县，领四城（土垠、徐无、俊靡、无终）。汉末公孙瓒曾以属国长史屯右北平边塞威震乌桓，胡人相告避其白马。本郡无终义士田畴感刘虞忠魂，率宗族五千家入徐无山深谷躬耕立约成世外桃源；建安十二年曹操征乌桓为秋水所阻，田畴献卢龙塞断绝二百载之古间道并亲任向导，成就白狼山奇功。',
    historicalEvents: [
      { year: 187, title: '公孙瓒屯右北平领白马义从震慑塞外', description: '公孙瓒率善射之士皆乘白马号“白马义从”，巡行右北平塞外，乌桓绘瓒像射之，中者咸称万岁。' },
      { year: 207, title: '无终义士田畴出徐无山导曹军奇出卢龙塞', description: '曹操征乌桓进至无终，滨海道泞不通，问计于田畴；畴献徐无卢龙古道，助曹军神兵天降直捣柳城，封亭侯坚辞不受。' }
    ],
    notableFigures: ['田畴', '公孙瓒', '曹操', '程普']
  },
  {
    id: 'liaoxi',
    name: '辽西',
    aliases: ['阳乐', '肥如', '令支', '卢龙', '辽西郡'],
    type: 'commandery',
    province: 'youzhou',
    provinceName: '幽州',
    commandery: '辽西郡',
    modernName: '河北省秦皇岛市卢龙县城（东汉治抚宁西阳乐故城）',
    modernProvince: '河北',
    coords: [118.89, 39.89],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '襟滦河卢龙塞，控山海关榆关滨海走廊，连接华北与辽东之唯一陆路咽喉。',
    description:
      '秦汉东北走廊核心边郡，东汉治阳乐县，辖肥如（卢龙）、海阳、令支、临渝五城。北依燕山长城卢龙塞，南濒渤海碣石山（曹操东征归途登临赋《观沧海》“东临碣石，以观沧海”之处），公孙瓒即辽西令支贵族出身，东吴开国元老韩当亦为辽西令支人。乌桓丘力居、蹋顿父叔两代依托辽西乌桓强部称霸塞外二十余载。',
    historicalEvents: [
      { year: 189, title: '辽西乌桓大人丘力居雄踞三郡统五千余落', description: '辽西乌桓丘力居拥众五千余落自称王，从子蹋顿有武略，总摄辽西、辽东、右北平三郡乌桓。' },
      { year: 207, title: '曹操破乌桓凯旋经辽西临渝登碣石赋《观沧海》', description: '建安十二年九月曹操自柳城班师，循辽西滨海大道过碣石山，慷慨赋诗抒发吞吐宇宙之壮志。' }
    ],
    notableFigures: ['公孙瓒', '韩当', '蹋顿', '丘力居', '曹操']
  },
  {
    id: 'xiangping',
    name: '襄平',
    aliases: ['辽东郡', '燕王都', '辽阳'],
    type: 'major_city',
    province: 'youzhou',
    provinceName: '幽州',
    commandery: '辽东郡',
    modernName: '辽宁省辽阳市白塔区汉魏襄平城遗址',
    modernProvince: '辽宁',
    coords: [123.17, 41.27],
    importance: 5,
    isTerritorySeed: true,
    strategicNote: '据太子河与辽河平原中枢，公孙氏三代四主割据辽东五十年王都，司马懿奔袭百日灭燕决战城。',
    description:
      '秦汉以来东北最高都会，幽州辽东郡治所，领十一城。初平元年（190年）辽东襄平人公孙度受董卓中郎将徐荣举荐出任辽东太守，东伐高句丽、西击乌桓、越海收东莱，自立为辽东侯、平州牧；传子公孙康（斩袁尚袁熙献首于曹）、公孙恭至孙公孙渊自立燕王改元绍汉，割据凡五十年。汉末名士管宁、邴原、王烈曾避乱讲学于襄平；景初二年（238年）太尉司马懿统四万大军冒霖雨强攻襄平，斩公孙渊父子，东北复归大一统。',
    historicalEvents: [
      { year: 190, title: '公孙度出任辽东太守自立辽东侯开基襄平', description: '公孙度到官厉威严法，分辽东为辽西、中辽郡，跨海取东莱诸县，招纳中原流亡名儒管宁、王烈。' },
      { year: 207, title: '公孙康于襄平伏兵斩袁尚袁熙献首曹操', description: '曹操从郭嘉遗计不急攻辽东，公孙康果惧袁氏吞并，设伏冻地斩袁尚、袁熙送首曹营，受封襄平侯。' },
      { year: 233, title: '公孙渊诱斩东吴太常张弥许晏后复自立为燕王', description: '孙权遣万人渡海册封公孙渊为燕王，渊畏魏远水不救近火，斩吴使献首洛阳；景初元年复叛魏称燕王改元绍汉。' },
      { year: 238, title: '司马懿声东击西强渡辽水围拔襄平灭公孙氏', description: '司马懿佯攻北面辽隧卑衍防线，潜师南渡直扑襄平城下，值大霖雨月余坚守不退，雨霁急攻流星陨营，破城诛公孙渊。' }
    ],
    notableFigures: ['公孙度', '公孙康', '公孙渊', '司马懿', '管宁', '王烈']
  },
  {
    id: 'liucheng',
    name: '柳城',
    aliases: ['龙城', '昌黎郡', '乌桓王庭'],
    type: 'tribal',
    province: 'youzhou',
    provinceName: '幽州',
    commandery: '辽西属国（昌黎郡）',
    modernName: '辽宁省朝阳市西南十二台营子汉柳城遗址',
    modernProvince: '辽宁',
    coords: [120.45, 41.55],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '大凌河谷三山环抱塞外重镇，三郡乌桓单于蹋顿王庭，曹操千里奇袭犁庭扫穴目标。',
    description:
      '原属辽西郡西部都尉、东汉辽西属国，曹魏正始五年置昌黎郡，位于大凌河中游朝阳盆地。汉末三郡乌桓单于蹋顿以此为王庭总帐，拥控弦骑兵数万，收留袁尚、袁熙兄弟屡寇幽冀边鄙。建安十二年（207年）秋，曹操听郭嘉“兵贵神速”策，弃辎重自卢龙塞潜行五百里直趋柳城，于城南白狼山击斩蹋顿，柳城二十余万胡汉人口望风归降。',
    historicalEvents: [
      { year: 205, title: '袁尚袁熙败奔柳城投靠乌桓单于蹋顿', description: '袁氏兄弟失幽州后携数千骑北入柳城依附蹋顿，图谋借乌桓精骑重夺河北。' },
      { year: 207, title: '曹操进占柳城尽收三郡乌桓精骑号天下名骑', description: '白狼山大捷翌日曹操进驻柳城，受胡汉降众二十余万口，迁乌桓万余落入塞内，组建威震天下之乌桓骑兵团。' }
    ],
    notableFigures: ['蹋顿', '袁尚', '袁熙', '曹操', '郭嘉', '张辽']
  },
  {
    id: 'xuantu',
    name: '玄菟',
    aliases: ['高句丽县', '上殷台', '玄菟郡'],
    type: 'commandery',
    province: 'youzhou',
    provinceName: '幽州',
    commandery: '玄菟郡',
    modernName: '辽宁省沈阳市浑南区东上伯官屯汉玄菟故城',
    modernProvince: '辽宁',
    coords: [123.62, 41.82],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '控浑河中游抚顺山口，北抚夫余、东制高句丽，汉魏东北边防最前哨重郡。',
    description:
      '汉武帝元封四年置玄菟郡（“汉四郡”之一），东汉安帝时第三次内迁治高句丽县（今沈阳东浑河南岸），领六城。北接松嫩平原夫余王国，东循浑河、苏子河山谷直抵高句丽丸都城，历任玄菟太守（如东汉耿临、曹魏王颀）专司羁縻夫余与讨伐高句丽越界侵扰。正始年间王颀追击高句丽东川王直抵肃慎南界，即发兵自玄菟。',
    historicalEvents: [
      { year: 190, title: '公孙度控玄菟郡以宗女妻夫余王尉仇台夹制高句丽', description: '辽东太守公孙度经略玄菟边塞，联姻北邻夫余国，多次会兵击退高句丽伯固寇边。' },
      { year: 245, title: '玄菟太守王颀奉毌丘俭命追讨高句丽王宫过沃沮抵肃慎', description: '正始六年毌丘俭再征高句丽，遣玄菟太守王颀穷追高句丽王位宫，绝沃沮千余里至肃慎氏南界，刻石纪功而还。' }
    ],
    notableFigures: ['毌丘俭', '王颀', '公孙度', '位宫']
  },
  {
    id: 'lelang',
    name: '乐浪',
    aliases: ['朝鲜县', '平壤土城', '乐浪郡'],
    type: 'commandery',
    province: 'youzhou',
    provinceName: '幽州',
    commandery: '乐浪郡',
    modernName: '朝鲜平壤市乐浪区域大同江南岸土城里遗址',
    modernProvince: '朝鲜半岛',
    coords: [125.75, 39.00],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '枕大同江下游肥沃平原，汉四郡首善都会，辐射朝鲜半岛与倭国朝贡贸易之东海重镇。',
    description:
      '汉武帝元封三年灭卫氏朝鲜所置“汉四郡”核心大郡，治朝鲜县（今平壤大同江南岸），东汉领十八城，衣冠礼乐、漆器铜镜汉墓遗存极盛。汉末为辽东公孙氏控制；景初二年（238年）司马懿伐公孙渊同时，魏明帝遣乐浪太守刘昕、带方太守鲜于嗣自东莱乘海船跨黄海潜师收复乐浪、带方二郡，重开东亚朝贡海道。',
    historicalEvents: [
      { year: 204, title: '公孙康经营乐浪析屯有县以南置带方郡', description: '辽东太守公孙康稳固乐浪统治，析南境荒地新设带方郡，平定韩、濊诸部。' },
      { year: 238, title: '刘昕鲜于嗣越海收复乐浪带方二郡', description: '曹魏水陆并进讨公孙渊，刘昕率水师自山东半岛横渡黄海收复乐浪，诸韩臣服。' }
    ],
    notableFigures: ['刘昕', '公孙康', '王景', '弓遵']
  },
  {
    id: 'daifang',
    name: '带方',
    aliases: ['带方县', '海西韩境', '带方郡'],
    type: 'commandery',
    province: 'youzhou',
    provinceName: '幽州',
    commandery: '带方郡',
    modernName: '朝鲜黄海北道凤山郡文井面唐土城遗址',
    modernProvince: '朝鲜半岛',
    coords: [125.78, 38.48],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '曹魏经略三韩（马韩、辰韩、弁韩）与册封邪马台倭女王卑弥呼之东亚外交海港门户。',
    description:
      '建安中公孙康分乐浪郡屯有县以南七县置带方郡，治带方县。《三国志·魏书·乌丸鲜卑东夷传》详载自带方郡循海岸水行历韩国、对马、壹岐至倭国邪马台之里程航线！曹魏景初三年（239年），邪马台国女王卑弥呼遣大夫难升米先诣带方郡求诣天子朝献，太守刘夏遣吏护送至洛阳，魏帝诏封“亲魏倭王”假金印紫绶，尽经带方郡中转交接。',
    historicalEvents: [
      { year: 239, title: '倭女王卑弥呼遣使诣带方郡赴洛阳受封亲魏倭王', description: '邪马台女王卑弥呼遣难升米等抵带方郡求入贡，太守刘夏遣官护送诣京都洛阳，获赐“亲魏倭王”金印与铜镜百枚。' },
      { year: 246, title: '带方太守弓遵与乐浪太守刘茂讨平辰韩崎离营之乱', description: '部从事吴林分割辰韩八国引发韩人攻带方崎离营，太守弓遵、刘茂兴兵讨灭之，弓遵力战殉职。' }
    ],
    notableFigures: ['鲜于嗣', '刘夏', '弓遵', '张政', '卑弥呼']
  },
  {
    id: 'juyongguan',
    name: '居庸关',
    aliases: ['军都陉', '关沟', '蓟门北关'],
    type: 'pass',
    province: 'youzhou',
    provinceName: '幽州',
    commandery: '广阳郡/上谷界',
    modernName: '北京市昌平区西北南口镇关沟居庸关',
    modernProvince: '北京',
    coords: [116.07, 40.29],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'jixian_you',
    strategicNote: '“太行八陉”第八陉军都陉，“天下九塞”之一，三十里悬崖峡谷锁钥蓟城北门。',
    description:
      '《吕氏春秋》列为“天下九塞”之一，位于北京西北太行山与燕山交接之军都山关沟峡谷，两旁翠嶂如屏、中通一线山涧，南控幽州蓟城，北扼上谷怀来盆地与漠南草原通道。汉末幽州牧刘虞退保居庸、曹彰北征代北乌桓、田豫与阎柔调度塞内外胡骑，居庸关始终是拱卫燕蓟腹心之头号铁门。',
    historicalEvents: [
      { year: 193, title: '幽州牧刘虞退保居庸拒公孙瓒', description: '刘虞讨公孙瓒未克，率亲随吏兵北入居庸关城坚守，公孙瓒急攻三日破城。' },
      { year: 218, title: '鄢陵侯曹彰统北征大军出居庸关击代北乌桓', description: '曹操命次子曹彰北征，大军由蓟城北穿居庸军都陉疾趋上谷、代郡，大破塞外联军。' }
    ],
    notableFigures: ['刘虞', '曹彰', '田豫', '公孙瓒']
  },
  {
    id: 'bailangshan',
    name: '白狼山',
    aliases: ['大凌河白狼山', '凡城东'],
    type: 'battlefield',
    province: 'youzhou',
    provinceName: '幽州',
    commandery: '辽西属国',
    modernName: '辽宁省喀喇沁左翼蒙古族自治县东南（接建昌东北）白狼山',
    modernProvince: '辽宁',
    coords: [119.86, 41.05],
    importance: 5,
    isTerritorySeed: false,
    parentCityId: 'liucheng',
    strategicNote: '卢龙古道通往柳城咽喉山原，张辽持曹操麾旗登高纵击斩乌桓单于蹋顿之奇袭巅峰决战。',
    description:
      '古称白鹿山，耸立于大凌河支流白狼水畔，距乌桓王庭柳城不足二百里。建安十二年（207年）八月，曹操率轻骑奇出卢龙塞登白狼山，猝与蹋顿及袁尚、袁熙数万精骑遭遇。时曹军辎重在后、披甲者少，左右皆惧；曹操登高望见敌阵未整，即以麾旗授先锋张辽，张辽、徐晃、曹纯虎豹骑奋勇冲锋，临阵斩杀单于蹋顿，一战彻底平定北方与塞外。',
    historicalEvents: [
      { year: 207, title: '曹操从郭嘉兵贵神速策弃辎重潜出卢龙登白狼山', description: '曹操采田畴向导自徐无卢龙古道轻兵倍道五百里，乌桓丝毫不觉，曹军前锋骤抵白狼山与蹋顿数万骑相遇。' },
      { year: 207, title: '张辽持曹操麾旗突阵曹纯虎豹骑斩单于蹋顿', description: '曹操登白狼山察乌桓阵未整，授张辽麾旗督战突击，虎豹骑冲垮敌阵临阵斩蹋顿及名王以下，胡汉降者二十余万。' }
    ],
    notableFigures: ['曹操', '张辽', '郭嘉', '曹纯', '蹋顿', '田畴']
  },
  {
    id: 'yijing',
    name: '易京',
    aliases: ['易京楼', '易水固安东'],
    type: 'pass',
    province: 'youzhou',
    provinceName: '幽州',
    commandery: '涿郡/河间界',
    modernName: '河北省保定市雄县西北古贤村南易水北岸',
    modernProvince: '河北',
    coords: [116.05, 39.06],
    importance: 4,
    isTerritorySeed: false,
    parentCityId: 'zhuoxian',
    strategicNote: '临易水筑十重堑、百尺高楼、积粟三百万斛，公孙瓒固守自焚与袁绍掘地道破城之奇垒。',
    description:
      '东汉幽州涿郡易县故安东境，紧临易水北岸（童谣“燕南垂，赵北际，惟有此中可避世”）。公孙瓒屡败于袁绍及鲜于辅后，于此大规模营建“易京”军事要塞：环绕十重深壕，内筑高达五七丈之土丘高京千余座，中心大京高达十丈，积谷三百万斛，扬言“食尽此谷足知天下之事”。建安三年至四年（199年）袁绍截获公孙瓒求救黑山书信，设伏破瓒，复掘地道毁楼，公孙瓒引火自焚而亡。',
    historicalEvents: [
      { year: 195, title: '公孙瓒大筑易京十重堑积粟三百万斛', description: '公孙瓒退守易水筑易京，屏绝宾客，专恃深沟高垒坐观天下之变，部将受困不救，人心离散。' },
      { year: 199, title: '易京之战袁绍地道轰塌京楼公孙瓒自焚', description: '袁绍截获公孙续求救张燕密信，伪举火诱公孙瓒出战大破之，继而掘地道以木柱撑易京楼下纵火焚塌，公孙瓒杀姊妹妻子后自焚，袁绍一统河北四州。' }
    ],
    notableFigures: ['公孙瓒', '袁绍', '张燕', '关靖', '田豫']
  },

  // ============================================================================
  // 14. 塞外诸部与西域门户 (frontier · 塞外) — 4 处
  // ============================================================================
  {
    id: 'tanhanshan',
    name: '弹汗山',
    aliases: ['鲜卑王庭', '歠仇水', '高柳塞北'],
    type: 'tribal',
    province: 'frontier',
    provinceName: '塞外',
    commandery: '鲜卑王庭',
    modernName: '河北省张家口市尚义县与内蒙古商都县交界大青山东段弹汗山',
    modernProvince: '内蒙古',
    coords: [113.65, 41.55],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '高柳北三百余里歠仇水畔，鲜卑雄主檀石槐与轲比能统摄东西万四千里草原之汗庭。',
    description:
      '东汉后期漠南鲜卑大人檀石槐建牙庭于高柳（代郡）北三百余里之弹汗山歠仇水上，东却夫余、西击乌孙、北尽匈奴故地，分其地为东、中、西三部大人统领，控弦十余万骑。汉灵帝光和四年（181年）檀石槐死后子孙和连、骞曼争位分裂；魏文帝至明帝时，小种鲜卑大人轲比能重新崛起于弹汗山至代北草原，习汉人兵器文字，控弦十余万，直至青龙三年（235年）被幽州刺史王雄遣勇士韩龙刺杀于帐中，鲜卑复散。',
    historicalEvents: [
      { year: 181, title: '鲜卑大人檀石槐卒于弹汗山王庭部落分崩', description: '威震北疆二十余年之檀石槐病卒，子和连才力不及父，攻北地廉县中流矢死，鲜卑三部各自独立。' },
      { year: 220, title: '魏文帝册封轲比能为附义王通好漠南', description: '轲比能献马助魏平代郡且归还汉民五百余家，曹丕遣使诣塞外立轲比能为附义王。' },
      { year: 235, title: '幽州刺史王雄遣韩龙刺杀轲比能瓦解鲜卑', description: '轲比能屡犯幽并边塞，幽州刺史王雄遣勇士韩龙直入弹汗山漠南大帐刺杀轲比能，立其弟，鲜卑种落遂离散。' }
    ],
    notableFigures: ['檀石槐', '轲比能', '步度根', '素利', '韩龙', '王雄']
  },
  {
    id: 'meiji',
    name: '美稷',
    aliases: ['南匈奴单于庭', '西河美稷', '鄂尔多斯东'],
    type: 'tribal',
    province: 'frontier',
    provinceName: '塞外',
    commandery: '南匈奴单于庭',
    modernName: '内蒙古自治区鄂尔多斯市准格尔旗西北纳林镇美稷故城',
    modernProvince: '内蒙古',
    coords: [111.05, 39.82],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '居河套鄂尔多斯高原东隅，东汉使匈奴中郎将与南匈奴单于百四十年驻节王庭。',
    description:
      '东汉光武帝建武二十六年（50年）诏许南匈奴单于入居西河美稷，置使匈奴中郎将拥兵卫护，胡汉相安百余年。汉灵帝中平五年（188年）单于羌渠因发兵助汉讨张纯被国人攻杀于美稷，其子持至尸逐侯单于于夫罗、弟呼厨泉率主力南下并州汾水流域，美稷故庭遂留右贤王去卑旧部与塞上胡骑游牧。蔡文姬悲愤诗所咏匈奴左贤王毡帐即往来于美稷至西河平阳草原之间。',
    historicalEvents: [
      { year: 188, title: '美稷单于庭之变羌渠单于遇害南匈奴南迁', description: '南匈奴右部醢落与休屠各胡十万反叛攻入美稷杀单于羌渠，子于夫罗率众南入河东、西河，美稷单于庭遂空。' },
      { year: 208, title: '曹操遣使赎蔡文姬自匈奴返归中原', description: '曹操痛惜故友蔡邕无嗣，遣使者以重金璧玉自南匈奴左贤王部赎回才女蔡琰（文姬），留下《胡笳十八拍》千古绝唱。' }
    ],
    notableFigures: ['羌渠', '于夫罗', '呼厨泉', '去卑', '蔡琰']
  },
  {
    id: 'wandu',
    name: '丸都',
    aliases: ['国内城', '丸都山城', '高句丽王都'],
    type: 'tribal',
    province: 'frontier',
    provinceName: '塞外',
    commandery: '高句丽王庭',
    modernName: '吉林省通化市集安市鸭绿江北岸国内城与丸都山城遗址',
    modernProvince: '吉林',
    coords: [126.18, 41.13],
    importance: 4,
    isTerritorySeed: true,
    strategicNote: '平地国内城与险峻丸都山城互为犄角，南临鸭绿江（马訾水），高句丽王国三百年山城王都。',
    description:
      '高句丽中期都城体系：平原置国内城以为日常治所，城北五里悬崖深谷筑丸都山城以为战时堡垒，背靠长白山余脉，南临马訾水（鸭绿江）。汉末高句丽王伯固、伊夷模（山上王）屡与辽东公孙度、公孙康交战败北，遂自桓仁卒本迁都集安丸都；曹魏正始五年（244年），幽州刺史毌丘俭统万军于沸流水、梁口连破高句丽东川王位宫二万众，攀悬崖束马悬车攻陷丸都城，焚毁宫室并刻《毌丘俭纪功碑》于丸都山颠！',
    historicalEvents: [
      { year: 209, title: '公孙康大破高句丽焚其旧邑迫迁都丸都', description: '辽东太守公孙康出军击破高句丽王伊夷模，伊夷模更作新国于丸都山下。' },
      { year: 244, title: '毌丘俭攻克丸都屠城刻石纪功震动东夷', description: '高句丽王位宫寇辽东西安平，曹魏幽州刺史毌丘俭率万军于沸流水大破位宫，进拔丸都山城，刻石纪功而还（光绪年间集安出土原碑残石）。' }
    ],
    notableFigures: ['毌丘俭', '王颀', '公孙康', '伊夷模', '位宫']
  },
  {
    id: 'yiwulu',
    name: '伊吾卢',
    aliases: ['伊吾', '宜禾都尉', '哈密西域门户'],
    type: 'tribal',
    province: 'frontier',
    provinceName: '塞外',
    commandery: '西域宜禾都尉',
    modernName: '新疆维吾尔自治区哈密市伊州区天山南麓绿洲',
    modernProvince: '新疆',
    coords: [93.51, 42.83],
    importance: 3,
    isTerritorySeed: true,
    strategicNote: '东天山南麓膏腴绿洲，北扼草原呼衍王骑道，西通高昌车师，“西域之门户”屯田重地。',
    description:
      '《后汉书·西域传》盛赞：“伊吾地宜五谷、桑麻、蒲萄；其北又有柳中，皆膏腴之地，故汉常与匈奴争车师、伊吾，以制西域焉。”东汉永平十六年窦固取伊吾卢置宜禾都尉屯田，为进出天山南北路之总枢纽。三国曹魏黄初三年（222年）后重设戊己校尉于高昌并复通伊吾驿路，护卫西域诸国朝贡使团穿越莫贺延碛直抵敦煌玉门关。',
    historicalEvents: [
      { year: 222, title: '曹魏复置西域戊己校尉贯通伊吾高昌屯防', description: '河西平定后魏文帝应西域诸国之请，复置戊己校尉领护高昌、伊吾通道，重振汉家西域声威。' },
      { year: 270, title: '西晋戊己校尉马循经略伊吾西域镇抚鲜卑杂胡', description: '西晋泰始年间延续曹魏西域建制，以戊己校尉驻高昌、控伊吾，护卫丝路畅通。' }
    ],
    notableFigures: ['徐邈', '仓慈', '张恭', '马循']
  }
];
