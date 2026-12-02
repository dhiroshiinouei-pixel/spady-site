(() => {
  'use strict';

  // English, Simplified Chinese and Traditional Chinese. Japanese comes from the HTML.
  const translations = {
    "公式サイトの予約件数 ÷ 全予約件数 × 100": ["Website bookings ÷ total bookings × 100", "官网预订数 ÷ 总预订数 × 100", "官網訂房數 ÷ 總訂房數 × 100"],
    "ホテル・旅館のオーナー・支配人へ": ["For hotel and ryokan owners and managers", "给酒店与日式旅馆的业主和经理", "給飯店與日式旅館的業主及經理"],
    "口コミ返信の時間を、": ["Less time drafting replies.", "少花时间写回复，", "少花時間寫回覆，"],
    "おもてなしへ。": ["More time for guests.", "多留时间待客。", "把時間留給住客。"],
    "チェックインが重なる夕方、外国語の口コミまで手が回らない。口コミ365のAIが返信を下書きします。スタッフは内容を確かめ、その日のやり取りを添えて返信できます。": ["When several guests arrive at once, a review in another language can wait all evening. With Kuchikomi365, AI drafts a reply. Your team checks the details and adds a personal note from the stay.", "傍晚好几位客人同时入住时，外语评价往往顾不上回复。口コミ365 的 AI 可以先拟好草稿，员工核对内容、补上当天与住客交流的细节，就能回复。", "傍晚好幾組客人同時入住時，外語評論往往顧不上回覆。口コミ365 的 AI 可以先擬好草稿，員工確認內容，再補上當天與住客互動的細節就能回覆。"],
    "多言語アンケート": ["Multilingual guest surveys", "多语言住客问卷", "多語住客問卷"],
    "山梨県の1施設の実績。出典：口コミ365公式「導入事例」。": ["Results from one property in Yamanashi, published in Kuchikomi365’s case studies.", "山梨县一家住宿设施的实际结果。来源：口コミ365 官方案例。", "山梨縣一家旅宿的實際成果。出處：口コミ365 官方案例。"],
    "82件は導入から4か月間に増えた口コミの数です。順位は「山梨 サウナ」で検索した際の本部公表値で、計測日・地点の記載はありません（2026年12月2日確認）。": ["The 82 reviews were added in the first four months. The rank is the one Kuchikomi365 reports for the Japanese search “山梨 サウナ” (Yamanashi sauna). The case study does not specify the ranking date or search location. Checked 2 December 2026.", "82条是使用服务后四个月内新增的评价数。排名是口コミ365总部公布的日语关键词“山梨 サウナ”（山梨桑拿）搜索结果，未注明测量日期或地点。核对日期：2026年12月2日。", "82則為導入後四個月的新增評論數。排名為口コミ365總部公布的日文關鍵字「山梨 サウナ」（山梨三溫暖）搜尋結果，未註明量測日期或地點。核對日期：2026年12月2日。"],
    "訪日客の宿探し": ["Planning a stay in Japan", "访日旅客如何找住宿", "訪日旅客如何找住宿"],
    "旅の前に、": ["Help travellers find your property ", "让旅客在出发前，", "讓旅客在出發前，"],
    "地図で見つけてもらう。": ["before they leave home.", "就能在地图上找到您。", "就能在地圖上找到您。"],
    "旅行者は、宿の名前を知らなくても「地名＋ryokan」「駅名＋hotel」で候補を探せます。口コミ365で自館に合う検索語の順位を追い、地図を開いた方に次の三つが伝わるかを確かめます。": ["Travellers who don’t know your name can search for an area plus “ryokan” or a station plus “hotel”. Track the terms that fit your property with Kuchikomi365, then check whether your listing answers these three questions.", "旅客即使不知道旅馆名称，也可以用地名加“ryokan”或车站名加“hotel”来找住宿。通过口コミ365追踪与自家旅馆相关的关键词排名，再看看地图上的信息能不能回答以下三个问题。", "旅客即使不知道旅宿名稱，也能用地名加上「ryokan」或車站名加上「hotel」來找住宿。透過口コミ365追蹤符合自家旅宿的關鍵字排名，再看看地圖上的資訊能否回答以下三個問題。"],
    "次の繁忙期までに、何から見直しますか。": ["What could you improve before the next busy season?", "下一个旺季前，先改进什么？", "下一個旺季前，先改善什麼？"],
    "無料診断では、自館の検索順位と実際に届いた口コミを本部担当者と見ながら、いまの人手で取り組める改善を相談できます。": ["In a free assessment, review your Maps rankings and recent guest feedback with a Kuchikomi365 adviser. Discuss what your current team can realistically take on.", "免费诊断时，您可以和口コミ365顾问一起查看自家旅馆的搜索排名与实际收到的评价，讨论现有团队可以先做哪些改进。", "免費診斷時，您可以和口コミ365顧問一起檢視旅宿的搜尋排名與實際收到的評論，討論現有人手可以先做哪些改善。"],
    "ホテル・旅館のオーナーと支配人向け。外国語の口コミへの返信をAIが下書きし、旅の前に宿を探す方にGoogleマップで自館の魅力を伝えます。宿泊施設の導入実績、自社予約比率の見方、無料診断をご案内します。": ["For hotel and ryokan managers: draft multilingual review replies with AI and help travellers find your property on Maps before they arrive. See a lodging case study, learn how to track direct bookings and request a free assessment.", "面向酒店与日式旅馆的业主和经理。用 AI 起草外语评价回复，让旅客在出发前通过 Google 地图了解您的旅馆。查看住宿业案例、官网预订占比的跟踪方法，并申请免费诊断。", "給飯店與日式旅館業主及經理。用 AI 擬定外語評論回覆，讓旅客在出發前透過 Google 地圖了解您的旅宿。查看旅宿案例、官網訂房占比的追蹤方式，並申請免費診斷。"],
    "返信にかかる時間は、どう比べればよいですか？": ["How can we measure the time we spend replying?", "怎样比较回复评价所花的时间？", "如何比較回覆評論花了多少時間？"],
    "たとえば導入前後に1週間ずつ、外国語の口コミに返信した件数と作業時間を記録します。下書きから確認・修正、送信まで含めて1件あたりの時間を比べると、自館での変化を把握できます。": ["For example, log the number of reviews in other languages you reply to and the minutes spent for one week before adoption and one week after. Include drafting, checking, editing and sending, then compare minutes per reply.", "例如，在使用前后各选一周，记录回复外语评价的条数与花费的时间。从起草、核对、修改到发送全部计入，再比较每条回复的平均耗时。", "例如，在導入前後各選一週，記下回覆外語評論的則數與時間。從起草、確認、修改到送出都計入，再比較每則回覆的平均耗時。"],
    "フロントの課題": ["Front desk challenges", "前台难题", "櫃檯難題"],
    "自社予約とOTA手数料": ["Direct bookings and OTA commissions", "官网预订与 OTA 佣金", "官網訂房與 OTA 佣金"],
    "海外のお客様を、": ["Help overseas guests ", "让海外旅客", "讓海外旅客"],
    "宿の公式予約へ。": ["book on your website.", "在您的官网预订", "從您的官網訂房"],
    "予約サイトに支払う手数料を抑えたい。まず、海外のお客様と同じように、英語表示のスマホで自館を探してみてください。Googleマップから宿の公式サイトを開き、希望日の空室と料金までたどれますか。": ["Looking to reduce booking-site commissions? Try finding your property on a phone set to English, as an overseas guest might. From Google Maps, open your official website. Can you find a room and its price for the dates you want?", "想减轻预订平台的佣金负担？试着把手机切换为英语，像海外旅客一样寻找自家旅馆。从 Google 地图打开官网，能否查到所选日期的空房和价格？", "想減輕訂房平台的佣金負擔？試著把手機切換成英語，像海外旅客一樣尋找自家旅宿。從 Google 地圖開啟官網，能否找到想入住日期的空房與房價？"],
    "公式サイトからの予約は増えたか": ["Are more bookings coming through your website?", "官网预订是否增加了？", "官網訂房是否增加了？"],
    "予約台帳で、自社サイトからの予約が全体の何％を占めるかを比べます。": ["Use your booking records to compare the share of guests booking on your own website.", "通过预订台账，比较官网订单占全部订单的比例。", "利用訂房紀錄，比較官網訂單占全部訂單的比例。"],
    "予約サイトにいくら支払ったか": ["How much did you pay in booking commissions?", "向预订平台支付了多少佣金？", "付給訂房平台多少佣金？"],
    "宿泊予約サイト（OTA）の請求明細で販売手数料を合計し、同じ宿泊月のOTA経由の売上と並べます。": ["Add up the commissions on your online travel agency (OTA) statements. Compare the total with revenue from OTA bookings for stays in the same month.", "汇总在线旅行平台（OTA）账单上的销售佣金，再与同一入住月份来自 OTA 订单的收入对照。", "加總線上旅行社（OTA）帳單上的銷售佣金，再與同一入住月份來自 OTA 訂單的營收對照。"],
    "導入後の1か月と前年同月を、施設ごとに比較します。予約件数は宿泊日を基準にし、どちらもキャンセル分を除いて集計します。": ["For the same property, compare one month after adoption with that month a year earlier. Count bookings by date of stay and exclude cancellations from both periods.", "比较同一家旅馆使用服务后的一个月与上一年同期的数据。按入住日期统计订单，两个时期都扣除取消的订单。", "比較同一家旅宿採用服務後的一個月與去年同期的資料。按入住日期統計訂單，兩個期間都排除取消的訂單。"],
    "フロントの一日": ["A day at the front desk", "前台的一天", "櫃檯的一天"],
    "お迎えが続くと、": ["When guests keep arriving, ", "客人接连抵达时，", "旅客接連抵達時，"],
    "後回しになる仕事。": ["what has to wait?", "哪些工作只能先放一放？", "哪些工作只能先擱著？"],
    "外国語の口コミ返信": ["Replying across languages", "回复外语评价", "回覆外語評論"],
    "返信を書きかけたところで、次のチェックイン。": ["You start a reply. The next guest arrives.", "评价刚回复到一半，又有客人来办入住。", "評論回到一半，下一位旅客已來辦入住。"],
    "AIが外国語の口コミへの返信を下書きします。スタッフは滞在中のやり取りに合わせて手直しして送信。文面を一から考える手間を減らし、お迎えに時間を使えます。": ["AI drafts a reply in the guest’s language. Staff can add a detail from the stay, check the wording and send it. That leaves more time to welcome the next arrival.", "AI 会用住客的语言起草回复。员工可补充入住期间的细节，核对后发送。省下从头斟酌措辞的时间，就能多花点时间迎接客人。", "AI 會用住客的語言擬好回覆。員工可補上入住期間的互動，確認後送出。省下從頭斟酌措辭的時間，就能多花點時間迎接旅客。"],
    "送迎のご案内": ["Shuttle directions", "接驳车乘车指引", "接駁車搭乘指引"],
    "乗り場を変えてから、同じ問い合わせが続く。": ["The pickup point moved. Guests keep calling.", "上车地点改了，前台还是反复接到同样的电话。", "上車地點改了，櫃檯還是反覆接到同樣的來電。"],
    "Googleマップの案内に、駅の出口番号と目印の写真を載せます。チェックアウト時には、多言語アンケートで「乗り場は見つかりましたか」とひと言。案内のどこが伝わったかを確かめられます。回答も口コミ投稿も任意です。": ["Add the station exit number and a photo of the landmark to your Google Maps listing. At checkout, ask “Was the pickup point easy to find?” in a multilingual survey. The answers tell you whether the directions worked. Guests choose whether to answer or post a review.", "在 Google 地图上的酒店信息中注明车站出口编号，并配上地标照片。退房时，通过多语言问卷问一句：“上车地点好找吗？” 看看指引是否清楚。填写问卷和发表评价都由住客自行决定。", "在 Google 地圖的旅宿資訊中註明車站出口編號，再放上地標照片。退房時透過多語問卷問一句：「上車地點好找嗎？」就能知道指引是否清楚。是否填問卷、發表評論，都由住客自行決定。"],
    "夜勤からの引き継ぎ": ["Handover from the night shift", "夜班交接", "夜班交接"],
    "朝礼で話せるのは、直近の口コミだけ。": ["Only the latest review makes it to the morning briefing.", "晨会上只来得及谈最近的一条评价。", "晨會只來得及談最近的一則評論。"],
    "AIが口コミを読み、繰り返し挙がる話題を整理します。朝食の待ち時間を気にする声が続くなら、混みやすい時間帯をチェックイン時にお伝えする。次のシフトの接客に、宿泊客の声を生かせます。": ["AI groups themes that recur in reviews. If guests often mention waiting for breakfast, the next shift can tell new arrivals when the dining room gets busy. Feedback from one stay can help the next guest.", "AI 会归纳多条评价中反复出现的话题。如果经常有住客提到早餐要排队，接班的员工就可以在客人入住时告知用餐高峰时段。", "AI 會整理多則評論中反覆出現的話題。如果住客常提到早餐要排隊，接班的員工就能在旅客入住時提醒用餐尖峰時段。"],
    "Spadyからのご紹介": ["A note from Spady", "来自 Spady 的推荐", "來自 Spady 的推薦"],
    "広告を出す前に、": ["Before running ads, ", "投放广告前，", "投放廣告前，"],
    "私ならGoogleマップを整えます。": ["I’d start with the Google Maps listing.", "我会先完善 Google 地图上的住宿信息。", "我會先整理好 Google 地圖上的旅宿資訊。"],
    "私は、店舗や事業者のMeta広告とLINE公式アカウントの構築を支援しています。": ["I help shops and other businesses run ads on Meta and set up their LINE Official Accounts.", "我协助商家投放 Meta 广告，并建立 LINE 官方账号。", "我協助商家投放 Meta 廣告，並建置 LINE 官方帳號。"],
    "「駅から宿までどう歩くのか」「部屋は写真の印象どおりか」。広告で宿を知った方も、予約の前に地図や口コミで確かめたいことがあります。宿の良さがそこで伝わるように、宿泊施設のオーナーの皆さまに口コミ365をご紹介しています。": ["“How do I walk there from the station? Does the room look like the photos?” Guests who discover a property through an ad may still turn to Maps and guest reviews before booking. I recommend Kuchikomi365 to hotel and ryokan owners to help those guests get a real sense of the stay.", "“从车站怎么走到旅馆？”“客房和照片里看起来一样吗？” 旅客即使通过广告认识了您的旅馆，预订前也会看看地图和住客评价。我向酒店与日式旅馆业主推荐口コミ365，希望旅客在查找这些信息时，也能了解您旅馆的特色。", "「從車站怎麼走到旅館？」「客房和照片裡看起來一樣嗎？」旅客即使透過廣告認識了您的旅宿，訂房前也會看看地圖與住客評論。我向旅宿業主推薦口コミ365，希望旅客查找這些資訊時，也能看見您旅宿的特色。"],
    "Spady 代表　井上 博史": ["Hiroshi Inoue, founder of Spady", "Spady 创办人　井上博史", "Spady 創辦人　井上博史"],
    "拠点：北海道・小樽": ["Based in Otaru, Hokkaido, Japan", "所在地：日本北海道小樽", "所在地：日本北海道小樽"],
    "お申し込みとオンライン診断は無料です。導入をご希望の場合は、施設数に応じた料金と契約条件を本部担当者にご確認ください。": ["Requesting and attending the online assessment is free. If you wish to subscribe, confirm pricing for your property count and contract terms with Kuchikomi365.", "申请与线上诊断免费。如希望开通，请向口コミ365总部确认按设施数量计算的费用及合同条件。", "申請與線上診斷免費。如希望導入，請向口コミ365總部確認各據點費用及合約條件。"],
    "料金とサポート": ["Pricing and support", "费用与支持", "費用與支援"],
    "宿の運用を、誰がどこまで担当する？": ["Who does what day to day?", "日常运营由谁负责？", "日常營運由誰負責？"],
    "Spadyが主にご紹介する有料プラン": ["Paid plan typically introduced by Spady", "Spady 主要介绍的付费方案", "Spady 主要介紹的付費方案"],
    "月額33,000円（税込）": ["¥33,000/month (tax included)", "每月33,000日元（含税）", "每月33,000日圓（含稅）"],
    "最低利用期間：3か月": ["Minimum term: 3 months", "最短使用期：3个月", "最短使用期：3個月"],
    "初期費用の有無、対象施設数、追加費用は無料診断時に本部へご確認ください。": ["Ask Kuchikomi365 about any setup fee, number of properties covered and additional charges during the free assessment.", "请在免费诊断时向总部确认是否有初始费用、包含的设施数与额外费用。", "請在線上免費診斷時向總部確認是否有開辦費、涵蓋的設施數與額外費用。"],
    "申込み・オンライン診断は無料。申込時に契約・支払いはありません。": ["The request and online assessment are free. No contract or payment is required when you apply.", "申请和线上诊断免费。提交申请时不签约、不付款。", "申請與線上診斷免費。送出申請時不簽約、不付款。"],
    "本部が支援すること": ["Kuchikomi365 support", "总部提供的支持", "總部提供的支援"],
    "イエロ株式会社が、宿泊客向けアンケートやAI返信の初期設定を支援します。オンライン無料診断では、Googleマップでの見え方を一緒に確認し、改善の優先順位を相談できます。": ["Yello Inc. supports the initial setup of the guest survey and AI reply settings. In the free online assessment, its team reviews your Google Maps listing with you and discusses what to improve first.", "Yello 株式会社协助设置住客问卷和 AI 回复。其团队会在线上免费诊断中与您查看 Google 地图信息，并讨论优先改善事项。", "Yello 株式會社協助設定住客問卷與 AI 回覆。團隊會在線上免費診斷中與您檢視 Google 地圖資訊，討論優先改善項目。"],
    "AIが支援すること": ["What AI helps with", "AI 协助的事项", "AI 協助的事項"],
    "AIが口コミ返信や最新情報の投稿を定期的に支援します。本部の担当者がすべての返信・投稿を代筆するサービスではありません。自動公開や確認の設定は導入前にご確認ください。": ["AI regularly assists with review replies and updates. This is not a service in which a person writes every reply and update for you. Confirm review and automatic publishing settings before subscribing.", "AI 定期协助回复评价和发布最新信息，并非由总部人员代写所有内容。开通前请确认人工核对与自动发布的设置。", "AI 定期協助回覆評論與發布最新資訊，並非由總部人員代寫所有內容。導入前請確認人工核對與自動發布的設定。"],
    "施設側で行うこと": ["What your property handles", "住宿设施负责的事项", "旅宿據點負責的事項"],
    "入口やチェックイン条件の変更、客室写真などは施設側で用意します。複数施設では更新の担当と確認の頻度を決め、施設ごとのばらつきを減らします。返信に事実誤認がないか確認し、管理画面で口コミや順位の変化を見て次の改善に生かします。宿泊予約サイトの口コミ返信・在庫や予約の管理は、この案内の対象外です。": ["Your team prepares accurate entrance and check-in details and room photos. If you run several properties, assign owners and set a review cadence for listing updates. Check replies for errors and use review and ranking trends to guide improvements. This offer does not cover OTA review replies, inventory, or booking management.", "由设施方准备准确的入口、入住规定及客房照片；多家设施可明确更新负责人和检查频率。核对回复内容，并参考评价与排名变化开展改善。本介绍不涵盖在线旅游平台的评价回复、库存或预订管理。", "由旅宿端準備正確的入口、入住規定與客房照片；多個據點可明確指定更新負責人與檢查頻率。核對回覆內容，並參考評論與排名變化著手改善。本介紹不包含訂房平台的評論回覆、房量或訂單管理。"],
    "ご紹介・申込受付はSpady（井上博史）、無料診断・導入のご相談とサービス提供は口コミ365本部（イエロ株式会社）が担当します。": ["Spady (Hiroshi Inoue) introduces the service and receives your request. Kuchikomi365 (Yello Inc.) handles the free assessment, subscription questions, and service delivery.", "Spady（井上博史）负责介绍与接收申请。免费诊断、开通咨询与服务由口コミ365总部（Yello 株式会社）负责。", "Spady（井上博史）負責介紹與受理申請。免費診斷、導入諮詢與服務由口コミ365總部（Yello 株式會社）負責。"],
    "料金": ["Pricing", "费用", "費用"],
    "宿の評価をAI分析": ["AI review analysis", "AI 分析住客评价", "AI 分析住客評論"],
    "Googleマップの順位計測": ["Google Maps rankings", "地图排名追踪", "地圖排名追蹤"],
    "口コミ365公式チャンネル": ["Official Kuchikomi365 channel", "口コミ365 官方频道", "口コミ365 官方頻道"],
    "公式動画で見る口コミ365": ["Meet Kuchikomi365 in the official video", "观看口コミ365官方介绍视频", "觀看口コミ365官方介紹影片"],
    "口コミ365の公式動画を再生": ["Play the official Kuchikomi365 video", "播放口コミ365官方视频", "播放口コミ365官方影片"],
    "ヒカル・入江社長が高評価した口コミ365とは？": ["What is Kuchikomi365, the service praised by Hikaru and company president Irie?", "Hikaru 和入江社长好评的口コミ365是什么？", "Hikaru 和入江社長讚譽的口コミ365 是什麼？"],
    "プレーヤーを読み込み直す": ["Reload the player", "重新加载播放器", "重新載入播放器"],
    "ホテル・旅館のAI搭載型MEO・口コミ対策｜口コミ365 無料診断": [
      "Google Maps and AI review tools for hotels and ryokan | Kuchikomi365",
      "酒店与日式旅馆的地图推广与 AI 评价管理｜口コミ365",
      "飯店與日式旅館的地圖行銷與 AI 評論管理｜口コミ365"
    ],
    "本文へ移動": [
      "Skip to content",
      "跳至正文",
      "跳至主要內容"
    ],
    "口コミ365 ページ先頭へ": [
      "Kuchikomi365 — back to top",
      "口コミ365，返回页首",
      "口コミ365，回到頁首"
    ],
    "口コミ": [
      "Kuchikomi",
      "口コミ",
      "口コミ"
    ],
    "Spady 紹介窓口": [
      "Referred by Spady",
      "Spady 推荐",
      "Spady 推薦"
    ],
    "ページ内メニュー": [
      "Page navigation",
      "本页导航",
      "頁面導覽"
    ],
    "宿泊施設の実績": [
      "Case study",
      "住宿业案例",
      "旅宿案例"
    ],
    "よくあるご質問": [
      "FAQ",
      "常见问题",
      "常見問題"
    ],
    "Language / 言語 / 語言": [
      "Language",
      "语言",
      "語言"
    ],
    "無料診断を申し込む": [
      "Request a free assessment",
      "申请免费诊断",
      "申請免費診斷"
    ],
    "宿のGoogleマップを無料診断": [
      "Get my free Maps assessment",
      "免费诊断我的地图信息",
      "免費檢視旅宿的地圖資訊"
    ],
    "宿泊施設の実績を見る": [
      "See the case study",
      "查看住宿业案例",
      "查看旅宿案例"
    ],
    "宿泊施設の導入事例": [
      "Lodging case study",
      "住宿业应用案例",
      "旅宿業應用案例"
    ],
    "郷音": [
      "郷音",
      "郷音",
      "郷音"
    ],
    "山梨県｜グランピング＆サウナ by ReZARD": [
      "Yamanashi Prefecture · Glamping & sauna by ReZARD",
      "山梨县｜ReZARD 豪华露营与桑拿设施",
      "山梨縣｜ReZARD 豪華露營與三溫暖設施"
    ],
    "導入4か月の口コミ増加数": [
      "New reviews in four months",
      "使用四个月新增评价",
      "採用後四個月新增評論"
    ],
    "件": [
      " reviews",
      "条",
      "則"
    ],
    "「山梨 サウナ」の検索順位": [
      "Map rank for “Yamanashi sauna” in Japanese",
      "日文“山梨 桑拿”搜索排名",
      "日文「山梨 三溫暖」搜尋排名"
    ],
    "圏外": [
      "Unranked",
      "榜外",
      "榜外"
    ],
    "位": [
      "st",
      "名",
      "名"
    ],
    "数字の出典と条件": [
      "Where the figures come from",
      "数据来源及统计范围",
      "數據來源與統計範圍"
    ],
    "畳の和室に二組の布団が並ぶ客室": [
      "Two futons laid side by side in a tatami guest room",
      "榻榻米客房里并排铺着两套日式被褥",
      "榻榻米和室裡並排鋪著兩套日式寢具"
    ],
    "和室の寝具が分かる客室写真の例": [
      "A room photo that shows guests what the bedding looks like",
      "通过客房照片展示和室的寝具",
      "用客房照片呈現和室的寢具"
    ],
    "立地とアクセス": [
      "Location and directions",
      "位置与交通",
      "位置與交通"
    ],
    "駅のどの出口から向かう？": [
      "Which station exit should I take?",
      "从车站哪个出口走？",
      "該走車站的哪個出口？"
    ],
    "地図のピンが示す場所と、宿泊客が実際に入る玄関は同じでしょうか。駅の出口や送迎バスの乗り場まで書いておくと、初めての方も道順をたどれます。": [
      "Does your map pin point to the entrance guests actually use? Identify the station exit and shuttle pickup point so first-time visitors can follow the route.",
      "地图上的定位是住客实际使用的入口吗？写清车站出口和接驳车上车点，第一次来的旅客也能顺利找到路。",
      "地圖上的定位是旅客實際使用的入口嗎？寫清楚車站出口和接駁車上車處，初次來訪的旅客也能循著指引抵達。"
    ],
    "客室と設備": [
      "Rooms and amenities",
      "客房与设施",
      "客房與設備"
    ],
    "ベッドの部屋？　お風呂は共用？": [
      "Is there a bed? Is the bath shared?",
      "房间里有床吗？浴室是共用的吗？",
      "房內有床嗎？浴室是共用的嗎？"
    ],
    "和室と洋室、客室風呂と大浴場。写真に部屋タイプや設備名を添えると、旅行者が自分の希望と照らし合わせやすくなります。": [
      "Tatami or Western-style room? Private or communal bath? Label each photo with the room type or amenity so guests can decide whether it suits them.",
      "是和室还是西式客房？是房内浴室还是公共浴场？在照片旁注明房型和设施，旅客就能判断是否符合自己的需要。",
      "是和室還是西式客房？是房內浴室還是公共浴池？在照片旁標示房型和設備，旅客就能判斷是否符合自己的需求。"
    ],
    "チェックイン": [
      "Check-in",
      "办理入住",
      "辦理入住"
    ],
    "夜の到着は何時まで？": [
      "How late can I check in?",
      "晚上最晚几点能入住？",
      "晚上最晚幾點可以入住？"
    ],
    "受付時間、夜間の入口、到着が遅れるときの連絡先。フロントでいつも答えている内容を、到着前にも確認できるようにします。": [
      "List reception hours, the entrance to use after dark and whom to call if delayed. Guests can get the same answers before arrival that they would at the front desk.",
      "写明前台接待时间、夜间入口和晚到时的联系方式，让旅客在抵达前就能找到平时需要询问前台的信息。",
      "列出櫃檯服務時間、夜間入口與晚到時的聯絡方式，讓旅客在抵達前就能找到平常需要詢問櫃檯的資訊。"
    ],
    "宿の格子戸を開けて迎える和装の女性": [
      "A woman in kimono welcoming guests at an inn’s wooden lattice door",
      "一位身穿和服的女性拉开旅馆的格子门迎客",
      "一位身穿和服的女性拉開旅館的格子門迎客"
    ],
    "玄関でのお迎えを写したイメージ写真": [
      "Illustrative photo of a welcome at the entrance",
      "在入口迎接住客的情景示意照片",
      "在入口迎接旅客的情境示意照片"
    ],
    "お申し込みの前に": [
      "Before you apply",
      "申请前须知",
      "申請前須知"
    ],
    "診断の前に何を準備すればよいですか？": [
      "What should I prepare?",
      "诊断前需要准备什么？",
      "診斷前需要準備什麼？"
    ],
    "施設名を入力し、相談したいことをお選びください。「夜に入口が分かりにくいと言われた」など、宿泊客から実際に聞いたひと言でも相談できます。": [
      "Enter your property name and choose a topic. You may add a note such as “Guests struggle to find the entrance at night.”",
      "请填写住宿设施名称并选择咨询主题。可补充住客反馈，例如“晚上入口不太好找”。",
      "請填寫旅宿名稱並選擇諮詢主題。可補充旅客回饋，例如「晚上不太容易找到入口」。"
    ],
    "申し込むと、すぐに結果が届きますか？": [
      "When will the assessment take place?",
      "提交申请后多久能拿到结果？",
      "提出申請後，何時可以得到結果？"
    ],
    "送信後、このページに受付完了が表示されます。その後、口コミ365本部がお電話で日程を調整し、オンラインで宿の掲載内容を一緒に確認します。": [
      "You’ll see confirmation on this page after submitting the form. The Kuchikomi365 team will then call to arrange an online meeting to review your property’s listing together.",
      "提交表单后，本页会显示受理成功。随后口コミ365团队会致电与您商定时间，在线一起查看旅馆的地图信息。",
      "送出表單後，本頁會顯示已受理。接著口コミ365團隊會致電與您約定時間，線上一起檢視旅宿的地圖資訊。"
    ],
    "相談やサービスの利用にいくらかかりますか？": [
      "What does it cost?",
      "咨询和使用服务如何收费？",
      "諮詢和使用服務如何收費？"
    ],
    "複数の施設をまとめて相談できますか？": [
      "Can we discuss several properties at once?",
      "可以同时咨询多家住宿设施吗？",
      "可以一次諮詢多間旅宿嗎？"
    ],
    "申込欄で運営施設数を選び、対象施設は任意の補足欄にご記入いただけます。ご希望に合わせて、本部担当者が診断の進め方をご案内します。": [
      "Select how many properties you operate. You can list the ones you want to discuss in the optional details field. The team will explain how the assessment can cover your needs.",
      "请选择经营的住宿设施数量，可在补充说明栏列出希望诊断的设施。团队会根据您的需求说明如何进行诊断。",
      "請選擇經營的旅宿數量，可在補充說明欄列出希望診斷的旅宿。團隊會依您的需求說明診斷的進行方式。"
    ],
    "写真について": [
      "Photo credits",
      "照片来源",
      "照片來源"
    ],
    "写真提供：ぱくたそ。銀山温泉の写真はカズキヒロ、和室とお迎えの写真はすしぱくが撮影。お迎えの場面のモデルはyumikoです。": [
      "Photos courtesy of Pakutaso. Ginzan Onsen was photographed by Kazuki Hiro. The guest room and welcome scene were photographed by Sushipaku. The model in the welcome scene is yumiko.",
      "照片由 Pakutaso 提供。银山温泉照片由 Kazuki Hiro 拍摄，和室及迎客场景由 Sushipaku 拍摄。迎客场景的模特为 yumiko。",
      "照片由 Pakutaso 提供。銀山溫泉照片由 Kazuki Hiro 拍攝，和室與迎客情境由 Sushipaku 拍攝。迎客情境的模特兒為 yumiko。"
    ],
    "申込情報の取り扱い": [
      "How we handle your information",
      "申请信息的处理方式",
      "申請資料的處理方式"
    ],
    "rank-number": [
      "1",
      "第1",
      "第1"
    ],
    "圏外から1位": [
      "From unranked to first place",
      "从未上榜升至第1名",
      "從未上榜升至第1名"
    ]
  };

  const languages = ['en', 'zh-Hans', 'zh-Hant'];
  const storageKey = 'spady-k365-meo-tool3-language';

  function supportedLanguage(value) {
    const parts = String(value || '').toLowerCase().split(/[-_]/);
    if (parts[0] === 'ja' || parts[0] === 'en') return parts[0];
    if (parts[0] !== 'zh') return '';
    if (parts.includes('hant')) return 'zh-Hant';
    if (parts.includes('hans')) return 'zh-Hans';
    return parts.some(region => ['tw', 'hk', 'mo'].includes(region)) ? 'zh-Hant' : 'zh-Hans';
  }

  function init() {
    const select = document.getElementById('lpLanguage');
    if (!select) return;

    const entries = [];
    function collect(node, attribute, original) {
      const source = original.trim();
      const key = (!attribute && node.parentElement.dataset.copy) || source;
      if (Object.hasOwn(translations, key)) entries.push({ node, attribute, original, source, key });
    }

    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.parentElement.closest('#reserve,script,style,noscript,svg,[lang]:not(html)')) {
        collect(node, null, node.data);
      }
    }

    const attributes = ['alt', 'title', 'aria-label', 'aria-description', 'aria-valuetext', 'placeholder'];
    for (const element of document.querySelectorAll(attributes.map(name => '[' + name + ']').join(','))) {
      if (element.closest('#reserve')) continue;
      for (const name of attributes) {
        if (element.hasAttribute(name)) collect(element, name, element.getAttribute(name));
      }
    }
    for (const meta of document.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"]')) {
      collect(meta, 'content', meta.content);
    }

    function apply(language) {
      const index = languages.indexOf(language);
      for (const { node, attribute, original, source, key } of entries) {
        const translation = translations[key]?.[index];
        const value = typeof translation === 'string' ? original.replace(source, () => translation) : original;
        if (attribute) node.setAttribute(attribute, value);
        else node.data = value;
      }
      document.documentElement.lang = language;
      select.value = language;
      document.dispatchEvent(new CustomEvent('k365-language', { bubbles: true, detail: { language } }));
    }

    let saved = '';
    try { saved = localStorage.getItem(storageKey); } catch {}
    const requested = new URL(location.href).searchParams.get('lang');
    const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
    apply(supportedLanguage(requested) || supportedLanguage(saved) || browserLanguages.map(supportedLanguage).find(Boolean) || 'ja');
    select.closest('.locale').hidden = false;

    select.addEventListener('change', () => {
      const language = select.value;
      if (language !== 'ja' && !languages.includes(language)) return;
      apply(language);
      try { localStorage.setItem(storageKey, language); } catch {}
      try {
        const url = new URL(location.href);
        url.searchParams.set('lang', language);
        history.replaceState(history.state, '', url);
      } catch {}
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
