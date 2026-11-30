(() => {
  'use strict';

  // Each entry contains English, Simplified Chinese and Traditional Chinese, in that order.
  const translations = {
    "英語で検索したときの見え方": ["How my restaurant appears in English searches", "餐厅在英语搜索中的显示情况", "餐廳在英語搜尋中的顯示情況"],
    "外国語の口コミへの返信": ["Replying to reviews in other languages", "回复外语评价", "回覆外語評論"],
    "営業時間・写真などの店舗情報": ["Hours, photos and other listing details", "营业时间、照片等商家资料", "營業時間、照片等商家檔案"],
    "会計後のアンケート・案内": ["Post-meal surveys and invitations", "结账后的问卷和邀请", "結帳後的問卷與邀請"],
    "料金や運用・その他": ["Pricing, ongoing work, or something else", "价格、日常运营或其他问题", "價格、日常營運或其他問題"],
    "補足（任意）": ["Additional details (optional)", "补充说明（选填）", "補充說明（選填）"],
    "差し支えない範囲で、気になることをお書きください。": ["Share only what you are comfortable providing.", "请仅填写您方便提供的补充信息。", "請僅填寫您方便提供的補充資訊。"],

    "英語で見つかるお店へ。": ["Help travelers find you.", "让旅客用英语找到您的餐厅。", "讓旅客用英語找到您的餐廳。"],
    "外国語の口コミも、": ["Reviews in other languages? ", "外语评价，", "外語評論，"],
    "AIで対応しやすく。": ["Let AI help you reply.", "用 AI 轻松应对。", "用 AI 輕鬆應對。"],
    "Googleマップの店舗情報・口コミ運用をサポート": ["Help with your restaurant’s Google Maps listing and reviews", "协助管理 Google 地图商家资料与评价", "協助管理 Google 地圖商家檔案與評論"],
    "英語で検索したときの自店の順位を確認し、外国語の口コミを整理。返信やお知らせの更新を、忙しい営業の合間でも続けやすくします。": ["Check your restaurant’s position in English searches and make sense of reviews in other languages. Keep up with replies and updates even during a busy service week.", "查看餐厅在英语搜索中的排名并整理外语评价。即使营业繁忙，也更容易持续回复和更新动态。", "查看餐廳在英語搜尋中的排名並整理外語評論。即使營業繁忙，也更容易持續回覆與更新動態。"],
    "Spady（井上博史）が受付。無料診断は口コミ365本部が担当します。": ["Spady (Hiroshi Inoue) receives your request. The Kuchikomi365 team conducts the free assessment.", "由 Spady（井上博史）受理，口コミ365 总部负责免费诊断。", "由 Spady（井上博史）受理，口コミ365 總部負責免費診斷。"],
    "本部は導入6か月の実績として、ルート検索4,480回、獲得口コミ1,854件と公表しています。ルート検索回数は、来店数や売上を示す数字ではありません。": ["Kuchikomi365 reported 4,480 direction requests and 1,854 reviews acquired at the six-month mark. Direction requests are not a count of visits or a measure of sales.", "口コミ365 总部公布的使用六个月数据为：路线查询 4,480 次，获得评价 1,854 条。路线查询次数并不代表到店人数或销售额。", "口コミ365 總部公布的使用六個月資料為：路線查詢 4,480 次，獲得評論 1,854 則。路線查詢次數並不代表到店人數或營收。"],
    "英語の検索語で、見つかり方を確認。": ["See where you appear in English searches.", "查看您的餐厅在英语搜索中的表现。", "查看您的餐廳在英語搜尋中的表現。"],
    "「shibuya ramen」などの英語検索で自店の順位を追えます。売上データ連携は、検索の傾向と売上との関係を検討するための機能です。利用条件は本部にご確認ください。": ["Track your ranking for English searches such as “shibuya ramen.” Sales-data integration helps examine how search trends relate to sales. Ask the Kuchikomi365 team about availability.", "您可以跟踪餐厅在“shibuya ramen”等英语搜索中的排名。销售数据联动可用来分析搜索趋势与销售之间的关系，使用条件请向总部确认。", "您可以追蹤餐廳在「shibuya ramen」等英語搜尋中的排名。銷售資料整合可用來分析搜尋趨勢與營收之間的關係，使用條件請向總部確認。"],
    "英語メニューがなくても、現在の掲載情報や来店客からよく聞かれる質問をもとに相談できます。メニューの翻訳・制作や予約受付は、このページでご案内する支援には含めていません。": ["An English menu is not required. Bring your current listing and typical guest questions. Menu translation, menu production and taking reservations are not part of the support described on this page.", "不必准备英文菜单。您可以根据现有商家资料和顾客常问的问题展开咨询。本页介绍的支持不包括菜单翻译、菜单制作或受理订位。", "不必準備英文菜單。您可根據現有商家檔案和顧客常問的問題展開諮詢。本頁介紹的支援不包括菜單翻譯、菜單製作或受理訂位。"],
    "無料診断には費用がかかりません。有料導入の条件は上の「料金・役割分担」をご確認ください。": ["The assessment is free. See “Pricing and responsibilities” above for the paid plan.", "免费诊断无需付费。付费方案请查看上方“价格与分工”。", "免費診斷無須付費。付費方案請查看上方「價格與分工」。"],
    "お店の名前と連絡先を入力します。Spadyが受け付け、本部へ取り次ぎます。": ["Enter your restaurant name and contact details. Spady receives your application and refers it to the Kuchikomi365 team.", "填写餐厅名称和联系方式。Spady 受理后转交口コミ365 总部。", "填寫餐廳名稱和聯絡方式。Spady 受理後轉交口コミ365 總部。"],
    "Googleマップの見直し点を本部と確認し、希望する場合だけ有料導入を検討します。": ["Review opportunities to improve your listing with the Kuchikomi365 team, then consider the paid plan only if you wish.", "与口コミ365 总部确认可改进的商家资料，仅在有意愿时再考虑开通付费方案。", "與口コミ365 總部確認可改善的商家檔案，僅在有意願時再考慮開通付費方案。"],
    "相談・契約・サービス提供：": ["Consultation, contracting and service:", "咨询、签约和服务提供：", "諮詢、簽約與服務提供："],
    "口コミ365本部（イエロ株式会社）": ["Kuchikomi365 (イエロ株式会社)", "口コミ365 总部（イエロ株式会社）", "口コミ365 總部（イエロ株式会社）"],
    "料金・役割分担": ["Pricing and responsibilities", "价格与分工", "價格與分工"],
    "主にご紹介する有料プラン": ["Paid plan featured by Spady", "Spady 主要介绍的付费方案", "Spady 主要介紹的付費方案"],
    "口コミ365 AIアシスタントプラン": ["Kuchikomi365 AI Assistant Plan", "口コミ365 AI 助手方案", "口コミ365 AI 助手方案"],
    "月額33,000円（税込）": ["¥33,000/month (tax included)", "每月 33,000 日元（含税）", "每月 33,000 日圓（含稅）"],
    "最低利用期間3か月": ["3-month minimum", "至少使用3个月", "最短使用期為 3 個月"],
    "オンライン無料診断とお申し込みは無料です。このフォームを送信しても、契約や支払いは発生しません。": ["The request and online assessment are free. Submitting this form does not create a contract or a payment obligation.", "提交申请和在线诊断均免费。提交表单不会产生合同或付款义务。", "提出申請及線上診斷均免費。送出表單不會產生合約或付款義務。"],
    "本部が支援すること": ["What the Kuchikomi365 team helps with", "总部提供的协助", "總部提供的協助"],
    "アンケート設計や口コミ返信の設定など、初期設定を支援します。無料診断では、現在の掲載状況と導入条件を一緒に確認します。": ["The team helps with onboarding, including survey design and review-reply settings. During the free assessment, review your current listing and discuss the terms.", "总部协助设计问卷、配置评价回复等初始设置。免费诊断时会一起查看当前资料和开通条件。", "總部協助設計問卷、設定評論回覆等初始設定。免費診斷時會一起查看目前檔案及導入條件。"],
    "AIが支援すること": ["What AI helps with", "AI 提供的协助", "AI 提供的協助"],
    "口コミの返信や、Googleマップに載せるお知らせの文案作成・投稿を、設定に応じて定期的に自動処理します。本部担当者が毎回作成・投稿するプランではありません。": ["Depending on your settings, AI regularly automates review replies and helps create and publish Google Maps updates. The plan does not have a representative write and publish every reply or post manually.", "按设置定期自动处理评价回复，以及 Google 地图动态的文案和发布。并非每条回复或动态都由总部工作人员撰写和发布。", "依設定定期自動處理評論回覆，以及 Google 地圖動態的文案與發布。並非每則回覆或動態都由總部工作人員撰寫及發布。"],
    "お店に残ること": ["What your restaurant still handles", "餐厅负责的工作", "餐廳負責的工作"],
    "会計後のお客様への案内、料理や入口の写真、営業時間や価格などの正確な情報を用意します。公開内容や口コミの傾向を確認し、対応が必要なものは店舗で判断します。": ["Invite guests to share feedback after paying and provide accurate details such as hours, prices, and photos of dishes and the entrance. Check published content and review trends. Decide what needs personal follow-up.", "结账后邀请顾客反馈，准备菜品和入口照片以及营业时间、价格等准确信息。查看已发布内容及评价趋势，由餐厅判断哪些情况需要跟进。", "結帳後邀請顧客回饋，準備餐點與入口照片，以及營業時間、價格等正確資訊。查看已發布內容及評論趨勢，由餐廳判斷哪些情況需要跟進。"],
    "初期費用・追加料金・対象店舗数や、返信や投稿を公開する前の確認方法は、本部との無料診断でご確認ください。": ["Ask the team about setup costs, additional fees, which locations are covered, and how to review replies and updates before publication.", "初始费用、额外费用、覆盖门店，以及回复和动态发布前如何审核，请在免费诊断时向总部确认。", "初始費用、額外費用、涵蓋門市，以及回覆及動態發布前如何確認，請在免費診斷時向總部確認。"],

    "本文へ移動": ["Skip to content", "跳转到正文", "跳轉到正文"],
    "口コミ365 ページ先頭へ": ["Kuchikomi365 — back to top", "口コミ365，返回页首", "口コミ365，回到頁首"],
    "口コミ": ["Kuchikomi", "口コミ", "口コミ"],
    "Spady 紹介窓口": ["Referred by Spady", "Spady 推荐", "Spady 推薦"],
    "ページ内メニュー": ["Page navigation", "页面导航", "頁面導航"],
    "導入事例": ["Case studies", "使用案例", "使用案例"],
    "機能・使い方": ["Features", "功能与用法", "功能與用法"],
    "よくある質問": ["FAQ", "常见问题", "常見問題"],
    "無料診断を申し込む": ["Request a free assessment", "申请免费诊断", "申請免費診斷"],
    "店舗評価も": ["reviews and ratings ", "还有餐厅评分，", "還有餐廳評分，"],
    "AIで改善。": ["with AI.", "用 AI 一起改善。", "用 AI 一起改善。"],
    "自店のGoogleマップを無料診断": ["Get my free Google Maps assessment", "免费诊断我的 Google 地图商家资料", "免費健檢我的 Google 地圖商家檔案"],
    "本部担当者とオンラインで相談できます。": ["Talk online with the Kuchikomi365 team.", "可与口コミ365团队在线咨询。", "可與口コミ365團隊線上諮詢。"],
    "rank-suffix-20": ["th", "名", "名"],
    "rank-suffix-3": ["rd", "名", "名"],
    "導入前": ["Before", "使用前", "採用前"],
    "本部公開事例・画面と写真はイメージ": ["Published by Kuchikomi365. Screen and photo are illustrative.", "案例由口コミ365团队公布，界面及照片仅供示意。", "案例由口コミ365團隊公布，畫面及照片為情境示意。"],
    "導入店舗数": ["Business locations using Kuchikomi365", "已使用服务的门店数", "已採用服務的店家數"],
    "店舗突破": ["+ locations", "家以上", "家以上"],
    "口コミ365本部の公開事例を見る": ["See the original Kuchikomi365 case studies", "查看口コミ365团队公布的案例", "查看口コミ365團隊公布的案例"],
    "マップ検索": ["Map search", "地图搜索", "地圖搜尋"],
    "AIに質問": ["Ask AI", "问 AI", "問 AI"],
    "口コミ・返信": ["Reviews and replies", "评价与回复", "評論與回復"],
    "オンライン無料診断": ["Free online assessment", "免费在线诊断", "免費線上診斷"],
    "Googleマップの無料診断を申し込む": ["Request a free Google Maps assessment", "申请 Google 地图免费诊断", "申請 Google 地圖免費診斷"],
    "口コミ365の機能": ["Kuchikomi365 features", "口コミ365的功能", "口コミ365的功能"],
    "口コミ365の主な機能": ["Key Kuchikomi365 features", "口コミ365的主要功能", "口コミ365的主要功能"],
    "AI口コミ分析・返信": ["AI review analysis and replies", "AI 评价分析与回复", "AI 評論分析與回覆"],
    "検索順位計測": ["Rank tracking", "搜索排名监测", "搜尋排名追蹤"],
    "店舗情報管理": ["Business listings", "门店信息管理", "商家資訊管理"],
    "AI検索対策": ["AI search visibility", "AI 搜索优化", "AI 搜尋優化"],
    "木のテーブルの上に、ご利用アンケートのQRコード風の目印が載った案内POPが置かれている様子": ["A tabletop sign with a QR-style survey marker", "木桌上摆放带有问卷二维码样式图案的提示牌", "木桌上擺放帶有問卷QR 碼樣式圖案的提示牌"],
    "お客様の声": ["Customer feedback", "顾客反馈", "顧客回饋"],
    "AIの返信案": ["AI reply draft", "AI 回复草稿", "AI 回覆草稿"],
    "返信のイメージ": ["Example reply", "回复示例", "回覆示例"],
    "検索順位の推移": ["Search ranking trends", "搜索排名走势", "搜尋排名趨勢"],
    "表示イメージ": ["Display example", "界面示例", "畫面示意"],
    "店舗情報管理・Instagram・LINE連携": ["Business listings, Instagram and LINE", "门店资料管理及 Instagram、LINE 联动", "商家資訊管理及 Instagram、LINE 整合"],
    "使える機能やサポート範囲は、プラン・利用環境によって異なります。": ["Features and support vary by plan and setup.", "可用功能和支持范围因方案及使用环境而异。", "可用功能和支持範圍因方案及使用環境而異。"],
    "使い方": ["How it works", "如何使用", "如何使用"],
    "アンケートをつくる": ["Create a survey", "制作问卷", "製作問卷"],
    "QR・URLを用意する": ["Prepare a QR code or link", "准备二维码或链接", "準備 QR Code 或連結"],
    "ご利用後に案内する": ["Invite customers after their visit", "消费后邀请顾客填写", "消費後邀請顧客填答"],
    "Spadyからのご紹介": ["A note from Spady", "来自 Spady 的推荐", "來自 Spady 的推薦"],
    "広告を出す前に、": ["Before running ads,", "在投放广告之前，", "在投放廣告之前，"],
    "私ならGoogleマップを整えます。": ["I’d improve your Google Maps listing.", "我会先完善 Google 地图资料。", "我會先完善 Google 地圖資料。"],
    "今は店舗や事業者のMeta広告とLINE公式アカウントの構築を支援しています。現場で実感するのは、広告で知ったお店でも、来店前には営業時間や口コミを地図で確認する人がいることです。地域の店舗なら、Googleビジネスプロフィールは集客費用を抑えながら見直せる、優先度の高い入口だと考えています。": ["I help businesses with Meta ads and LINE Official Accounts. What I’ve seen is that even when people discover a business through an ad, many check its hours and reviews on a map before visiting. For local businesses, a Google Business Profile is one of the first places I’d improve without increasing ad spend.", "我现在帮助商家投放 Meta 广告和搭建 LINE 官方账号。实际工作中我发现，即使顾客是从广告认识一家店的，也会在到店前查看地图上的营业时间和评价。对本地商家而言，完善 Google 商家资料是一个不必增加广告支出就能先做的改善。", "我現在幫助商家投放 Meta 廣告和建置 LINE 官方帳號。實際工作中我發現，即使顧客是從廣告認識一家店的，也會在到店前查看地圖上的營業時間和評論。對本地商家而言，完善 Google 商家檔案是一個不必增加廣告支出就能先做的改善。"],
    "Spady代表の井上博史": ["Hiroshi Inoue, founder of Spady", "Spady 创办人井上博史", "Spady 創辦人井上博史"],
    "Spady 代表　井上 博史": ["Hiroshi Inoue, founder of Spady", "Spady 创办人　井上博史", "Spady 創辦人　井上博史"],
    "拠点：北海道・小樽": ["Based in Otaru, Hokkaido, Japan", "所在地：日本北海道小樽", "所在地：日本北海道小樽"],
    "口コミ365の紹介動画を再生する": ["Play the Kuchikomi365 introduction", "播放口コミ365介绍视频", "播放口コミ365介紹影片"],
    "口コミ365の紹介動画": ["Kuchikomi365 introduction", "口コミ365介绍视频", "口コミ365介紹影片"],
    "口コミ365公式チャンネル": ["Kuchikomi365 official channel", "口コミ365官方频道", "口コミ365官方頻道"],
    "お申し込みの前に": ["Before you apply", "申请之前", "申請之前"],
    "申し込むと、すぐに診断結果が出ますか？": ["Will I receive results as soon as I apply?", "申请后会立即收到诊断结果吗？", "申請後會立即收到診斷結果嗎？"],
    "いいえ。お申し込み後、口コミ365本部からご連絡し、オンライン相談の日程を調整します。": ["No. After you apply, Kuchikomi365 will contact you to arrange an online consultation.", "不会。申请后，口コミ365总部会联系您安排线上咨询。", "不會。申請後，口コミ365 總部會聯絡您安排線上諮詢。"],
    "料金はいくらですか？": ["How much does it cost?", "费用是多少？", "費用是多少？"],
    "導入・利用は有料です。対象プラン、初期費用、月額費用、税込・税別、最低契約期間などの適用条件は、本部担当者にご確認ください。": ["Setup and use are paid. Ask Kuchikomi365 about applicable plans, setup and monthly fees, taxes, minimum terms and other conditions.", "开通和使用服务需付费。适用方案、开通费用、月费、是否含税及最短合同期限等，请向口コミ365团队确认。", "開通和使用服務需付費。適用方案、開通費用、月費、是否含稅及最短合約期限等，請向口コミ365團隊確認。"],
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
    "お申し込み後、口コミ365本部から日程調整のご連絡があります。": ["The Kuchikomi365 team will contact you to arrange a time after you apply.", "申请后，口コミ365 团队将联系您安排时间。", "申請後，口コミ365 團隊將聯絡您安排時間。"],
    "申込情報の取り扱い": ["How we handle application information", "申请信息的处理方式", "申請資訊的處理方式"],
    "入力情報は、Spadyが受付・紹介管理に利用し、診断のご案内と日程調整のため、同意いただいたうえで口コミ365本部（イエロ株式会社）へ共有します。入力情報は広告計測に送りません。": ["Spady uses your details to receive and manage referrals and shares them with Kuchikomi365 (Yellow Inc.) with your consent to arrange the assessment. We do not send form details to advertising services.", "Spady 使用您的信息受理申请及管理介绍。在您同意后，信息将提供给口コミ365总部（イエロ株式会社）以安排诊断。表单信息不会发送给广告服务。", "Spady 使用您的資訊受理申請及管理介紹。在您同意後，資訊將提供給口コミ365 總部（イエロ株式会社）以安排診斷。表單資訊不會傳送給廣告服務。"],
    "Spadyのプライバシーポリシー": ["Spady privacy policy", "Spady 隐私政策", "Spady 隱私政策"],
    "このページはSpadyの紹介ページです。サービス提供・ご相談は口コミ365本部（イエロ株式会社）が担当します。": ["This is a Spady referral page. Kuchikomi365 (Yello Inc.) provides the service and handles consultations.", "本页为 Spady 推荐页面。咨询和服务由口コミ365团队（イエロ株式会社）负责。", "本頁為 Spady 推薦頁面。咨詢和服務由口コミ365團隊（イエロ株式會社）負責。"],
    "訪日客の多い飲食店のAI搭載型MEO｜口コミ365・Spady": ["AI-powered Google Maps marketing for restaurants serving international guests | Kuchikomi365 and Spady", "接待海外游客的日本餐厅如何用 AI 做 Google 地图营销｜口コミ365・Spady", "接待海外旅客的日本餐廳如何用 AI 經營 Google 地圖｜口コミ365・Spady"],
    "英語の検索順位を追い、外国語の口コミから味・接客の評価を分析。口コミ365の機能と渋谷の飲食店の導入事例を紹介します。自店のGoogleマップを無料で診断できます。": ["Track your ranking in English searches and see what international guests think of your food and service. Explore Kuchikomi365 through a Shibuya restaurant’s experience and get a free Google Maps assessment.", "跟踪英文搜索排名，从外语评价中了解顾客对菜品和服务的看法。通过涩谷一家餐厅的案例了解口コミ365，并为自己的餐厅申请免费 Google 地图诊断。", "追蹤英文搜尋排名，從外語評論了解顧客對餐點與服務的看法。透過澀谷一家餐廳的案例認識口コミ365，並為自己的餐廳申請免費 Google 地圖健檢。"],
    "訪日客の多い飲食店オーナーへ": ["For restaurant owners in Japan with an international clientele", "致经常接待海外游客的日本餐厅老板", "給經常接待海外旅客的日本餐廳經營者"],
    "検索順位も口コミも、": ["Improve rankings, ", "搜索排名、顾客口碑，", "搜尋排名、顧客口碑，"],
    "来店と売上につなげるAI搭載型MEOシステム": ["AI-powered Google Maps marketing to bring in guests and grow sales", "用 AI 优化 Google 地图营销，吸引顾客到店、提高营业额", "運用 AI 優化 Google 地圖行銷，吸引客人上門、帶動營收"],
    "英語の店探しで自店が何位に出るか。海外のお客様が味や接客をどう評価したか。口コミ365なら、その両方が分かります。": ["Where does your restaurant rank when guests search in English? What do international diners think of the food and service? See both with Kuchikomi365.", "游客用英语找餐厅时，您的店排在第几？海外顾客如何评价菜品和服务？这些都能在口コミ365中看到。", "旅客用英文找餐廳時，您的店排第幾？海外客人如何評價餐點與服務？這些都能在口コミ365中看到。"],
    "渋谷の飲食店の英語検索順位の変化": ["How a Shibuya restaurant ranked in English searches", "涩谷餐厅在英文搜索中的排名变化", "澀谷餐廳在英文搜尋中的排名變化"],
    "渋谷": ["Shibuya", "涩谷", "澀谷"],
    "焼肉・ラーメン": ["Yakiniku and ramen", "日式烤肉、拉面", "日式燒肉、拉麵"],
    "NARUTO -鳴門-": ["NARUTO -鳴門-", "NARUTO -鳴門-", "NARUTO -鳴門-"],
    "6か月後の検索順位": ["Rank after 6 months", "六个月后的排名", "六個月後的排名"],
    "口コミ365本部の公表実績・全業種合計": ["Reported by Kuchikomi365, across all industries", "口コミ365公布的数据 · 所有行业合计", "口コミ365公布的數據 · 所有產業合計"],
    "焼肉店の店内イメージ": ["Illustrative photo of a yakiniku restaurant interior", "日式烤肉店内景示意图", "日式燒肉店室內情境示意"],
    "店内イメージ": ["Illustrative photo", "店内示意图", "店內情境示意"],
    "本部公開事例・渋谷の飲食店": ["Kuchikomi365 case study · Shibuya restaurant", "口コミ365公开案例 · 涩谷餐厅", "口コミ365公開案例 · 澀谷餐廳"],
    "HALAL WAGYU YAKINIKU RAMEN NARUTO -鳴門-": ["HALAL WAGYU YAKINIKU RAMEN NARUTO -鳴門-", "HALAL WAGYU YAKINIKU RAMEN NARUTO -鳴門-", "HALAL WAGYU YAKINIKU RAMEN NARUTO -鳴門-"],
    "導入6か月時点のルート検索は4,480回、獲得した口コミは1,854件。英語の検索順位にも変化が見られました。": ["At six months, the restaurant recorded 4,480 requests for directions and had received 1,854 reviews. Its rankings for English search terms also improved.", "使用六个月时，这家餐厅的路线查询次数为 4,480 次，收到了 1,854 条评价，英文搜索词的排名也有所上升。", "使用六個月時，這家餐廳的路線查詢次數為 4,480 次，收到了 1,854 則評論，英文搜尋詞的排名也有所提升。"],
    "Googleマップの検索順位": ["Google Maps search rankings", "Google 地图搜索排名", "Google 地圖搜尋排名"],
    "英語の検索キーワード": ["English search term", "英文搜索词", "英文搜尋詞"],
    "導入6か月後": ["After 6 months", "使用六个月后", "採用六個月後"],
    "20位": ["20th", "第20名", "第20名"],
    "3位": ["3rd", "第3名", "第3名"],
    "14位": ["14th", "第14名", "第14名"],
    "15位": ["15th", "第15名", "第15名"],
    "2位": ["2nd", "第2名", "第2名"],
    "順位は本部が公表した個別店舗の観測結果です。": ["These rankings are observations for this restaurant, as published by Kuchikomi365.", "以上排名是口コミ365公布的单一餐厅观测结果。", "以上排名為口コミ365公布的單一餐廳觀測結果。"],
    "訪日客を迎える現場から": ["Welcoming international guests", "接待访日游客的经营现场", "接待訪日旅客的經營現場"],
    "旅行者にお店のこと、": ["Does your listing tell travelers ", "您把游客关心的事，", "您把旅客關心的事，"],
    "伝わっていますか？": ["what they need to know?", "说清楚了吗？", "說清楚了嗎？"],
    "料理名だけでは伝わらない": ["Dish names alone don’t tell the whole story", "光靠菜名说不清楚", "光靠菜名說不清楚"],
    "日本語のメニュー名だけでは、どんな料理か想像しにくい。店頭でよく聞かれる質問を、来店前にも伝えたい。": ["Japanese menu names alone can leave visitors guessing about a dish. Help them find answers before they arrive to the questions you often hear at the table.", "仅凭日文菜名，游客很难想象菜品是什么样。希望他们在到店前，就能找到那些在店里常问的问题的答案。", "單看日文菜名，旅客很難想像餐點是什麼樣子。希望他們在來店前，就能找到那些在店裡常問的問題的答案。"],
    "外国語の口コミに返せない": ["It’s hard to reply in another language", "外语评价不知如何回复", "外語評論不知如何回覆"],
    "英語で食事の感想をもらった。混み合う営業の合間に、内容を読み取り、お礼を返す時間が取れない。": ["A guest left a review in English. In the middle of a busy service, it’s hard to find time to read it and thank them.", "顾客用英语留下了用餐感受，可忙碌的营业时间里，常常抽不出空仔细阅读并回复致谢。", "顧客用英語留下了用餐感想，但忙碌的營業時間裡，常常抽不出空仔細閱讀並回覆致謝。"],
    "英語での探され方が分からない": ["You’re not sure how guests find you in English", "不清楚顾客会怎么用英语搜到自家餐厅", "不清楚顧客會怎麼用英語找到自家餐廳"],
    "店名なら見つかるけれど、地名と料理名で探したらどう見えるのか。どの検索語を確認すればよいか知りたい。": ["People can find you by name. But where do you appear when they search by area and dish? You want to know which terms to check.", "按店名能找到自家餐厅，但按地名和菜名搜索时会出现在哪里？您想知道应该关注哪些搜索词。", "用店名能找到自家餐廳，但用地名和菜名搜尋時會出現在哪裡？您想知道該留意哪些搜尋詞。"],
    "まずは、": ["Start with ", "可以先从", "可以先從"],
    "来店前に知りたい情報と、食後に届く声": ["what guests want to know before visiting and what they tell you after the meal", "顾客来店前想知道的信息和餐后反馈", "顧客來店前想知道的資訊與餐後回饋"],
    "から見直せます。": [".", "着手改进。", "著手改善。"],
    "旅行者のお店探し": ["How travelers find restaurants", "游客如何寻找餐厅", "旅客如何尋找餐廳"],
    "英語で探すのは、": ["Guests search in English for ", "游客用英语搜索的，是", "旅客用英語搜尋的，是"],
    "今夜食べたい一皿。": ["what’s for dinner tonight.", "今晚想吃的那道菜。", "今晚想吃的那道菜。"],
    "料理と場所が分かれば、": ["When diners know what you serve and where to find you, ", "知道吃什么、在哪里吃，", "知道吃什麼、在哪裡吃，"],
    "お店を候補に入れやすい。": ["they’re more likely to consider your restaurant.", "就更容易把您的餐厅列入备选。", "就更容易將您的餐廳列入選擇。"],
    "たとえば「渋谷のラーメン」と地図で探す人も、AIに「今夜、渋谷駅の近くでラーメンを食べたい」と聞く人もいます。料理の写真や価格、営業時間、地図上の入口は、初めて来る方が店を決める手がかりです。": ["Some travelers search Maps for ramen in Shibuya. Others ask AI where to eat ramen near Shibuya Station tonight. Food photos, prices, hours and the entrance location help first-time guests decide where to go.", "有的游客会在地图上搜索“涩谷 拉面”，有的则问 AI“今晚想在涩谷站附近吃拉面，有什么推荐？”。菜品照片、价格、营业时间和地图上的入口位置，都是初次来访者选店的依据。", "有些旅客會在地圖上搜尋「澀谷 拉麵」，有些則問 AI「今晚想在澀谷站附近吃拉麵，有什麼推薦？」。餐點照片、價格、營業時間和地圖上的入口位置，都是首次到訪的旅客選店的依據。"],
    "料理・価格": ["Dishes and prices", "菜品与价格", "餐點與價格"],
    "営業時間・入口": ["Hours and entrance", "营业时间与入口", "營業時間與入口"],
    "海外から来る方に、うちの店はどう見える？": ["How does your restaurant look to visitors from overseas?", "海外游客眼中的餐厅是什么样？", "海外旅客眼中的餐廳是什麼樣子？"],
    "英語の検索キーワード、メニュー写真、外国語の口コミ対応など、気になる点を本部担当者とオンラインで確認できます。": ["Talk online with the Kuchikomi365 team about English search terms, menu photos or how to handle reviews in other languages.", "可与口コミ365团队在线讨论英文搜索词、菜单照片或外语评价回复等您关心的问题。", "可與口コミ365團隊線上討論英文搜尋詞、菜單照片或外語評論回覆等您關心的問題。"],
    "旅先で届いた声を、": ["Use travelers’ feedback ", "把旅客的反馈，", "把旅客的回饋，"],
    "次の接客に生かす。": ["to improve the next guest’s experience.", "用在下一次服务中。", "用在下一次服務裡。"],
    "多言語アンケート": ["Multilingual surveys", "多语言问卷", "多語問卷"],
    "会計後に、読みやすい言語で。": ["After checkout, in a language guests can read.", "结账后，用顾客熟悉的语言邀请反馈。", "結帳後，用顧客熟悉的語言邀請回饋。"],
    "テーブルやレジにQRコードを置き、食事の感想を多言語のアンケートで聞けます。口コミを投稿するかどうかは、お客様自身が決めます。": ["Place a QR code on the table or at the till to invite guests to a multilingual survey about their meal. Each guest decides whether to post a review.", "在餐桌或收银台摆放二维码，邀请顾客用多语言问卷分享用餐感受。是否发布公开评价，由顾客自行决定。", "在餐桌或收銀台放置 QR Code，邀請顧客透過多語問卷分享用餐感受。是否公開發表評論，由顧客自行決定。"],
    "料理と接客は、どう評価されている？": ["What do guests think of your food and service?", "顾客如何评价菜品和服务？", "客人如何評價餐點與服務？"],
    "AIが外国語の口コミを翻訳し、味・接客・価格などに分けて整理します。お客様が喜んだ点や困った点を読み取り、返信案もスタッフが確認して使えます。": ["AI translates reviews and groups feedback by topic, such as taste, service and price. Staff can see what diners enjoyed, find out where they struggled and check a suggested reply before posting.", "AI 翻译外语评价，并按口味、服务、价格等主题整理。员工可以了解顾客喜欢什么、遇到了哪些问题，再审核并使用 AI 拟写的回复。", "AI 會翻譯外語評論，並依口味、服務、價格等主題整理。員工可以了解客人喜歡什麼、遇到哪些問題，再確認並採用 AI 擬好的回覆。"],
    "来店につながる検索語を見つける。": ["Find the searches that bring guests in.", "找出能为餐厅带来顾客的搜索词。", "找出能為餐廳帶來客人的搜尋詞。"],
    "「shibuya ramen」などの英語検索で、自店の順位を追えます。売上データを連携すると、来店や売上に結びついた検索語をAIが分析します。": ["Track where you rank for English searches such as “shibuya ramen”. Connect your sales data and AI can identify the search terms linked to visits and sales.", "您可以跟踪餐厅在“shibuya ramen”等英文搜索中的排名。接入销售数据后，AI 可以分析哪些搜索词带来了到店客流和销售额。", "您可以追蹤餐廳在「shibuya ramen」等英文搜尋中的排名。串接銷售資料後，AI 可分析哪些搜尋詞帶來了來客與營收。"],
    "季節の料理をInstagramで紹介したら、Googleビジネスプロフィールの最新情報にも反映できます。営業時間の管理や、来店後のお礼をLINEで配信する機能もあります。": ["Share a seasonal dish on Instagram and add the post to your Google Business Profile updates. You can also manage your hours and send guests a thank-you message on LINE after their visit.", "在 Instagram 介绍时令菜品后，可将帖子同步到 Google 商家资料的最新动态。您还可以管理营业时间，或在顾客用餐后通过 LINE 发送感谢消息。", "在 Instagram 介紹季節餐點後，可將貼文同步到 Google 商家檔案的最新動態。您也可以管理營業時間，或在顧客用餐後透過 LINE 傳送感謝訊息。"],
    "食後の感想を、": ["Collect feedback after a meal ", "收集餐后反馈，", "蒐集餐後回饋，"],
    "3ステップで。": ["in three steps.", "分三步完成。", "分三步完成。"],
    "料理名が分かりやすかったか、注文で迷わなかったか。次の接客で生かせる質問を選びます。": ["Were the dish names clear? Was it easy to order? Choose questions that will help you serve your next guests.", "菜名容易理解吗？点菜时有没有困惑？选择能帮助您改进下一次服务的问题。", "菜名容易理解嗎？點餐時有沒有遇到困難？選擇有助於改善下次服務的問題。"],
    "テーブルやお会計用の案内にはQRコードを。お礼のメッセージから案内するときはURLを使います。": ["Put a QR code on the table or at checkout. Use the link when you send a thank-you message.", "桌牌或收银处的提示牌可使用二维码；发送感谢消息时，可附上问卷链接。", "桌牌或結帳櫃檯的告示可使用 QR Code；傳送感謝訊息時，可附上問卷連結。"],
    "お会計のあと、お客様が都合のよい時間に答えられるようご案内します。投稿や回答は任意です。": ["After checkout, invite guests to respond when it suits them. Completing the survey or posting a review is optional.", "结账后邀请顾客在方便时填写。是否回答问卷或发布评价，由顾客自行决定。", "結帳後邀請顧客在方便時填答。是否填寫問卷或發表評論，由顧客自行決定。"],
    "相談前に英語のメニューを用意する必要はありますか？": ["Do I need an English menu before the consultation?", "咨询前需要准备英文菜单吗？", "諮詢前需要準備英文菜單嗎？"],
    "いま掲載している情報と、お客様からよく聞かれることをもとに相談できます。メニューの翻訳・制作まで希望する場合は、対応範囲を本部担当者にご確認ください。": ["Bring your current listing and the questions guests often ask. If you also need menu translation or design, ask the Kuchikomi365 team what they can provide.", "您可以从目前发布的资料和顾客常问的问题谈起。如需翻译或制作菜单，请向口コミ365团队确认服务范围。", "您可從目前刊登的資料和顧客常問的問題談起。如需翻譯或製作菜單，請向口コミ365團隊確認服務範圍。"],
    "アンケートはどの言語に対応していますか？": ["Which languages are available for surveys?", "问卷支持哪些语言？", "問卷支援哪些語言？"],
    "口コミ365本部では、英語・韓国語・中国語などの多言語アンケートを案内しています。使いたい言語やプランでの提供範囲は、無料診断でご相談いただけます。": ["Kuchikomi365 offers surveys in languages including English, Korean and Chinese. Ask about the languages you need and what each plan includes during your free assessment.", "口コミ365提供英语、韩语、中文等多种语言的问卷。您可以在免费诊断时咨询所需语言及各套餐的服务范围。", "口コミ365提供英語、韓語、中文等多種語言的問卷。您可在免費診斷時詢問所需語言及各方案的服務範圍。"],
    "店舗・施設の情報とご連絡先を入力してください。": ["Enter your business and contact details.", "请输入门店或机构信息及联系方式。", "請輸入店家或機構資訊及聯絡方式。"],
    "お申し込みを受け付けました。": ["Your application has been received.", "已收到您的申请。", "已收到您的申請。"],
    "後日、口コミ365本部から日程調整のご連絡があります。": ["Kuchikomi365 will contact you to arrange a time.", "口コミ365总部稍后会联系您安排时间。", "口コミ365 總部稍後會聯絡您安排時間。"],
    "フォーム受付の準備中です。無料診断をご希望の方は、Spadyへお問い合わせください。": ["The application form is being prepared. To request a free assessment, please contact Spady.", "申请表正在准备中。如希望获得免费诊断，请联系 Spady。", "申請表正在準備中。如希望獲得免費診斷，請聯絡 Spady。"],
    "Spadyにメールで相談する": ["Email Spady", "给 Spady 发邮件", "寄信給 Spady"],
    "会社名・店舗名（必須）": ["Company or store name (required)", "公司或店名（必填）", "公司或店名（必填）"],
    "個人事業主の方は店舗・施設名をご入力ください。": ["If you are a sole proprietor, enter your store or facility name.", "个体经营者请填写店铺或设施名称。", "自營業者請填寫店舖或設施名稱。"],
    "姓（必須）": ["Family name (required)", "姓（必填）", "姓（必填）"],
    "名（必須）": ["Given name (required)", "名（必填）", "名（必填）"],
    "メールアドレス（必須）": ["Email address (required)", "电子邮件地址（必填）", "電子郵件地址（必填）"],
    "電話番号（必須）": ["Phone number (required)", "电话号码（必填）", "電話號碼（必填）"],
    "口コミ365の担当者から、無料診断の日程調整のためにお電話します。": ["A Kuchikomi365 representative will call you to arrange your free assessment.", "口コミ365 的工作人员会致电与您安排免费诊断的时间。", "口コミ365 的工作人員會致電與您安排免費診斷的時間。"],
    "ご相談内容（必須）": ["What would you like to discuss? (required)", "咨询内容（必填）", "諮詢內容（必填）"],
    "例：英語での店の探され方や、外国語の口コミへの返信を相談したい": ["For example: I’d like advice on how people find my restaurant in English and how to reply to reviews in other languages.", "例如：我想了解顾客如何用英语找到我的餐厅，以及如何回复外语评价。", "例如：我想了解顧客如何用英語找到我的餐廳，以及如何回覆外語評論。"],
    "店舗所在地（任意）": ["Business location (optional)", "店铺所在地（选填）", "店舖所在地（選填）"],
    "都道府県、海外の場合は国・地域": ["Japanese prefecture, or country/region if outside Japan", "日本的都道府县，或海外的国家／地区", "日本的都道府縣，或海外的國家／地區"],
    "店舗数（任意）": ["Number of locations (optional)", "店铺数量（选填）", "店舖數量（選填）"],
    "選択してください": ["Select an option", "请选择", "請選擇"],
    "1店舗": ["1 location", "1 家", "1 間"],
    "2店舗": ["2 locations", "2 家", "2 間"],
    "3〜5店舗": ["3–5 locations", "3–5 家", "3–5 間"],
    "6〜10店舗": ["6–10 locations", "6–10 家", "6–10 間"],
    "11店舗以上": ["11 or more locations", "11 家及以上", "11 間以上"],
    "日程調整に必要な情報を、Spadyから口コミ365の運営元（イエロ株式会社）へ共有することに同意します。": ["I agree that Spady may share the information needed to schedule my assessment with the company that operates Kuchikomi365 (イエロ株式会社).", "我同意 Spady 将安排诊断时间所需的信息提供给口コミ365 的运营方（イエロ株式会社）。", "我同意 Spady 將安排診斷時間所需的資訊提供給口コミ365 的營運方（イエロ株式会社）。"],
    "送信前に申込情報の取り扱いをご確認ください。": ["Please review how we handle application information before submitting.", "提交前请查看申请信息的处理方式。", "送出前請查看申請資訊的處理方式。"],
    "お申し込みだけで契約やお支払いは発生しません。": ["Submitting this request does not create a contract or require payment.", "提交申请不会产生合同或付款义务。", "提交申請不會產生合約或付款義務。"],
    "送信を確認できませんでした。入力内容を確認し、時間をおいて再度お試しください。": ["We could not confirm submission. Check your details and try again later.", "未能确认提交。请检查填写内容，稍后重试。", "未能確認送出。請檢查填寫內容，稍後重試。"],
    "メールの専用リンクから申し込んだ場合、Spadyは申込情報と送信先を照合することがあります。": ["If you apply using a link sent by email, Spady may match your application with the message recipient.", "如果您通过专用邮件链接提交申请，Spady 可能会将申请信息与收件人进行核对。", "如果您透過專用電子郵件連結提出申請，Spady 可能會將申請資料與收件人核對。"]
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
