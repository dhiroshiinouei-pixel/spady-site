(() => {
  'use strict';

  // English, Simplified Chinese and Traditional Chinese. Japanese comes from the HTML.
  const translations = {
    "Spadyからのご紹介": ["A note from Spady", "来自 Spady 的推荐", "來自 Spady 的推薦"],
    "広告を出す前に、": ["Before running ads, ", "投放广告前，", "投放廣告前，"],
    "私ならGoogleマップを整えます。": ["I’d start with the Google Maps listing.", "我会先完善 Google 地图上的住宿信息。", "我會先整理好 Google 地圖上的旅宿資訊。"],
    "私は、店舗や事業者のMeta広告とLINE公式アカウントの構築を支援しています。": ["I help shops and other businesses run ads on Meta and set up their LINE Official Accounts.", "我协助商家投放 Meta 广告，并建立 LINE 官方账号。", "我協助商家投放 Meta 廣告，並建置 LINE 官方帳號。"],
    "「駅から宿までどう歩くのか」「部屋は写真の印象どおりか」。広告で宿を知った方も、予約の前に地図や口コミで確かめたいことがあります。宿の良さがそこで伝わるように、宿泊施設のオーナーの皆さまに口コミ365をご紹介しています。": ["“How do I walk there from the station? Does the room look like the photos?” Guests who discover a property through an ad may still turn to Maps and guest reviews before booking. I recommend Kuchikomi365 to hotel and ryokan owners to help those guests get a real sense of the stay.", "“从车站怎么走到旅馆？”“客房和照片里看起来一样吗？” 旅客即使通过广告认识了您的旅馆，预订前也会看看地图和住客评价。我向酒店与日式旅馆业主推荐口コミ365，希望旅客在查找这些信息时，也能了解您旅馆的特色。", "「從車站怎麼走到旅館？」「客房和照片裡看起來一樣嗎？」旅客即使透過廣告認識了您的旅宿，訂房前也會看看地圖與住客評論。我向旅宿業主推薦口コミ365，希望旅客查找這些資訊時，也能看見您旅宿的特色。"],
    "Spady 代表　井上 博史": ["Hiroshi Inoue, founder of Spady", "Spady 创办人　井上博史", "Spady 創辦人　井上博史"],
    "拠点：北海道・小樽": ["Based in Otaru, Hokkaido, Japan", "所在地：日本北海道小樽", "所在地：日本北海道小樽"],
    "ホテル・旅館の支配人・運営責任者へ": ["For hotel and ryokan owners and managers", "面向酒店与日式旅馆的经营者和运营负责人", "給飯店與日式旅館的經營者和營運主管"],
    "フロントが忙しくても、": ["Even when the front desk is busy,", "即使前台忙碌，", "即使櫃檯忙碌，"],
    "地図と口コミを整える。": ["keep your Maps listing and replies up to date.", "也能持续维护地图信息与评价。", "也能持續維護地圖資訊與評論。"],
    "外国語の口コミ返信をAIで支援。入口やチェックインなど、到着前に知りたい情報も見直せます。": ["Use AI to assist with replies to reviews in other languages, and review information guests need before arrival, from the entrance to check-in.", "借助 AI 处理外语评价回复，并检查旅客抵达前所需的入口、入住等信息。", "用 AI 協助回覆外語評論，並檢視旅客抵達前所需的入口、入住等資訊。"],
    "本部が公表した数値です。口コミは導入後4か月間の増加数、順位は「山梨 サウナ」の検索結果です。予約件数・売上を示す数字ではありません（2026年11月30日確認）。": ["Figures published by Kuchikomi365: new reviews in the first four months and the ranking for “山梨 サウナ” (Yamanashi sauna). These are not booking or revenue figures. Checked November 30, 2026.", "数据由口コミ365总部公布：上线后四个月的新增评价数，以及“山梨 サウナ”（山梨桑拿）的搜索排名。不代表预订量或营业额。查阅日期：2026年11月30日。", "資料由口コミ365總部公布：導入後四個月的新增評論數，以及「山梨 サウナ」（山梨三溫暖）的搜尋排名。不代表訂房量或營收。查閱日期：2026年11月30日。"],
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
    "全業種で導入1万店舗を突破（口コミ365本部公表）。": ["Kuchikomi365 reports adoption by over 10,000 business locations across all sectors.", "据口コミ365公布，各行业已有超过1万家门店使用该服务。", "據口コミ365公布，各行業已有超過1萬家據點採用此服務。"],
    "宿の評価をAI分析": ["AI review analysis", "AI 分析住客评价", "AI 分析住客評論"],
    "外国語の口コミにAI返信": ["AI replies across languages", "AI 多语言回复", "AI 多語回覆"],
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
    "ホテル・旅館のオーナー向け。口コミ365でGoogleマップの検索順位を追い、外国語の口コミ返信と評価分析にAIを活用。宿泊施設の導入実績と、自館の集客を見直す無料診断をご案内します。": [
      "For hotel and ryokan owners. Track your Google Maps rankings, draft replies to overseas guests and analyse review trends with AI. See a lodging case study and request a free assessment.",
      "面向酒店与日式旅馆业主。追踪 Google 地图搜索排名，用 AI 起草外语评价回复、分析住客反馈。查看住宿业案例，申请免费诊断。",
      "專為飯店與日式旅館業主介紹。追蹤 Google 地圖搜尋排名，用 AI 擬定外語評論回覆、分析住客意見。查看旅宿案例，申請免費診斷。"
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
    "機能と使い方": [
      "Features",
      "功能与用法",
      "功能與用法"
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
    "予約前に見られる情報": [
      "What guests check before booking",
      "旅客预订前会查看的信息",
      "旅客訂房前會查看的資訊"
    ],
    "フロントで聞かれる、": [
      "Three questions guests ask ",
      "旅客在前台常问的",
      "旅客在櫃檯常問的"
    ],
    "三つの質問。": [
      "at the front desk.",
      "三个问题",
      "三個問題"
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
    "地図で自館を探すと、何が見えますか。": [
      "What do travellers see when they look for your property?",
      "旅客在地图上寻找您的旅馆时，会看到什么？",
      "旅客在地圖上尋找您的旅宿時，會看到什麼？"
    ],
    "無料診断では、検索順位と実際の口コミを担当者と一緒に確認し、どこから改善するかを相談できます。": [
      "Review your Maps rankings and guest comments with an adviser, and decide what to work on first in a free consultation.",
      "免费诊断时，与顾问一起查看搜索排名和住客评价，讨论先改进什么。",
      "免費診斷時，和顧問一起檢視搜尋排名與住客評論，討論優先改善的事項。"
    ],
    "口コミ365の機能と使い方": [
      "Using Kuchikomi365",
      "口コミ365 的功能与用法",
      "口コミ365 的功能與用法"
    ],
    "検索順位を追い、": [
      "Track your rankings. ",
      "追踪搜索排名，",
      "追蹤搜尋排名，"
    ],
    "宿泊客の声を生かす。": [
      "Act on guest feedback.",
      "用好住客的反馈。",
      "善用住客的意見。"
    ],
    "検索順位の計測": [
      "Map rank tracking",
      "地图排名监测",
      "地圖排名追蹤"
    ],
    "宿泊客の言葉で、順位を追う。": [
      "Track the terms guests use.",
      "用住客会搜的词观察排名",
      "追蹤旅客實際搜尋的關鍵字"
    ],
    "地名と「旅館」「サウナ」など、自館に合う検索語を決めてGoogleマップでの順位を計測。掲載内容を見直した後も、同じ言葉で変化を確認できます。": [
      "Choose search terms that fit your property, such as your area plus “ryokan” or “sauna”. Track your Google Maps position for those same terms after updating your listing.",
      "选择与旅馆匹配的关键词，例如地名加“日式旅馆”或“桑拿”，监测在 Google 地图上的排名。更新信息后，继续用相同的词查看变化。",
      "選擇符合旅宿特色的關鍵字，例如地名加上「日式旅館」或「三溫暖」，觀察在 Google 地圖上的排名。更新資訊後，繼續用相同的關鍵字追蹤變化。"
    ],
    "多言語アンケートとAI返信": [
      "Guest surveys and AI-assisted replies",
      "多语言问卷与 AI 辅助回复",
      "多語問卷與 AI 回覆草稿"
    ],
    "海外の宿泊客にも、その方の言葉で返信を。": [
      "Reply to overseas guests in their language.",
      "用海外住客的语言回复他们",
      "用海外住客熟悉的語言回覆"
    ],
    "チェックアウト時に、フロントのQRコードで多言語アンケートを案内。外国語で届いた口コミにはAIが返信案を用意します。スタッフは当日のやり取りを添えて返信できます。回答も投稿も宿泊客の任意です。": [
      "Offer a multilingual survey via a QR code at checkout. When a review arrives in another language, AI drafts a reply. Staff can add a detail they remember from the stay. Guests choose whether to answer or post a review.",
      "退房时，可通过前台二维码邀请住客填写多语言问卷。收到外语评价后，AI 会起草回复，员工可补充入住期间的具体情况。是否填答或发表评论，由住客自行决定。",
      "退房時，可透過櫃檯的 QR 碼邀請住客填寫多語問卷。收到外語評論後，AI 會擬好回覆，員工可補充入住當天的互動。是否填答或發表評論，都由住客自行決定。"
    ],
    "口コミのAI分析": [
      "AI analysis of guest reviews",
      "AI 评价分析",
      "AI 評論分析"
    ],
    "宿の強みと、繰り返される不満を知る。": [
      "See what guests praise and what keeps going wrong.",
      "找出住客称赞的特色和反复提到的问题",
      "看見住客稱讚的特色與反覆提到的問題"
    ],
    "AIが口コミを分析し、宿泊客がよく挙げる点を整理します。たとえば、朝食が好評なら料理の写真を充実させる。夜に迷う方が多ければ、暗くなってからの入口を地図に載せる。宿の評価を日々の運営に生かせます。": [
      "AI groups recurring themes in reviews. If guests love breakfast, show the dishes in your photos. If they struggle to find the entrance at night, add an evening photo to your Maps listing.",
      "AI 分析评价，归纳住客经常提到的事情。例如，早餐常获好评，就在地图上补充菜品照片；如果住客晚上容易迷路，就加一张夜间入口的照片。",
      "AI 分析評論，整理住客常提到的事情。例如，早餐常受稱讚，就在地圖上補上餐點照片；若住客晚上容易迷路，就加一張入夜後的入口照片。"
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
