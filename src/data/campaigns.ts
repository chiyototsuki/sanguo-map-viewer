import type { CampaignDef } from '../types/sanguo';

export const CAMPAIGNS: CampaignDef[] = [
  // =========================================================================
  // 1. 184 黄巾大起义与汉军平叛
  // =========================================================================
  {
    id: 'huangjin_184',
    name: '黄巾大起义与汉军平叛',
    startYear: 184,
    endYear: 185,
    peakYear: 184,
    theater: '冀州 · 豫州 · 南阳 · 兖青',
    centerCoords: [113.96, 34.75],
    zoomLevel: 2.3,
    attackers: ['huangjin'],
    defenders: ['han'],
    commandersText: '张角、张宝、张梁、波才、张曼成 vs 皇甫嵩、朱儁、卢植（曹操、刘备、孙坚参战）',
    troopsText: '黄巾三十六方约40余万 vs 东汉北军五校及州郡义兵约15万',
    result: '汉军历十个月平定黄巾主力，但地方豪强借平叛拥兵自重，东汉名存实亡',
    summary:
      '中平元年（184年）甲子岁春，太平道领袖张角因马元义洛阳密谋败露而提前传令天下三十六方同时起事，头裹黄巾席卷冀、豫、荆、兖、青八州。汉灵帝拜何进为大将军镇守京畿八关，遣卢植北讨张角、皇甫嵩与朱儁南讨颍川波才与南阳黄巾。曹操、刘备、孙坚皆在平叛烽火中崭露头角。',
    routes: [
      {
        id: 'hj_p1_north_spread',
        factionId: 'huangjin',
        commander: '张角',
        label: '巨鹿广宗号令起义',
        style: 'main',
        phaseSteps: [1],
        path: [
          [115.10, 37.22],
          [115.68, 36.95],
          [116.46, 35.92],
        ],
      },
      {
        id: 'hj_p1_south_spread',
        factionId: 'huangjin',
        commander: '波才·张曼成',
        label: '颍川南阳黄巾并起',
        style: 'main',
        phaseSteps: [1],
        path: [
          [112.53, 33.00],
          [113.96, 34.26],
          [114.63, 32.96],
        ],
      },
      {
        id: 'hj_p2_changshe_fire',
        factionId: 'han',
        commander: '皇甫嵩·曹操',
        label: '驰援长社乘风火攻',
        style: 'surprise',
        phaseSteps: [2],
        path: [
          [112.62, 34.72],
          [113.21, 34.85],
          [113.96, 34.26],
          [114.63, 32.96],
        ],
      },
      {
        id: 'hj_p3_guangzong',
        factionId: 'han',
        commander: '卢植·皇甫嵩',
        label: '北征广宗斩张梁张宝',
        style: 'main',
        phaseSteps: [3],
        path: [
          [113.30, 35.08],
          [114.37, 36.28],
          [115.10, 37.22],
          [114.95, 37.95],
        ],
      },
      {
        id: 'hj_p4_wancheng',
        factionId: 'han',
        commander: '朱儁·孙坚',
        label: '南下攻坚先登拔宛城',
        style: 'main',
        phaseSteps: [4],
        path: [
          [113.96, 34.26],
          [113.20, 33.58],
          [112.53, 33.00],
        ],
      },
    ],
    phases: [
      {
        step: 1,
        title: '岁在甲子 · 八州并起',
        dateText: '184年二月',
        description:
          '马元义在洛阳被车裂后，张角星夜驰敕诸方俱起，巨鹿、清河、颍川、汝南、南阳等地旬月之间天下响应，京师震动，汉廷急置函谷、伊阙、大谷、孟津、虎牢等八关都尉。',
        focusCoords: [114.60, 35.20],
      },
      {
        step: 2,
        title: '长社火攻 · 破波才主力',
        dateText: '184年五月',
        description:
          '波才大军围困皇甫嵩于颍川长社，城中兵少恐慌。皇甫嵩乘夜大风束炬纵火，恰逢骑都尉曹操率援兵赶至，汉军内外夹击斩首数万，一举扭转中原战局。',
        focusCoords: [113.96, 34.26],
      },
      {
        step: 3,
        title: '广宗决战 · 斩张梁张宝',
        dateText: '184年十至十一月',
        description:
          '张角病死广宗，皇甫嵩接替董卓统兵，闭营休士伺隙夜袭，大破并阵斩“人公将军”张梁；随后会合幽州牧刘虞、刘备等部攻拔下曲阳，斩“地公将军”张宝。',
        focusCoords: [115.10, 37.22],
      },
      {
        step: 4,
        title: '宛城攻坚 · 孙坚先登',
        dateText: '184年十一月',
        description:
          '南阳黄巾赵弘、韩忠、孙夏据宛城死守数月，右中郎将朱儁佯攻西南而精兵袭东北，司马孙坚身先士卒率先登城，彻底肃清南阳黄巾主力。',
        focusCoords: [112.53, 33.00],
      },
    ],
    keyLocationIds: ['luoyang', 'julu', 'changshe', 'wancheng', 'runan', 'qinghe', 'dongping', 'beihai'],
  },

  // =========================================================================
  // 2. 190-191 十八路诸侯讨董与虎牢汴水之战
  // =========================================================================
  {
    id: 'anti_dongzhuo_190',
    name: '十八路诸侯讨董与虎牢汴水之战',
    startYear: 190,
    endYear: 191,
    peakYear: 190,
    theater: '司隶洛阳 · 虎牢关 · 汴水 · 鲁阳',
    centerCoords: [112.85, 34.65],
    zoomLevel: 2.8,
    attackers: ['yuanshao', 'caocao', 'sun', 'yuanshu', 'hanfu', 'zhangmiao', 'wangkuang'],
    defenders: ['dongzhuo'],
    commandersText: '袁绍（盟主）、曹操、鲍信、孙坚、王匡 vs 董卓、吕布、徐荣、华雄、胡轸',
    troopsText: '关东联军十余万 vs 董卓西凉并州军约10万',
    result: '曹操汴水受挫，孙坚阳人大捷斩华雄进驻洛阳，董卓焚毁帝都挟天子西迁长安，关东联军旋即分裂内战',
    summary:
      '初平元年（190年）正月，关东州郡牧守在陈留酸枣、河内怀县与南阳鲁阳三处结盟讨伐废立天子的国贼董卓，共推勃海太守袁绍为盟主。联军各怀异心畏缩不前，唯曹操西进荥阳汴水血战徐荣，孙坚自南阳北上连克梁东、阳人、斩都督华雄，迫使董卓焚毁洛阳百年宫阙西遁长安。',
    routes: [
      {
        id: 'td_p1_yuanshao_henei',
        factionId: 'yuanshao',
        commander: '袁绍·韩馥',
        label: '河北盟军集结河内',
        style: 'main',
        phaseSteps: [1],
        path: [
          [114.37, 36.28],
          [113.85, 35.60],
          [113.30, 35.08],
        ],
      },
      {
        id: 'td_p1_suanzao_camp',
        factionId: 'zhangmiao',
        commander: '张邈·刘岱',
        label: '关东诸侯会盟酸枣',
        style: 'main',
        phaseSteps: [1],
        path: [
          [116.46, 35.92],
          [114.53, 34.66],
          [114.12, 35.02],
        ],
      },
      {
        id: 'td_p2_caocao_bianshui',
        factionId: 'caocao',
        commander: '曹操·鲍信',
        label: '西进荥阳血战汴水',
        style: 'main',
        phaseSteps: [2],
        path: [
          [114.12, 35.02],
          [113.52, 34.83],
          [113.21, 34.85],
        ],
      },
      {
        id: 'td_p2_dongzhuo_west',
        factionId: 'dongzhuo',
        commander: '董卓',
        label: '焚毁洛阳西迁长安',
        style: 'retreat',
        phaseSteps: [2],
        path: [
          [112.62, 34.72],
          [111.06, 34.64],
          [110.25, 34.61],
          [108.88, 34.33],
        ],
      },
      {
        id: 'td_p3_wangkuang_mengjin',
        factionId: 'wangkuang',
        commander: '王匡',
        label: '进屯河阳欲渡孟津',
        style: 'main',
        phaseSteps: [3],
        path: [
          [113.30, 35.08],
          [112.58, 34.87],
        ],
      },
      {
        id: 'td_p3_dongzhuo_flank',
        factionId: 'dongzhuo',
        commander: '董卓亲军',
        label: '小平津夜渡破王匡',
        style: 'surprise',
        phaseSteps: [3],
        path: [
          [112.62, 34.72],
          [112.35, 34.92],
          [112.58, 34.87],
        ],
      },
      {
        id: 'td_p4_sunjian_luoyang',
        factionId: 'sun',
        commander: '孙坚',
        label: '阳人斩华雄破关入洛',
        style: 'surprise',
        phaseSteps: [4],
        path: [
          [112.53, 33.00],
          [112.82, 33.86],
          [112.66, 34.35],
          [112.62, 34.72],
        ],
      },
    ],
    phases: [
      {
        step: 1,
        title: '酸枣歃血 · 诸侯举义',
        dateText: '190年正月',
        description:
          '袁绍、韩馥、刘岱、张邈、曹操、鲍信、王匡、袁术、孔伷等关东群雄同日举兵，分驻河内、酸枣、颍川、鲁阳，形成三面合围洛阳之势。',
        focusCoords: [113.85, 34.95],
      },
      {
        step: 2,
        title: '焚掠洛阳 · 汴水浴血',
        dateText: '190年二至三月',
        description:
          '董卓强迁汉献帝及洛阳数百万生民入长安，焚烧宫庙二百里内无复鸡犬。曹操痛斥酸枣诸侯观望，引兵西击，于荥阳汴水遭董卓名将徐荣伏击，赖曹洪献马死里逃生。',
        focusCoords: [113.21, 34.85],
      },
      {
        step: 3,
        title: '小平津奇袭 · 破王匡北军',
        dateText: '190年夏',
        description:
          '河内太守王匡屯兵孟津河阳欲攻洛阳，董卓以疑兵牵制正面，精锐自小平津夜渡黄河绕袭其后，全歼王匡北路军。',
        focusCoords: [112.58, 34.87],
      },
      {
        step: 4,
        title: '阳人斩华雄 · 孙坚入故都',
        dateText: '191年春',
        description:
          '孙坚收拢梁东败卒再战阳人，利用胡轸与吕布不和之隙大破西凉军，阵斩都督华雄；随后破大谷关击退董卓亲军，进入残破洛阳扫除宗庙、修塞汉室诸陵。',
        focusCoords: [112.62, 34.72],
      },
    ],
    keyLocationIds: ['luoyang', 'hulaoguan', 'mengjin', 'henei', 'chenliu', 'wancheng', 'hanguguan', 'changan'],
  },

  // =========================================================================
  // 3. 195-199 孙策渡江平定江东
  // =========================================================================
  {
    id: 'sunce_jiangdong_195',
    name: '孙策渡江平定江东',
    startYear: 195,
    endYear: 199,
    peakYear: 196,
    theater: '扬州江东六郡（丹阳 · 吴郡 · 会稽 · 庐江 · 豫章）',
    centerCoords: [119.15, 31.10],
    zoomLevel: 2.7,
    attackers: ['sun'],
    defenders: ['liuyao', 'yanbaihu', 'wanglang', 'huaxin'],
    commandersText: '孙策、周瑜、程普、黄盖、韩当、太史慈、虞翻 vs 刘繇、严白虎、王朗、刘勋、华歆',
    troopsText: '孙策渡江初仅千余人（后扩至数万） vs 江东各郡守军合计数万',
    result: '孙策四年内横扫江东六郡，奠定孙吴立国东南半壁的稳固基业',
    summary:
      '兴平二年（195年），年仅二十一岁的孙策向袁术索回孙坚旧部千余人，得挚友周瑜倾资相助，自历阳渡江夺取牛渚营，军纪严明秋毫无犯，江东士民争相投效。四年间连破扬州刺史刘繇、吴郡严白虎、会稽太守王朗，后脱离僭号称帝的袁术，西拔庐江、收服豫章华歆，威震江表。',
    routes: [
      {
        id: 'sc_p1_cross_yangtze',
        factionId: 'sun',
        commander: '孙策·周瑜',
        label: '渡牛渚攻拔曲阿',
        style: 'naval',
        phaseSteps: [1],
        path: [
          [118.32, 31.72],
          [118.46, 31.66],
          [118.79, 32.04],
          [119.45, 32.19],
        ],
      },
      {
        id: 'sc_p1_liuyao_retreat',
        factionId: 'liuyao',
        commander: '刘繇',
        label: '曲阿兵败西奔豫章',
        style: 'retreat',
        phaseSteps: [1],
        path: [
          [119.45, 32.19],
          [117.65, 30.85],
          [115.98, 29.71],
        ],
      },
      {
        id: 'sc_p2_wu_kuaiji',
        factionId: 'sun',
        commander: '孙策',
        label: '平吴郡渡江破王朗',
        style: 'main',
        phaseSteps: [2],
        path: [
          [119.45, 32.19],
          [120.62, 31.30],
          [120.22, 30.26],
          [120.58, 30.00],
        ],
      },
      {
        id: 'sc_p3_lujiang',
        factionId: 'sun',
        commander: '孙策·周瑜',
        label: '溯江奇袭攻拔皖城',
        style: 'surprise',
        phaseSteps: [3],
        path: [
          [118.79, 32.04],
          [118.46, 31.66],
          [117.42, 30.95],
          [116.58, 30.63],
        ],
      },
      {
        id: 'sc_p4_yuzhang',
        factionId: 'sun',
        commander: '孙策·太史慈',
        label: '进驻柴桑收服豫章',
        style: 'naval',
        phaseSteps: [4],
        path: [
          [116.58, 30.63],
          [115.98, 29.71],
          [115.89, 28.68],
        ],
      },
    ],
    phases: [
      {
        step: 1,
        title: '历阳渡江 · 夺取牛渚曲阿',
        dateText: '195年夏至冬',
        description:
          '孙策与周瑜会师历阳，横渡长江攻克牛渚粮仓，于神亭岭酣战并收降猛将太史慈，连破樊能、张英诸水陆大营，迫使刘繇弃曲阿西奔豫章。',
        focusCoords: [118.95, 31.95],
      },
      {
        step: 2,
        title: '荡平吴郡 · 智取会稽固陵',
        dateText: '196年秋',
        description:
          '孙策南下攻灭吴郡乌程严白虎与许贡，随即进讨会稽太守王朗。王朗扼钱塘江固陵死守，孙策采叔父孙静奇计夜趋查渎抄其侧后，王朗大败出降。',
        focusCoords: [120.58, 30.55],
      },
      {
        step: 3,
        title: '绝交袁术 · 奇袭庐江皖城',
        dateText: '197至199年',
        description:
          '197年袁术称帝，孙策修书痛绝之，受汉廷封讨逆将军、吴侯；199年趁庐江太守刘勋远掠上缭之机，与周瑜水师昼夜兼程袭拔皖城，尽得袁术刘勋精兵船械。',
        focusCoords: [116.58, 30.63],
      },
      {
        step: 4,
        title: '幅巾迎降 · 饮马柴桑豫章',
        dateText: '199年冬',
        description:
          '破刘勋及黄祖援军后，孙策进逼豫章并遣功曹虞翻入南昌陈说利害，太守华歆幅巾出迎，江东六郡遂尽归孙氏版图。',
        focusCoords: [115.92, 29.15],
      },
    ],
    keyLocationIds: ['niuzhu', 'jianye', 'jingkou', 'wuxian', 'kuaiji', 'wancheng_lujiang', 'nanchang', 'chaisang'],
  },

  // =========================================================================
  // 4. 198 下邳白门楼擒吕布
  // =========================================================================
  {
    id: 'xiapi_lvbu_198',
    name: '下邳白门楼擒吕布',
    startYear: 198,
    endYear: 198,
    peakYear: 198,
    theater: '徐州（小沛 · 彭城 · 下邳）',
    centerCoords: [117.15, 34.25],
    zoomLevel: 3.1,
    attackers: ['caocao', 'liubei'],
    defenders: ['lvbu'],
    commandersText: '曹操、荀攸、郭嘉、夏侯惇、刘备、关羽 vs 吕布、陈宫、高顺、张辽、臧霸',
    troopsText: '曹刘联军约5万 vs 吕布徐州军约3万',
    result: '曹操决沂泗之水淹破下邳，白门楼处死吕布、陈宫、高顺，张辽臧霸降曹，徐州平定',
    summary:
      '建安三年（198年），吕布复与淮南袁术勾结并遣高顺、张辽攻破小沛刘备，夏侯惇驰援亦败。曹操遂统大军亲征徐州，先克彭城，再纳荀攸、郭嘉“急攻吕布未定”及引水灌城之策，决沂水、泗水围困下邳三月。吕布内外交困，终为叛将宋宪、魏续缚献曹营。',
    routes: [
      {
        id: 'xp_p1_lvbu_raid',
        factionId: 'lvbu',
        commander: '高顺·张辽',
        label: '陷阵营出击破小沛',
        style: 'surprise',
        phaseSteps: [1],
        path: [
          [117.95, 34.12],
          [117.18, 34.26],
          [116.93, 34.73],
        ],
      },
      {
        id: 'xp_p1_xiahoudun_relief',
        factionId: 'caocao',
        commander: '夏侯惇',
        label: '驰援小沛交战受挫',
        style: 'main',
        phaseSteps: [1],
        path: [
          [114.53, 34.66],
          [115.85, 34.72],
          [116.93, 34.73],
        ],
      },
      {
        id: 'xp_p2_caocao_main',
        factionId: 'caocao',
        commander: '曹操·刘备',
        label: '东征克彭城围下邳',
        style: 'main',
        phaseSteps: [2],
        path: [
          [113.95, 34.02],
          [115.78, 33.87],
          [117.18, 34.26],
          [117.95, 34.12],
        ],
      },
      {
        id: 'xp_p3_flood_xiapi',
        factionId: 'caocao',
        commander: '荀攸·郭嘉',
        label: '决沂泗之水灌淹下邳',
        style: 'surprise',
        phaseSteps: [3],
        path: [
          [118.34, 35.10],
          [118.35, 34.62],
          [117.95, 34.12],
        ],
      },
    ],
    phases: [
      {
        step: 1,
        title: '陷阵破沛 · 夏侯伤目',
        dateText: '198年夏至九月',
        description:
          '吕布复叛朝廷遣高顺、张辽攻刘备于小沛，曹操遣夏侯惇往救，交战中高顺陷阵营大败曹军、曹性暗箭射伤夏侯惇左目，小沛失陷。',
        focusCoords: [116.93, 34.73],
      },
      {
        step: 2,
        title: '曹公东征 · 三败吕骑',
        dateText: '198年十月',
        description:
          '曹操自许都统大军疾趋彭城屠守军，进至下邳城西。吕布亲率骁骑迎击，连战三场皆被曹军步骑协同击溃，被迫退入下邳坚城，且不用陈宫出城互为掎角之奇谋。',
        focusCoords: [117.45, 34.18],
      },
      {
        step: 3,
        title: '决泗沂水 · 白门陨命',
        dateText: '198年十二月',
        description:
          '郭嘉荀攸力排退兵之议，劝曹操决沂水、泗水灌浸下邳。围城经冬，侯成、宋宪、魏续生擒陈宫高顺后迫降吕布；白门楼上刘备一言决断，吕布被缢杀，名将张辽归降曹操。',
        focusCoords: [117.95, 34.12],
      },
    ],
    keyLocationIds: ['xuchang', 'xiaopei', 'pengcheng', 'xiapi', 'tanxian', 'langya'],
  },

  // =========================================================================
  // 5. 200 官渡之战
  // =========================================================================
  {
    id: 'guandu_200',
    name: '官渡之战',
    startYear: 200,
    endYear: 200,
    peakYear: 200,
    theater: '兖豫黄河前线（白马 · 延津 · 官渡 · 乌巢）',
    centerCoords: [114.35, 35.18],
    zoomLevel: 3.3,
    attackers: ['yuanshao'],
    defenders: ['caocao'],
    commandersText: '袁绍、颜良、文丑、淳于琼、张郃、审配 vs 曹操、荀彧、荀攸、贾诩、张辽、关羽、徐晃、曹仁',
    troopsText: '袁绍大军约11万 vs 曹操主力约2至3万',
    result: '曹操奇袭焚毁乌巢粮仓，张郃高览临阵倒戈，袁绍十万大军土崩瓦解，奠定曹操统一北方之局',
    summary:
      '建安五年（200年），统一河北四州的袁绍简精卒十万、骑万匹自黎阳南渡，欲一举攻灭许都曹操。曹操先以声东击西之计解白马之围（关羽阵斩颜良）、于延津再诛文丑，随后主动收缩至官渡深沟高垒相持百余日。十月许攸来投献策，曹操亲率五千轻骑打袁军旗号夜袭乌巢烧尽袁军粮辎，创造中国军事史以少胜多的巅峰典范。',
    routes: [
      {
        id: 'gd_p1_yanliang_baima',
        factionId: 'yuanshao',
        commander: '颜良',
        label: '渡黎阳猛攻白马',
        style: 'main',
        phaseSteps: [1],
        path: [
          [114.37, 36.28],
          [114.56, 35.69],
          [114.68, 35.58],
        ],
      },
      {
        id: 'gd_p1_guanyu_baima',
        factionId: 'caocao',
        commander: '曹操·关羽',
        label: '声东击西刺杀颜良',
        style: 'surprise',
        phaseSteps: [1],
        path: [
          [114.08, 34.75],
          [114.21, 35.15],
          [114.68, 35.58],
        ],
      },
      {
        id: 'gd_p2_caocao_yanjin',
        factionId: 'caocao',
        commander: '曹操·张辽',
        label: '沿河西撤饵敌斩文丑',
        style: 'main',
        phaseSteps: [2],
        path: [
          [114.68, 35.58],
          [114.21, 35.15],
        ],
      },
      {
        id: 'gd_p2_wenchou_chase',
        factionId: 'yuanshao',
        commander: '文丑·刘备',
        label: '渡河追击中饵败阵',
        style: 'main',
        phaseSteps: [2],
        path: [
          [114.56, 35.69],
          [114.21, 35.15],
        ],
      },
      {
        id: 'gd_p3_yuanshao_push',
        factionId: 'yuanshao',
        commander: '袁绍主力',
        label: '十万大军进逼官渡',
        style: 'main',
        phaseSteps: [3],
        path: [
          [114.56, 35.69],
          [114.21, 35.15],
          [114.08, 34.75],
        ],
      },
      {
        id: 'gd_p3_xuhuang_raid',
        factionId: 'caocao',
        commander: '徐晃·史涣',
        label: '迂回敌后截烧粮车',
        style: 'surprise',
        phaseSteps: [3],
        path: [
          [114.08, 34.75],
          [113.84, 35.02],
          [114.12, 35.18],
        ],
      },
      {
        id: 'gd_p4_caocao_wuchao',
        factionId: 'caocao',
        commander: '曹操亲军',
        label: '五千精骑夜袭焚乌巢',
        style: 'surprise',
        phaseSteps: [4],
        path: [
          [114.08, 34.75],
          [114.32, 34.98],
          [114.55, 35.24],
        ],
      },
      {
        id: 'gd_p4_yuanshao_flee',
        factionId: 'yuanshao',
        commander: '袁绍',
        label: '全军崩溃八百骑北遁',
        style: 'retreat',
        phaseSteps: [4],
        path: [
          [114.08, 34.75],
          [114.56, 35.69],
          [114.37, 36.28],
        ],
      },
    ],
    phases: [
      {
        step: 1,
        title: '白马解围 · 关羽万众斩颜良',
        dateText: '200年四月',
        description:
          '袁绍前锋大将颜良猛攻东郡白马，曹操采荀攸计佯装自延津渡河抄袁绍后路，引袁绍分兵西应，随即轻兵疾趋白马。关羽策马冲阵于万众之中刺杀颜良，解白马之围。',
        focusCoords: [114.68, 35.58],
      },
      {
        step: 2,
        title: '延津饵敌 · 再诛名将文丑',
        dateText: '200年五月',
        description:
          '曹军徙白马民沿河西撤至延津南阪，文丑与刘备率五六千骑追至。曹操故意纵弃辎重马匹诱敌争抢乱阵，以不满六百骑逆击大破之，阵斩文丑，连折袁军两员上将。',
        focusCoords: [114.21, 35.15],
      },
      {
        step: 3,
        title: '官渡对峙 · 霹雳车破高橹地道',
        dateText: '200年八至九月',
        description:
          '袁绍主力推进至官渡筑高橹射曹营、掘地道攻垒；曹操造发石车（霹雳车）击毁袁楼、挖长堑截断地道，并遣徐晃史涣截烧袁军运粮车数千乘，荀彧来书坚曹公决战之心。',
        focusCoords: [114.08, 34.75],
      },
      {
        step: 4,
        title: '夜袭乌巢 · 烈火焚粮定乾坤',
        dateText: '200年十月',
        description:
          '袁绍谋士许攸夜奔曹营，密告淳于琼护卫乌巢万乘粮车疏于戒备。曹操留曹洪荀攸守大营，亲率五千步骑人衔枚马缚口夜袭乌巢，火光映天斩淳于琼；张郃高览反戈降曹，袁绍仅率八百骑渡河北逃。',
        focusCoords: [114.55, 35.24],
      },
    ],
    keyLocationIds: ['yecheng', 'liyang', 'baimajin', 'yanjin', 'guandu', 'wuchao', 'xuchang', 'chenliu'],
  },

  // =========================================================================
  // 6. 207 曹操远征乌桓（白狼山之战）
  // =========================================================================
  {
    id: 'bailangshan_207',
    name: '曹操远征乌桓（白狼山之战）',
    startYear: 207,
    endYear: 207,
    peakYear: 207,
    theater: '幽州 · 卢龙塞 · 白狼山 · 柳城',
    centerCoords: [118.85, 40.55],
    zoomLevel: 2.5,
    attackers: ['caocao'],
    defenders: ['wuhuan', 'yuanshang'],
    commandersText: '曹操、郭嘉、田畴、张辽、曹纯、徐晃 vs 蹋顿单于、袁尚、袁熙、楼班',
    troopsText: '曹军轻骑精锐数万 vs 三郡乌桓及二袁联军数万骑',
    result: '张辽阵斩蹋顿单于，柳城归降，公孙康斩袁尚袁熙首级献曹，北方彻底统一',
    summary:
      '建安十二年（207年），袁尚、袁熙败投三郡乌桓单于蹋顿据柳城屡扰边塞。曹操力排众议采纳郭嘉“兵贵神速”遗策北征，因滨海道为夏雨泥淖阻断，遂纳隐士田畴向导伪退竖榜，自徐无山出久废之卢龙塞堑山堙谷五百里，于白狼山猝遇乌桓主力，张辽率虎豹骑先登斩蹋顿，“东临碣石”凯旋。',
    routes: [
      {
        id: 'bls_p1_canals_north',
        factionId: 'caocao',
        commander: '曹操',
        label: '凿渠通运北进无终',
        style: 'naval',
        phaseSteps: [1],
        path: [
          [114.37, 36.28],
          [115.97, 39.49],
          [116.35, 39.89],
          [118.12, 39.78],
        ],
      },
      {
        id: 'bls_p2_lulong_pass',
        factionId: 'caocao',
        commander: '曹操·田畴',
        label: '出卢龙塞五百里潜行',
        style: 'surprise',
        phaseSteps: [2],
        path: [
          [118.12, 39.78],
          [118.42, 40.48],
          [119.25, 40.92],
          [119.86, 41.05],
        ],
      },
      {
        id: 'bls_p3_zhangliao_charge',
        factionId: 'caocao',
        commander: '张辽·曹纯',
        label: '虎豹骑突击斩蹋顿',
        style: 'main',
        phaseSteps: [3],
        path: [
          [119.25, 40.92],
          [119.86, 41.05],
          [120.45, 41.55],
        ],
      },
      {
        id: 'bls_p3_tadun_meet',
        factionId: 'wuhuan',
        commander: '蹋顿·袁尚',
        label: '自柳城仓促逆战败溃',
        style: 'main',
        phaseSteps: [3],
        path: [
          [120.45, 41.55],
          [119.86, 41.05],
        ],
      },
      {
        id: 'bls_p4_yuanshang_liaodong',
        factionId: 'yuanshang',
        commander: '袁尚·袁熙',
        label: '败奔辽东遭诱杀献首',
        style: 'retreat',
        phaseSteps: [4],
        path: [
          [120.45, 41.55],
          [121.80, 41.42],
          [123.17, 41.27],
        ],
      },
    ],
    phases: [
      {
        step: 1,
        title: '凿渠北进 · 滨海受阻问计田畴',
        dateText: '207年五至六月',
        description:
          '曹操凿平虏渠、泉州渠通运至无终，适逢盛夏大雨，傍海低道积水不通、敌军扼守要隘。右北平名士田畴献计改走断绝二百年的卢龙古塞奇道。',
        focusCoords: [117.65, 39.85],
      },
      {
        step: 2,
        title: '堑山堙谷 · 千里神兵出塞外',
        dateText: '207年七月',
        description:
          '曹军于水路立木表伪装大军撤退麻痹乌桓，暗中由田畴引军攀徐无山出卢龙塞，烧毁辎重轻兵疾进，经白檀、平冈直逼柳城不足二百里。',
        focusCoords: [118.95, 40.65],
      },
      {
        step: 3,
        title: '白狼山决战 · 张辽麾旗斩蹋顿',
        dateText: '207年八月',
        description:
          '蹋顿与袁尚仓促合数万骑逆战于白狼山。曹操登高望见敌阵未整，立即授麾旗予张辽与曹纯虎豹骑仰攻突击，阵斩蹋顿单于，胡汉降者二十余万口。',
        focusCoords: [119.86, 41.05],
      },
      {
        step: 4,
        title: '坐收辽东 · 东临碣石赋沧海',
        dateText: '207年九月',
        description:
          '袁尚袁熙败奔辽东，曹操纳郭嘉生前遗计按兵不攻，公孙康果惧二袁夺国而伏兵斩二袁首级献曹，曹操还师途中登碣石山赋《观沧海》。',
        focusCoords: [121.85, 41.35],
      },
    ],
    keyLocationIds: ['yecheng', 'zhuoxian', 'jixian_you', 'youbeiping', 'liaoxi', 'bailangshan', 'liucheng', 'xiangping'],
  },

  // =========================================================================
  // 7. 208 赤壁之战
  // =========================================================================
  {
    id: 'chibi_208',
    name: '赤壁之战',
    startYear: 208,
    endYear: 208,
    peakYear: 208,
    theater: '荆州长江中游（当阳长坂 · 夏口 · 柴桑 · 赤壁乌林 · 华容道）',
    centerCoords: [113.55, 30.35],
    zoomLevel: 2.8,
    attackers: ['caocao'],
    defenders: ['sun', 'liubei'],
    commandersText: '曹操、曹仁、张辽、文聘、蔡瑁 vs 周瑜、程普、鲁肃、黄盖、刘备、诸葛亮、关羽、张飞、赵云',
    troopsText: '曹军约22至24万（号称八十万） vs 孙刘联军约5万（周瑜精兵3万、刘备刘琦2万）',
    result: '黄盖火烧乌林连环战船，孙刘联军水陆并进大破曹军，正式奠定魏蜀吴三国鼎立战略格局',
    summary:
      '建安十三年（208年）秋，曹操挥师南下不血刃收降荆州刘琮，虎豹骑一日一夜狂追三百里及刘备于当阳长坂。危急关头鲁肃赴当阳、诸葛亮使柴桑结成孙刘抗曹同盟。周瑜率三万水师溯江与曹军遇于赤壁，针对北方士卒水土不服、铁索连舟之弊，纳黄盖诈降火攻奇策，借冬日东南风焚尽乌林船营，曹操经华容道泥淖狼狈北还。',
    routes: [
      {
        id: 'cb_p1_caocao_changban',
        factionId: 'caocao',
        commander: '曹操·曹纯',
        label: '收襄阳急追当阳长坂',
        style: 'main',
        phaseSteps: [1],
        path: [
          [113.95, 34.02],
          [112.36, 32.52],
          [112.14, 32.01],
          [111.79, 30.82],
          [112.20, 30.35],
        ],
      },
      {
        id: 'cb_p1_liubei_xiakou',
        factionId: 'liubei',
        commander: '刘备·赵云',
        label: '长坂突围退会夏口',
        style: 'retreat',
        phaseSteps: [1],
        path: [
          [112.16, 32.09],
          [111.79, 30.82],
          [113.15, 30.65],
          [114.31, 30.55],
        ],
      },
      {
        id: 'cb_p2_zhouyu_fankou',
        factionId: 'sun',
        commander: '周瑜·鲁肃',
        label: '三万水师自柴桑会樊口',
        style: 'naval',
        phaseSteps: [2],
        path: [
          [115.98, 29.71],
          [115.05, 30.28],
          [114.31, 30.55],
        ],
      },
      {
        id: 'cb_p3_caocao_wulin',
        factionId: 'caocao',
        commander: '曹操水师',
        label: '自江陵顺江连舟驻乌林',
        style: 'naval',
        phaseSteps: [3],
        path: [
          [112.20, 30.35],
          [113.05, 29.96],
          [113.89, 29.88],
        ],
      },
      {
        id: 'cb_p3_allies_chibi',
        factionId: 'sun',
        commander: '周瑜·刘备',
        label: '孙刘联军逆江进抵赤壁',
        style: 'naval',
        phaseSteps: [3],
        path: [
          [114.31, 30.55],
          [113.89, 29.88],
        ],
      },
      {
        id: 'cb_p4_huanggai_fire',
        factionId: 'sun',
        commander: '黄盖·周瑜',
        label: '火烧乌林水陆追击江陵',
        style: 'surprise',
        phaseSteps: [4],
        path: [
          [113.89, 29.88],
          [112.95, 29.82],
          [112.20, 30.35],
        ],
      },
      {
        id: 'cb_p4_caocao_huarong',
        factionId: 'caocao',
        commander: '曹操败军',
        label: '焚余船踏泥走华容道',
        style: 'retreat',
        phaseSteps: [4],
        path: [
          [113.89, 29.88],
          [112.76, 30.08],
          [112.20, 30.35],
        ],
      },
    ],
    phases: [
      {
        step: 1,
        title: '长坂血战 · 赵云护主张飞据桥',
        dateText: '208年九月',
        description:
          '刘琮不告刘备而降曹，刘备携十余万军民南撤江陵，于当阳长坂遭曹纯五千虎豹骑追及。赵云单骑突入乱军救出甘夫人与幼主阿斗，张飞二十骑横矛当阳桥断后，刘备斜趋汉津与关羽水军、刘琦会于夏口。',
        focusCoords: [111.79, 30.82],
      },
      {
        step: 2,
        title: '柴桑定策 · 孙刘结盟共御强曹',
        dateText: '208年十月',
        description:
          '鲁肃往夏口迎诸葛亮同赴柴桑面见孙权。面对曹操八十万大军恐吓檄文与张昭等主降声浪，鲁肃、诸葛亮、周瑜精辟剖析曹军外强中干“四忌”，孙权拔刀砍案决意抗曹，授周瑜程普三万精兵逆江迎战。',
        focusCoords: [115.10, 30.15],
      },
      {
        step: 3,
        title: '赤壁初捷 · 隔江相持乌林连舟',
        dateText: '208年十一月',
        description:
          '两军前锋在赤壁遭遇，曹军新染疾疫、不习水战初战即败，退驻长河北岸乌林，将战船首尾铁环相连以减风浪颠簸，老将黄盖敏锐献上火攻之计并遣人送诈降书。',
        focusCoords: [113.89, 29.88],
      },
      {
        step: 4,
        title: '烈火张天 · 华容败走三分底定',
        dateText: '208年十二月',
        description:
          '隆冬东南风急，黄盖率十艘满载枯柴膏油蒙冲斗舰顺风直撞曹军水寨，火烈风猛延烧岸上大营，人马烧溺死者无数；曹操自焚余船，令赢兵负草填华容道泥淖艰难逃回江陵、留曹仁固守后北归。',
        focusCoords: [112.76, 30.08],
      },
    ],
    keyLocationIds: ['xiangyang', 'xinye', 'changbanpo', 'jiangling', 'xiakou', 'chaisang', 'chibi', 'huarongdao'],
  },

  // =========================================================================
  // 8. 211 潼关渭南之战
  // =========================================================================
  {
    id: 'tongguan_211',
    name: '潼关渭南之战',
    startYear: 211,
    endYear: 211,
    peakYear: 211,
    theater: '司隶关中门户（潼关 · 蒲坂津 · 渭南）',
    centerCoords: [110.15, 34.65],
    zoomLevel: 3.3,
    attackers: ['caocao'],
    defenders: ['mateng', 'hansui'],
    commandersText: '曹操、贾诩、徐晃、朱灵、许褚、曹仁 vs 马超、韩遂、庞德、杨秋、程银、侯选',
    troopsText: '曹军主力约6万 vs 关西十部联军约10万',
    result: '曹操声东击西自蒲坂渡河、筑冰城渡渭水，以贾诩离间计大破马超韩遂，平定关中',
    summary:
      '建安十六年（211年），曹操遣钟繇、夏侯渊假道关中讨张鲁，马超、韩遂等关西十部诸侯疑曹袭己，聚兵十万进据潼关。曹操亲率大军先于潼关正面吸引敌军，暗派徐晃、朱灵渡蒲坂津抢占河西，随后北渡黄河循西岸南下（许褚裸衣护曹公渡河），浇水结冰筑垒渭南，终用贾诩抹书离间计令马韩反目，一战荡平关中群雄。',
    routes: [
      {
        id: 'tg_p1_machao_gather',
        factionId: 'mateng',
        commander: '马超·韩遂',
        label: '关西十部十万扼潼关',
        style: 'main',
        phaseSteps: [1],
        path: [
          [108.88, 34.33],
          [109.65, 34.50],
          [110.25, 34.61],
        ],
      },
      {
        id: 'tg_p1_caocao_frontal',
        factionId: 'caocao',
        commander: '曹操',
        label: '出洛阳顿兵潼关牵制',
        style: 'main',
        phaseSteps: [1],
        path: [
          [112.62, 34.72],
          [111.06, 34.64],
          [110.25, 34.61],
        ],
      },
      {
        id: 'tg_p2_xuhuang_puban',
        factionId: 'caocao',
        commander: '徐晃·曹操',
        label: '北渡蒲坂津筑渭南冰城',
        style: 'surprise',
        phaseSteps: [2],
        path: [
          [110.25, 34.61],
          [110.28, 34.83],
          [109.82, 34.78],
          [109.72, 34.46],
        ],
      },
      {
        id: 'tg_p3_caocao_weinan',
        factionId: 'caocao',
        commander: '曹操·贾诩',
        label: '离间破敌长驱收长安',
        style: 'main',
        phaseSteps: [3],
        path: [
          [109.72, 34.46],
          [108.88, 34.33],
          [107.12, 35.58],
        ],
      },
      {
        id: 'tg_p3_machao_retreat',
        factionId: 'mateng',
        commander: '马超·韩遂',
        label: '渭南大溃西奔陇右',
        style: 'retreat',
        phaseSteps: [3],
        path: [
          [109.72, 34.46],
          [108.88, 34.33],
          [107.36, 34.36],
          [105.33, 34.75],
        ],
      },
    ],
    phases: [
      {
        step: 1,
        title: '十部联兵 · 屯守潼关天险',
        dateText: '211年三至七月',
        description:
          '马超、韩遂、杨秋、李堪、成宜等十部合十万大军进守潼关。曹操故意按兵潼关前不战，暗派徐晃、朱灵四千精兵北上蒲坂津渡河立营，抢在梁兴之前夺占河西桥头堡。',
        focusCoords: [110.25, 34.61],
      },
      {
        step: 2,
        title: '北渡黄河 · 许褚护主筑冰城',
        dateText: '211年八月',
        description:
          '曹军主力自潼关北渡，曹操与许褚百余虎士断后。马超万余骑突至箭如雨下，许褚左手举马鞍蔽曹操、右手控船渡河；曹军旋即架浮桥夜渡渭水，天寒泼水灌沙一夜冻成坚固冰城。',
        focusCoords: [110.05, 34.72],
      },
      {
        step: 3,
        title: '抹书离间 · 渭南决战平关中',
        dateText: '211年九月',
        description:
          '马超韩遂求割地议和，贾诩献离间计：曹操单骑与韩遂交马欢谈，复致涂改涂抹之书信予韩遂，令马超深疑韩遂通曹。两部互猜之际曹军发动总攻，斩成宜李堪，收复长安及三辅全境。',
        focusCoords: [109.35, 34.42],
      },
    ],
    keyLocationIds: ['luoyang', 'hedong', 'pubanjin', 'tongguan', 'changan', 'fengyi', 'anding', 'jixian'],
  },

  // =========================================================================
  // 9. 211-214 刘备入川平定益州
  // =========================================================================
  {
    id: 'liubei_yizhou_211',
    name: '刘备入川平定益州',
    startYear: 211,
    endYear: 214,
    peakYear: 214,
    theater: '巴蜀全境（葭萌 · 涪城 · 雒城 · 巴郡 · 成都）',
    centerCoords: [105.65, 30.85],
    zoomLevel: 2.7,
    attackers: ['liubei'],
    defenders: ['liuzhang'],
    commandersText: '刘备、庞统、法正、黄忠、魏延、诸葛亮、张飞、赵云、马超 vs 刘璋、张任、冷苞、严颜、刘璝',
    troopsText: '刘备入蜀本部及荆州增援约5至6万 vs 刘璋益州军约7万',
    result: '庞统殒命雒城，诸葛亮张飞赵云溯江分定郡县会师成都，刘璋开城出降，刘备遂跨有荆益',
    summary:
      '建安十六年（211年），益州牧刘璋听张松、法正之谋迎刘备入蜀北讨张鲁，刘备进驻葭萌厚树恩德。次年双方决裂，刘备采庞统中计斩杨怀高沛夺涪城南下，遭益州名将张任顽强阻击于雒城近一年、军师庞统中流矢殉国。诸葛亮与张飞、赵云自荆州溯江入蜀义释严颜，两路大军并进马超来归，214年夏合围成都迫降刘璋，隆中对蓝图终成现实。',
    routes: [
      {
        id: 'yz_p1_enter_shu',
        factionId: 'liubei',
        commander: '刘备·庞统',
        label: '应邀入川北驻葭萌关',
        style: 'naval',
        phaseSteps: [1],
        path: [
          [112.20, 30.35],
          [109.53, 31.04],
          [106.58, 29.56],
          [105.16, 31.64],
          [105.71, 32.33],
        ],
      },
      {
        id: 'yz_p2_luocheng',
        factionId: 'liubei',
        commander: '刘备·黄忠',
        label: '夺涪城绵竹强攻雒城',
        style: 'main',
        phaseSteps: [2],
        path: [
          [105.71, 32.33],
          [105.16, 31.64],
          [104.20, 31.32],
          [104.28, 30.99],
        ],
      },
      {
        id: 'yz_p3_zhuge_zhangfei',
        factionId: 'liubei',
        commander: '诸葛亮·张飞',
        label: '溯江克江州义释严颜',
        style: 'naval',
        phaseSteps: [3],
        path: [
          [109.53, 31.04],
          [106.58, 29.56],
          [105.97, 31.58],
        ],
      },
      {
        id: 'yz_p3_zhaoyun_south',
        factionId: 'liubei',
        commander: '赵云',
        label: '自外水定江阳取犍为',
        style: 'surprise',
        phaseSteps: [3],
        path: [
          [106.58, 29.56],
          [105.43, 28.89],
          [103.87, 30.20],
        ],
      },
      {
        id: 'yz_p4_encircle_chengdu',
        factionId: 'liubei',
        commander: '刘备·诸葛亮',
        label: '破雒城南北合围成都',
        style: 'main',
        phaseSteps: [4],
        path: [
          [104.28, 30.99],
          [104.06, 30.66],
          [103.87, 30.20],
        ],
      },
      {
        id: 'yz_p4_machao_join',
        factionId: 'liubei',
        commander: '马超',
        label: '自汉中来归震慑成都',
        style: 'surprise',
        phaseSteps: [4],
        path: [
          [106.56, 33.15],
          [104.20, 31.32],
          [104.06, 30.66],
        ],
      },
    ],
    phases: [
      {
        step: 1,
        title: '涪城会盟 · 驻兵葭萌收人心',
        dateText: '211年冬至212年秋',
        description:
          '刘备率庞统、黄忠、魏延自江陵溯江至涪城与刘璋欢会百余日，北驻葭萌关不攻张鲁而广施恩信。212年底张松内应事泄被杀，刘备斩白水关守将杨怀、高沛，反戈夺占涪城。',
        focusCoords: [105.71, 32.33],
      },
      {
        step: 2,
        title: '雒城苦战 · 凤雏庞统陨落',
        dateText: '213年春至214年春',
        description:
          '刘璋遣张任、刘璝、冷苞拒守绵竹与雒城。黄忠魏延击退雁桥之敌、擒杀宁死不屈的张任；刘璋子刘循坚守雒城达一年之久，攻城战中军师中郎将庞统不幸中流矢阵亡。',
        focusCoords: [104.28, 30.99],
      },
      {
        step: 3,
        title: '义释严颜 · 荆州诸将分略巴蜀',
        dateText: '213至214年春',
        description:
          '留镇荆州的诸葛亮率张飞、赵云溯长江西援，张飞于江州生擒并义释老将严颜，一路借严颜之望顺取巴东巴西；赵云自外水定江阳犍为，两路清扫蜀郡外围。',
        focusCoords: [106.58, 29.56],
      },
      {
        step: 4,
        title: '马超来归 · 成都开城定天府',
        dateText: '214年五月',
        description:
          '刘备拔雒城与诸葛亮张飞合围成都，恰逢马超自汉中请降屯兵城北，成都城中震怖。刘璋不忍蜀中百姓再罹刀兵，尽管尚有精兵三万、谷帛支一年，仍毅然开城出降，刘备领益州牧。',
        focusCoords: [104.06, 30.66],
      },
    ],
    keyLocationIds: ['jiangling', 'yong_an', 'jiangzhou', 'langzhong', 'jiamengguan', 'zitong', 'luocheng', 'mianzhu', 'chengdu', 'jianwei'],
  },

  // =========================================================================
  // 10. 217-219 汉中争夺与定军山之战
  // =========================================================================
  {
    id: 'hanzhong_217',
    name: '汉中争夺与定军山之战',
    startYear: 217,
    endYear: 219,
    peakYear: 219,
    theater: '秦巴咽喉（阳平关 · 定军山 · 汉水 · 上庸）',
    centerCoords: [106.95, 33.05],
    zoomLevel: 3.1,
    attackers: ['liubei'],
    defenders: ['caocao'],
    commandersText: '刘备、法正、黄忠、赵云、张飞、马超、魏延 vs 曹操、夏侯渊、张郃、徐晃、郭淮、曹洪',
    troopsText: '刘备蜀军主力约7至8万 vs 夏侯渊及曹操亲征大军约10万',
    result: '黄忠定军山阵斩曹军西线主帅夏侯渊，赵云汉水空营退曹，曹操被迫撤出汉中，刘备进位汉中王',
    summary:
      '建安二十二年（217年），法正力劝刘备趁曹操立足汉中未稳大举北争蜀之门户。两军在阳平关、马鸣阁道拉锯经年；219年正月刘备南渡沔水占定军山高地，法正授计老将黄忠居高临下突袭斩杀征西将军夏侯渊！三月曹操亲统大军出斜谷争汉中，刘备敛众拒险不战、黄忠赵云劫烧北山曹粮，五月曹操叹汉中为“鸡肋”引军北撤，刘备遂全据汉中与上庸三郡。',
    routes: [
      {
        id: 'hz_p1_yangping',
        factionId: 'liubei',
        commander: '刘备·法正',
        label: '出葭萌进屯阳平关',
        style: 'main',
        phaseSteps: [1],
        path: [
          [104.06, 30.66],
          [105.16, 31.64],
          [105.71, 32.33],
          [106.56, 33.15],
        ],
      },
      {
        id: 'hz_p1_wudu_feint',
        factionId: 'liubei',
        commander: '张飞·马超',
        label: '分兵下辨牵制西翼',
        style: 'surprise',
        phaseSteps: [1],
        path: [
          [105.71, 32.33],
          [105.68, 33.74],
        ],
      },
      {
        id: 'hz_p2_dingjunshan',
        factionId: 'liubei',
        commander: '黄忠·法正',
        label: '夺定军山俯冲斩夏侯渊',
        style: 'surprise',
        phaseSteps: [2],
        path: [
          [106.56, 33.15],
          [106.67, 33.10],
          [107.02, 33.07],
        ],
      },
      {
        id: 'hz_p3_caocao_xiegu',
        factionId: 'caocao',
        commander: '曹操',
        label: '出褒斜道争汉中受阻',
        style: 'main',
        phaseSteps: [3],
        path: [
          [108.88, 34.33],
          [107.64, 34.21],
          [107.02, 33.07],
        ],
      },
      {
        id: 'hz_p3_caocao_retreat',
        factionId: 'caocao',
        commander: '曹操大军',
        label: '粮尽叹鸡肋拔营北撤',
        style: 'retreat',
        phaseSteps: [3],
        path: [
          [107.02, 33.07],
          [107.01, 34.26],
          [108.88, 34.33],
        ],
      },
      {
        id: 'hz_p4_shangyong',
        factionId: 'liubei',
        commander: '孟达·刘封',
        label: '顺汉水东取上庸房陵',
        style: 'main',
        phaseSteps: [4],
        path: [
          [107.02, 33.07],
          [110.31, 32.22],
          [110.74, 32.06],
        ],
      },
    ],
    phases: [
      {
        step: 1,
        title: '进兵阳平 · 断马鸣阁道',
        dateText: '217年冬至218年秋',
        description:
          '刘备纳法正策进驻阳平关与夏侯渊、张郃对峙；张飞马超进军武都，陈式攻马鸣阁道被徐晃击退，刘备急调诸葛亮自成都发精兵增援前线。',
        focusCoords: [106.56, 33.15],
      },
      {
        step: 2,
        title: '定军山雷霆 · 黄忠斩夏侯渊',
        dateText: '219年正月',
        description:
          '刘备率精锐自阳平南渡沔水抢占定军山势，夜间烧夏侯渊外围鹿角。夏侯渊分张郃守东围而亲率轻兵修补南围鹿角，法正见白旗举示意时机成熟，黄忠金鼓震天居高驰下，一举斩杀夏侯渊与益州刺史赵颙！',
        focusCoords: [106.67, 33.10],
      },
      {
        step: 3,
        title: '汉水空营 · 曹操叹鸡肋退兵',
        dateText: '219年三至五月',
        description:
          '曹操自长安逾褒斜道亲救汉中，刘备凭山险敛兵不出。黄忠劫曹军北山粮草被围，赵云单骑突阵救回黄忠并偃旗息鼓大开营门惊退曹追兵；五月曹军粮尽士亡，曹操传令口号“鸡肋”拔营退回长安。',
        focusCoords: [107.02, 33.07],
      },
      {
        step: 4,
        title: '东定上庸 · 沔阳设坛称汉中王',
        dateText: '219年六至七月',
        description:
          '孟达、刘封顺汉水东下攻破房陵、迫降上庸申耽；七月刘备于沔阳筑坛自称汉中王，拜关羽前将军、张飞右将军、马超左将军、黄忠后将军、魏延镇远将军镇汉中，声势达于极盛。',
        focusCoords: [109.35, 32.45],
      },
    ],
    keyLocationIds: ['chengdu', 'zitong', 'jiamengguan', 'yangpingguan', 'dingjunshan', 'hanzhong', 'shangyong', 'fangling', 'sanguan', 'chencang'],
  },

  // =========================================================================
  // 11. 219 襄樊之战与吕蒙白衣渡江
  // =========================================================================
  {
    id: 'xiangfan_219',
    name: '襄樊之战与吕蒙白衣渡江',
    startYear: 219,
    endYear: 219,
    peakYear: 219,
    theater: '荆州全境（襄阳 · 樊城 · 陆口 · 江陵 · 麦城）',
    centerCoords: [112.55, 31.15],
    zoomLevel: 2.8,
    attackers: ['liubei', 'sun'],
    defenders: ['caocao'],
    commandersText: '关羽、关平 vs 曹仁、满宠、庞德、于禁、徐晃 ｜ 吕蒙、陆逊、朱然（东吴背刺袭荆州）',
    troopsText: '关羽荆州军约3万 vs 曹魏襄樊及援军约8万 ＋ 吕蒙东吴奇袭军约5万',
    result: '关羽水淹七军擒于禁斩庞德威震华夏，旋遭徐晃正面反击与吕蒙白衣渡江偷袭江陵，败走麦城遇害，刘备痛失荆州',
    summary:
      '建安二十四年（219年）秋，前将军关羽留糜芳守江陵、士仁屯公安，亲率荆州主力北伐曹仁据守之樊城与吕常之襄阳。八月汉水暴溢，关羽乘大船水淹于禁七军三万众、斩庞德，许都以南梁郏陆浑群盗遥受关羽印号，曹操一度议迁都避其锋芒。司马懿蒋济献策联孙权袭关羽之后：徐晃正面破偃城解樊围，吕蒙称病麻痹关羽、令士卒白衣摇橹昼夜兼行夺取烽火台，不血刃袭占公安江陵，关羽腹背受敌退走麦城殉国。',
    routes: [
      {
        id: 'xf_p1_guanyu_north',
        factionId: 'liubei',
        commander: '关羽',
        label: '北围襄樊水淹七军',
        style: 'main',
        phaseSteps: [1],
        path: [
          [112.20, 30.35],
          [111.96, 30.67],
          [112.14, 32.01],
          [112.16, 32.09],
        ],
      },
      {
        id: 'xf_p1_yujin_aid',
        factionId: 'caocao',
        commander: '于禁·庞德',
        label: '七军驰援樊北遭水淹',
        style: 'main',
        phaseSteps: [1],
        path: [
          [112.53, 33.00],
          [112.36, 32.52],
          [112.16, 32.09],
        ],
      },
      {
        id: 'xf_p2_luxun_lukou',
        factionId: 'sun',
        commander: '陆逊·吕蒙',
        label: '屯驻陆口卑辞麻痹关羽',
        style: 'naval',
        phaseSteps: [2],
        path: [
          [115.98, 29.71],
          [114.31, 30.55],
          [113.55, 29.95],
        ],
      },
      {
        id: 'xf_p3_xuhuang_relief',
        factionId: 'caocao',
        commander: '徐晃',
        label: '猛攻四冢长驱解樊围',
        style: 'main',
        phaseSteps: [3],
        path: [
          [112.62, 34.72],
          [112.53, 33.00],
          [112.16, 32.09],
        ],
      },
      {
        id: 'xf_p3_lvmeng_raid',
        factionId: 'sun',
        commander: '吕蒙',
        label: '白衣渡江奇袭公安江陵',
        style: 'surprise',
        phaseSteps: [3],
        path: [
          [114.31, 30.55],
          [113.20, 29.95],
          [112.18, 30.06],
          [112.20, 30.35],
        ],
      },
      {
        id: 'xf_p4_guanyu_maicheng',
        factionId: 'liubei',
        commander: '关羽',
        label: '回师受阻败走麦城',
        style: 'retreat',
        phaseSteps: [4],
        path: [
          [112.16, 32.09],
          [112.05, 31.32],
          [111.96, 30.67],
        ],
      },
    ],
    phases: [
      {
        step: 1,
        title: '水淹七军 · 擒于禁斩庞德威震华夏',
        dateText: '219年七至八月',
        description:
          '关羽围曹仁于樊城，曹操遣左将军于禁督七军三万驰援驻樊北罾口川。八月霖雨十余日汉水暴涨平地数丈，关羽乘大船猛攻，于禁穷迫乞降、立义将军庞德死战不屈被斩，许都震恐。',
        focusCoords: [112.16, 32.09],
      },
      {
        step: 2,
        title: '骄麻后方 · 吕蒙称病陆逊卑辞',
        dateText: '219年九至十月',
        description:
          '吕蒙洞悉关羽留重兵防吴之戒心，故意称疾还建业，荐未知名之青年陆逊代镇陆口。陆逊写信极尽谦卑推崇关羽，关羽果然大意，陆续抽调江陵守军赴樊城助战。',
        focusCoords: [114.31, 30.55],
      },
      {
        step: 3,
        title: '徐晃破围 · 白衣渡江釜底抽薪',
        dateText: '219年十至十一月',
        description:
          '徐晃率新募兵声东击西猛攻四冢连破关羽十重鹿角解樊城之围；同时吕蒙精兵伏于大船舱中令摇橹者着白衣扮作商贾，昼夜溯江尽缚沿江斥候，迫降士仁、糜芳，厚待荆州将士家属瓦解关军斗志。',
        focusCoords: [112.20, 30.35],
      },
      {
        step: 4,
        title: '败走麦城 · 武圣折戟三国生变',
        dateText: '219年十二月',
        description:
          '关羽南回探知江陵已失、将士思念城中家小纷纷溃散，上庸刘封孟达又拒不发兵相救。关羽率数百骑退保麦城，突围西走临沮璋乡时遭潘璋部将马忠截获，与子关平同日凛然就义，孙刘联盟彻底破裂。',
        focusCoords: [111.96, 30.67],
      },
    ],
    keyLocationIds: ['jiangling', 'gong_an', 'xiangyang', 'fancheng', 'wancheng', 'maicheng', 'xiakou', 'chaisang'],
  },

  // =========================================================================
  // 12. 221-222 夷陵（猇亭）之战
  // =========================================================================
  {
    id: 'yiling_221',
    name: '夷陵（猇亭）之战',
    startYear: 221,
    endYear: 222,
    peakYear: 222,
    theater: '三峡 · 巴东永安 · 夷陵猇亭',
    centerCoords: [110.85, 30.75],
    zoomLevel: 3.1,
    attackers: ['shu'],
    defenders: ['sun'],
    commandersText: '刘备、冯习、张南、傅肜、黄权、马良、沙摩柯 vs 陆逊、朱然、潘璋、韩当、徐盛、孙桓',
    troopsText: '蜀汉东征军约4至5万（联五溪蛮） vs 东吴陆逊防御军约5万',
    result: '陆逊战略后撤诱敌深入，酷暑火烧蜀军七百里连营，刘备惨败退守白帝城永安宫',
    summary:
      '章武元年（221年），昭烈帝刘备不顾赵云、秦宓谏阻，倾蜀汉精锐出三峡伐吴为关羽复仇、夺回荆州（出兵前夕张飞于阆中遇刺）。孙权拜青年儒将陆逊为大都督统五万兵御蜀。陆逊避蜀军初出之锐气，主动放弃峡口险要后撤至夷陵猇亭平原边缘坚守半年，待222年盛夏蜀军疲惫移营树林避暑之际，顺风纵火连破四十余营，蜀汉立国精锐与青年才俊损折殆尽。',
    routes: [
      {
        id: 'yl_p1_liubei_gorges',
        factionId: 'shu',
        commander: '刘备·冯习',
        label: '出白帝破巫峡进逼猇亭',
        style: 'main',
        phaseSteps: [1],
        path: [
          [104.06, 30.66],
          [106.58, 29.56],
          [109.53, 31.04],
          [111.35, 30.62],
        ],
      },
      {
        id: 'yl_p1_shamoke_join',
        factionId: 'shu',
        commander: '马良·沙摩柯',
        label: '联武陵五溪蛮北上助战',
        style: 'surprise',
        phaseSteps: [1],
        path: [
          [111.69, 29.03],
          [111.48, 29.92],
          [111.35, 30.62],
        ],
      },
      {
        id: 'yl_p2_luxun_hold',
        factionId: 'sun',
        commander: '陆逊·朱然',
        label: '战略后撤坚壁扼守夷道',
        style: 'main',
        phaseSteps: [2],
        path: [
          [112.20, 30.35],
          [111.75, 30.42],
          [111.35, 30.62],
        ],
      },
      {
        id: 'yl_p3_luxun_fire',
        factionId: 'sun',
        commander: '陆逊·潘璋',
        label: '顺风火攻连破四十余营',
        style: 'surprise',
        phaseSteps: [3],
        path: [
          [111.75, 30.42],
          [111.35, 30.62],
          [110.42, 30.98],
        ],
      },
      {
        id: 'yl_p3_liubei_baidi',
        factionId: 'shu',
        commander: '刘备',
        label: '马鞍山突围夜奔白帝城',
        style: 'retreat',
        phaseSteps: [3],
        path: [
          [111.35, 30.62],
          [110.42, 30.98],
          [109.53, 31.04],
        ],
      },
    ],
    phases: [
      {
        step: 1,
        title: '夺占巫峡 · 连营数百里逼猇亭',
        dateText: '221年七月至222年二月',
        description:
          '蜀军冯习、吴班击破吴军李异于巫县，进军秭归并招纳武陵五溪蛮。222年春刘备亲率主力自秭归进抵夷陵猇亭，围孙桓于夷道，自巫峡至夷陵立数十屯互为联络，黄权督江北防魏。',
        focusCoords: [110.65, 30.85],
      },
      {
        step: 2,
        title: '陆逊忍辱 · 坚壁相持待盛夏',
        dateText: '222年三至五月',
        description:
          '吴军老将纷纷请战救孙桓，陆逊严令不许轻出，识破吴班平地诱敌之诈。两军对峙半年，蜀军水军舍船就陆、补给线绵延山谷七百里，士气渐衰而移营深林浓荫处避暑。',
        focusCoords: [111.35, 30.62],
      },
      {
        step: 3,
        title: '火烧连营 · 猇亭大溃白帝托孤',
        dateText: '222年闰六月',
        description:
          '陆逊先攻一营试探虚实，随即令士卒各持茅草一把顺风火攻，连破蜀军四十余营，斩张南、冯习、沙摩柯，马良遇难、傅肜断后战死，江北黄权退路断绝无奈降魏。刘备仅以身免退入永安白帝城，次年春托孤诸葛亮而崩。',
        focusCoords: [109.53, 31.04],
      },
    ],
    keyLocationIds: ['chengdu', 'jiangzhou', 'yong_an', 'yiling', 'jiangling', 'gong_an', 'wuling'],
  },

  // =========================================================================
  // 13. 225 诸葛亮南征（七擒孟获）
  // =========================================================================
  {
    id: 'nanzhong_225',
    name: '诸葛亮南征（七擒孟获）',
    startYear: 225,
    endYear: 225,
    peakYear: 225,
    theater: '益州南中四郡（越嶲 · 泸水 · 建宁 · 牂牁 · 永昌）',
    centerCoords: [103.85, 27.45],
    zoomLevel: 2.6,
    attackers: ['shu'],
    defenders: ['menghuo'],
    commandersText: '诸葛亮、李恢、马忠、王平、张嶷 vs 孟获、雍闿、高定、朱褒',
    troopsText: '蜀汉三路南征军约4万 vs 南中叛军及夷兵数万',
    result: '诸葛亮采马谡“攻心为上”方略七擒七纵孟获，不留兵不运粮而南中平定，充实蜀汉北伐后方',
    summary:
      '建兴元年（223年）刘备崩后，建宁雍闿、越嶲高定、牂牁朱褒与南中夷帅孟获煽动叛乱（唯永昌吕凯闭境拒守）。诸葛亮先务农殖谷、与吴通好，至建兴三年（225年）春亲率大军分三路南征，采参军马谡“攻心为上，攻城为下；心战为上，兵战为下”之策，五月渡泸深入不毛，对夷汉皆服之首领孟获七擒七纵直至其心悦诚服：“公，天威也，南人不复反矣！”',
    routes: [
      {
        id: 'nz_p1_zhuge_yuexi',
        factionId: 'shu',
        commander: '诸葛亮',
        label: '西路自安上进军越嶲',
        style: 'main',
        phaseSteps: [1],
        path: [
          [104.06, 30.66],
          [103.87, 30.20],
          [102.26, 27.88],
        ],
      },
      {
        id: 'nz_p1_mazhong_lihui',
        factionId: 'shu',
        commander: '马忠·李恢',
        label: '东中两路分讨牂牁朱提',
        style: 'surprise',
        phaseSteps: [1],
        path: [
          [103.87, 30.20],
          [103.72, 27.34],
          [107.50, 27.03],
        ],
      },
      {
        id: 'nz_p2_cross_lushui',
        factionId: 'shu',
        commander: '诸葛亮主力',
        label: '五月冒暑南渡泸水',
        style: 'main',
        phaseSteps: [2],
        path: [
          [102.26, 27.88],
          [101.88, 26.55],
          [102.85, 25.95],
        ],
      },
      {
        id: 'nz_p3_seven_captures',
        factionId: 'shu',
        commander: '诸葛亮·李恢',
        label: '会师建宁七擒服孟获',
        style: 'main',
        phaseSteps: [3],
        path: [
          [102.85, 25.95],
          [103.79, 25.50],
          [99.16, 25.12],
        ],
      },
    ],
    phases: [
      {
        step: 1,
        title: '三路并进 · 攻心为上定方略',
        dateText: '225年三月',
        description:
          '诸葛亮送行之际问计马谡，确立“服其心以安后方”大政。大军兵分三路：马忠东讨牂牁朱褒、李恢中趋建宁牵制，诸葛亮亲率主力自水路入越嶲先击高定。',
        focusCoords: [103.55, 28.65],
      },
      {
        step: 2,
        title: '离间斩雍闿 · 五月渡泸深入不毛',
        dateText: '225年五月',
        description:
          '高定部曲杀傲慢之雍闿，诸葛亮乘势斩高定。孟获收拢雍闿余众继续抗蜀，诸葛亮冒酷暑瘴疠五月渡泸水深入滇池建宁腹地。',
        focusCoords: [101.88, 26.55],
      },
      {
        step: 3,
        title: '七擒七纵 · 南人不复反矣',
        dateText: '225年秋',
        description:
          '诸葛亮生擒孟获后引其观蜀军营阵，孟获不服则纵使再战，如此七擒七纵，孟获涕泣稽首誓不再反。诸葛亮即以当地渠帅治南中，移南中劲卒万人号“无当飞军”，收耕牛战马金银充实军国。',
        focusCoords: [103.79, 25.50],
      },
    ],
    keyLocationIds: ['chengdu', 'jianwei', 'yuexi', 'lushui', 'zhuti', 'zangke', 'jianning', 'yongchang'],
  },

  // =========================================================================
  // 14. 228-234 诸葛亮五次北伐中原
  // =========================================================================
  {
    id: 'zhuge_beifa_228',
    name: '诸葛亮五次北伐中原',
    startYear: 228,
    endYear: 234,
    peakYear: 228,
    theater: '汉中 · 陇右祁山 · 街亭 · 陈仓 · 五丈原',
    centerCoords: [106.55, 34.05],
    zoomLevel: 2.9,
    attackers: ['shu'],
    defenders: ['wei'],
    commandersText: '诸葛亮、赵云、魏延、姜维、王平、马谡、陈式 vs 曹真、司马懿、张郃、郭淮、郝昭、费曜',
    troopsText: '蜀汉每次出征约6至10万 vs 曹魏关陇主力约12至20万',
    result: '攻取武都阴平二郡，卤城破司马懿、木门道射杀张郃，终因粮运险远与诸葛亮病逝五丈原而功败垂成',
    summary:
      '建兴五年（227年）诸葛亮呈《出师表》进驻汉中，自228年至234年六年间五度出师北伐曹魏：一伐祁山震动关中（天水、南安、安定三郡叛魏应蜀，得少年姜维，惜马谡违命失街亭）；二伐攻陈仓受阻于郝昭；三伐攻克武都、阴平二郡；四伐以木牛运粮卤城大败司马懿、木门道伏射名将张郃；五伐出斜谷屯田五丈原百余日，秋风星陨，演“死诸葛走生仲达”之千古绝唱。',
    routes: [
      {
        id: 'bf_p1_first_qishan',
        factionId: 'shu',
        commander: '诸葛亮',
        label: '一出祁山收服陇右三郡',
        style: 'main',
        phaseSteps: [1],
        path: [
          [107.02, 33.07],
          [106.56, 33.15],
          [105.28, 34.26],
          [105.33, 34.75],
          [105.92, 35.03],
        ],
      },
      {
        id: 'bf_p1_zhanghe_jieting',
        factionId: 'wei',
        commander: '张郃',
        label: '驰援陇右绝水道破街亭',
        style: 'surprise',
        phaseSteps: [1],
        path: [
          [108.88, 34.33],
          [107.36, 34.36],
          [105.92, 35.03],
        ],
      },
      {
        id: 'bf_p2_chencang',
        factionId: 'shu',
        commander: '诸葛亮',
        label: '二伐出散关急攻陈仓',
        style: 'main',
        phaseSteps: [2],
        path: [
          [107.02, 33.07],
          [107.01, 34.26],
          [107.36, 34.36],
        ],
      },
      {
        id: 'bf_p2_wudu_yinping',
        factionId: 'shu',
        commander: '陈式·诸葛亮',
        label: '三伐攻克阴平武都二郡',
        style: 'surprise',
        phaseSteps: [2],
        path: [
          [106.56, 33.15],
          [104.68, 32.95],
          [105.68, 33.74],
        ],
      },
      {
        id: 'bf_p3_lucheng_mumen',
        factionId: 'shu',
        commander: '诸葛亮·魏延',
        label: '卤城破敌木门道射张郃',
        style: 'surprise',
        phaseSteps: [3],
        path: [
          [107.02, 33.07],
          [105.68, 33.74],
          [105.28, 34.26],
          [105.55, 34.48],
        ],
      },
      {
        id: 'bf_p4_wuzhangyuan',
        factionId: 'shu',
        commander: '诸葛亮',
        label: '五伐出斜谷屯田五丈原',
        style: 'main',
        phaseSteps: [4],
        path: [
          [107.02, 33.07],
          [107.35, 33.72],
          [107.64, 34.21],
        ],
      },
      {
        id: 'bf_p4_simayi_hold',
        factionId: 'wei',
        commander: '司马懿',
        label: '背水筑垒坚壁拒守渭南',
        style: 'main',
        phaseSteps: [4],
        path: [
          [108.88, 34.33],
          [107.64, 34.21],
        ],
      },
    ],
    phases: [
      {
        step: 1,
        title: '一出祁山 · 三郡响应失街亭',
        dateText: '228年春',
        description:
          '赵云邓芝箕谷疑兵牵制曹真，诸葛亮亲率主力突现祁山，南安、天水、安定三郡叛魏响应，关中大震。惜前锋马谡违背节度舍水上山，被魏名将张郃绝汲水大破于街亭，诸葛亮挥泪斩马谡、拔西县千余家还汉中。',
        focusCoords: [105.92, 35.03],
      },
      {
        step: 2,
        title: '再攻陈仓 · 收复武都阴平二郡',
        dateText: '228年冬至229年春',
        description:
          '228年冬诸葛亮乘东吴石亭大捷之机出散关围陈仓，守将郝昭以千余人死守二十余日不下；229年春遣陈式攻取武都、阴平二郡并击退郭淮，打通北出陇右走廊。',
        focusCoords: [105.68, 33.74],
      },
      {
        step: 3,
        title: '卤城破敌 · 木门道伏弩射张郃',
        dateText: '231年春至夏',
        description:
          '四出祁山始用木牛运粮，魏延高翔吴班大破司马懿主力斩首三千级；六月因李严粮运不继退军，司马懿强令张郃追击，蜀军于木门道高处万弩齐发射杀曹魏宿将张郃。',
        focusCoords: [105.28, 34.26],
      },
      {
        step: 4,
        title: '秋风五丈原 · 鞠躬尽瘁星陨渭滨',
        dateText: '234年二至八月',
        description:
          '诸葛亮率十万大军由斜谷出武功五丈原，分兵屯田与司马懿隔渭水相持百余日，遗司马懿巾帼妇人之饰激战不出。八月诸葛亮积劳病逝军中，杨仪姜维整军徐退，司马懿来追见旗鼓返击骇退，时谚“死诸葛走生仲达”。',
        focusCoords: [107.64, 34.21],
      },
    ],
    keyLocationIds: ['hanzhong', 'yangpingguan', 'qishan', 'jieting', 'jixian', 'wudu', 'yinping', 'sanguan', 'chencang', 'wuzhangyuan', 'changan'],
  },

  // =========================================================================
  // 15. 252-258 东兴大捷与淮南寿春三叛
  // =========================================================================
  {
    id: 'huainan_dongxing_252',
    name: '东兴大捷与淮南寿春三叛',
    startYear: 252,
    endYear: 258,
    peakYear: 257,
    theater: '江淮战区（东兴堤 · 合肥新城 · 寿春）',
    centerCoords: [117.25, 32.15],
    zoomLevel: 3.1,
    attackers: ['wei'],
    defenders: ['wu', 'huainan_rebel'],
    commandersText: '司马师、司马昭、胡遵、诸葛诞（叛前/叛后）、石苞、王基 vs 诸葛恪、丁奉、毌丘俭、文钦、文鸯、全怿',
    troopsText: '曹魏征淮南大军高达26万 vs 寿春守军14万及东吴援军3万',
    result: '东吴丁奉雪中奋短兵获东兴大捷；随后司马师、司马昭相继扑灭毌丘俭与诸葛诞淮南大起兵，彻底巩固司马氏代魏权柄',
    summary:
      '高平陵事变后，江淮成为魏吴交兵与曹魏内部反司马氏斗争的风暴眼。252年冬诸葛恪修筑东兴大堤，魏将胡遵诸葛诞七万攻东兴，老将丁奉雪中卸甲持短兵突袭大破魏军。此后255年毌丘俭、文钦于寿春讨司马师（文鸯单骑七进七出惊裂司马师目瘤），257至258年征东大将军诸葛诞联吴死守寿春抗司马昭二十六万大军，淮南三叛平息标志着曹魏地方实力派彻底归服司马氏。',
    routes: [
      {
        id: 'hn_p1_dingfeng_dongxing',
        factionId: 'wu',
        commander: '丁奉·诸葛恪',
        label: '冒雪舟进短兵破东兴营',
        style: 'naval',
        phaseSteps: [1],
        path: [
          [118.79, 32.04],
          [118.46, 31.66],
          [117.83, 31.68],
        ],
      },
      {
        id: 'hn_p1_huzun_south',
        factionId: 'wei',
        commander: '胡遵',
        label: '七万魏军南攻东兴受挫',
        style: 'main',
        phaseSteps: [1],
        path: [
          [116.78, 32.58],
          [117.25, 31.87],
          [117.83, 31.68],
        ],
      },
      {
        id: 'hn_p2_wenyang_raid',
        factionId: 'huainan_rebel',
        commander: '毌丘俭·文鸯',
        label: '起兵寿春夜袭乐嘉惊师',
        style: 'surprise',
        phaseSteps: [2],
        path: [
          [116.78, 32.58],
          [115.78, 33.87],
          [115.10, 33.68],
        ],
      },
      {
        id: 'hn_p2_simashi_east',
        factionId: 'wei',
        commander: '司马师',
        label: '抱疾倍道东征讨平淮南',
        style: 'main',
        phaseSteps: [2],
        path: [
          [112.62, 34.72],
          [113.95, 34.02],
          [115.10, 33.68],
          [116.78, 32.58],
        ],
      },
      {
        id: 'hn_p3_simazhao_siege',
        factionId: 'wei',
        commander: '司马昭·王基',
        label: '二十六万筑重围拔寿春',
        style: 'main',
        phaseSteps: [3],
        path: [
          [113.95, 34.02],
          [115.78, 33.87],
          [116.78, 32.58],
        ],
      },
      {
        id: 'hn_p3_wu_aid',
        factionId: 'wu',
        commander: '文钦·全怿',
        label: '东吴三万自濡须援寿春',
        style: 'main',
        phaseSteps: [3],
        path: [
          [117.88, 31.52],
          [117.25, 31.87],
          [116.78, 32.58],
        ],
      },
    ],
    phases: [
      {
        step: 1,
        title: '雪中短兵 · 丁奉奇胜东兴堤',
        dateText: '252年十二月',
        description:
          '孙权初丧，司马师遣胡遵、诸葛诞七万攻东兴双城。天寒大雪魏将饮酒轻敌，丁奉率三千轻卒解铠弃矛戟、仅持刀楯裸身攀登魏营，斩首数万、缴获牛马驴骡车乘万计。',
        focusCoords: [117.83, 31.68],
      },
      {
        step: 2,
        title: '毌丘讨逆 · 文鸯单骑惊司马',
        dateText: '255年正月',
        description:
          '镇东将军毌丘俭、扬州刺史文钦矫太后诏起兵寿春讨司马师。司马师抱眼疾倍道驰至乐嘉，十八岁小将文鸯乘夜劫营震骇全军、致司马师目珠崩出，然毌丘俭终败亡于慎县，文钦父子奔吴。',
        focusCoords: [115.65, 33.55],
      },
      {
        step: 3,
        title: '寿春铁围 · 诸葛诞与数百死士殉魏',
        dateText: '257年五月至258年二月',
        description:
          '诸葛诞聚淮南十几万众并迎文钦、全怿三万吴军入寿春。司马昭督二十六万大军效王基策筑两重长围困而不攻、屡败朱异外援；城中粮尽杀文钦致全怿出降，城破日诸葛诞率麾下数百人至死不屈，时人比之田横五百壮士。',
        focusCoords: [116.78, 32.58],
      },
    ],
    keyLocationIds: ['luoyang', 'xuchang', 'qiaoxian', 'shouchun', 'hefei', 'ruxukou', 'dongxing', 'niuzhu', 'jianye'],
  },

  // =========================================================================
  // 16. 263 邓艾偷渡阴平与魏灭蜀之战
  // =========================================================================
  {
    id: 'wei_conquers_shu_263',
    name: '邓艾偷渡阴平与魏灭蜀之战',
    startYear: 263,
    endYear: 263,
    peakYear: 263,
    theater: '陇右沓中 · 汉中 · 剑阁 · 阴平摩天岭 · 绵竹成都',
    centerCoords: [105.45, 32.45],
    zoomLevel: 2.8,
    attackers: ['wei'],
    defenders: ['shu'],
    commandersText: '邓艾、钟会、诸葛绪、卫瓘、邓忠 vs 姜维、廖化、张翼、董厥、诸葛瞻、刘禅',
    troopsText: '曹魏三路伐蜀大军18万 vs 蜀汉守军约9万',
    result: '姜维据剑阁死挡钟会十余万大军，邓艾率精锐裹毡滚崖偷渡阴平七百里无人险道，绵竹斩诸葛瞻，后主刘禅出降，蜀汉灭亡',
    summary:
      '景元四年（263年）秋，司马昭定计发十八万大军三路伐蜀：邓艾三万攻姜维于沓中、诸葛绪三万断阴平桥头归路、钟会十二万主力分入斜谷骆谷取汉中。姜维用虚实计骗过诸葛绪，疾退剑阁与廖化张翼合兵凭借一夫当关之险死死挡住钟会大军。钟会议退之际，老将邓艾毅然率精兵自阴平小道行无人之地七百里，凿山通道、以毡自裹滚下摩天岭悬崖奇袭江油，于绵竹击斩诸葛瞻父子兵临成都，终结蜀汉四十三年国祚。',
    routes: [
      {
        id: 'ws_p1_zhonghui_hanzhong',
        factionId: 'wei',
        commander: '钟会',
        label: '十二万入斜谷破阳平关',
        style: 'main',
        phaseSteps: [1],
        path: [
          [108.88, 34.33],
          [107.02, 33.07],
          [106.56, 33.15],
        ],
      },
      {
        id: 'ws_p1_dengai_tazhong',
        factionId: 'wei',
        commander: '邓艾·诸葛绪',
        label: '西路自狄道合攻沓中',
        style: 'main',
        phaseSteps: [1],
        path: [
          [103.86, 35.39],
          [104.25, 33.85],
          [104.68, 32.95],
        ],
      },
      {
        id: 'ws_p2_jiangwei_jiange',
        factionId: 'shu',
        commander: '姜维·廖化',
        label: '巧脱桥头退守剑门天险',
        style: 'retreat',
        phaseSteps: [2],
        path: [
          [104.25, 33.85],
          [104.68, 32.95],
          [105.52, 32.20],
        ],
      },
      {
        id: 'ws_p2_zhonghui_stalled',
        factionId: 'wei',
        commander: '钟会主力',
        label: '南下顿兵剑阁坚城受阻',
        style: 'main',
        phaseSteps: [2],
        path: [
          [106.56, 33.15],
          [105.52, 32.20],
        ],
      },
      {
        id: 'ws_p3_dengai_yinping',
        factionId: 'wei',
        commander: '邓艾',
        label: '裹毡滚崖偷渡阴平破江油',
        style: 'surprise',
        phaseSteps: [3],
        path: [
          [104.68, 32.95],
          [104.76, 32.55],
          [104.80, 32.21],
        ],
      },
      {
        id: 'ws_p4_mianzhu_chengdu',
        factionId: 'wei',
        commander: '邓艾·邓忠',
        label: '绵竹斩诸葛瞻兵临成都',
        style: 'surprise',
        phaseSteps: [4],
        path: [
          [104.80, 32.21],
          [104.20, 31.32],
          [104.06, 30.66],
        ],
      },
    ],
    phases: [
      {
        step: 1,
        title: '三路入寇 · 阳平失守汉中陷',
        dateText: '263年八至九月',
        description:
          '钟会大军分自斜谷、骆谷、子午谷并进，蜀将蒋舒开阳平关降魏，傅佥力战殉国，钟会尽获汉中库藏南下；同时邓艾三路围攻沓中姜维。',
        focusCoords: [106.80, 33.10],
      },
      {
        step: 2,
        title: '巧脱桥头 · 剑阁雄关阻十万师',
        dateText: '263年十月',
        description:
          '诸葛绪抢占阴平桥头断姜维归路，姜维佯攻北道抄诸葛绪后方，诱其北撤三十里，姜维乘隙疾行穿桥头退入剑阁，与廖化张翼合兵五万依险据守，钟会十余万大军粮乏欲退。',
        focusCoords: [105.52, 32.20],
      },
      {
        step: 3,
        title: '裹毡滚崖 · 神兵天降江油戍',
        dateText: '263年十月下旬',
        description:
          '邓艾力倡奇正相生，自阴平景谷道行荒山绝壁七百里，粮尽悬崖绝路处邓艾率先以毛毡裹身滚下摩天岭，将士攀木缘崖鱼贯而进，突现江油城下，守将马邈惊骇投降。',
        focusCoords: [104.80, 32.21],
      },
      {
        step: 4,
        title: '绵竹悲歌 · 后主面缚蜀汉亡',
        dateText: '263年十一月',
        description:
          '诸葛亮之子卫将军诸葛瞻督军至绵竹决战，邓艾遣子邓忠与师纂两翼包抄大破蜀军，诸葛瞻、诸葛尚父子及张遵等壮烈战死；成都震恐，刘禅采谯周策舆榇出降，北地王刘谌哭祖庙自尽。',
        focusCoords: [104.12, 30.95],
      },
    ],
    keyLocationIds: ['changan', 'didao', 'hanzhong', 'yangpingguan', 'jiange', 'yinping', 'jiangyou', 'mianzhu', 'zitong', 'chengdu'],
  },

  // =========================================================================
  // 17. 279-280 西晋六路伐吴一统天下
  // =========================================================================
  {
    id: 'jin_conquers_wu_280',
    name: '西晋六路伐吴一统天下',
    startYear: 279,
    endYear: 280,
    peakYear: 280,
    theater: '长江全线（益州三峡 · 荆襄 · 淮南 · 建业石头城）',
    centerCoords: [114.85, 30.85],
    zoomLevel: 2.3,
    attackers: ['jin'],
    defenders: ['wu'],
    commandersText: '杜预、王濬、王浑、司马伷、胡奋、王戎 vs 孙皓、张悌、沈莹、孙震、陆景、伍延',
    troopsText: '西晋水陆六路大军20余万 vs 东吴沿江防军约23万',
    result: '火炬熔断西陵铁锁横江，张悌板桥殉国，王濬楼船直抵建业石头城，孙皓出降，三国终归于西晋一统',
    summary:
      '咸宁五年（279年）冬，晋武帝司马炎采纳故帅羊祜遗策及镇南大将军杜预、益州刺史王濬力请，趁马隆平定凉州之势，发兵二十余万分六路顺江并进。王濬、唐彬统巴蜀连舫大楼船自成都顺流东下，以巨筏火炬烧熔吴军横江铁索与铁锥，势如破竹连克西陵、江陵、武昌；杜预一举荡平荆湘，王浑于板桥击杀吴丞相张悌。太康元年（280年）三月，王濬八万水师降帆直指石头城，孙皓自缚请降，自黄巾起义以来近百年的乱世终归大一统！',
    routes: [
      {
        id: 'jw_p1_wangjun_gorges',
        factionId: 'jin',
        commander: '王濬·唐彬',
        label: '巴蜀楼船熔铁锁克西陵',
        style: 'naval',
        phaseSteps: [1],
        path: [
          [104.06, 30.66],
          [106.58, 29.56],
          [109.53, 31.04],
          [111.35, 30.62],
        ],
      },
      {
        id: 'jw_p2_duyu_jingzhou',
        factionId: 'jin',
        commander: '杜预·周旨',
        label: '奇袭乐乡破竹攻拔江陵',
        style: 'main',
        phaseSteps: [2],
        path: [
          [112.14, 32.01],
          [112.20, 30.35],
          [112.18, 30.06],
        ],
      },
      {
        id: 'jw_p2_wangjun_wuchang',
        factionId: 'jin',
        commander: '王濬水师',
        label: '顺江东下克武昌趋寻阳',
        style: 'naval',
        phaseSteps: [2],
        path: [
          [111.35, 30.62],
          [112.20, 30.35],
          [114.31, 30.55],
          [115.98, 29.71],
        ],
      },
      {
        id: 'jw_p3_wanghun_banqiao',
        factionId: 'jin',
        commander: '王浑·周浚',
        label: '出寿春于板桥歼张悌军',
        style: 'main',
        phaseSteps: [3],
        path: [
          [116.78, 32.58],
          [117.25, 31.87],
          [118.46, 31.66],
        ],
      },
      {
        id: 'jw_p3_simazhou_tuzhong',
        factionId: 'jin',
        commander: '司马伷',
        label: '出下邳广陵合逼建业',
        style: 'main',
        phaseSteps: [3],
        path: [
          [117.95, 34.12],
          [119.42, 32.42],
          [118.92, 32.16],
        ],
      },
      {
        id: 'jw_p4_wangjun_shitou',
        factionId: 'jin',
        commander: '王濬舟师',
        label: '八万楼船扬帆入石头城',
        style: 'naval',
        phaseSteps: [4],
        path: [
          [115.98, 29.71],
          [118.46, 31.66],
          [118.79, 32.04],
        ],
      },
    ],
    phases: [
      {
        step: 1,
        title: '六路齐发 · 熔断巫峡西陵铁锁',
        dateText: '279年十一月至280年二月',
        description:
          '晋军东西万里同日举兵。吴军于三峡江险暗置丈余大铁锥、横江铁锁阻船；王濬早获情报，造十余丈大木筏先行拔走铁锥，复架巨型麻油火炬烧熔铁链，楼船顺流克丹阳、西陵、夷道。',
        focusCoords: [111.35, 30.62],
      },
      {
        step: 2,
        title: '势如破竹 · 杜预破竹定荆州',
        dateText: '280年二月',
        description:
          '杜预遣奇兵八百夜渡长江袭乐乡多张旗帜惊破孙歆，与王濬合攻拔江陵斩伍延，沅湘以南至于交广州郡皆望风献印。议者欲待来冬再进，杜预力主“今兵威已振，譬如破竹，数节之后皆迎刃而解！”',
        focusCoords: [112.20, 30.35],
      },
      {
        step: 3,
        title: '板桥血战 · 吴丞相张悌死社稷',
        dateText: '280年三月上旬',
        description:
          '东吴末代丞相张悌、丹阳太守沈莹率三万精兵渡江迎战王浑，于牛渚板桥遭周浚、张乔前后夹击全军覆没，张悌拒绝逃生以身殉国，建业门户洞开。',
        focusCoords: [118.46, 31.66],
      },
      {
        step: 4,
        title: '千帆入石头 · 孙皓降晋天下一统',
        dateText: '280年三月壬申（十五日）',
        description:
          '王濬不受王浑滞留节制，借风扬帆率八万水师浩浩荡荡直抵建业石头城下。吴主孙皓效刘禅备亡国之礼面缚舆榇诣军门请降，“王濬楼船下益州，金陵王气黯然收”，百年三国烽烟至此落幕！',
        focusCoords: [118.79, 32.04],
      },
    ],
    keyLocationIds: ['luoyang', 'chengdu', 'yong_an', 'yiling', 'xiangyang', 'jiangling', 'xiakou', 'shouchun', 'guangling', 'niuzhu', 'jianye'],
  },
];

export const CAMPAIGN_MAP: Record<string, CampaignDef> = Object.fromEntries(
  CAMPAIGNS.map((c) => [c.id, c]),
);
