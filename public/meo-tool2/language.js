(() => {
  'use strict';

  // Each entry contains English, Simplified Chinese and Traditional Chinese, in that order.
  const translations = {
    "Googleマップの無料診断を相談｜口コミ365｜Spady紹介": ["Free Google Maps assessment | Kuchikomi365 | Referred by Spady", "Google 地图免费诊断咨询｜口コミ365｜Spady 推荐", "Google 地圖免費診斷咨詢｜口コミ365｜Spady 推薦"],
    "GoogleマップやAI検索で店舗・施設の情報を届けたい事業者へ。口コミや掲載情報の無料診断について、口コミ365本部にオンラインで相談できます。紹介：Spady（井上博史）。": ["Want customers to find your business on Google Maps or through AI search? Book an online consultation with Kuchikomi365 about a free assessment of your listing and reviews. Referred by Spady (Hiroshi Inoue).", "想让顾客在 Google 地图和 AI 搜索中找到您的店铺或场所？您可向口コミ365团队预约线上咨询，了解店铺资料和评价的免费诊断。推荐方：Spady（井上博史）。", "想讓顧客在 Google 地圖和 AI 搜索中找到您的店鋪或場所？您可向口コミ365團隊預約線上咨詢，瞭解店鋪資料和評論的免費診斷。推薦方：Spady（井上博史）。"],
    "Googleマップの掲載情報や口コミ対応、何から整える？ まずは無料診断について口コミ365本部にご相談ください。": ["Not sure where to start with your Google Maps listing and reviews? Ask Kuchikomi365 about a free assessment.", "不知道从哪里开始整理 Google 地图资料和顾客评价？先向口コミ365团队咨询免费诊断。", "不知道從哪裡開始整理 Google 地圖資料和顧客評論？先向口コミ365團隊咨詢免費診斷。"],
    "本文へ移動": ["Skip to content", "跳转到正文", "跳轉到正文"],
    "口コミ365 ページ先頭へ": ["Kuchikomi365 — back to top", "口コミ365，返回页首", "口コミ365，回到頁首"],
    "口コミ": ["Kuchikomi", "口コミ", "口コミ"],
    "Spady 紹介窓口": ["Referred by Spady", "Spady 推荐", "Spady 推薦"],
    "ページ内メニュー": ["Page navigation", "页面导航", "頁面導航"],
    "導入事例": ["Case studies", "使用案例", "使用案例"],
    "機能・使い方": ["Features", "功能与用法", "功能與用法"],
    "よくある質問": ["FAQ", "常见问题", "常見問題"],
    "無料診断を申し込む": ["Request a free assessment", "申请免费诊断", "申請免費診斷"],
    "口コミ365のGoogleマップ集客": ["Kuchikomi365 for Google Maps", "用口コミ365做好 Google 地图营销", "用口コミ365做好 Google 地圖行銷"],
    "「六本木 焼肉」で、": ["For “Roppongi yakiniku”, ", "搜索“六本木 烤肉”，", "搜尋「六本木 燒肉」，"],
    "お店は": ["where does it ", "这家店排在", "這家店排在"],
    "何番目？": ["rank?", "第几名？", "第幾名？"],
    "焼肉店「Queue 宮」の、導入前と2か月後を見比べてみてください。あなたのお店の掲載情報や口コミ対応も、無料診断で相談できます。": ["Compare yakiniku restaurant Queue 宮 before it adopted Kuchikomi365 and two months later. You can also discuss your own listing and review replies in a free assessment.", "对比烤肉店「Queue 宮」在使用口コミ365前和两个月后的表现。您也可以申请免费诊断，咨询自家门店的商家资料和评价回复。", "比較燒肉店「Queue 宮」採用口コミ365前與兩個月後的表現。您也可以申請免費診斷，諮詢自家店面的商家資訊與評論回覆。"],
    "自分のお店を無料診断": ["Get my free assessment", "为我的店申请免费诊断", "為我的店申請免費診斷"],
    "本部担当者とオンラインで相談できます。": ["Talk online with the Kuchikomi365 team.", "可与口コミ365团队在线咨询。", "可與口コミ365團隊線上諮詢。"],
    "六本木の焼肉店の検索順位と口コミの変化": ["Search ranking and review growth for a Roppongi yakiniku restaurant", "六本木一家烤肉店的搜索排名与评价数量变化", "六本木一家燒肉店的搜尋排名與評論數變化"],
    "六本木 焼肉": ["Roppongi yakiniku", "六本木 烤肉", "六本木 燒肉"],
    "六本木": ["Roppongi", "六本木", "六本木"],
    "焼肉店": ["Japanese barbecue restaurant", "日式烤肉店", "日式烤肉店"],
    "六本木 焼肉 Queue 宮": ["Roppongi Yakiniku Queue 宮", "六本木 烧肉 Queue 宮", "六本木 燒肉 Queue 宮"],
    "検索順位": ["Search rank", "搜索排名", "搜尋排名"],
    "位": ["", "名", "名"],
    "件": ["reviews", "条", "則"],
    "圏外": ["Unranked", "榜外", "榜外"],
    "導入時点": ["At adoption", "刚开始使用时", "剛開始使用時"],
    "事例の期間を切り替える": ["Choose a period for this case study", "切换案例展示时段", "切換案例顯示期間"],
    "導入前": ["Before", "使用前", "採用前"],
    "2か月後": ["2 months later", "两个月后", "兩個月後"],
    "本部公開事例・画面と写真はイメージ": ["Published by Kuchikomi365. Screen and photo are illustrative.", "案例由口コミ365团队公布，界面及照片仅供示意。", "案例由口コミ365團隊公布，畫面及照片為情境示意。"],
    "口コミ365本部の公表実績": ["Reported by Kuchikomi365", "口コミ365团队公布的数据", "口コミ365團隊公布的數據"],
    "導入店舗数": ["Business locations using Kuchikomi365", "已使用服务的门店数", "已採用服務的店家數"],
    "店舗突破": ["+ locations", "家以上", "家以上"],
    "実際に導入したお店では、どう変わった？": ["What changed for these businesses?", "使用服务后，这些门店有哪些变化？", "使用服務後，這些店家有什麼變化？"],
    "グランピング施設をイメージした、緑に囲まれた木造の宿泊棟": ["Illustration of a wooden glamping cabin surrounded by greenery", "示意图：绿树环绕的木屋露营住宿", "示意圖：綠樹環繞的木屋露營住宿"],
    "宿泊・観光": ["Hospitality and tourism", "住宿与旅游", "住宿與旅遊"],
    "郷音 -G.O.A.T.-": ["G.O.A.T. (郷音)", "郷音 -G.O.A.T.-", "郷音 -G.O.A.T.-"],
    "導入から4か月": ["4 months after launch", "上线后4个月", "上線後4個月"],
    "口コミの増加": ["New reviews", "新增评价", "新增評論"],
    "山梨 サウナ": ["Yamanashi sauna", "山梨 桑拿", "山梨 三溫暖"],
    "焼肉店をイメージした、焼き台のある落ち着いた店内": ["Illustration of a Japanese barbecue restaurant with a tabletop grill", "示意图：设有桌面烤炉的日式烤肉店", "示意圖：設有桌面烤爐的日式烤肉店"],
    "飲食": ["Food and drink", "餐饮", "餐飲"],
    "導入から2か月": ["2 months after launch", "上线后2个月", "上線後2個月"],
    "歯科クリニックをイメージした、自然光の入る診察室": ["Illustration of a dental treatment room with natural light", "示意图：有自然光的牙科诊室", "示意圖：有自然光的牙科診室"],
    "医療・歯科": ["Healthcare and dentistry", "医疗与牙科", "醫療與牙科"],
    "表参道 歯科": ["Omotesando dentist", "表参道 牙科", "表參道 牙科"],
    "数値は各店舗の観測期間における個別の事例です。写真はイメージです。": ["Figures are specific to each business and the period shown. Photos are illustrative.", "数据来自各门店在所示期间的个别案例。图片仅供示意。", "數據來自各店家在所示期間的個別案例。照片為情境示意。"],
    "口コミ365本部の公開事例を見る": ["See the original Kuchikomi365 case studies", "查看口コミ365团队公布的案例", "查看口コミ365團隊公布的案例"],
    "店舗運営のお悩み": ["Everyday business challenges", "日常经营难题", "日常經營難題"],
    "営業しながらの口コミ対応、": ["Running a business and managing reviews: ", "一边经营门店，一边处理评价，", "一邊經營店家，一邊處理評論，"],
    "ここで困っていませんか？": ["where do you get stuck?", "您遇到过这些难题吗？", "您遇過這些難題嗎？"],
    "お客様に頼みにくい": ["It’s hard to ask for reviews", "不好意思请顾客评价", "不好意思邀請顧客留下評論"],
    "お会計が立て込むと、口コミをお願いするタイミングを逃してしまう。": ["When checkout gets busy, the chance to ask for a review slips by.", "结账时一忙，就错过了邀请顾客评价的时机。", "結帳時一忙，就錯過了邀請顧客留下評論的時機。"],
    "返信を考える時間がない": ["There’s no time to write replies", "抽不出时间写回复", "抽不出時間寫回覆"],
    "感謝を伝えたいのに、毎回文章を考えるうちに返信がたまっていく。": ["You want to say thank you, but writing each reply from scratch means reviews pile up.", "想表达感谢，却得逐条斟酌措辞，待回复的评价越积越多。", "想表達感謝，卻得逐則斟酌措辭，待回覆的評論越積越多。"],
    "順位の変化が分からない": ["It’s hard to see how rankings change", "看不出排名变化", "看不出排名變化"],
    "検索しても毎回見え方が違う。対策を始める手がかりが欲しい。": ["Results look different each time you search. It’s hard to know what to change first.", "每次搜索看到的结果都不同，不知道该从哪里着手改进。", "每次搜尋看到的結果都不同，不知道該從哪裡著手改善。"],
    "口コミのご案内から効果の確認まで、": ["From inviting reviews to tracking results, ", "从邀请顾客评价到跟踪效果，", "從邀請顧客留下評論到追蹤成效，"],
    "口コミ365が一緒に支えます。": ["Kuchikomi365 supports you at every step.", "口コミ365陪您做好每一步。", "口コミ365陪您做好每一步。"],
    "AI検索とMEO": ["AI search and local search optimization", "AI 搜索与地图搜索优化", "AI 搜尋與地圖搜尋優化"],
    "お店探しの入口は、": ["Local discovery starts with ", "寻找附近的店，", "尋找附近的店，"],
    "地図とAIへ。": ["maps and AI.", "从地图和 AI 开始。", "從地圖和 AI 開始。"],
    "マップ検索": ["Map search", "地图搜索", "地圖搜尋"],
    "「小樽　カフェ」": ["“Otaru café”", "“小樽 咖啡馆”", "「小樽 咖啡廳」"],
    "AIに質問": ["Ask AI", "问 AI", "問 AI"],
    "「小樽で夕方も開いているカフェは？」": ["“Which cafés in Otaru are open in the evening?”", "“小樽有哪些傍晚还营业的咖啡馆？”", "「小樽有哪些傍晚還營業的咖啡廳？」"],
    "検索の仕方が違っても、": ["However people search, ", "无论顾客怎么搜，", "不論顧客怎麼搜尋，"],
    "手がかりはお店の情報。": ["your business details matter.", "商家信息都是线索。", "商家資訊都是線索。"],
    "地域名で探す人も、AIに希望を伝えて候補を探す人もいます。営業時間、サービス、口コミへの返信を整え、来店を考える人が判断できる情報を揃えましょう。": ["Some people search by area. Others tell AI what they’re looking for. Clear hours, service details and review replies help customers decide whether to visit.", "有人按地区搜索，也有人让 AI 根据自己的需求推荐商家。写清营业时间和服务内容，及时回复评价，方便顾客决定是否到店。", "有人用地名搜尋，也有人請 AI 根據自己的需求推薦店家。寫清營業時間與服務內容，適時回覆評論，方便顧客決定是否來店。"],
    "所在地・営業時間": ["Location and hours", "地址与营业时间", "地址與營業時間"],
    "サービス・写真": ["Services and photos", "服务与照片", "服務與照片"],
    "口コミ・返信": ["Reviews and replies", "评价与回复", "評論與回復"],
    "オンライン無料診断": ["Free online assessment", "免费在线诊断", "免費線上診斷"],
    "うちのお店は、どう見えている？": ["What do customers see when they find you?", "顾客眼中的店铺是什么样？", "顧客眼中的店家是什麼樣子？"],
    "Googleマップでの見え方と、いま取り組める改善点を本部に相談できます。": ["Talk with the Kuchikomi365 team about how your listing appears on Google Maps and what you can improve now.", "与口コミ365团队一起看看，您的门店在 Google 地图上如何呈现，现在可以做哪些改进。", "和口コミ365團隊一起看看，您的店家在 Google 地圖上如何呈現，現在可以做哪些改善。"],
    "Googleマップの無料診断を申し込む": ["Request a free Google Maps assessment", "申请 Google 地图免费诊断", "申請 Google 地圖免費診斷"],
    "口コミ365の機能": ["Kuchikomi365 features", "口コミ365的功能", "口コミ365的功能"],
    "声を集めて、返信して、": ["Collect feedback, reply and ", "收集反馈，回复评价，", "蒐集回饋、回覆評論，"],
    "数字で振り返る。": ["track the results.", "用数据回顾成效。", "用數據檢視成效。"],
    "口コミ365の主な機能": ["Key Kuchikomi365 features", "口コミ365的主要功能", "口コミ365的主要功能"],
    "QRアンケート": ["QR surveys", "扫码问卷", "QR Code 問卷"],
    "AI口コミ返信": ["AI review replies", "AI 评价回复", "AI 評論回覆"],
    "検索順位計測": ["Rank tracking", "搜索排名监测", "搜尋排名追蹤"],
    "店舗情報管理": ["Business listings", "门店信息管理", "商家資訊管理"],
    "AI検索対策": ["AI search visibility", "AI 搜索优化", "AI 搜尋優化"],
    "木のテーブルの上に、ご利用アンケートのQRコード風の目印が載った案内POPが置かれている様子": ["A tabletop sign with a QR-style survey marker", "木桌上摆放带有问卷二维码样式图案的提示牌", "木桌上擺放帶有問卷QR 碼樣式圖案的提示牌"],
    "お会計のあと、その場でご案内。": ["Invite feedback right after checkout.", "结账后，当场邀请顾客反馈。", "結帳後，當場邀請顧客提供回饋。"],
    "お店に合わせた質問をつくり、QRコードやURLで共有。口コミを投稿するかどうかは、お客様自身が決めます。": ["Create questions for your business and share them via a QR code or link. Each customer decides whether to post a review.", "根据门店情况设计问题，通过二维码或链接分享。是否发布公开评价，由顾客自行决定。", "依店家需求設計問題，透過 QR Code 或連結分享。是否公開發表評論，由顧客自行決定。"],
    "お客様の声": ["Customer feedback", "顾客反馈", "顧客回饋"],
    "「初めてでも丁寧に案内してもらえました」": ["“It was my first visit, and the staff took the time to guide me.”", "“第一次来，工作人员也很耐心地为我介绍。”", "「第一次來，工作人員也很有耐心地為我介紹。」"],
    "AIの返信案": ["AI reply draft", "AI 回复草稿", "AI 回覆草稿"],
    "ご来店ありがとうございます。担当スタッフにもお声を共有します。": ["Thank you for visiting. We’ll share your feedback with the staff who helped you.", "感谢光临，我们会将您的反馈转达给接待您的同事。", "感謝您的光臨，我們會將您的回饋轉達給接待您的同事。"],
    "返信のイメージ": ["Example reply", "回复示例", "回覆示例"],
    "白紙から書かずに、気持ちを返す。": ["Add a personal touch to an AI draft.", "以 AI 草稿为起点，写出有温度的回复。", "從 AI 草稿開始，寫出有溫度的回覆。"],
    "口コミの内容に合わせてAIが返信の下書きを作成。店舗スタッフが確認し、お店の言葉を添えて返信できます。": ["AI drafts a response to each review. Your team checks it, adds a personal touch and sends it in your business’s own voice.", "AI 根据每条评价起草回复。门店员工确认后，可以加上自己的话，再以门店的口吻回复。", "AI 依每則評論草擬回覆。店員確認後，可以加上自己的話，再以店家的口吻回覆。"],
    "検索順位の推移": ["Search ranking trends", "搜索排名走势", "搜尋排名趨勢"],
    "表示イメージ": ["Display example", "界面示例", "畫面示意"],
    "キーワードごとに、変化を確認。": ["Track changes by keyword.", "按关键词查看变化。", "依關鍵字查看變化。"],
    "狙った地域やキーワードでの順位を確認。口コミ件数や掲載情報の更新とあわせて、次に見直す項目を考えられます。": ["Check your ranking for the areas and keywords you target. Compare it with your review count and listing updates to decide what to work on next.", "查看目标地区和关键词的排名，结合评价数量与商家资料更新情况，决定下一步该改进什么。", "查看目標地區和關鍵字的排名，搭配評論數與商家資訊更新情形，決定下一步要改善什麼。"],
    "店舗情報管理・Instagram・LINE連携": ["Business listings, Instagram and LINE", "门店资料管理及 Instagram、LINE 联动", "商家資訊管理及 Instagram、LINE 整合"],
    "営業時間や投稿を管理し、Instagramの投稿をGoogleビジネスプロフィールに反映できます。来店後のお礼やご案内をLINEで配信する機能もあります。": ["Manage business hours and posts, and share Instagram posts to your Google Business Profile. You can also send thank-you notes and updates through LINE after a visit.", "管理营业时间和动态，将 Instagram 帖子同步到 Google 商家资料。顾客到店后，还可以通过 LINE 发送感谢或通知消息。", "管理營業時間與貼文，將 Instagram 貼文同步到 Google 商家檔案。顧客來店後，也可透過 LINE 傳送感謝訊息或通知。"],
    "使える機能やサポート範囲は、プラン・利用環境によって異なります。": ["Features and support vary by plan and setup.", "可用功能和支持范围因方案及使用环境而异。", "可用功能和支持範圍因方案及使用環境而異。"],
    "使い方": ["How it works", "如何使用", "如何使用"],
    "店頭でのご案内は": ["Invite feedback in store ", "在门店邀请顾客反馈，", "在店內邀請顧客提供回饋，"],
    "この3ステップ。": ["in three steps.", "只需这三步。", "只需這三步。"],
    "アンケートをつくる": ["Create a survey", "制作问卷", "製作問卷"],
    "接客や設備など、お店で聞きたいことを決めます。": ["Choose what to ask about, such as customer service or facilities.", "确定希望了解的内容，例如服务或设施体验。", "選擇店家想了解的內容，例如服務或設施體驗。"],
    "QR・URLを用意する": ["Prepare a QR code or link", "准备二维码或链接", "準備 QR Code 或連結"],
    "店頭のPOPにはQRコード、メッセージにはURLを使います。": ["Use the QR code on in-store signs and the link in messages.", "门店立牌使用二维码，发送消息时使用链接。", "店內立牌使用 QR Code，傳送訊息時使用連結。"],
    "ご利用後に案内する": ["Invite customers after their visit", "消费后邀请顾客填写", "消費後邀請顧客填答"],
    "すべてのお客様に同じ条件で、任意の回答をご案内します。": ["Offer all customers the same invitation and let them decide whether to respond.", "在相同条件下邀请所有顾客，自愿填写。", "在相同條件下邀請所有顧客，由顧客自願填答。"],
    "Spadyからのご紹介": ["A note from Spady", "来自 Spady 的推荐", "來自 Spady 的推薦"],
    "広告を出す前に、": ["Before running ads,", "在投放广告之前，", "在投放廣告之前，"],
    "私ならGoogleマップを整えます。": ["I’d improve your Google Maps listing.", "我会先完善 Google 地图资料。", "我會先完善 Google 地圖資料。"],
    "今は店舗や事業者のMeta広告とLINE公式アカウントの構築を支援しています。現場で実感するのは、広告で知ったお店でも、来店前には営業時間や口コミを地図で確認する人がいることです。地域の店舗なら、Googleビジネスプロフィールは集客費用を抑えながら見直せる、優先度の高い入口だと考えています。": ["I help businesses with Meta ads and LINE Official Accounts. What I’ve seen is that even when people discover a business through an ad, many check its hours and reviews on a map before visiting. For local businesses, a Google Business Profile is one of the first places I’d improve without increasing ad spend.", "我现在帮助商家投放 Meta 广告和搭建 LINE 官方账号。实际工作中我发现，即使顾客是从广告认识一家店的，也会在到店前查看地图上的营业时间和评价。对本地商家而言，完善 Google 商家资料是一个不必增加广告支出就能先做的改善。", "我現在幫助商家投放 Meta 廣告和建置 LINE 官方帳號。實際工作中我發現，即使顧客是從廣告認識一家店的，也會在到店前查看地圖上的營業時間和評論。對本地商家而言，完善 Google 商家檔案是一個不必增加廣告支出就能先做的改善。"],
    "Spady代表の井上博史": ["Hiroshi Inoue, founder of Spady", "Spady 创办人井上博史", "Spady 創辦人井上博史"],
    "Spady 代表　井上 博史": ["Hiroshi Inoue, founder of Spady", "Spady 创办人　井上博史", "Spady 創辦人　井上博史"],
    "拠点：北海道・小樽": ["Based in Otaru, Hokkaido, Japan", "所在地：日本北海道小樽", "所在地：日本北海道小樽"],
    "口コミ365の紹介動画をYouTubeで見る": ["Watch the Kuchikomi365 introduction on YouTube", "在 YouTube 上观看口コミ365介绍视频", "在 YouTube 上觀看口コミ365介紹影片"],
    "口コミ365公式チャンネル": ["Kuchikomi365 official channel", "口コミ365官方频道", "口コミ365官方頻道"],
    "お申し込みの前に": ["Before you apply", "申请之前", "申請之前"],
    "申し込むと、すぐに診断結果が出ますか？": ["Will I receive results as soon as I apply?", "申请后会立即收到诊断结果吗？", "申請後會立即收到診斷結果嗎？"],
    "いいえ。お申し込み後、口コミ365本部からご連絡し、オンライン相談の日程を調整します。": ["No. After you apply, Kuchikomi365 will contact you to arrange an online consultation.", "不会。申请后，口コミ365总部会联系您安排线上咨询。", "不會。申請後，口コミ365 總部會聯絡您安排線上諮詢。"],
    "料金はいくらですか？": ["How much does it cost?", "费用是多少？", "費用是多少？"],
    "導入・利用は有料です。対象プラン、初期費用、月額費用、税込・税別、最低契約期間などの適用条件は、本部担当者にご確認ください。": ["Setup and use are paid. Ask Kuchikomi365 about applicable plans, setup and monthly fees, taxes, minimum terms and other conditions.", "开通和使用服务需付费。适用方案、开通费用、月费、是否含税及最短合同期限等，请向口コミ365团队确认。", "開通和使用服務需付費。適用方案、開通費用、月費、是否含稅及最短合約期限等，請向口コミ365團隊確認。"],
    "お店では何をする必要がありますか？": ["What would my staff need to do?", "店铺自己要做些什么？", "店鋪自己要做些甚麼？"],
    "たとえば、お客様への案内、返信文面の確認、営業時間などの情報更新があります。どこまでを店舗で行うか、どんなサポートがあるかは本部にご確認ください。": ["For example, you might invite feedback, review reply drafts or update business hours. Ask Kuchikomi365 which tasks you’ll handle and what support is available.", "例如向顾客介绍评价方式、确认回复内容或更新营业时间。哪些工作由店铺负责、可获得哪些支持，请向口コミ365团队确认。", "例如向顧客介紹評論方式、確認回復內容或更新營業時間。哪些工作由店鋪負責、可獲得哪些支持，請向口コミ365團隊確認。"],
    "どんな業種が相談できますか？": ["What kinds of businesses can book?", "哪些行业可以咨询？", "哪些行業可以咨詢？"],
    "飲食店や美容室に限りません。宿泊施設、ジム、スクールなど、Googleマップを活用する事業者向けです。ご自身の業種や拠点数での利用条件は、本部にご確認ください。": ["Not just restaurants and salons. The service also suits businesses using Google Maps, including accommodation, gyms and schools. Ask Kuchikomi365 about eligibility for your business type and locations.", "不只餐饮店和美容店。住宿、健身房、学校等使用 Google 地图的商家也可咨询。请向口コミ365团队确认您的行业和门店数量对应的条件。", "不只餐飲店和美容店。住宿、健身房、學校等使用 Google 地圖的商家也可咨詢。請向口コミ365團隊確認您的行業和門店數量對應的條件。"],
    "口コミ数や検索順位は上がりますか？": ["Will this increase reviews or improve my ranking?", "评价数量或搜索排名会提高吗？", "評論數量或搜索排名會提高嗎？"],
    "口コミ件数・評価・検索順位・来店数などの向上を保証するサービスではありません。投稿はお客様自身の判断です。高評価だけに絞って依頼したり、口コミ投稿と引き換えに特典を提供したりする運用は行わないでください。": ["There is no guarantee of more reviews, higher ratings, better rankings or more visits. Customers decide whether to post. Don’t ask only for positive reviews or offer incentives in exchange for reviews.", "本服务不保证评价数量、评分、搜索排名或到店量提升。由顾客自己决定是否发表评价。请勿只邀请发布好评，也不要用奖励换取评价。", "本服務不保證評論數量、評分、搜索排名或到店量提升。由顧客自己決定是否發表評論。請勿只邀請發佈好評，也不要用獎勵換取評論。"],
    "無料診断のお申し込み": ["Free assessment application", "免费诊断申请", "免費診斷申請"],
    "Googleマップの": ["Google Maps ", "Google 地图", "Google 地圖"],
    "無料診断": ["Free assessment", "免费诊断", "免費診斷"],
    "を申し込む": [" request form", "申请", "申請"],
    "無料診断はオンラインで行います。お申し込みだけで契約やお支払いは発生しません。": ["The free assessment takes place online. Applying does not commit you to a contract or payment.", "免费诊断在线进行。提交申请不会产生合同义务或费用。", "免費診斷採線上方式進行。提出申請不會產生合約義務或費用。"],
    "フォームで申し込む": ["Submit the form", "填写申请表", "填寫申請表"],
    "店舗・施設名とご連絡先を入力します。": ["Enter your business name and contact details.", "输入门店或设施名称及联系方式。", "輸入店家或設施名稱及聯絡方式。"],
    "本部と日程を決める": ["Arrange a time", "与总部确认时间", "與總部確認時間"],
    "口コミ365の担当者から日程のご連絡があります。": ["Kuchikomi365 will contact you to arrange a time.", "口コミ365的工作人员会联系您安排时间。", "口コミ365的專員會聯絡您安排時間。"],
    "オンラインで無料診断": ["Get a free online assessment", "接受免费线上诊断", "接受免費線上健檢"],
    "Googleマップの掲載内容や、見直しポイントを確認します。": ["Review your Google Maps listing and what you could improve.", "查看 Google 地图上的门店信息，并了解可以改善的地方。", "查看 Google 地圖上的商家資訊，了解可以改善的地方。"],
    "紹介：": ["Referred by:", "推荐方：", "推薦方："],
    "Spady（井上博史）": ["Spady (Hiroshi Inoue)", "Spady（井上博史）", "Spady（井上博史）"],
    "相談・サービス説明：": ["Consultation and service information:", "负责咨询与服务说明：", "負責咨詢與服務說明："],
    "口コミ365本部": ["Kuchikomi365 team", "口コミ365团队", "口コミ365團隊"],
    "申込フォームへ進む": ["Open the application form", "前往申请表", "前往申請表"],
    "お申し込み後、口コミ365本部から日程調整のご連絡があります。": ["The Kuchikomi365 team will contact you to arrange a time after you apply.", "申请后，口コミ365 团队将联系您安排时间。", "申請後，口コミ365 團隊將聯絡您安排時間。"],
    "申込情報の取り扱い": ["How we handle application information", "申请信息的处理方式", "申請資訊的處理方式"],
    "入力情報は、Spadyが受付・紹介管理に利用し、診断のご案内と日程調整のため、同意いただいたうえで口コミ365本部（イエロ株式会社）へ共有します。入力情報は広告計測に送りません。": ["Spady uses your details to receive and manage referrals and shares them with Kuchikomi365 (Yellow Inc.) with your consent to arrange the assessment. We do not send form details to advertising services.", "Spady 使用您的信息受理申请及管理介绍。在您同意后，信息将提供给口コミ365总部（イエロ株式会社）以安排诊断。表单信息不会发送给广告服务。", "Spady 使用您的資訊受理申請及管理介紹。在您同意後，資訊將提供給口コミ365 總部（イエロ株式会社）以安排診斷。表單資訊不會傳送給廣告服務。"],
    "計測の同意は任意です。メールの専用リンクから申し込んだ場合、Spadyは申込情報と送信先を照合することがあります。": ["Advertising consent is optional. If you apply through a dedicated email link, Spady may match the application to the recipient.", "广告计量同意为自愿选项。通过专用邮件链接申请时，Spady 可能核对申请信息与邮件收件方。", "廣告計量同意為自願選項。透過專用郵件連結申請時，Spady 可能核對申請資訊與郵件收件方。"],
    "Spadyのプライバシーポリシー": ["Spady privacy policy", "Spady 隐私政策", "Spady 隱私政策"],
    "このページはSpadyの紹介ページです。サービス提供・ご相談は口コミ365本部（イエロ株式会社）が担当します。": ["This is a Spady referral page. Kuchikomi365 (Yello Inc.) provides the service and handles consultations.", "本页为 Spady 推荐页面。咨询和服务由口コミ365团队（イエロ株式会社）负责。", "本頁為 Spady 推薦頁面。咨詢和服務由口コミ365團隊（イエロ株式會社）負責。"],
    "review-count-prefix": ["", "评价", "評論"]
  };
  const languages = ['en', 'zh-Hans', 'zh-Hant'];
  const storageKey = 'spady-k365-meo-tool2-language';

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
      const word = original.trim();
      const key = (!attribute && node.parentElement?.dataset.i18nKey) || word;
      if (word && Object.hasOwn(translations, key)) entries.push({ node, attribute, original, word, key });
    }

    const walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!node.parentElement?.closest('script,style,noscript,option[lang]')) collect(node, null, node.data);
    }
    const attributes = ['alt', 'title', 'aria-label', 'aria-description', 'aria-valuetext', 'placeholder'];
    for (const el of document.querySelectorAll(attributes.map(attr => '[' + attr + ']').join(','))) {
      for (const attr of attributes) {
        if (el.hasAttribute(attr)) collect(el, attr, el.getAttribute(attr));
      }
    }
    for (const el of document.querySelectorAll('meta[name="description"], meta[property="og:title"], meta[property="og:description"]')) {
      if (el.hasAttribute('content')) collect(el, 'content', el.content);
    }

    function apply(language) {
      const index = languages.indexOf(language);
      for (const { node, attribute, original, word, key } of entries) {
        const value = index < 0 ? original : original.replace(word, () => translations[key][index]);
        if (attribute) node.setAttribute(attribute, value);
        else node.data = value;
      }
      document.documentElement.lang = language;
      select.value = language;
    }

    let saved = '';
    try { saved = localStorage.getItem(storageKey); } catch {}
    const requested = new URL(location.href).searchParams.get('lang');
    const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
    apply(supportedLanguage(requested) || supportedLanguage(saved) || browserLanguages.map(supportedLanguage).find(Boolean) || 'ja');
    select.hidden = false;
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
