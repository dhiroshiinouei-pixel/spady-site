(() => {
  'use strict';

  // English, Simplified Chinese and Traditional Chinese. Japanese comes from the HTML.
  const translations = {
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
    "ホテル・旅館のオーナー様へ": [
      "For hotel and ryokan owners",
      "致酒店与日式旅馆业主",
      "給飯店與日式旅館業主"
    ],
    "地図で見つかり、": [
      "Help guests find you on Maps",
      "让旅客在地图上找到您，",
      "讓旅客在地圖上找到您，"
    ],
    "口コミで選ばれる宿へ。": [
      "and choose you from your reviews.",
      "从住客评价中选择您。",
      "從住客評論中選擇您。"
    ],
    "宿泊予約と売上を伸ばすための、AI搭載型MEOシステム。": [
      "AI tools for Google Maps to help grow bookings and revenue.",
      "用 AI 优化 Google 地图推广，争取更多预订，提升营收。",
      "用 AI 經營 Google 地圖，爭取更多訂房、提升營收。"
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
    "口コミ365公式サイト「導入事例」の「郷音 -G.O.A.T.- 山梨 グランピング＆サウナ by ReZARD」掲載値（2026年11月30日確認）。口コミは導入から4か月間の増加数、順位は「山梨 サウナ」で検索した際の本部公表値です。": [
      "The figures are from Kuchikomi365’s published case study on G.O.A.T. Glamping & Sauna by ReZARD in Yamanashi, checked on November 30, 2026. The review count is the increase during the first four months. The rank is the position reported by Kuchikomi365 for the Japanese search term meaning “Yamanashi sauna”.",
      "数据取自口コミ365官网公布的山梨县郷音 -G.O.A.T.- ReZARD 豪华露营与桑拿案例，核对日期为2026年11月30日。评价数为开始使用服务后四个月内的增量，排名为团队公布的日文关键词“山梨 桑拿”的搜索结果。",
      "數據取自口コミ365官網公布的山梨縣郷音 -G.O.A.T.- ReZARD 豪華露營與三溫暖案例，核對日期為2026年11月30日。評論數為採用服務後四個月內的增量，排名為團隊公布的日文關鍵字「山梨 三溫暖」的搜尋結果。"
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
    "施設名と気になっている点をフォームにご記入ください。「夜に入口が分かりにくいと言われた」など、宿泊客から実際に聞いたひと言でも相談できます。": [
      "Enter your property name and the issue you want to discuss. A guest’s comment, such as “We struggled to find the entrance at night”, is enough to start the conversation.",
      "请在表单中填写旅馆名称和想咨询的问题。住客实际说过的一句话，例如“晚上入口不太好找”，也可以作为咨询的起点。",
      "請在表單中填寫旅宿名稱和想諮詢的問題。旅客實際說過的一句話，例如「晚上不太容易找到入口」，也可以作為討論的起點。"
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
    "お申し込みとオンライン診断は無料です。導入をご希望の場合は、施設数やサポート内容に応じて、本部担当者が費用と契約条件をご案内します。": [
      "The application and online assessment are free. If you want to use the service, the team will explain the fees and terms based on your number of properties and the support you need.",
      "申请和在线诊断均免费。如有意使用服务，团队会根据住宿设施数量及所需支持，说明费用与合同条件。",
      "申請與線上診斷均免費。如有意採用服務，團隊會依據旅宿數量和所需支援，說明費用與合約條件。"
    ],
    "複数の施設をまとめて相談できますか？": [
      "Can we discuss several properties at once?",
      "可以同时咨询多家住宿设施吗？",
      "可以一次諮詢多間旅宿嗎？"
    ],
    "申込欄で運営施設数を選び、ご相談内容に対象施設をご記入ください。ご希望に合わせて、本部担当者が診断の進め方をご案内します。": [
      "Select how many properties you operate and list the ones you want to discuss in the form. The team will explain how the assessment can cover your needs.",
      "请选择经营的住宿设施数量，并在咨询内容中列出希望诊断的设施。团队会根据您的需求说明如何进行诊断。",
      "請選擇經營的旅宿數量，並在諮詢內容中列出希望診斷的旅宿。團隊會依您的需求說明診斷的進行方式。"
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
