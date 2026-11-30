(() => {
  'use strict';

  // English, Simplified Chinese and Traditional Chinese. Japanese comes from the HTML.
  const translations = {
    "Spadyの宿泊施設向け解説": ["A Spady guide for hosts", "Spady 住宿经营指南", "Spady 旅宿經營指南"],
    "宿泊施設での使い方": ["How to use it at your property", "住宿设施如何使用", "旅宿如何運用"],
    "地図に載せる目印、客室設備の伝え方、宿泊後の口コミへの返信を、案内例で紹介します。": ["See examples of landmarks to add to a map, room details to share and ways to reply to guests after their stay.", "通过示例，了解如何在地图上标注地标、介绍客房设施，并回复住客离店后的评价。", "透過範例，了解如何在地圖上標示地標、介紹客房設備，以及回覆旅客退房後的評論。"],
    "この下の「動画の内容を文字で読む」から解説を読めます。": ["You can read the guide in the text summary below.", "您可以在下方展开文字版说明。", "您可以在下方展開文字版說明。"],
    "30秒・音声なし・字幕付き。案内図とやり取りは説明用の例です。": ["30 seconds, with captions and no audio. The map and messages are examples.", "时长30秒，无声，有字幕。地图与对话均为说明用的示例。", "片長 30 秒，無聲音，有字幕。地圖與對話均為說明用的範例。"],
    "動画の内容を文字で読む": ["Read the text summary", "阅读视频文字摘要", "閱讀影片文字摘要"],
    "玄関までの目印": ["Landmarks near the entrance", "入口附近的地标", "入口附近的地標"],
    "地図で玄関の位置を確かめ、橋や街灯など近くの目印を案内します。夜に着く方には、灯りがついた入口の写真も役立ちます。": ["Check the entrance pin and point out a nearby bridge or streetlamp. A photo of the lit entrance helps guests arriving after dark.", "确认地图上的入口位置，标明附近的桥或路灯等地标。附上亮灯后的入口照片，方便夜间抵达的住客辨认。", "確認地圖上的入口位置，標示附近的橋或路燈等地標。附上亮燈後的入口照片，方便夜間抵達的旅客辨認。"],
    "客室ごとの設備": ["Details for each room", "各房型的设施", "各房型的設備"],
    "寝具の種類と数が分かる写真を添えます。浴室は客室内にあるか、共用かも記しておきます。": ["Use photos that show the type and number of beds or futons. Say whether the bathroom is private or shared.", "用照片展示床或日式床铺的类型和数量，并注明浴室是客房专用还是共用。", "用照片呈現床或日式床鋪的種類和數量，也註明浴室是房內獨立使用或與其他房客共用。"],
    "口コミへの返信": ["Replying to reviews", "回复住客评价", "回覆旅客評論"],
    "チェックアウト後は皆さまに、多言語で任意のアンケートをご案内します。口コミに返信するときは、スタッフが下書きを確認し、宿泊客が触れた体験に合わせてお礼を伝えます。": ["Invite all guests to an optional survey in their language after checkout. Before posting a reply, staff check the draft and thank the guest for something they mentioned.", "退房后，邀请所有住客用熟悉的语言自愿填写问卷。回复评价前，由员工检查草稿，针对住客提到的具体体验致谢。", "退房後，邀請所有旅客以熟悉的語言自由填寫問卷。回覆評論前，由員工確認草稿，針對旅客提到的具體體驗致謝。"],
    "参考資料｜口コミ365公式チャンネルの動画サムネイル": ["Reference image from the official Kuchikomi365 channel", "参考图片｜口コミ365 官方频道的视频封面", "參考圖片｜口コミ365 官方頻道的影片封面"],
    "ヒカル・入江社長が高評価した口コミ365とは？": ["What is Kuchikomi365, the service praised by Hikaru and company president Irie?", "Hikaru 和入江社长好评的口コミ365是什么？", "Hikaru 和入江社長讚譽的口コミ365 是什麼？"],
    "全業種で導入1万店舗を突破（口コミ365本部公表）。": [
      "Kuchikomi365 reports use at more than 10,000 business locations across all industries.",
      "据口コミ365团队公布，各行业已有超过1万家门店使用该服务。",
      "依口コミ365團隊公布的數據，各行業使用這項服務的據點已超過1萬個。"
    ],
    "ホテル・旅館のGoogleマップ集客と口コミ対策｜口コミ365 無料診断": [
      "Google Maps and guest reviews for hotels and ryokan — free Kuchikomi365 assessment",
      "酒店与日式旅馆的 Google 地图获客与评价管理｜口コミ365 免费诊断",
      "飯店與日式旅館的 Google 地圖曝光與評論管理｜口コミ365 免費診斷"
    ],
    "地名や設備名で探したとき、自館はGoogleマップでどう見えるか。宿泊施設の導入事例をもとに、検索順位、客室写真、外国語の口コミへの対応を紹介します。無料診断はページ内で申し込めます。": [
      "What do guests see on Google Maps when they search by area or amenity? Explore a lodging case study, search rankings, room photos and replies to guest reviews. Request a free assessment on this page.",
      "旅客按地名或设施搜索时，您的住宿设施在 Google 地图上如何展示？了解住宿业案例、搜索排名、客房照片和外语评价回复，并在本页申请免费诊断。",
      "旅客依地名或設施搜尋時，您的旅宿在 Google 地圖上如何呈現？透過旅宿案例，了解搜尋排名、客房照片與外語評論回覆，並於本頁申請免費診斷。"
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
    "訪日客を迎えるホテル・旅館の方へ": [
      "For hotels and ryokan welcoming guests to Japan",
      "面向接待访日旅客的酒店与日式旅馆",
      "給接待訪日旅客的飯店與日式旅館"
    ],
    "「地名＋旅館」で、": [
      "Can guests find you ",
      "搜索“地名＋旅馆”，",
      "搜尋「地名＋旅館」，"
    ],
    "宿は見つかりますか。": [
      "with “[town] ryokan”?",
      "能找到您的旅馆吗？",
      "找得到您的旅館嗎？"
    ],
    "初めて泊まる方は、駅名や宿のタイプから候補を探します。無料診断では、自館の検索順位、客室写真、外国語の口コミへの返信を担当者と一緒に確認できます。": [
      "First-time guests may search by station or by type of accommodation. In a free consultation, review your Maps rankings, room photos and replies to reviews in other languages with the Kuchikomi365 team.",
      "首次到访的旅客，常会根据车站名称或住宿类型寻找旅馆。免费诊断时，您可以与专员一起查看地图搜索排名、客房照片，以及对外语评价的回复。",
      "初次到訪的旅客，常從車站名稱或住宿類型找起。免費診斷時，您可以和專員一起檢視地圖搜尋排名、客房照片，以及外語評論的回覆。"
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
    "山形・銀山温泉／スマホの画面はイメージです": [
      "Ginzan Onsen, Yamagata. The phone shows an example search.",
      "山形县银山温泉。手机中的搜索画面为示意图。",
      "山形縣銀山溫泉。手機中的搜尋畫面為示意圖。"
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
    "まず、自館の掲載内容を確認しませんか。": [
      "How does your listing look to a guest?",
      "您的旅馆在地图上看起来怎么样？",
      "旅客在地圖上看到的旅宿是什麼樣子？"
    ],
    "無料診断では、本部担当者と地図を見ながら、どの案内から直すか相談できます。": [
      "During your free assessment, look at the map with a Kuchikomi365 adviser and decide which information to update first.",
      "免费诊断时，您可以和口コミ365顾问一起查看地图，商量先更新哪些信息。",
      "免費診斷時，您可以和口コミ365顧問一起檢視地圖，討論先更新哪些資訊。"
    ],
    "口コミ365の機能と使い方": [
      "Using Kuchikomi365",
      "口コミ365 的功能与用法",
      "口コミ365 的功能與用法"
    ],
    "宿を探すときから、": [
      "From the first search ",
      "从寻找住宿，",
      "從尋找住宿，"
    ],
    "お帰りのあとまで。": [
      "to after checkout.",
      "到退房之后。",
      "到退房以後。"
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
    "多言語アンケート": [
      "Multilingual surveys",
      "多语言问卷",
      "多語問卷"
    ],
    "チェックアウトの際に、ひと言。": [
      "Ask about the stay at checkout.",
      "退房时，问问住得如何",
      "退房時，問問住得如何"
    ],
    "玄関は見つけやすかったか、部屋は写真の印象どおりだったか。聞きたいことをアンケートにして、フロントのQRコードやお礼のメールで案内します。回答も口コミの投稿も任意です。": [
      "Was the entrance easy to find? Did the room match its photos? Ask in a survey, with a QR code at reception or a link in a thank-you email. Guests choose whether to answer or post a review.",
      "入口好找吗？客房和照片一致吗？把这些问题做成问卷，通过前台的二维码或感谢邮件邀请住客填写。是否回答、是否发表评价，都由住客自行决定。",
      "入口好找嗎？客房和照片相符嗎？把這些問題做成問卷，透過櫃檯的 QR 碼或感謝信邀請旅客填寫。是否填答、是否發表評論，都由旅客自行決定。"
    ],
    "外国語の口コミと返信": [
      "Reviews in other languages",
      "外语评价与回复",
      "外語評論與回覆"
    ],
    "返信には、その滞在に合う言葉を。": [
      "Make the reply fit the stay.",
      "根据每位住客的体验回复",
      "針對每位旅客的體驗回覆"
    ],
    "外国語で届いた感想を読み、AIの返信案を確認します。設備の案内や当日の対応はスタッフが確かめ、宿の言葉に整えてから返信します。": [
      "Read the guest’s review and check the AI-drafted reply. Staff verify details about the facilities and what happened during the stay, then respond in the property’s own voice.",
      "读完外语评价后，可以参考 AI 起草的回复。由员工核实设施信息和当天的实际情况，再以旅馆自己的语气回复住客。",
      "讀完外語評論後，可以參考 AI 擬好的回覆。由員工核實設備資訊和當天的實際情況，再以旅宿自己的語氣回覆。"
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
