window.guideDays = {
  1: {
    route: '上海 → 白城', start: '上海', end: '白城', vehicle: 'plane',
    transport: '飞机 · 往返含托运约 ¥600+/人',
    title: '抵达白城，先把行程放慢一点', kicker: '可直接照着走的第一天',
    asideTitle: '省钱判断', asideText: '没有明显的低价机票优势时，直接前往阿尔山更省时间。',
    timeline: [
      ['抵达后','白城机场','提前预约车辆前往火车站商圈'],
      ['放下行李','入住酒店','优先住白城火车站附近'],
      ['下午','春华园','冰面、雪景与冰车 · 1～2小时'],
      ['晚餐','1928五谷丰登铁锅炖','用餐后返回酒店休息']
    ],
    cards: [
      {type:'stay',icon:'⌂',label:'住宿',eyebrow:'STAY',title:'白城火车站附近',size:'small',facts:[['推荐区域','优先住车站商圈，方便第二天早上乘火车。'],['住宿参考','汉庭酒店；重点查看位置、供暖和近期评价。'],['交通','尽量选择步行可到车站或只需短途车程的酒店。']]},
      {type:'play',icon:'❄',label:'游玩',eyebrow:'PLAY',title:'白城春华园',size:'feature',images:[
        ['assets/images/baicheng.jpg','白城春华园结冰水面和塔楼'],
        ['assets/images/day1-park-wide.jpg','白城春华园冬季冰面和树林'],
        ['assets/images/day1-footprints.jpg','白城春华园雪地脚印'],
        ['assets/images/day1-ice.jpg','白城春华园蓝色冰面']
      ],facts:[['怎么去','从火车站商圈打车或预约车辆前往。'],['建议','停留1～2小时，适合抵达后的轻松行程。'],['提醒','冰面项目以现场开放和安全提示为准。']]},
      {type:'food',icon:'♨',label:'美食',eyebrow:'FOOD',title:'1928五谷丰登铁锅炖',size:'medium',images:[['assets/images/stew.jpg','1928五谷丰登铁锅炖']],facts:[['怎么去','建议从酒店提前预约车辆前往。'],['怎么点','先选套餐，再按人数增加配菜。'],['预算','两人参考约150元。']]},
      {type:'notice',icon:'!',label:'注意事项',eyebrow:'NOTICE',size:'wide',sections:[
        ['白城机场及火车站','叫车','当地网约车不太容易叫，建议提前联系正规接送。'],
        ['白城市区户外','保暖','帽子、手套、厚羽绒服和防滑雪地靴必备。'],
        ['白城中转路线','是否值得','只有机票价格优势明显时才建议从白城中转。']
      ]}
    ]
  },
  2: {
    route: '白城 → 阿尔山', start: '白城', end: '阿尔山', vehicle: 'train',
    transport: '火车 · 建议选择靠窗座位',
    title: '坐清晨火车进雪线，晚上再去雪村', kicker: '转场本身就是风景',
    asideTitle: '餐饮提醒', asideText: '阿尔山冬季餐厅选择有限，随身准备水和零食。',
    timeline: [
      ['清晨','白城站','乘火车前往阿尔山'],
      ['火车上','日出与早餐','靠窗欣赏沿途雪景'],
      ['抵达后','阿尔山站','入住市区或车站附近民宿'],
      ['晚餐后','阿尔山雪村','亮灯后前往 · 1～2小时']
    ],
    cards: [
      {type:'transport',icon:'▰',label:'交通',eyebrow:'ON THE TRAIN',title:'白城站 → 阿尔山站',size:'medium',images:[
        ['assets/images/train-snow-1.jpg','白城前往阿尔山途中薄雪山坡'],
        ['assets/images/train-snow-2.jpg','临近阿尔山的雪屋顶']
      ],facts:[['怎么坐','提前查询铁路官方车次并购买车票。'],['座位','优先选择靠窗位置。'],['准备','带好早餐、饮用水、零食和充电宝。']]},
      {type:'food',icon:'♨',label:'美食',eyebrow:'BREAKFAST',title:'火车上的简便早餐',size:'medium',images:[['assets/images/train-breakfast.jpg','白城前往阿尔山火车上的宽面早餐']],facts:[['地点','白城至阿尔山火车上。'],['准备','可以提前购买便于携带的早餐。']]},
      {type:'stay',icon:'⌂',label:'住宿',eyebrow:'STAY',title:'阿尔山市区或车站附近',size:'small',facts:[['建议','冬季淡季民宿较多，按位置和评价选择。'],['重点','预订时确认供暖、热水和接送条件。']]},
      {type:'food',icon:'♨',label:'美食',eyebrow:'DINNER',title:'阿尔山第一晚晚餐',size:'medium',images:[['assets/images/aershan-dinner.jpg','抵达阿尔山第一天的晚餐']],facts:[['地点','抵达后可在阿尔山市区或民宿附近就餐。'],['安排','吃完晚饭后再前往雪村。']]},
      {type:'play',icon:'❄',label:'游玩',eyebrow:'PLAY',title:'阿尔山雪村',size:'feature',images:[
        ['assets/images/snow-village-1.jpg','阿尔山雪村夜间雪雕'],
        ['assets/images/snow-village-2.jpg','阿尔山雪村灯光地标'],
        ['assets/images/snow-village-3.jpg','阿尔山雪村夜间灯组'],
        ['assets/images/snow-village-4.jpg','阿尔山雪村人物灯组'],
        ['assets/images/snow-village-5.jpg','阿尔山雪村雪地细节']
      ],facts:[['怎么去','从民宿联系司机或提前预约车辆。'],['什么时候去','建议晚饭后前往，亮灯后氛围更好。'],['建议','停留1～2小时，穿防滑雪地靴。']]},
      {type:'notice',icon:'!',label:'注意事项',eyebrow:'NOTICE',size:'wide',sections:[
        ['阿尔山雪村','防滑','夜间地面容易结冰，穿防滑雪地靴。'],
        ['阿尔山市区','用餐','冬季营业餐厅较少，不要把用餐安排得太紧。'],
        ['夜间户外','保暖','帽子、手套和围巾都要戴好。']
      ]}
    ]
  },
  3: {
    route: '阿尔山冬季包车', start: '阿尔山市区', end: '免费景观路线', vehicle: 'car',
    transport: '包车 · 参考约 ¥200/车/天',
    title: '不进收费核心景区，也能看见辽阔雪原', kicker: '路线需根据当天道路调整',
    asideTitle: '出发前确认', asideText: '冬季积雪和封路会影响路线，务必先与司机沟通。',
    timeline: [
      ['出发前','阿尔山市区','与司机确认天气和道路情况'],
      ['上午','乌苏浪子湖','欣赏开阔冬季湖面'],
      ['中午前后','蓝房子','沿途拍照停留'],
      ['下午','不冻河','看冬季河流与牛群'],
      ['傍晚','返回市区','继续入住阿尔山民宿']
    ],
    cards: [
      {type:'transport',icon:'▰',label:'沿途',eyebrow:'ON THE ROAD',title:'阿尔山免费景观路线',size:'feature',images:[
        ['assets/images/aershan.jpg','阿尔山包车路线中的雪山河谷'],
        ['assets/images/aershan-sign.jpg','阿尔山雪路与路牌'],
        ['assets/images/aershan-bridge.jpg','阿尔山雪地桥梁'],
        ['assets/images/snow-road.jpg','阿尔山林间雪路']
      ],facts:[['交通','建议包车，参考约200元/车/天。'],['费用','原路线未进入国家森林公园收费核心景区。'],['提醒','出发前查询景区官方最新收费政策，并与司机确认道路能否通行。']]},
      {type:'play',icon:'❄',label:'游玩',eyebrow:'PLAY',title:'乌苏浪子湖',size:'small',facts:[['怎么去','包车前往，能否通行以当天道路情况为准。'],['看什么','开阔的冬季湖面和雪原。']]},
      {type:'play',icon:'❄',label:'游玩',eyebrow:'PLAY',title:'蓝房子',size:'medium',images:[['assets/images/blue-house.jpg','阿尔山雪坡上的蓝房子']],facts:[['怎么去','位于包车免费景观路线途中。'],['建议','作为短暂停留的拍照点，不必预留太久。']]},
      {type:'play',icon:'❄',label:'游玩',eyebrow:'PLAY',title:'不冻河',size:'medium',images:[['assets/images/cow.jpg','阿尔山不冻河中的小牛']],facts:[['怎么去','包车路线最后一站，可与司机确认停靠位置。'],['提醒','不要自行投喂牛群；如需投喂先征得同意。']]},
      {type:'stay',icon:'⌂',label:'住宿',eyebrow:'STAY',title:'继续住阿尔山民宿',size:'small',facts:[['安排','无需更换住宿，减少冬季搬运行李。']]},
      {type:'notice',icon:'!',label:'注意事项',eyebrow:'NOTICE',size:'wide',sections:[
        ['阿尔山户外','温度','参考−20℃至−30℃，多层穿搭。'],
        ['包车路线','安全','不要擅自进入封闭道路或未开放区域。'],
        ['电子设备','电量','低温掉电快，准备充电宝并注意保温。']
      ]}
    ]
  },
  4: {
    route: '阿尔山 → 满洲里', start: '阿尔山', end: '满洲里', vehicle: 'bus',
    transport: '大巴 · 约 ¥100+/人 · 5～6小时',
    title: '把五六个小时交给沿途雪原', kicker: '长途大巴转场日',
    asideTitle: '座位建议', asideText: '尽量选择靠窗座位，雪原公路是这一天的重要风景。',
    timeline: [
      ['上午','阿尔山市区','退房并准备长途乘车用品'],
      ['中午','乘大巴出发','途中通常会停靠休息点'],
      ['傍晚','抵达满洲里','入住市区酒店'],
      ['晚餐','鑫丽都西餐厅','品尝俄式餐食'],
      ['晚上','满洲里市区','散步并逛俄罗斯商品店']
    ],
    cards: [
      {type:'transport',icon:'▰',label:'交通',eyebrow:'ON THE ROAD',title:'阿尔山 → 满洲里大巴',size:'feature',images:[
        ['assets/images/bus-snow-1.jpg','阿尔山前往满洲里大巴沿途雪原'],
        ['assets/images/bus-snow-2.jpg','大巴沿途雪原中的建筑'],
        ['assets/images/bus-snow-3.jpg','大巴沿途移动警务室']
      ],facts:[['怎么买','出发前在当地交通小程序查询并购票，以当日可售班次为准。'],['参考','票价100多元/人，车程约5～6小时。'],['准备','带饮用水、零食、纸巾和充电宝。']]},
      {type:'stay',icon:'⌂',label:'住宿',eyebrow:'STAY',title:'满洲里饭店',size:'small',facts:[['特点','百年俄式风格酒店。'],['预算','冬季淡季参考约500多元/晚。'],['替代','预算有限可选择市区连锁酒店。']]},
      {type:'food',icon:'♨',label:'美食',eyebrow:'FOOD',title:'鑫丽都西餐厅',size:'feature',images:[
        ['assets/images/russian-food-1.jpg','鑫丽都西餐厅红菜汤和沙拉'],
        ['assets/images/russian-food-2.jpg','鑫丽都西餐厅红菜汤大虾和香肠'],
        ['assets/images/russian-food-3.jpg','鑫丽都西餐厅俄餐整桌菜'],
        ['assets/images/russian-food-4.jpg','鑫丽都西餐厅烤肉串']
      ],facts:[['地点','满洲里市区。'],['推荐','红菜汤、奶酪包、大虾和烤肉串。'],['预算','两人200多元，不到300元。']]},
      {type:'play',icon:'❄',label:'夜间活动',eyebrow:'EVENING',title:'满洲里市区',size:'small',facts:[['安排','晚饭后可以散步并逛俄罗斯商品店。'],['购物','购买商品时注意比较价格和产地信息。']]},
      {type:'notice',icon:'!',label:'注意事项',eyebrow:'NOTICE',size:'wide',sections:[
        ['长途大巴','时间','车程较长，不适合无法接受久坐的游客。'],
        ['中途休息','准备','通常会停车休息，但仍建议提前准备必需品。'],
        ['抵达满洲里','交通','傍晚抵达后先入住，再安排晚餐。']
      ]}
    ]
  },
  5: {
    route: '满洲里 → 呼伦湖', start: '满洲里', end: '呼伦湖', vehicle: 'car',
    transport: '包车 · 参考约 ¥200/车/天',
    title: '从边境地标一路追到呼伦湖日落', kicker: '全程景点最多的一天',
    asideTitle: '时间重点', asideText: '提前查询日落时间，倒推国门、博物馆和公园的停留时长。',
    timeline: [
      ['上午','套娃酒店','只参观酒店内外'],
      ['上午','满洲里国门','携带身份证和学生证'],
      ['中午前后','教堂拍照点','短暂停留并俯瞰城市'],
      ['下午','扎赉诺尔博物馆','预留1.5～2小时'],
      ['下午','猛犸象公园','兴趣型电影打卡'],
      ['前往呼伦湖途中','当地鱼馆','鱼汤和清蒸鱼'],
      ['日落前','呼伦湖','提前抵达湖边等待日落']
    ],
    cards: [
      {type:'play',icon:'❄',label:'游玩',eyebrow:'PLAY',title:'套娃酒店',size:'small',facts:[['怎么去','包车路线第一站。'],['费用','只看酒店内外不需要进入收费套娃景区。']]},
      {type:'play',icon:'❄',label:'游玩',eyebrow:'PLAY',title:'满洲里口岸国门景区',size:'medium',images:[
        ['assets/images/manzhouli.jpg','满洲里口岸国门'],
        ['assets/images/gate-marker.jpg','满洲里国门景区中国41号界碑']
      ],facts:[['怎么去','从满洲里市区包车前往。'],['门票','原行程学生票免费；出发前查询景区官方最新票价政策。'],['证件','携带身份证和有效学生证。']]},
      {type:'play',icon:'❄',label:'游玩',eyebrow:'PLAY',title:'教堂拍照点',size:'medium',images:[
        ['assets/images/church-1.jpg','满洲里雪中的教堂'],
        ['assets/images/church-2.jpg','教堂附近俯瞰满洲里城市'],
        ['assets/images/church-3.jpg','教堂附近俯瞰雪原'],
        ['assets/images/church-4.jpg','教堂附近俯瞰城市和群山']
      ],facts:[['怎么去','包车途中向司机出示照片，请司机带到对应位置。'],['建议','适合作为短暂停留的城市俯瞰拍照点。']]},
      {type:'play',icon:'❄',label:'游玩',eyebrow:'PLAY',title:'扎赉诺尔博物馆',size:'feature',images:[
        ['assets/images/museum-1.jpg','扎赉诺尔博物馆猛犸象牙展陈'],
        ['assets/images/museum-2.jpg','扎赉诺尔博物馆动物化石骨架'],
        ['assets/images/museum-3.jpg','扎赉诺尔博物馆猛犸象化石']
      ],facts:[['建议','预留1.5～2小时。'],['重点','猛犸象化石和地下一层煤炭模拟矿井。'],['提醒','模拟矿井禁止拍照；出发前查询官方最新开放与预约要求。']]},
      {type:'play',icon:'❄',label:'游玩',eyebrow:'PLAY',title:'猛犸象公园游乐场',size:'feature',images:[
        ['assets/images/mammoth-1.jpg','猛犸象公园黑白大象雕塑'],
        ['assets/images/mammoth-2.jpg','猛犸象公园大象雕塑群'],
        ['assets/images/mammoth-3.jpg','猛犸象公园俄式建筑'],
        ['assets/images/mammoth-4.jpg','猛犸象公园建筑群'],
        ['assets/images/mammoth-5.jpg','猛犸象公园摩天轮和游乐设施']
      ],facts:[['怎么去','包车从博物馆前往。'],['适合','对《大象席地而坐》或猛犸象主题感兴趣的游客。'],['定位','兴趣型景点，时间紧可以缩短停留。']]},
      {type:'food',icon:'♨',label:'美食',eyebrow:'FOOD',title:'去呼伦湖路上的当地鱼馆',size:'medium',images:[['assets/images/fish-meal.jpg','前往呼伦湖途中吃的鱼汤和清蒸鱼']],facts:[['怎么找','沿途餐馆选择不多，可以请包车司机推荐评价稳定的当地鱼馆。'],['推荐','鱼汤和清蒸鱼。'],['提醒','点餐前确认鱼的计价方式和总价。']]},
      {type:'play',icon:'☀',label:'游玩',eyebrow:'SUNSET',title:'呼伦湖日落',size:'feature',images:[
        ['assets/images/hulun-lake.jpg','呼伦湖冰面日落'],
        ['assets/images/hulun-lake-2.jpg','呼伦湖冰块和日落']
      ],facts:[['怎么去','包车从满洲里前往，途中路程较长。'],['时间','提前查询日落时刻并至少预留道路缓冲。'],['提醒','湖边风大、体感温度很低，不宜久留。']]},
      {type:'notice',icon:'!',label:'注意事项',eyebrow:'NOTICE',size:'wide',sections:[
        ['满洲里包车','确认','提前说清路线、等候时间及停车费用。'],
        ['景点取舍','优先级','时间有限优先国门、博物馆和呼伦湖。'],
        ['呼伦湖日落','保暖','湖边风大，日落后温度下降很快。']
      ]}
    ]
  },
  6: {
    route: '满洲里 → 海拉尔', start: '满洲里', end: '海拉尔', vehicle: 'train',
    transport: '火车 · 具体车次以铁路官方信息为准',
    title: '抵达海拉尔，把这一天留给休整', kicker: '轻松转场日',
    asideTitle: '节奏建议', asideText: '不必塞入远距离景点，抵达后吃饭、散步即可。',
    timeline: [
      ['出发前','满洲里站','按官方车次提前到站'],
      ['抵达后','海拉尔站','先前往酒店办理入住'],
      ['用餐','孟根楚鲁茶食店','尝试奶茶、羊肉和包子'],
      ['随后','海拉尔市区','自由散步并休整']
    ],
    cards: [
      {type:'transport',icon:'▰',label:'交通',eyebrow:'TRANSFER',title:'满洲里站 → 海拉尔站',size:'small',facts:[['怎么去','乘火车前往，具体车次和票价查询铁路官方渠道。'],['建议','尽量选择白天车次，抵达后仍有活动时间。']]},
      {type:'stay',icon:'⌂',label:'住宿',eyebrow:'STAY',title:'海拉尔火车站或市中心附近',size:'small',facts:[['参考','汉庭酒店，冬季淡季不到150元/晚。'],['选择','优先考虑交通便利和供暖条件。']]},
      {type:'food',icon:'♨',label:'美食',eyebrow:'FOOD',title:'孟根楚鲁茶食店',size:'feature',images:[['assets/images/hailaer.jpg','孟根楚鲁茶食店内蒙古奶茶']],facts:[['地点','海拉尔市区。'],['推荐','羊肉和包子更适合作为正餐。'],['口味','当地奶茶地域特色明显，第一次喝可能不习惯。']]},
      {type:'play',icon:'❄',label:'游玩',eyebrow:'WALK',title:'海拉尔市区',size:'small',facts:[['安排','抵达后自由散步，不必专门安排远距离景点。']]},
      {type:'notice',icon:'!',label:'注意事项',eyebrow:'NOTICE',size:'wide',sections:[
        ['铁路交通','车次','出发前通过官方渠道确认时刻和票价。'],
        ['海拉尔市区','节奏','把这一天当作长途转场后的休整日。']
      ]}
    ]
  },
  7: {
    route: '海拉尔 → 白城', start: '海拉尔', end: '白城', vehicle: 'train',
    transport: '夜间卧铺 · 次日早上7点多抵达',
    title: '白天留给海拉尔，晚上在卧铺过夜', kicker: '夜间返程转场',
    asideTitle: '卧铺准备', asideText: '洗漱用品、水、充电宝和保暖衣物放进随身包。',
    timeline: [
      ['白天','海拉尔市区','自由活动或休息'],
      ['晚餐后','前往车站','至少提前1小时到达'],
      ['晚上','夜间卧铺','乘火车前往白城'],
      ['次日7点多','抵达白城','为下午航班留出余量']
    ],
    cards: [
      {type:'play',icon:'❄',label:'白天安排',eyebrow:'DAYTIME',title:'海拉尔市区',size:'small',facts:[['安排','自由活动、购买食品或回酒店休息。'],['原则','不建议在夜间卧铺前安排远距离景点。']]},
      {type:'transport',icon:'▰',label:'交通',eyebrow:'NIGHT TRAIN',title:'海拉尔 → 白城夜间卧铺',size:'feature',images:[['assets/images/sleeper-window.jpg','海拉尔前往白城卧铺途中结霜车窗']],facts:[['怎么坐','提前购买卧铺票并选择合适铺位。'],['住宿','当晚住在火车卧铺上。'],['到达','第二天早上7点多抵达白城。']]},
      {type:'notice',icon:'!',label:'注意事项',eyebrow:'NOTICE',size:'wide',sections:[
        ['随身包','物品','准备水、洗漱用品、眼罩、耳塞和一次性拖鞋。'],
        ['海拉尔站','时间','建议至少提前1小时到站。'],
        ['贵重物品','安全','证件和电子设备随身保管。']
      ]}
    ]
  },
  8: {
    route: '海拉尔 → 白城 → 上海', start: '海拉尔', end: '上海', vehicle: 'plane',
    transport: '卧铺火车抵达白城 · 下午乘飞机返程',
    title: '早上抵达白城，下午从容飞回上海', kicker: '最后一天以返程为主',
    asideTitle: '衔接原则', asideText: '火车与航班之间留足时间，并提前预约去机场的车辆。',
    timeline: [
      ['7点多','抵达白城','先处理行李和接送'],
      ['上午','白城早市','有时间再顺路逛'],
      ['午餐前后','白城市区','可以再吃一次铁锅炖'],
      ['下午','白城机场','至少提前2小时到达']
    ],
    cards: [
      {type:'play',icon:'❄',label:'游玩',eyebrow:'OPTIONAL',title:'白城早市',size:'small',facts:[['怎么去','火车抵达后，在不影响航班的前提下顺路前往。'],['建议','可看内容有限，不值得专程压缩返程时间。']]},
      {type:'food',icon:'♨',label:'美食',eyebrow:'FOOD',title:'返程前的铁锅炖',size:'small',facts:[['地点','白城市区，具体餐厅可根据时间选择。'],['提醒','控制用餐时间，提前出发去机场。']]},
      {type:'transport',icon:'▰',label:'交通',eyebrow:'RETURN',title:'白城机场 → 上海',size:'small',facts:[['怎么去','建议提前预约车辆前往白城机场。'],['时间','国内航班至少提前2小时到达机场。']]},
      {type:'notice',icon:'!',label:'注意事项',eyebrow:'NOTICE',size:'wide',sections:[
        ['火车与航班','余量','冬季可能延误，不要把两段交通衔接得太紧。'],
        ['白城市区','叫车','当地网约车较难叫，机场接送应提前安排。'],
        ['白城早市','取舍','有空顺路即可，不建议专程前往。']
      ]}
    ]
  }
};
