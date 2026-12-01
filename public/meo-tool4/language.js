(() => {
  'use strict';
  const copy = {
    "plan.cta": ["自店に合うか、無料で相談する", "Ask if it fits your salon", "免費諮詢是否適合您的沙龍", "免费咨询是否适合您的沙龙"],
    "plan.hqBody": ["本部はオンライン無料診断、プランの説明と契約、サービス提供を担当します。初期設定やアンケートの設計、分析結果の見方、公開後のサポート範囲は、対象プランで何ができるかお確かめください。", "HQ conducts the free online assessment and handles plan details, contracts and service delivery. Ask what the plan covers for setup, survey design, interpreting results and ongoing support.", "總部負責免費線上健檢、方案說明、簽約及服務。初始設定、問卷設計、如何看分析結果及後續支援，請確認選擇方案的範圍。", "总部负责免费在线诊断、方案说明、签约和服务。初始设置、问卷设计、如何解读分析以及后续支持，请确认所选方案的范围。"],
    "plan.hqTitle": ["本部に確認・相談すること", "What to discuss with HQ", "可與總部確認的事項", "可向总部确认的事项"],
    "plan.shopBody": ["写真や掲載素材を用意し、各店の営業時間・メニュー・受付時間を確認します。案内内容や返信の担当を決め、お客様の声を接客の振り返りに活用できます。", "Prepare photos and content, verify each salon’s hours, services and last booking times, assign someone to check what you share and reply, and use feedback to review your service.", "準備照片與刊登素材，核對各店營業時間、服務項目與最晚預約時間。安排人員確認發布內容和回覆，並利用客人意見檢視服務。", "准备照片和发布素材，核对各店营业时间、服务项目和最晚预约时间。安排人员确认发布内容和回复，并利用顾客反馈复盘服务。"],
    "plan.shopTitle": ["サロン側で用意・確認すること", "What your team prepares and checks", "沙龍團隊準備與確認的事項", "沙龙团队准备和确认的事项"],
    "plan.aiBody": ["Googleの口コミへの返信や、店舗からのお知らせ投稿を定期的にサポートします。人がすべて代行するプランではありません。確認・公開の流れや自動化の設定は、本部にご相談ください。", "AI regularly assists with Google review replies and business updates. This is not a fully managed human service. Ask HQ how approval, publishing and automation work.", "AI 定期協助處理 Google 評論回覆與商家最新消息，不是由專人全權代營運。審核、發布與自動化設定可向總部諮詢。", "AI 定期协助处理 Google 评价回复与商家最新消息，并非由专人全程代运营。审核、发布和自动化设置可向总部咨询。"],
    "plan.aiTitle": ["AIが支援すること", "What AI helps with", "AI 協助的工作", "AI 协助的工作"],
    "plan.cost": ["初期費用の有無・対象店舗数・複数店舗の料金・追加費用は、店舗構成に合わせて本部へご確認ください。", "Ask HQ whether setup fees apply, how many locations are covered and what multi-location or additional charges may apply.", "請依門市配置向總部確認有無設定費、適用店數、多店費用與其他費用。", "请根据门店配置向总部确认是否收取设置费、适用门店数量、多店费用和其他费用。"],
    "plan.term": ["最低利用期間：3か月", "Minimum term: 3 months", "最短使用期間：3 個月", "最短使用期限：3 个月"],
    "plan.price": ["月額33,000円（税込）", "¥33,000 per month (tax included)", "每月 33,000 日圓（含稅）", "每月 33,000 日元（含税）"],
    "plan.name": ["主にご紹介するAIアシスタントプラン", "Our main referral plan: AI Assistant", "主要推薦方案：AI 助理", "主要推荐方案：AI 助理"],
    "plan.title": ["無料で相談。有料導入はそのあとに。", "Consult for free. Decide on a paid plan afterwards.", "先免費諮詢，再決定是否付費導入。", "先免费咨询，再决定是否付费使用。"],
    "plan.kicker": ["料金と役割分担", "Pricing and responsibilities", "費用與分工", "费用与分工"],
    "ops.manyBody": ["営業時間や受付条件は各店が確認し、返信・投稿の基準は運営側で揃える。どの店が更新できていないかを確認する習慣をつくり、オーナーが毎回追いかける負担を減らします。", "Have each location confirm its hours and booking details, while the management team sets common rules for replies and posts. A regular check helps owners spot missed updates without chasing each team every time.", "由各店核對營業時間與預約條件，管理端統一回覆與貼文原則。定期檢查哪些門市還沒更新，減少經營者逐一催問的負擔。", "由各店核对营业时间与预约条件，管理端统一回复与发帖原则。定期检查哪些门店还未更新，减轻经营者逐一追问的负担。"],
    "ops.many": ["複数店舗を運営する事業者", "Several salon locations", "經營多間門市的業者", "经营多家门店的经营者"],
    "ops.oneBody": ["受付や施術を兼ねると、口コミ返信が特定の人に偏りがち。返信案を誰が確認するか、未対応の声をどう引き継ぐかを決めておけば、担当が替わっても続けやすくなります。", "When staff juggle reception and treatments, reviews can fall to one person. Decide who checks draft replies and how to hand over unanswered reviews so the work continues across shifts.", "員工同時負責櫃檯與服務時，評論回覆容易集中在一人身上。先約定誰確認草稿、未回覆評論如何交接，換班後也能持續處理。", "员工同时负责前台与服务时，评价回复容易集中在一人身上。先约定谁确认草稿、如何交接未回复评价，换班后也能继续处理。"],
    "ops.one": ["複数スタッフで運営する1店舗", "One location with several staff", "有多位員工的單一門市", "有多位员工的单家门店"],
    "ops.title": ["1店舗のチームと、複数店舗では、整えるところが違います。", "One salon team and several locations need different routines.", "單一門市團隊和多門市經營，需要的分工不同。", "单店团队和多店经营，需要的分工不同。"],
    "ops.kicker": ["サロンの運用体制", "Running your salons", "沙龍營運分工", "沙龙运营分工"],
    "footer.privacy": ["Spadyのプライバシーポリシー", "Spady privacy policy", "Spady 隱私權政策", "Spady 隐私政策"],
    "case.details": ["口コミ365本部の公式サイト「導入事例」（2026年12月1日確認）に掲載された、ReZARD Head Spaの数値です。78件は導入後4か月間の口コミ増加数、2位は「渋谷 ヘッドスパ」での検索順位です。", "Kuchikomi365’s official case study for ReZARD Head Spa, checked on 1 December 2026, reports 78 additional reviews in the four months after adoption. Second place refers to the specific search “渋谷 ヘッドスパ” (Shibuya head spa).", "資料來自口コミ365官方網站的 ReZARD Head Spa 導入案例（2026 年 12 月 1 日查閱）。78 則為導入後四個月新增的評論數；第 2 名指的是「渋谷 ヘッドスパ」（澀谷頭部 SPA）這組搜尋詞的排名。", "数据来自口コミ365官方网站的 ReZARD Head Spa 使用案例（2026 年 12 月 1 日查阅）。78 条指使用后四个月新增的评价数量；第 2 名指的是“渋谷 ヘッドスパ”（涩谷头部 SPA）这一搜索词的排名。"],
    "sources.updateDetails": ["運営会社のプレスリリースでは、店舗情報の更新支援、口コミの要約と改善点の提案、一定期間の店舗評価をまとめるレポートを説明しています。", "The operator’s press release describes business profile updates, review summaries, suggested improvements and reports on ratings over time.", "營運公司的新聞稿說明商家資訊更新、評論摘要與改善建議，以及彙整各期間店家評價的報表。", "运营公司的新闻稿介绍商家信息更新、评价摘要与改进建议，以及汇总各期间门店评分的报告。"],
    "sources.featureDetails": ["本部の公式案内には、検索語ごとの順位計測、アンケート用QRコード、AIによる口コミ返信・分析機能が掲載されています。", "HQ’s official overview describes keyword rank tracking, survey QR codes and AI-assisted review replies and analysis.", "總部官方說明介紹了搜尋詞排名追蹤、問卷 QR Code，以及 AI 輔助的評論回覆與分析。", "总部官方说明介绍了搜索词排名跟踪、问卷二维码，以及 AI 辅助的评价回复与分析。"],
    "video.summaryText": ["口コミ365では、近隣でのマップ検索順位や口コミで評価された点を確認できます。たとえば、カラー相談に寄せられた声をAIで整理し、接客やメニューの説明に生かせます。", "Kuchikomi365 shows how your salon ranks in local map searches and what clients value in their reviews. For example, AI can summarise feedback about colour consultations to help you refine the service and its description.", "口コミ365可查看沙龍在附近地圖搜尋的排名，以及客人在評論中肯定的地方。例如，用 AI 整理客人對髮色諮詢的意見，協助調整服務和項目說明。", "口コミ365可查看沙龙在附近地图搜索中的排名，以及顾客在评价中认可的地方。例如，用 AI 整理顾客对发色咨询的意见，帮助改进服务和项目说明。"],
    "profile.kicker": ["Spadyからのご紹介", "A note from Spady", "來自 Spady 的介紹", "来自 Spady 的介绍"],
    "profile.lead": ["広告を出す前に、", "Before running ads, ", "投放廣告以前，", "投放广告以前，"],
    "profile.title": ["私ならGoogleマップを整えます。", "I’d start with the salon’s Google Maps listing.", "我會先整理沙龍的 Google 地圖資訊。", "我会先完善沙龙的 Google 地图信息。"],
    "profile.message": ["店舗のMeta広告の運用や、LINE公式アカウントの構築を支援しています。広告でサロンを知ったあと、「仕事帰りにカラーを頼めるかな」と、予約の前にGoogleマップを開く方もいます。最終受付や施術メニューがすぐに分かるか。口コミへの返信から、お店の雰囲気が伝わるか。私ならまず、初めてのお客様の目線でそこを見直します。", "I help local businesses with Meta ads and setting up LINE Official Accounts. Someone who sees a salon’s ad might open Google Maps to check whether they can book a colour appointment after work. I’d read the listing as a first-time client: can I find the treatments and last appointment time? Do the salon’s replies to reviews give me a feel for the people there?", "我協助店家投放 Meta 廣告、建立 LINE 官方帳號。有些人從廣告認識沙龍後，會先打開 Google 地圖，看看下班後還來不來得及染髮。我會先站在新客的角度看一遍：服務項目與最後接客時間好找嗎？從店家回覆評論的語氣，能感受到那裡的氛圍嗎？", "我帮助商家投放 Meta 广告、搭建 LINE 官方账号。有些人从广告认识沙龙后，会先打开 Google 地图，看看下班后还来不来得及染发。我会先站在新客的角度看一遍：服务项目和最晚接待时间好找吗？从店家回复评价的语气，能感受到店里的氛围吗？"],
    "profile.name": ["Spady 代表　井上 博史", "Hiroshi Inoue, founder of Spady", "Spady 創辦人　井上博史", "Spady 创办人　井上博史"],
    "profile.location": ["拠点：北海道・小樽", "Based in Otaru, Hokkaido, Japan", "所在地：日本北海道小樽", "所在地：日本北海道小樽"],
    "video.summary": ["サービスの要点を文章で読む", "Read a short service overview", "閱讀服務重點", "阅读服务要点"],
    "video.attribution": ["口コミ365公式チャンネル・日本語音声", "Kuchikomi365 official channel · Japanese audio", "口コミ365官方頻道・日語發音", "口コミ365官方频道・日语音频"],
    "video.retry": ["動画を読み込み直す", "Reload the player", "重新載入播放器", "重新加载播放器"],
    "meta.title": ["チームで運営する美容サロンのGoogleマップ対策｜口コミ365・Spady", "Google Maps for salon teams | Kuchikomi365 & Spady", "團隊型美容沙龍的 Google 地圖經營｜口コミ365・Spady", "团队型美容沙龙的 Google 地图运营｜口コミ365・Spady"],
    "meta.description": ["複数スタッフ・複数店舗の美容サロン向け。口コミ返信や店舗情報の更新を、担当者ひとりに頼らず続ける方法を無料診断でご相談いただけます。", "For beauty salons with several staff or locations. Get a free assessment and discuss how to keep replies and listing updates from falling to one person.", "適合有多位員工或多間門市的美容沙龍。免費健檢可諮詢如何讓團隊持續回覆評論及更新店家資訊。", "适合有多位员工或多家门店的美容沙龙。免费诊断可咨询如何让团队持续回复评价和更新门店信息。"],
    "skip": ["本文へ移動", "Skip to content", "跳至主要內容", "跳至主要内容"],
    "brand.home": ["口コミ365 ページ先頭へ", "Kuchikomi365, back to top", "口コミ365，回到頁首", "口コミ365，返回页首"],
    "brand.partner": ["Spady 紹介窓口", "Spady referrals", "Spady 轉介窗口", "Spady 咨询窗口"],
    "nav.label": ["ページ内メニュー", "On this page", "本頁導覽", "本页导航"],
    "nav.video": ["紹介動画", "Video", "介紹影片", "介绍视频"],
    "nav.consult": ["無料診断", "Free check", "免費健檢", "免费诊断"],
    "hero.audience": ["複数スタッフ・複数店舗の美容サロン経営者へ", "For salon owners with several staff or locations", "給有多位員工或多間門市的美容沙龍經營者", "面向有多位员工或多家门店的美容沙龙经营者"],
    "hero.h1a": ["口コミ返信も、", "Review replies. ", "評論回覆、", "评价回复、"],
    "hero.h1b": ["店舗情報の更新も。", "Listing updates. ", "店家資訊更新，", "门店信息更新，"],
    "hero.h1c": ["チームで続けられる。", "Make both a team routine.", "都能由團隊持續處理。", "都能由团队持续处理。"],
    "hero.promise": ["美容室・エステ・ネイルのGoogleマップ運用を、ひとりに任せきりにしない。", "Keep Google Maps up to date without relying on one person at your hair, beauty or nail salon.", "美髮、美容或美甲沙龍，不必再由一人獨力經營 Google 地圖。", "美发、美容或美甲沙龙，不必再由一人独自负责 Google 地图。"],
    "hero.intro": ["口コミの返信案や投稿づくりをAIが支援。各店で案内する内容や、日々の確認を誰が担うか、本部の無料診断で相談できます。", "AI can help draft review replies and posts. In the free assessment, discuss what each salon should share and who will check it day to day.", "AI 協助起草評論回覆與貼文。免費健檢時可和總部討論各門市應提供哪些資訊，以及由誰日常確認。", "AI 协助起草评价回复和帖子。免费诊断时可与总部讨论各门店应提供哪些信息，以及由谁日常确认。"],
    "hero.cta": ["無料診断を申し込む", "Request a free assessment", "申請免費健檢", "申请免费诊断"],
    "map.service": ["ヘッドスパ", "Head spa", "頭部 SPA", "头部 SPA"],
    "map.result": ["検索結果の例", "Sample result", "搜尋結果示意", "搜索结果示意"],
    "map.shop": ["ヘッドスパサロン", "Shibuya head spa", "澀谷頭部 SPA 沙龍", "涩谷头部 SPA 沙龙"],
    "map.info": ["メニュー・口コミ", "Treatments · Reviews", "服務項目・評論", "服务项目・评价"],
    "hero.caption": ["「渋谷 ヘッドスパ」の検索例。地図・店舗は説明用です。", "Illustration of a search for “Shibuya head spa” with an example map and salon.", "「渋谷 ヘッドスパ」的搜尋示意。地圖與店家皆為說明用範例。", "“渋谷 ヘッドスパ”的搜索示意。地图与门店均为说明用示例。"],
    "industry.kicker": ["サロン別の活用例", "Examples by salon type", "各類沙龍應用示例", "沙龙应用示例"],
    "industry.title": ["予約する前に、知りたいこと。", "What clients ask before booking", "預約前，客人想先知道什麼？", "预约前，顾客想先了解什么？"],
    "industry.intro": ["最終受付や施術にかかる時間など、予約前にお客様が知りたいことを、Googleマップと予約ページの両方で確認してみましょう。", "Check that your Google Maps listing and booking page both answer questions clients ask before booking, such as your last appointment time and how long a service takes.", "最晚能約幾點？服務大約要多久？看看 Google 地圖和預約頁面是否都寫清楚客人預約前想知道的資訊。", "最晚能约几点？服务大约要多久？看看 Google 地图和预约页面是否都写清顾客预约前想了解的信息。"],
    "photo.salon": ["美容室のスタッフが髪色の見本を確認する様子", "Hair salon staff look through a colour swatch book", "美髮沙龍的造型師查看髮色色卡", "美发沙龙的造型师查看发色色卡"],
    "salon.name": ["美容室", "Hair salons", "美髮沙龍", "美发沙龙"],
    "salon.title": ["このカラー、何時まで予約できる？", "How late can I book this colour?", "這款髮色最晚可以約幾點？", "这款发色最晚可以约几点？"],
    "salon.desc": ["季節のカラーは予約できるか、カットとカラーで最終受付はどう違うか。Googleマップと予約ページのメニュー名・受付時刻を揃えます。", "Can clients book the seasonal colour? How late can they book a cut or a colour? Match service names and last appointment times on Google Maps and your booking page.", "季節限定髮色可以預約嗎？剪髮和染髮最晚各能約幾點？核對 Google 地圖與預約頁面上的服務名稱和預約時段。", "季节限定发色可以预约吗？剪发和染发最晚分别能约几点？核对 Google 地图与预约页面上的服务名称和预约时段。"],
    "photo.esthetic": ["エステティシャンがメニューを指しながら、お客様にコースを説明している様子", "A beauty therapist shows a client the treatment menu during a consultation", "美容師指著服務項目表，向客人說明美容課程", "美容师指着服务项目表，向顾客介绍护理项目"],
    "esthetic.name": ["エステサロン", "Beauty salons", "美容沙龍", "美容沙龙"],
    "esthetic.title": ["初回のコース、何分かかる？", "How long is my first session?", "第一次做這項護理要多久？", "第一次做这项护理要多久？"],
    "esthetic.desc": ["フェイシャルの施術時間に、初回のカウンセリングや着替えの時間を足すと、どのくらいか。コースごとに内容と来店から退店までの目安を案内します。", "A facial may take longer on a first visit. For each treatment, explain what is included and how long to allow for the consultation, changing and the facial itself.", "第一次做臉，除了護理還要留多少時間諮詢、換衣服？在各項服務介紹裡列出內容，以及從進店到離店的大致時間。", "初次面部护理，除了护理还要留多少时间咨询、换衣服？在各个项目的介绍里写明服务内容，以及从进店到离店的大致时间。"],
    "photo.nail": ["ネイリストがお客様と向かい合い、ネイルカラーの見本を広げて相談する様子", "A nail artist and client discuss colours using a fan of nail swatches", "美甲師向客人展示扇形色板，一起討論指甲配色", "美甲师向顾客展示扇形色板，一起讨论美甲配色"],
    "nail.name": ["ネイルサロン", "Nail salons", "美甲沙龍", "美甲沙龙"],
    "nail.title": ["オフも頼むと、どの予約枠？", "Which slot includes gel removal?", "需要卸甲，該約哪個時段？", "需要卸甲，该约哪个时段？"],
    "nail.desc": ["ワンカラーかアート付きか、今のジェルのオフがあるかで必要な時間は変わります。デザインとオフの組み合わせごとに、選ぶ予約枠と最終受付を案内します。", "Timing depends on the design and whether existing gel needs removing. Show which appointment to choose for a single colour or nail art, with or without removal, and when the last slot starts.", "單色或彩繪、是否需要卸除原有凝膠，都會影響所需時間。依款式和卸甲需求，說明該選哪種預約項目，以及最晚能約幾點。", "纯色还是彩绘、是否需要卸除原有甲胶，都会影响所需时间。根据款式和卸甲需求，写清该选择哪种预约项目，以及最晚能约几点。"],
    "industry.note": ["写真と利用例は、サロンでの運用を想定したイメージです。", "Photos and scenarios illustrate everyday salon operations.", "照片及應用情境為沙龍日常營運的示例。", "照片和应用场景为沙龙日常运营示例。"],
    "footer.intro": ["紹介窓口はSpady、サービス提供は口コミ365本部（イエロ株式会社）です。", "Spady handles referrals. Kuchikomi365 HQ (イエロ株式会社) provides the service.", "Spady 負責受理轉介，服務由口コミ365總部（イエロ株式会社）提供。", "Spady 负责受理咨询及转介，服务由口コミ365总部（イエロ株式会社）提供。"],
    "footer.intake": ["申込情報の取り扱い", "How we use your application details", "申請資料的使用方式", "申请信息的使用方式"],
    "video.kicker": ["公式チャンネル", "Official channel", "官方頻道", "官方频道"],
    "video.title": ["動画で見る口コミ365", "Meet Kuchikomi365", "影片認識口コミ365", "通过视频了解口コミ365"],
    "video.intro": ["口コミ365公式チャンネルの日本語動画「ヒカル・入江社長が高評価した口コミ365とは？」をこのページで再生できます。", "Watch the official Japanese video introducing Kuchikomi365 and its reception by Hikaru and company president Irie.", "在本頁觀看口コミ365官方日語影片，了解獲得 Hikaru 與入江社長好評的服務。", "在本页观看口コミ365官方日语视频，了解获得 Hikaru 与入江社长好评的服务。"],
    "video.watch": ["紹介動画を再生", "Play the introduction", "播放介紹影片", "播放介绍视频"],
    "sources.label": ["機能説明の出典を確認する", "View sources for the features", "查看功能說明來源", "查看功能说明来源"],
    "sources.features": ["口コミ365本部「口コミ365の特徴」「口コミ365の使い方」", "Kuchikomi365 official website, “Features” and “How to use”", "口コミ365官方網站「服務特色」與「使用方式」", "口コミ365官方网站“服务特色”和“使用方式”"],
    "sources.updates": ["イエロ株式会社の機能発表（2026年3月17日）", "Product announcement from イエロ株式会社, 17 March 2026", "營運公司イエロ株式会社的功能公告（2026 年 3 月 17 日）", "运营公司イエロ株式会社的功能公告（2026 年 3 月 17 日）"],
    "nav.case": ["導入事例", "Salon results", "導入案例", "使用案例"],
    "nav.features": ["MEO対策", "Map visibility", "地圖搜尋優化", "地图搜索优化"],
    "hero.proof": ["導入事例を見る", "See salon results", "查看沙龍案例", "查看沙龙案例"],
    "case.kicker": ["本部公表のサロン事例", "Salon results reported by Kuchikomi365", "總部公布的沙龍案例", "总部公布的沙龙案例"],
    "case.source": ["数字の出典と条件", "Source and measurement details", "數據來源與計算範圍", "数据来源与统计范围"],
    "case.reviewLabel": ["導入4か月で増えた口コミ", "New reviews in four months", "導入四個月新增評論", "使用四个月新增评价"],
    "case.reviewUnit": ["件", "reviews", "則", "条"],
    "case.rankLabel": ["「渋谷 ヘッドスパ」の検索順位", "Ranking for “渋谷 ヘッドスパ” (Shibuya head spa)", "「渋谷 ヘッドスパ」（澀谷頭部 SPA）搜尋排名", "“渋谷 ヘッドスパ”（涩谷头部 SPA）搜索排名"],
    "case.before": ["圏外", "Unranked", "榜外", "榜外"],
    "case.after": ["2位", "2nd", "第 2 名", "第 2 名"],
    "features.kicker": ["Googleマップの集客対策", "Local search on Google Maps", "Google 地圖在地搜尋", "Google 地图本地搜索"],
    "features.title1": ["サロンを見つけて、", "Help local clients ", "讓客人找到沙龍，", "让顾客找到沙龙，"],
    "features.title2": ["予約してもらうには。", "find you and book.", "進而預約。", "进而预约。"],
    "features.intro": ["MEOは、近くの美容室やサロンを探す人に、Googleマップで自店を見つけてもらうための取り組みです。口コミ365で検索順位とお客様の声を確かめ、予約前の不安を一つずつ減らせます。", "Local map search optimisation, often called MEO in Japan, helps people searching nearby find your salon on Google Maps. Kuchikomi365 shows how you rank and what clients say, so you can answer the questions that hold people back from booking.", "在日本，MEO 指的是經營 Google 地圖上的商家資訊，讓附近尋找沙龍的人更容易找到您。透過口コミ365查看搜尋排名和顧客意見，便能找出客人預約前還有哪些疑問。", "在日本，MEO 指的是优化 Google 地图上的商家信息，让附近寻找沙龙的人更容易找到您。通过口コミ365查看搜索排名和顾客反馈，便能找出顾客预约前还有哪些疑问。"],
    "features.cta": ["自店の順位と口コミを相談する", "Discuss your rankings and reviews", "諮詢自家沙龍的排名與評論", "咨询自家沙龙的排名与评价"],
    "features.step1": ["地域名とメニュー名で、検索順位を追う", "Track the searches that matter to your salon", "追蹤地名與服務項目的搜尋排名", "跟踪地名与服务项目的搜索排名"],
    "features.desc1": ["「地域名＋ヘッドスパ」など、自店を探すお客様が使いそうな検索語の順位を追い、Googleマップでの見え方を確認します。", "Track rankings for searches clients might use, such as your neighbourhood plus “head spa”, to see how your salon appears on Google Maps.", "追蹤客人可能使用的搜尋詞，例如「地區名稱＋頭部 SPA」，了解沙龍在 Google 地圖上的曝光情形。", "跟踪顾客可能使用的搜索词，例如“地区名称＋头部 SPA”，了解沙龙在 Google 地图上的展示情况。"],
    "features.step2": ["来店後の声を集め、AIの下書きで返信する", "Invite feedback and reply with an AI draft", "收集來店感想，用 AI 草稿回覆", "收集到店感受，用 AI 草稿回复"],
    "features.desc2": ["会計後にQRコードでアンケートを案内し、口コミの投稿はお客様が選べます。届いた声にはAIの返信案を整えてお礼を。受付の交代時は、未返信の口コミを次の担当に引き継ぎます。", "Offer a QR survey after checkout and let clients decide whether to post a review. Edit the AI draft before replying. At a shift change, tell the next person which reviews still need a reply.", "結帳後可用 QR Code 邀請客人填問卷，由客人決定是否公開評論。先修改 AI 的回覆草稿再向客人道謝，櫃檯換班時將尚未回覆的評論交給下一位同事。", "结账后可用二维码邀请顾客填写问卷，由顾客决定是否公开评价。修改 AI 回复草稿后再向顾客致谢，前台交班时将尚未回复的评价交给下一位同事。"],
    "features.step3": ["店舗評価を読み解き、また来たい理由を増やす", "Use ratings and feedback to improve the next visit", "從店家評價找出值得改進的服務細節", "从门店评价中找出值得改进的服务细节"],
    "features.desc3": ["AIが口コミを要約し、改善点を提案します。星の推移とあわせて「色選びの説明が丁寧」「待ち時間が分かりにくい」といった声を読み、接客や案内の改善に生かせます。", "AI summarises reviews and suggests improvements. Read comments alongside changes in star ratings. Praise for colour advice or uncertainty about waiting times can show you what to keep doing and what to change.", "AI 會摘要評論並提出改善建議。配合星等變化，從「選色說明很細心」「不清楚要等多久」這些意見，找出值得保留及調整的接待方式。", "AI 会汇总评价并提出改进建议。结合星级变化，从“选色讲解很细心”“不知道要等多久”等反馈中，找出值得保留和调整的接待方式。"],
  };
  const locales = ['ja', 'en', 'zh-Hant', 'zh-Hans'];
  const storageKey = 'spady-k365-meo-tool4-language';
  const select = document.getElementById('lpLanguage');

  function supported(value) {
    const parts = String(value || '').toLowerCase().split(/[-_]/);
    if (['ja', 'en'].includes(parts[0])) return parts[0];
    if (parts[0] !== 'zh') return '';
    if (parts.includes('hant')) return 'zh-Hant';
    if (parts.includes('hans')) return 'zh-Hans';
    return parts.some(part => ['tw', 'hk', 'mo'].includes(part)) ? 'zh-Hant' : 'zh-Hans';
  }

  const bindings = [
    ['data-i18n', null],
    ['data-i18n-alt', 'alt'],
    ['data-i18n-aria', 'aria-label'],
    ['data-i18n-content', 'content'],
  ].flatMap(([key, attribute]) => Array.from(document.querySelectorAll('[' + key + ']'), element => ({
    element, attribute, values: copy[element.getAttribute(key)],
  })));

  function apply(language) {
    const index = locales.indexOf(language);
    for (const { element, attribute, values } of bindings) {
      if (attribute) element.setAttribute(attribute, values[index]);
      else element.textContent = values[index];
    }
    document.documentElement.lang = language;
    select.value = language;
  }

  let saved;
  try { saved = localStorage.getItem(storageKey); } catch {}
  const initial = supported(new URL(location.href).searchParams.get('lang')) || supported(saved)
    || (navigator.languages || [navigator.language]).map(supported).find(Boolean) || 'ja';
  apply(initial);
  select.closest('label').hidden = false;
  select.addEventListener('change', () => {
    const language = supported(select.value) || 'ja';
    apply(language);
    try { localStorage.setItem(storageKey, language); } catch {}
    try {
      const url = new URL(location.href);
      url.searchParams.set('lang', language);
      history.replaceState(history.state, '', url);
    } catch {}
  });
})();
