window.TRIP_DATA = {
  meta: {
    title: '關西冬日手冊',
    subtitle: '神戶・大阪・京都嵐山',
    dates: '2026.12.08 – 12.13',
    nights: '6 天 5 夜',
    seasonNote: '關西 12 月上旬氣溫約 5°C–13°C，神戶港與嵐山傍晚體感偏冷；每日日落約 16:48–16:50。'
  },

  stay: {
    name: 'FelizLife 東三國',
    jpAddress: '〒532-0002 大阪府大阪市淀川区東三国1丁目32-1',
    shortAddress: '大阪市淀川区東三国 1-32-1 FelizLife東三国',
    stations: [
      'Osaka Metro 御堂筋線「東三國站」步行約 3 分鐘',
      'JR 京都線「東淀川站」步行約 6–8 分鐘',
      'JR「新大阪站」計程車約 5 分鐘（步行約 12 分鐘）'
    ],
    mapQuery: '〒532-0002 大阪府大阪市淀川区東三国1丁目32-1 FelizLife東三国'
  },

  taxiCards: [
    {
      id: 'stay',
      label: '返回住宿（東三國）',
      jpTitle: 'FelizLife 東三国',
      jpAddress: '大阪府大阪市淀川区東三国 1丁目 32-1',
      note: '御堂筋線 東三国駅・南出口付近'
    },
    {
      id: 'nishikujo',
      label: '12/09 早上往環球影城轉乘',
      jpTitle: 'JR 西九条駅',
      jpAddress: '大阪府大阪市此花区西九条 3丁目（JR西九条駅 ロータリー）',
      note: 'ユニバーサルシティ駅へ乗り換えのため、駅近くまでお願いします。'
    },
    {
      id: 'shinosaka',
      label: '12/13 退房往新大阪搭 HARUKA',
      jpTitle: 'JR 新大阪駅（新幹線・在来線 乗降口）',
      jpAddress: '大阪府大阪市淀川区西中島 5丁目 16-1',
      note: '関西空港行き特急はるかに乗ります。'
    }
  ],

  flights: [
    {
      dir: '去程',
      date: '2026.12.08（二）',
      code: 'JX834',
      airline: '星宇航空',
      depTime: '07:00',
      depAirport: '桃園國際機場 TPE',
      arrTime: '10:30',
      arrAirport: '神戶機場 UKB（第 2 航廈）',
      note: '04:00 已預約機場接送專車（三重區住家上車）。'
    },
    {
      dir: '回程',
      date: '2026.12.13（日）',
      code: 'JX823',
      airline: '星宇航空',
      depTime: '14:00',
      depAirport: '關西國際機場 KIX（第 1 航廈）',
      arrTime: '16:15',
      arrAirport: '桃園國際機場 TPE',
      note: '預計搭 10:58 新大阪發 HARUKA 19 號（11:48 抵機場）；返台後已預約接送專車。'
    }
  ],

  joyPass: {
    name: '關西樂享周遊券（任選 3 項版 × 2 張）',
    rule: '首次掃描 QR Code 啟用起 7 日內有效，三項合計原價 ¥5,800 / 人。',
    items: [
      {
        id: 'jp_1',
        order: '1 / 3',
        date: '12.10（四）晚間',
        name: '道頓堀觀光遊艇 Wonder Cruise',
        price: '原價 ¥2,000',
        exchange: '先上官網 wondercruise.jp 免費預約 20:00 或 20:30 班次（限 17:00 後）；開船前 15 分鐘至「日本橋碼頭（道頓堀 1-16 河岸 B1，牛一燒肉對面）」掃描 QR Code 登船。',
        mapQuery: 'ワンダークルーズ 道頓堀日本橋船着場'
      },
      {
        id: 'jp_2',
        order: '2 / 3',
        date: '12.12（六）下午',
        name: '大阪城御座船',
        price: '原價 ¥1,800',
        exchange: '至大阪城天守閣北側護城河「極樂橋」旁售票亭（09:30–16:30）出示 QR Code 兌換當日指定班次紙本船票。',
        mapQuery: '大阪城御座船 乗船場 極楽橋'
      },
      {
        id: 'jp_3',
        order: '3 / 3',
        date: '12.12（六）傍晚',
        name: '阿倍野 HARUKAS 300 展望台',
        price: '原價 ¥2,000',
        exchange: '至阿倍野 HARUKAS 16 樓售票櫃檯或自助機台掃描 QR Code 換票，搭專用電梯直上 60 樓。',
        mapQuery: 'ハルカス300 展望台'
      }
    ]
  },

  bookings: [
    { id: 'bk_1', date: '12.08 04:00', title: '去程機場接送專車', status: '已預約', detail: '三重區住家上車前往桃園機場' },
    { id: 'bk_2', date: '12.08 19:00', title: '神戸牛ステーキ Ishida. 本店', status: '已訂位', detail: 'JR 三ノ宮站西口步行 3 分鐘' },
    { id: 'bk_3', date: '12.09 全日', title: 'USJ 門票 × 2 ＋ KKday 快速通關 4', status: '已購票', detail: '含任天堂保證入場、瑪利歐賽車 16:50–17:20、咚奇剛 17:20–17:50、飛天翼龍、侏羅紀乘船遊' },
    { id: 'bk_4', date: '12.09 20:30', title: 'やさい串巻き なるとやAo', status: '已訂位', detail: '難波千日前 14-18 道具屋筋横丁' },
    { id: 'bk_5', date: '12.10 10:00', title: 'Nagano Market UMEDA 入場整理券', status: '需留意', detail: 'LUCUA SOUTH 11F（2026/11/24 新開幕），出發前查官方 X 與抽選/先著整理券' },
    { id: 'bk_6', date: '12.10 18:00', title: 'お好み鉄板酒場 どら十', status: '建議訂位', detail: '全店僅 12 個吧台位，建議事前透過 Tabelog 預約' },
    { id: 'bk_7', date: '12.10 20:00', title: 'Wonder Cruise 道頓堀夜間遊船', status: '建議預約', detail: '上 wondercruise.jp 免費預約 20:00 或 20:30，現場刷周遊券' },
    { id: 'bk_8', date: '12.11 12:00', title: '嵐山 祐齋亭 入場預約', status: '已預約', detail: '12:00–12:30 入場時段' },
    { id: 'bk_9', date: '12.11 13:30', title: '嵐山 豆腐料理 松枝', status: '已訂雙時段', detail: '訂有 12:00 與 13:30，確認行程後記得提前取消未用時段' },
    { id: 'bk_10', date: '12.11 17:10', title: '嵯峨野遊覽小火車 × 2', status: '已購票', detail: '17:10 小火車嵯峨發 -> 17:38 小火車龜岡抵（點燈班次）' },
    { id: 'bk_11', date: '12.12 18:15', title: 'すき焼 しゃぶしゃぶ つかだ KITTE大阪', status: '建議訂位', detail: '週六晚間熱門，建議事前透過 Tabelog 或一休預約' },
    { id: 'bk_12', date: '12.13 返台', title: '回程台灣機場接送專車', status: '已預約', detail: 'JX823 抵達桃園國際機場後接送' }
  ],

  days: [
    {
      id: 'day1',
      dayNum: 'DAY 1',
      date: '12.08',
      weekday: '週二',
      area: '神戶港灣 -> 東三國入住',
      riverStop: '神戶港',
      weather: '7°C – 13°C ｜ 日落 16:48',
      coverPhoto: 'assets/spots/d1_6_kobe_night.jpg',
      summary: '神戶機場進、三宮寄物，由元町散步至臨海樂園賞藍調夜景，19:00 在三宮吃神戶牛鐵板燒後搭新快速赴大阪入住。',
      items: [
        {
          id: 'd1_1',
          time: '04:00',
          title: '機場接送出發 -> 桃園機場',
          tags: ['交通', '已預約'],
          brief: '三重區住家上車；07:00 星宇 JX834 起飛，10:30 抵神戶機場第 2 航廈。',
          details: '星宇航空台北至神戶航線停靠神戶機場國際線第 2 航廈，下機入境後順指標步行 2–3 分鐘即可抵達第 1 航廈 2 樓 Port Liner 連通道。',
          mapQuery: '神戶機場'
        },
        {
          id: 'd1_2',
          time: '11:10–11:45',
          title: 'Port Liner 往三宮站寄放行李',
          tags: ['交通', '實景圖'],
          brief: '第一航廈 2F 搭 Port Liner（11:07 / 11:15 / 11:20 班次密集，約 18 分鐘抵三宮）。',
          details: '可直接以感應式信用卡（Visa / Mastercard / JCB 等）感應進出閘門，單程 ¥340。抵達三宮後請務必將大行李寄放於車站內「24 小時自助 Coin Locker」，因晚餐在三宮吃到 20:30 後，切勿寄放於 18:00–20:00 打烊的人工寄物處。',
          mapQuery: 'ポートライナー 三宮駅',
          gallery: [
            { src: 'assets/portliner_step1.jpg', caption: '步驟 1：下機後跟隨 Exit 與 Port Liner 指標前往第一航廈 2 樓' },
            { src: 'assets/portliner_step2.jpg', caption: '步驟 2：通過連通道至 P09 神戶空港站，可買票或刷信用卡感應進站' }
          ]
        },
        {
          id: 'd1_3',
          time: '12:00–13:00',
          title: '明石焼き たこ庵',
          tags: ['正餐', '現金'],
          isMeal: true,
          mealSlot: '12.08 午餐',
          photo: 'assets/spots/d1_3_takoan.jpg',
          brief: 'JR 三ノ宮站東口步行 2 分鐘（白百合大樓 2F），平日 12:00 開門、僅收現金。',
          details: '神戶在地名物明石燒（軟嫩蛋香章魚燒沾溫熱高湯），份量偏輕食剛好留肚子吃下午茶。提醒：高湯預設常附鴨兒芹（三つ葉）或蔥花，點餐時可請店員不加或分開裝。',
          jpAddress: '兵庫県神戸市中央区旭通5-3-5 白百合ビル 2F',
          mapQuery: '明石焼き たこ庵 三宮'
        },
        {
          id: 'd1_4',
          time: '13:15–14:00',
          title: '元町・榮町選物散步',
          tags: ['逛街'],
          brief: '逛 Voyageur 4号店（海岸通）與 Lilibelle リリベル（榮町通）。',
          details: 'Voyageur 4号店位於海岸通 2-4-14（11:30–19:30），主打客製飾品配件；Lilibelle リリベル位於榮町通 1-1-11，屬於小型選物店營業時間較彈性，建議當日順路經過前先確認店家 IG。',
          jpAddress: '兵庫県神戸市中央区海岸通2-4-14',
          mapQuery: 'Voyageur 4号店 神戸'
        },
        {
          id: 'd1_5',
          time: '14:00–14:50',
          title: 'Cafe & Bar Anthem（紗布起司蛋糕）',
          tags: ['甜點', '現金'],
          photo: 'assets/spots/d1_5_anthem.jpg',
          brief: '距 Voyageur 步行 2 分鐘，Tabelog 約 3.65 百名店常客，僅收現金。',
          details: '位於海岸通復古大樓 4 樓（10:00–22:00），以紗布包裹瀝乾的招牌生起司蛋糕（レアチーズケーキ）聞名，空間雅緻安靜。',
          jpAddress: '兵庫県神戸市中央区海岸通2-3-7 グランディア海岸通 4F',
          mapQuery: 'Cafe & Bar Anthem 神戸'
        },
        {
          id: 'd1_6',
          time: '15:15–18:10',
          title: '神戶臨海樂園・Mosaic 廣場與美利堅公園夜景',
          tags: ['景點', '夜景'],
          photo: 'assets/spots/d1_6_kobe_night.jpg',
          brief: '出站轉入 DU 地下街沿 Harbor Street 指標步行；16:48 日落後拍藍調與港塔夜景。',
          details: '先逛室內商場 umie 避風，16:50 後步出 Mosaic 廣場與美利堅公園拍攝神戶港塔與海濱倒影（週二無海邊聖誕市集攤位，但聖誕樹與港區燈飾皆有亮燈）。海風偏冷請備妥圍巾與防風外套。',
          mapQuery: '神戸ハーバーランド umie MOSAIC'
        },
        {
          id: 'd1_7',
          time: '19:00–20:30',
          title: '神戸牛ステーキ Ishida. 本店',
          tags: ['正餐', '已訂位'],
          isMeal: true,
          mealSlot: '12.08 晚餐',
          photo: 'assets/spots/d1_7_ishida.jpg',
          brief: '已訂位 19:00｜JR 三ノ宮站西口步行 3 分鐘，Tabelog 約 3.58 神戶牛鐵板燒。',
          details: '18:15 由港區搭車回三宮，行李繼續寄放車站 Coin Locker 空手前往用餐。現場於鐵板前享用神戶牛排套餐，環境整潔舒適。',
          jpAddress: '兵庫県神戸市中央区北長狭通1-21-2 サンメイビル 3F',
          mapQuery: '神戸牛ステーキ Ishida. 本店'
        },
        {
          id: 'd1_8',
          time: '20:35–21:35',
          title: '三宮取行李 -> JR 新快速 -> 東三國入住',
          tags: ['交通', '住宿'],
          brief: '取回 Coin Locker 行李，搭 20:52 或 21:07 JR 新快速至新大阪（約 28 分鐘），叫車 5 分鐘回住宿。',
          details: '抵達 JR 新大阪站後直接於計程車乘車處出示本手冊「票券頁」的日文住宿放大字卡，約 5 分鐘直達 FelizLife 東三國門口。',
          jpAddress: '大阪府大阪市淀川区東三国1丁目32-1 FelizLife東三国',
          mapQuery: '〒532-0002 大阪府大阪市淀川区東三国1丁目32-1'
        }
      ]
    },
    {
      id: 'day2',
      dayNum: 'DAY 2',
      date: '12.09',
      weekday: '週三',
      area: '日本環球影城 USJ -> 難波晚餐',
      riverStop: '大阪灣',
      weather: '6°C – 12°C ｜ 日落 16:48',
      coverPhoto: 'assets/spots/d2_4_harrypotter.jpg',
      summary: '早鳥白晝一進任天堂（順路先掃奇諾比奧再排咚奇剛），午後刷侏羅紀雙快通與哈利波特，16:50 憑快通二進點燈版任天堂連刷雙王牌，19:35 離園赴 20:30 晚餐。',
      items: [
        {
          id: 'd2_1',
          time: '06:35–07:05',
          title: '計程車往 JR 西九條站 -> USJ 安檢排隊',
          tags: ['交通', '早鳥'],
          brief: '住宿叫計程車至西九條站（約 15–18 分），轉 JR 夢咲線 2 站（5 分）於 07:05 前抵大門。',
          details: '12 月平日表定 08:30/09:00 開園，實際常提早於 07:45 前後開門。一過閘門直衝超級任天堂世界早鳥自由入場（省下整理券，保留 16:50 快通做為當日第二次入園！）。',
          mapQuery: 'ユニバーサル・スタジオ・ジャパン'
        },
        {
          id: 'd2_2',
          time: '07:50–11:00',
          title: '【一進】超級任天堂世界：先掃奇諾比奧 -> 排咚奇剛',
          tags: ['園區', '關鍵動線'],
          photo: 'assets/spots/d2_2_nintendo.jpg',
          brief: '往咚奇剛必經奇諾比奧大門口！先停步 60 秒掃 QR Code 鎖定 11:00–11:30 午餐，再走進叢林隧道排咚奇剛。',
          details: '切勿玩完咚奇剛才回頭掃碼（09:30 後中午黃金時段易滿）。奇諾比奧位於下電扶梯後廣場正前方、往咚奇剛的必經動線上，開啟手機 GPS（限半徑 80m 內）花 1 分鐘掃立牌 QR Code 選好 11:00 左右時段，接著放心去排咚奇剛瘋狂礦車（早鳥約 45–70 分），玩完剛好在區內拍照互動、接續進場吃飯，完全零繞路。',
          mapQuery: 'スーパー・ニンテンドー・ワールド'
        },
        {
          id: 'd2_3',
          time: '11:00–12:15',
          title: '奇諾比奧咖啡店（Kinopio\'s Cafe）',
          tags: ['正餐', '已選定'],
          isMeal: true,
          mealSlot: '12.09 午餐',
          photo: 'assets/dining/d2_lunch_kinopio.jpg',
          brief: '依預約時段準時報到。推薦：瑪利歐培根起司漢堡、超級蘑菇披薩碗、問號磚塊提拉米蘇。',
          details: '雙人必點推薦（皆無生蔥與香菜，好拍又好吃）：\n1. 瑪利歐培根起司漢堡（¥2,600）：厚實牛肉排＋培根起司＋瑪利歐紅帽叉籤（可帶回家）。\n2. 超級蘑菇披薩碗（¥1,900）：烤蘑菇造型脆麵包蓋上熱騰騰番茄培根起司白醬，冬天吃超暖。\n3. 問號磚塊提拉米蘇（¥1,100）：甜度適中帶火之花裝飾，最適合兩人分食收尾。\n*注意逾時會自動取消預約。',
          mapQuery: 'キノピオ・カフェ USJ'
        },
        {
          id: 'd2_4',
          time: '12:30–16:30',
          title: '侏羅紀雙快通（飛天翼龍・乘船遊）與哈利波特區',
          tags: ['快速通關', '園區'],
          photo: 'assets/spots/d2_4_harrypotter.jpg',
          brief: '利用不限時段快通輕鬆玩「飛天翼龍」與「侏羅紀乘船遊」，午後逛活米村喝熱奶油啤酒。',
          details: '冬季保暖提醒：侏羅紀公園乘船遊最後俯衝會濺起水花，12 月氣溫低建議自備輕便雨衣或向工作人員示意坐後排避免濕身著涼。玩完侏羅紀順路進哈利波特禁忌之旅與活米村逛街。',
          mapQuery: 'ウィザーディング・ワールド・オブ・ハリー・ポッター'
        },
        {
          id: 'd2_4b',
          time: '16:40–18:05',
          title: '【二進】快通點燈版任天堂：瑪利歐賽車 & 咚奇剛二刷',
          tags: ['快速通關', '夜景'],
          brief: '憑快通保證入場重返 16:48 日落點燈後的任天堂：16:50–17:20 瑪利歐賽車 -> 17:20–17:50 咚奇剛。',
          details: '手握快通最大優勢就是能一次收集「白晝版」與「夜間點燈版」超級任天堂世界！16:50 直刷庫巴挑戰書，17:20 無縫接軌夜間叢林點燈版咚奇剛瘋狂礦車。18:05 出任天堂區後還有約 1.5 小時可拍霍格華茲夜間光雕與園區聖誕樹。',
          mapQuery: 'スーパー・ニンテンドー・ワールド'
        },
        {
          id: 'd2_5',
          time: '19:35–20:15',
          title: '準時離園 -> 西九條轉阪神難波線直達難波',
          tags: ['交通', '關鍵轉乘'],
          brief: '19:35–19:45 走出 USJ 大門，全程約 35–40 分鐘抵道具屋筋横丁。',
          details: '最快動線：步行 8 分至 JR 環球影城站 -> 搭 JR 夢咲線至「西九條站」（5 分）-> 同站直接轉乘「阪神難波線」直達「大阪難波站」（4 站、9 分，免繞大阪環狀線）-> 東改札口步行 6 分抵達餐廳。',
          mapQuery: '大阪難波駅'
        },
        {
          id: 'd2_6',
          time: '20:30–22:10',
          title: 'やさい串巻き なるとやAo',
          tags: ['正餐', '已訂位'],
          isMeal: true,
          mealSlot: '12.09 晚餐',
          photo: 'assets/dining/d2_dinner_narutoya.jpg',
          brief: '已訂位 20:30｜難波千日前道具屋筋横丁人氣姊妹店，空間現代新穎。',
          details: '店員會端出整桶新鮮「野菜肉捲實物盤」到桌邊介紹點餐，推薦生菜豬肉捲（レタス巻き）、莫札瑞拉起司櫛瓜捲、蓮藕捲、半熟蛋培根捲，避開萬能蔥捲即可。餐後步行 5 分鐘至御堂筋線「難波站」，一班車 17 分鐘直達「東三國站」回住宿。',
          jpAddress: '大阪府大阪市中央区難波千日前14-18 道具屋筋横丁',
          mapQuery: 'やさい串巻き なるとやAo'
        }
      ]
    },
    {
      id: 'day3',
      dayNum: 'DAY 3',
      date: '12.10',
      weekday: '週四',
      area: '梅田自嘲熊 -> 中津拉麵 -> 心齋橋與道頓堀遊船',
      riverStop: '道頓堀川',
      weather: '6°C – 13°C ｜ 日落 16:48',
      coverPhoto: 'assets/spots/d3_3_midosuji.jpg',
      summary: '週四平日優先攻佔新開幕 LUCUA SOUTH 自嘲熊，沿御堂筋線由北向南吃百名店拉麵、逛心齋橋、吃大阪燒，20:00 搭已預約遊船。',
      items: [
        {
          id: 'd3_1',
          time: '09:30–11:40',
          title: 'Nagano Market UMEDA（梅田自嘲熊新店）',
          tags: ['逛街', '整理券留意'],
          photo: 'assets/spots/d3_1_nagano.jpg',
          brief: '東三國搭御堂筋線 8 分直達梅田 -> JR 大阪站直結 LUCUA SOUTH 11 樓（10:00 開門）。',
          details: '全新門市剛於 2026/11/24 於 LUCUA SOUTH 11 樓開幕。開幕初期 10–13 樓角色專區實施事前抽選或當日 WEB 先著入場整理券，出發前務必查看 LUCUA SOUTH 特設頁與官方 X 公告。週四平日人潮遠低於週末。',
          jpAddress: '大阪府大阪市北区梅田3-1-1 ルクア大阪 LUCUA SOUTH 11F',
          mapQuery: 'ルクア大阪 LUCUA SOUTH'
        },
        {
          id: 'd3_2',
          time: '11:50–13:30',
          title: '麦と麺助 新梅田中津店',
          tags: ['正餐', '現金'],
          isMeal: true,
          mealSlot: '12.10 午餐',
          photo: 'assets/spots/d3_2_mugito.jpg',
          brief: '大阪神級拉麵百名店（週四 11:00–15:30 營業），御堂筋線「中津站」4 號出口步行 2 分。',
          details: '實務重點：僅收現金、禁止代排（須兩人到齊才可排隊），平日中午常排 45–60 分鐘以上。出發前建議查詢 TableCheck 是否有付費 FastPass 優先券可省去寒風久候；遞交餐券時請提醒不要蔥（ネギ抜き）。',
          jpAddress: '大阪府大阪市北区豊崎3-4-12',
          mapQuery: '麦と麺助 新梅田中津店'
        },
        {
          id: 'd3_3',
          time: '13:45–17:45',
          title: '心齋橋商店街・PARCO・大丸百貨與御堂筋點燈',
          tags: ['逛街', '點燈'],
          photo: 'assets/spots/d3_3_midosuji.jpg',
          brief: '中津站搭御堂筋線直達「心齋橋站」（9 分鐘），趁百貨與服飾店 20:00 打烊前悠閒逛完。',
          details: '心齋橋多數百貨與選物店於 20:00–20:30 關門，安排下午先逛最從容；17:00 天黑後步出御堂筋大道即可順路欣賞冬季樹海點燈。',
          mapQuery: '心斎橋PARCO'
        },
        {
          id: 'd3_4',
          time: '18:00–19:40',
          title: 'お好み鉄板酒場 どら十',
          tags: ['正餐', '建議訂位'],
          isMeal: true,
          mealSlot: '12.10 晚餐',
          photo: 'assets/spots/d3_4_doraju.jpg',
          brief: '心齋橋站步行 3 分鐘（日宝周防町会館 1F），餐後步行至遊船碼頭僅 7–8 分鐘。',
          details: '由前職棒選手經營之酥鬆口感大阪燒與鐵板料理名店，全店僅 12 個吧台座位，強烈建議提前透過 Tabelog 預約。點大阪燒或炒麵時可事先請師傅不加蔥。',
          jpAddress: '大阪府大阪市中央区東心斎橋1-16-19 日宝周防町会館 1F',
          mapQuery: 'お好み鉄板酒場 どら十'
        },
        {
          id: 'd3_5',
          time: '20:00 或 20:30',
          title: '道頓堀觀光遊艇 Wonder Cruise',
          tags: ['周遊券 1/3', '夜景'],
          photo: 'assets/spots/d3_5_wondercruise.jpg',
          brief: '先上網免費預約場次，開船前 15 分鐘至「日本橋碼頭」掃描關西樂享周遊券 QR Code 登船。',
          details: '注意別跑錯碼頭：關西樂享周遊券配合的是東側「日本橋碼頭（牛一燒肉對面河岸 B1）」，而非唐吉訶德前的 Tombori River Cruise。航程約 20 分鐘欣賞固力果跑跑人與霓虹倒影；搭完船若有藥妝補貨需求周邊藥妝開至深夜，之後搭御堂筋線直回東三國。',
          jpAddress: '大阪府大阪市中央区道頓堀1丁目16 河岸B1',
          mapQuery: 'ワンダークルーズ 道頓堀日本橋船着場'
        }
      ]
    },
    {
      id: 'day4',
      dayNum: 'DAY 4',
      date: '12.11',
      weekday: '週五',
      area: '京都嵐山北進南出 -> 嵯峨野光之小火車',
      riverStop: '京都桂川',
      weather: '4°C – 11°C ｜ 日落 16:48',
      coverPhoto: 'assets/spots/d4_2_jojakkoji.jpg',
      summary: '由北往南零回頭路走遍常寂光寺、竹林後段、天龍寺北門進正門出、祐齋亭與松枝，17:10 搭夜間點燈小火車，回程依飢餓度選壽司。',
      items: [
        {
          id: 'd4_1',
          time: '07:45–08:50',
          title: 'JR 新大阪 -> 京都轉乘 -> JR 嵯峨嵐山站',
          tags: ['交通'],
          brief: '新大阪搭 JR 新快速至京都站（23 分），換乘 32/33 號月台 JR 嵯峨野線抵嵯峨嵐山。',
          details: '建議 07:45–08:00 自新大阪發車，08:50 準時抵達嵯峨嵐山站展開晨間避人潮動線。',
          mapQuery: 'JR 嵯峨嵐山駅'
        },
        {
          id: 'd4_2',
          time: '09:10–10:00',
          title: '常寂光寺',
          tags: ['景點'],
          photo: 'assets/spots/d4_2_jojakkoji.jpg',
          brief: '12 月中旬為落葉尾聲至初冬青苔竹林景致，清幽靜謐少人潮。',
          details: '由車站北口步行前往，欣賞苔蘚階梯與茅草仁王門。',
          mapQuery: '常寂光寺'
        },
        {
          id: 'd4_3',
          time: '10:00–10:30',
          title: '竹林之道（後段清幽段）',
          tags: ['景點'],
          photo: 'assets/spots/d4_3_bamboo.jpg',
          brief: '自常寂光寺順指標往南走 5–10 分鐘自然銜接後段（近大河內山莊與龜山公園）。',
          details: '後段竹林人潮遠少於靠近嵐山大街的前段，最適合拍攝空靈竹林構圖。',
          mapQuery: '嵐山 竹林の小径'
        },
        {
          id: 'd4_4',
          time: '10:30–11:30',
          title: '天龍寺（北門進 -> 正門出）',
          tags: ['景點'],
          photo: 'assets/spots/d4_4_tenryuji.jpg',
          brief: '竹林中段即為天龍寺北門，直接購票入園賞曹源池庭園與大方丈，由嵐山大街正門出。',
          details: '不繞大馬路、零回頭路的最順動線。',
          mapQuery: '天龍寺 北門'
        },
        {
          id: 'd4_5',
          time: '12:00–12:30',
          title: '嵐山 祐齋亭',
          tags: ['景點', '已預約'],
          photo: 'assets/spots/d4_5_yusaitei.jpg',
          brief: '已預約 12:00–12:30 入場｜出天龍寺正門右轉至渡月橋頭，沿桂川上游西行 10 分鐘。',
          details: '欣賞圓窗、水鏡與桂川冬日山色光影。',
          mapQuery: '嵐山 祐斎亭'
        },
        {
          id: 'd4_6',
          time: '13:30–14:40',
          title: '豆腐料理 松枝',
          tags: ['正餐', '已訂位'],
          isMeal: true,
          mealSlot: '12.11 午餐',
          photo: 'assets/spots/d4_6_matsugae.jpg',
          brief: '已訂 12:00 與 13:30 雙時段（照原定走祐齋亭即用 13:30，確定後記得提前取消另一時段）。',
          details: '嵐山老字號手製湯豆腐料理。湯豆腐藥味蔥花為獨立小碟盛裝，可直接給先生享用不混入鍋中。',
          jpAddress: '京都府京都市右京区嵯峨天龍寺芒ノ馬場町3',
          mapQuery: '豆腐料理 松ヶ枝 嵐山'
        },
        {
          id: 'd4_7',
          time: '14:40–16:50',
          title: '嵐山大街散步 -> 步行回小火車嵯峨站',
          tags: ['逛街', '集合節點'],
          brief: '最晚 16:35 自嵐山大街往北走（約 12 分鐘），16:50 前抵小火車嵯峨站上廁所、拍舊火車頭。',
          details: '16:48 日落後氣溫驟降，上車前務必穿戴好保暖圍巾與手套。',
          mapQuery: 'トロッコ嵯峨駅'
        },
        {
          id: 'd4_8',
          time: '17:10–18:40',
          title: '嵯峨野遊覽小火車 -> JR 馬堀站回京都',
          tags: ['交通', '已購票'],
          photo: 'assets/spots/d4_8_torokko.jpg',
          brief: '17:10 小火車嵯峨發 -> 17:38 龜岡抵 -> 步行至 JR 馬堀站搭 18:11 山陰線回京都站（18:36 抵）。',
          details: '夜間光之幻想列車點燈班次。下小火車後沿平緩田間指標步行約 8–10 分鐘即達 JR 馬堀站。',
          mapQuery: 'JR 馬堀駅'
        },
        {
          id: 'd4_9',
          time: '18:45–20:15',
          title: '壽司晚餐（雙彈性方案：京都先吃 vs 回梅田吃）',
          tags: ['正餐', '彈性二選一'],
          isMeal: true,
          mealSlot: '12.11 晚餐',
          photo: 'assets/dining/d4_dinner_a.jpg',
          brief: '依當晚飢餓程度決定：太餓就京都站 Porta 吃金澤美味壽司；不餓就搭 18:44 新快速回梅田吃さしす。',
          details: '方案 A（太餓先吃）：京都站地下街 Porta「金澤まいもん寿司」，空間明亮乾淨、平板點餐，吃完再搭新快速 24 分回新大阪。\n方案 B（不餓回大阪）：搭 18:44 新快速回大阪吃「すし酒場さしす 新梅田食道街店」（若嫌新梅田食道街走道偏窄或排隊太長，可步行 5 分鐘改去 2024 新開幕較乾淨寬敞的 KITTE 大阪店）。',
          mapQuery: '金澤まいもん寿司 京都駅ポルタ店'
        }
      ]
    },
    {
      id: 'day5',
      dayNum: 'DAY 5',
      date: '12.12',
      weekday: '週六',
      area: '早鳥勝尾寺 -> 大阪城御座船 -> 阿倍野夕陽 -> 梅田 KITTE',
      riverStop: '大阪城護城河',
      weather: '5°C – 12°C ｜ 日落 16:49',
      coverPhoto: 'assets/spots/d5_2_katsuoji.jpg',
      summary: '發揮東三國北端紅利 14 分鐘直達箕面萱野攻早鳥勝尾寺，午後南下完封大阪城御座船與阿倍野夕陽，晚間回 KITTE 吃一人一鍋壽喜燒，並附三個滾動彈性備案。',
      items: [
        {
          id: 'd5_1',
          time: '08:15–09:00',
          title: '東三國 -> 箕面萱野站 -> 勝尾寺直達巴士',
          tags: ['交通', '無現金新制'],
          brief: '東三國搭御堂筋線往北直通「箕面萱野站」（免換車 14 分），8 號站牌搭阪急巴士特急 30 系統（22 分，¥800）。',
          details: '重要 2026/10/1 新制：箕面萱野站往返勝尾寺之阪急巴士已全面無現金化（車上不收現金、亦無法車上加值）。請務必提前於車站幫 ICOCA / Suica 加值至少 ¥1,600（來回），或於 8 號乘車處向現場人員刷信用卡購買專用乘車券。週六人潮多會加開直行加班車。',
          mapQuery: '箕面萱野駅 8番のりば'
        },
        {
          id: 'd5_2',
          time: '09:00–10:45',
          title: '勝尾寺（達摩寺）參拜與六處集章',
          tags: ['景點'],
          photo: 'assets/spots/d5_2_katsuoji.jpg',
          brief: '早鳥入園避開 10:30 後的週末人潮，走完境內集章明信片路線與祈願勝運達摩。',
          details: '山區體感溫度比大阪市區低 2–3°C，建議加強保暖。10:50 搭巴士下山返回箕面萱野站。',
          mapQuery: '勝尾寺'
        },
        {
          id: 'd5_3',
          time: '12:00–13:15',
          title: '沿途彈性午餐（路上隨意挑選）',
          tags: ['正餐', '彈性隨找'],
          isMeal: true,
          mealSlot: '12.12 午餐',
          brief: '依當下時間與食慾於「箕面萱野站 Minoh Q\'s Mall」或「大阪城 JO-TERRACE / 谷町四丁目」隨找。',
          details: '從箕面萱野搭北大阪急行線直通御堂筋線至「本町站」轉中央線至「谷町四丁目站」或「森ノ宮站」（約 38 分鐘）。若想吃 Tabelog 3.70 百名店蕎麥麵可順路考慮谷町四丁目的「守破離」。',
          mapQuery: 'JO-TERRACE OSAKA'
        },
        {
          id: 'd5_4',
          time: '13:30–15:10',
          title: '大阪城御座船 與 本丸庭園',
          tags: ['周遊券 2/3', '景點'],
          photo: 'assets/spots/d5_4_gozabune.jpg',
          brief: '至天守閣北側護城河「極樂橋」旁售票亭出示關西樂享周遊券 QR Code 換票搭金箔船（約 20 分）。',
          details: '午後陽光斜照天守閣與宏偉石垣光影極佳。結束後自谷町四丁目搭谷町線直達「天王寺站」（7 分鐘）。',
          mapQuery: '大阪城御座船 乗船場 極楽橋'
        },
        {
          id: 'd5_5',
          time: '16:05–17:35',
          title: '阿倍野 HARUKAS 300 展望台',
          tags: ['周遊券 3/3', '夕陽夜景'],
          photo: 'assets/spots/d5_5_harukas.jpg',
          brief: '16 樓掃描周遊券 QR Code 換票直上 60 樓；16:49 日落，一次收齊白晝、夕陽與百萬夜景。',
          details: '室內恆溫且附高空乾淨洗手間。若想順逛對面天王寺公園聖誕市集，可於 17:15 下樓過天橋逛 25 分鐘再出發往梅田。',
          mapQuery: 'ハルカス300 展望台'
        },
        {
          id: 'd5_6',
          time: '18:15–19:50',
          title: 'すき焼 しゃぶしゃぶ つかだ KITTE大阪',
          tags: ['正餐', '建議訂位'],
          isMeal: true,
          mealSlot: '12.12 晚餐',
          photo: 'assets/spots/d5_6_tsukada.jpg',
          brief: '天王寺搭御堂筋線直達「梅田站」（15 分），進 KITTE 大阪 5F 享用一人一鍋和牛壽喜燒。',
          details: '2024 新開幕商場空間極度新穎潔淨，採「一人一鍋」衛生設計，主打關西風赤糖現煎 A5 黑毛和牛壽喜燒與涮涮鍋（蔬菜盤青蔥可依喜好不入鍋）。週六晚間強烈建議事前透過 Tabelog 或一休預約。',
          jpAddress: '大阪府大阪市北区梅田3-2-2 KITTE大阪 5F',
          mapQuery: 'すき焼 しゃぶしゃぶ つかだ KITTE大阪'
        }
      ],
      flexOptions: [
        {
          id: 'flex_tenshiba',
          slot: '17:15–17:45（阿倍野展望台對面 3 分鐘）',
          title: '天王寺公園 2026 聖誕市集（てんしば）',
          hours: '11/20–12/25 ｜ 每日 11:00–21:00 ｜ 免費入場',
          photo: 'assets/spots/flex_tenshiba.jpg',
          desc: '就在阿倍野 HARUKAS 過天橋對面，看完日落下樓即可順逛 25 分鐘拍大型聖誕木屋與燈海，完全免繞路。',
          mapQuery: 'てんしば クリスマスマーケット'
        },
        {
          id: 'flex_dojimahama',
          slot: '20:00–20:45（KITTE 晚餐後散步消化）',
          title: 'Osaka Dojimahama Tower 16F 免費夜景（WowUs）',
          hours: '每日 09:00–21:00 ｜ 免費入場・免預約',
          photo: 'assets/spots/flex_dojimahama.jpg',
          desc: '自 KITTE 大阪散步約 10 分鐘（或梅田搭 1 站至淀屋橋站步行 4 分）。2024 全新落成木質觀景空間，180 度俯瞰中之島水岸與御堂筋點燈。看完由淀屋橋站搭御堂筋線 10 分鐘直回東三國。*出發前查官網 wow-us.jp 確認無包場。',
          mapQuery: '大阪堂島浜タワー WowUs'
        },
        {
          id: 'flex_umedasky',
          slot: '20:00–21:30（KITTE 晚餐後，開最晚）',
          title: '梅田藍天大廈 2026 聖誕市集（Wonder Square）',
          hours: '11/13–12/25 ｜ 每日 12:00–22:00（樹點燈至 23:00）｜ 免費入場',
          photo: 'assets/spots/flex_umedasky.jpg',
          desc: '距 KITTE 大阪步行約 9 分鐘（穿越 Grand Green Osaka 公園即達），25 公尺巨型 LED 聖誕樹與德國木屋市集，開到 22:00 最無時間壓力。',
          mapQuery: '梅田スカイビル ワンダースクエア'
        }
      ]
    },
    {
      id: 'day6',
      dayNum: 'DAY 6',
      date: '12.13',
      weekday: '週日',
      area: '新大阪伴手禮 -> HARUKA 直達關西機場返台',
      riverStop: '關西空港',
      weather: '6°C – 12°C ｜ 回程航班 14:00',
      coverPhoto: 'assets/spots/d6_3_haruka.jpg',
      summary: '退房後叫計程車 5 分鐘抵 JR 新大阪站買早午餐與伴手禮，搭 10:58 全車指定席 HARUKA 19 號直達關西機場從容返台。',
      items: [
        {
          id: 'd6_1',
          time: '09:00–09:30',
          title: '退房 -> 計程車前往 JR 新大阪站',
          tags: ['交通'],
          brief: '拖大行李直接於住宿門口叫計程車 5 分鐘直達 JR 新大阪站，免扛行李走地鐵階梯。',
          details: '可於「票券頁」開啟新大阪車站日文司機字卡。',
          mapQuery: 'JR 新大阪駅'
        },
        {
          id: 'd6_2',
          time: '09:35–10:45',
          title: '新大阪站百名店早午餐與伴手禮採買',
          tags: ['正餐', '伴手禮'],
          isMeal: true,
          mealSlot: '12.13 早午餐',
          photo: 'assets/dining/d6_brunch_a.jpg',
          brief: '改札內「デ トゥット パンデュース（Tabelog 3.66 麵包百名店）」買早餐，順手買齊老爺爺起司蛋糕與 551 蓬萊。',
          details: '改札內外匯集大阪最齊全的伴手禮專櫃，買完熱咖啡與佛卡夏麵包正好帶上 HARUKA 指定席享用。',
          mapQuery: 'デ トゥット パンデュース エキマルシェ新大阪店'
        },
        {
          id: 'd6_3',
          time: '10:58–11:48',
          title: 'JR 特急 HARUKA 19 號 -> 關西國際機場',
          tags: ['交通', '21 號月台'],
          photo: 'assets/spots/d6_3_haruka.jpg',
          brief: 'JR 新大阪站 21 號月台發車，全車指定席 50 分鐘直達關西機場（早一班為 10:28 HARUKA 17 號）。',
          details: '車廂安靜整潔且設大型行李專屬置放區。11:48 抵機場距離 14:00 起飛剛好提前 2 小時 12 分鐘，報到託運最從容。',
          mapQuery: '関西国際空港駅'
        },
        {
          id: 'd6_4',
          time: '11:50–14:00',
          title: '星宇 JX823 報到・管制區午餐・返台接送',
          tags: ['航班', '正餐'],
          isMeal: true,
          mealSlot: '12.13 午餐',
          brief: '第 1 航廈報到出境後，於全新改裝國際線管制區美食廣場享用餐點，14:00 起飛返台。',
          details: '抵達桃園機場後搭乘已預約之專車返家，結束六天五夜關西之旅。',
          mapQuery: '関西国際空港 第1ターミナル'
        }
      ]
    }
  ],

  checklist: [
    { id: 'ck_1', group: '交通與票券', text: 'ICOCA / Suica 提前加值至少 ¥2,000（12/12 勝尾寺巴士全面無現金，來回 ¥1,600 不可車上加值）' },
    { id: 'ck_2', group: '交通與票券', text: '下載 USJ 官方 App 並預先掃描綁定 2 張門票（加速 12/09 搶任天堂整理券）' },
    { id: 'ck_3', group: '交通與票券', text: '關西樂享周遊券 2 張電子 QR Code 截圖備份於手機相簿（無網路也能掃）' },
    { id: 'ck_4', group: '交通與票券', text: '上 wondercruise.jp 免費預約 12/10（四）20:00 或 20:30 道頓堀夜間遊船' },
    { id: 'ck_5', group: '預約與整理券', text: '追蹤 LUCUA SOUTH 與 Nagano Market 官方 X，確認 12/10 梅田自嘲熊整理券規則' },
    { id: 'ck_6', group: '預約與整理券', text: '事前預約 12/10 晚餐「どら十」（僅 12 席）與 12/12 晚餐「つかだ KITTE大阪」' },
    { id: 'ck_7', group: '預約與整理券', text: '查詢 TableCheck 是否有 12/10「麦と麺助」FastPass 優先免排券' },
    { id: 'ck_8', group: '預約與整理券', text: '12/11 嵐山確認行程進度後，記得提前取消「豆腐料理 松枝」未使用的那個訂位時段' },
    { id: 'ck_9', group: '現金與保暖', text: '準備足夠日幣現金（12/08 たこ庵、Cafe & Bar Anthem、12/10 麦と麺助、三宮寄物櫃皆只收現金）' },
    { id: 'ck_10', group: '現金與保暖', text: '備妥防風外套、圍巾、暖暖包與行動電源（神戶海邊、嵐山 17:10 小火車、勝尾寺山區偏冷）' }
  ]
};
