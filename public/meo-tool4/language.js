(() => {
  'use strict';
  const copy = {
    "meta.title": ["美容室・エステ・ネイルサロンのGoogleマップ無料診断｜口コミ365・Spady", "Free Google Maps assessment for hair, beauty and nail salons · Kuchikomi365 & Spady", "美髮、美容與美甲沙龍的 Google 地圖免費健檢｜口コミ365・Spady", "美发、美容和美甲沙龙的 Google 地图免费诊断｜口コミ365・Spady"],
    "meta.description": ["美容室・エステ・ネイルサロンのオーナーやエリア責任者へ。メニューごとの最終受付や初回の所要時間、担当交代時の口コミ返信を口コミ365本部と無料で見直せます。", "For owners and area managers of hair, beauty and nail salons. Review last appointment times, first-visit durations and replies between shifts with the Kuchikomi365 team.", "專為美髮、美容與美甲沙龍的業主和區域主管而設。與口コミ365團隊免費檢視各項服務的最晚預約時間、初訪所需時間，以及員工換班時的評論回覆。", "面向美发、美容和美甲沙龙的业主及区域负责人。与口コミ365团队免费核对各项服务的最晚预约时间、初访时长以及员工交班时的评价回复。"],
    "skip": ["本文へ移動", "Skip to content", "跳至主要內容", "跳至主要内容"],
    "brand.home": ["口コミ365 ページ先頭へ", "Kuchikomi365, back to top", "口コミ365，回到頁首", "口コミ365，返回页首"],
    "brand.partner": ["Spady 紹介窓口", "Spady referrals", "Spady 轉介窗口", "Spady 咨询窗口"],
    "nav.label": ["ページ内メニュー", "On this page", "本頁導覽", "本页导航"],
    "nav.industry": ["サロン別の活用例", "Salon examples", "各類沙龍應用", "沙龙应用示例"],
    "nav.reply": ["口コミ返信", "Review replies", "評論回覆", "评价回复"],
    "nav.video": ["紹介動画", "Video", "介紹影片", "介绍视频"],
    "nav.consult": ["無料診断", "Free check", "免費健檢", "免费诊断"],
    "hero.audience": ["美容室・エステ・ネイルサロンの方へ", "For hair, beauty and nail salons", "給美髮、美容與美甲沙龍", "面向美发、美容和美甲沙龙"],
    "hero.h1a": ["サロンメニューと", "Salon menus. ", "沙龍服務、", "沙龙服务、"],
    "hero.h1b": ["口コミ返信を、", "Review replies. ", "評論回覆，", "评价回复，"],
    "hero.h1c": ["チームで整える。", "One team.", "團隊一起把關。", "团队共同把关。"],
    "hero.intro": ["複数店舗のオーナー・エリア責任者へ。カラーの最終受付やエステの初回所要時間は、予約前に伝わっていますか。各店のGoogleマップの案内と、スタッフ交代時の口コミ返信を無料診断で見直せます。", "Do clients know the last colour appointment or how long a first facial takes? If you manage several salons, use a free consultation to review each Google Maps listing and how staff hand over reviews between shifts.", "經營多家沙龍的您，是否常被問到染髮最晚能約幾點、第一次做臉要留多久？免費健檢可協助業主與區域主管檢視各店在 Google 地圖上的說明，以及換班時的評論回覆流程。", "经营多家沙龙的您，是否常被问到染发最晚能约几点、第一次做面部护理要留多久？免费诊断可协助业主和区域负责人核对各店在 Google 地图上的说明，以及交班时的评价回复流程。"],
    "hero.cta": ["無料診断を申し込む", "Request a free assessment", "申請免費健檢", "申请免费诊断"],
    "hero.examples": ["サロン別の活用例", "Salon examples", "查看各類沙龍應用", "查看沙龙应用示例"],
    "photo.hero": ["美容サロンでお客様と鏡を見ながら仕上がりを確認するスタッフ", "A stylist and client check the finished look in a salon mirror", "美容沙龍的造型師與客人對著鏡子確認造型", "美容沙龙的造型师和顾客对着镜子确认造型"],
    "phone.title": ["口コミ返信", "Review reply", "評論回覆", "评价回复"],
    "phone.guest": ["お客様の声", "Customer review", "顧客評論", "顾客评价"],
    "phone.review": ["髪色を一緒に選んでもらえて安心しました。", "Thank you for helping me choose a colour.", "很高興有人陪我一起挑髮色。", "谢谢你们帮我一起挑选发色。"],
    "phone.ai": ["AIの返信案", "AI draft", "AI 回覆草稿", "AI 回复草稿"],
    "phone.response": ["一緒に髪色を選べてうれしかったです。またご相談ください。", "We loved helping you choose. See you next time!", "很高興能陪您選色，歡迎下次再來討論。", "很高兴能陪您选色，欢迎下次再来聊聊。"],
    "hero.caption": ["スマホ画面は口コミ返信の説明用イメージです。", "The phone shows an illustrative review and reply.", "手機畫面為評論與回覆的示意範例。", "手机画面为评价与回复示意图。"],
    "industry.kicker": ["サロン別の活用例", "Examples by salon type", "各類沙龍應用示例", "沙龙应用示例"],
    "industry.title": ["予約する前に、知りたいこと。", "What clients ask before booking", "預約前，客人想先知道什麼？", "预约前，顾客想先了解什么？"],
    "industry.intro": ["予約前にお客様が電話やメッセージで尋ねることを、各店のGoogleマップと予約ページで確認してみましょう。", "Think about the questions clients ask by phone or message before booking. Check whether each salon’s Google Maps listing and booking page answer them.", "從客人在預約前常來電或傳訊詢問的問題出發，看看各店的 Google 地圖和預約頁面是否都說明清楚。", "从顾客预约前常打电话或发消息咨询的问题出发，看看各店的 Google 地图和预约页面是否都写清楚了。"],
    "photo.salon": ["美容室のスタッフが髪色の見本を確認する様子", "Hair salon staff look through a colour swatch book", "美髮沙龍的造型師查看髮色色卡", "美发沙龙的造型师查看发色色卡"],
    "salon.name": ["美容室", "Hair salons", "美髮沙龍", "美发沙龙"],
    "salon.title": ["このカラー、何時まで予約できる？", "How late can I book this colour?", "這款髮色最晚可以約幾點？", "这款发色最晚可以约几点？"],
    "salon.desc": ["季節のカラーはどの店で受けられるか、カットとカラーでは最終受付がどう違うか。Googleマップと予約ページのメニュー名・受付時刻を揃えます。", "Which locations offer the seasonal colour? How late can clients book a colour or a cut? Match service names and last appointment times on Google Maps and your booking page.", "哪些分店提供季節限定髮色？剪髮和染髮最晚各能約幾點？核對 Google 地圖與預約頁面上的服務名稱和預約時段。", "哪些门店提供季节限定发色？剪发和染发最晚分别能约几点？核对 Google 地图与预约页面上的服务名称和预约时段。"],
    "photo.esthetic": ["エステティシャンがメニューを指しながら、お客様にコースを説明している様子", "A beauty therapist shows a client the treatment menu during a consultation", "美容師指著服務項目表，向客人說明美容課程", "美容师指着服务项目表，向顾客介绍护理项目"],
    "esthetic.name": ["エステサロン", "Beauty salons", "美容沙龍", "美容沙龙"],
    "esthetic.title": ["初回のコース、何分かかる？", "How long is my first session?", "第一次做這項護理要多久？", "第一次做这项护理要多久？"],
    "esthetic.desc": ["フェイシャルの施術時間に、初回のカウンセリングや着替えの時間を足すと、どのくらいか。コースごとに内容と来店から退店までの目安を案内します。", "A facial may take longer on a first visit. For each treatment, explain what is included and how long to allow for the consultation, changing and the facial itself.", "第一次做臉，除了護理還要留多少時間諮詢、換衣服？在各項服務介紹裡列出內容，以及從進店到離店的大致時間。", "初次面部护理，除了护理还要留多少时间咨询、换衣服？在各个项目的介绍里写明服务内容，以及从进店到离店的大致时间。"],
    "photo.nail": ["ネイリストがお客様と向かい合い、ネイルカラーの見本を広げて相談する様子", "A nail artist and client discuss colours using a fan of nail swatches", "美甲師向客人展示扇形色板，一起討論指甲配色", "美甲师向顾客展示扇形色板，一起讨论美甲配色"],
    "nail.name": ["ネイルサロン", "Nail salons", "美甲沙龍", "美甲沙龙"],
    "nail.title": ["オフも頼むと、どの予約枠？", "Which slot includes gel removal?", "需要卸甲，該約哪個時段？", "需要卸甲，该约哪个时段？"],
    "nail.desc": ["ワンカラーかアート付きか、今のジェルのオフがあるかで必要な時間は変わります。デザインとオフの組み合わせごとに、選ぶ予約枠と最終受付を案内します。", "Timing depends on the design and whether existing gel needs removing. Show which appointment to choose for a single colour or nail art, with or without removal, and when the last slot starts.", "單色或彩繪、是否需要卸除原有凝膠，都會影響所需時間。依款式和卸甲需求，說明該選哪種預約項目，以及最晚能約幾點。", "纯色还是彩绘、是否需要卸除原有甲胶，都会影响所需时间。根据款式和卸甲需求，写清该选择哪种预约项目，以及最晚能约几点。"],
    "industry.note": ["写真と利用例は、サロンでの運用を想定したイメージです。", "Photos and scenarios illustrate everyday salon operations.", "照片及應用情境為沙龍日常營運的示例。", "照片和应用场景为沙龙日常运营示例。"],
    "workflow.kicker": ["受付交代時の活用例", "At the front desk", "櫃檯換班時的應用", "前台交班时的应用"],
    "workflow.title1": ["返信の続きが、", "Hand over reviews ", "把待回覆的評論，", "把待回复的评价，"],
    "workflow.title2": ["次の人に伝わるように。", "at shift changes.", "交給下一班。", "交给下一班。"],
    "workflow.intro": ["カラーの施術やお会計が重なる夕方は、口コミを開いても返事が後回しになりがちです。返信を確かめる時間と担当を各店で決め、次のシフトに引き継ぎます。", "When colour appointments and checkouts overlap, it’s easy to read a review and forget to reply. Agree who checks reviews at each salon, when to check and what to pass to the next shift.", "傍晚染髮和結帳撞在一起時，看過的評論容易忘記回覆。每家店可先訂好由誰在何時確認，再將待處理的留言交給下一班。", "傍晚染发和结账赶在一起时，看过的评价容易忘记回复。每家店可先商定由谁在什么时候确认，再把待处理的留言交给下一班。"],
    "workflow.cta": ["自店の返信の流れを相談する", "Discuss your team’s reply process", "諮詢店內的評論回覆流程", "咨询店内的评价回复流程"],
    "workflow.step1": ["交代前に、新着の口コミを確認", "Check new reviews before the shift ends", "換班前，查看新評論", "交班前，查看新评价"],
    "workflow.desc1": ["通知や口コミ一覧を見て、新しく届いた声と、まだ返信していない声を確認します。", "Use notifications or the review list to see what came in and which reviews still need a reply.", "查看通知或評論清單，確認哪些是新留言、哪些還在等回覆。", "查看通知或评价列表，确认哪些是新留言、哪些还在等回复。"],
    "workflow.step2": ["AIの返信案を、店舗の言葉に", "Give the AI draft your team’s voice", "用店內的語氣調整 AI 草稿", "用门店的语气调整 AI 草稿"],
    "workflow.desc2": ["案内した内容と合っているか、来店した方の気持ちに沿っているか。担当者が文面を整えて返信します。", "Check that the draft reflects what staff told the visitor and responds to their experience. Edit it before sending.", "確認草稿符合現場向客人說明的內容，也回應了對方的感受，再由負責人員修改後送出。", "确认草稿符合现场向顾客说明的内容，也回应了对方的感受，再由负责人修改后发出。"],
    "workflow.step3": ["確認が必要な声は、次の担当へ", "Pass on reviews that need a second look", "把需要確認的留言交給下一班", "把需要确认的留言交给下一班"],
    "workflow.desc3": ["すぐに答えられない内容は、普段の引き継ぎメモに残します。次の担当者は、店長への確認が済んでから返信できます。", "If a question needs more information, add it to your usual handover notes. The next person can check with the manager before replying.", "無法立即答覆的問題，可以記在平常使用的交接紀錄裡。接班人員跟店長確認後，再回覆客人。", "无法立即答复的问题，可以记在平时使用的交接记录里。接班人员与店长确认后，再回复顾客。"],
    "footer.intro": ["紹介窓口はSpady、サービス提供は口コミ365本部（イエロ株式会社）です。", "Spady handles referrals. Kuchikomi365 HQ (イエロ株式会社) provides the service.", "Spady 負責受理轉介，服務由口コミ365總部（イエロ株式会社）提供。", "Spady 负责受理咨询及转介，服务由口コミ365总部（イエロ株式会社）提供。"],
    "footer.intake": ["申込情報の取り扱い", "How we use your application details", "申請資料的使用方式", "申请信息的使用方式"],
    "footer.privacy": ["プライバシーポリシー", "Privacy policy", "隱私權政策", "隐私政策"],
    "video.kicker": ["公式チャンネル", "Official channel", "官方頻道", "官方频道"],
    "video.title": ["動画で見る口コミ365", "Meet Kuchikomi365", "影片認識口コミ365", "通过视频了解口コミ365"],
    "video.intro": ["口コミ365がどんなサービスか、公式チャンネルの日本語動画でご覧いただけます。", "Watch the Japanese-language introduction to Kuchikomi365 on its official channel.", "觀看官方頻道的日語介紹影片，了解口コミ365提供的服務。", "观看官方频道的日语介绍视频，了解口コミ365提供的服务。"],
    "video.watch": ["YouTubeで紹介動画を見る", "Watch on YouTube", "在 YouTube 觀看介紹影片", "在 YouTube 观看介绍视频"],
    "sources.label": ["機能説明の出典", "Feature information", "功能說明來源", "功能说明来源"],
    "sources.features": ["口コミ365 公式サイト", "Kuchikomi365 official website", "口コミ365 官方網站", "口コミ365 官方网站"],
    "sources.updates": ["運営会社の機能発表", "Product announcement", "營運公司的功能公告", "运营公司的功能公告"],
    "product.title": ["営業時間やメニューの変更を、各店で確認。", "Check proposed updates at each location", "由各據點確認時間與服務異動", "由各门店确认时间和服务变更"],
    "product.copy": ["口コミ365は、営業時間の修正案を提示し、メニューやサービスの情報整理を支援します。各店の担当者が実際の内容と照らし合わせて反映できます。", "Kuchikomi365 suggests changes to opening hours and helps organise menu and service information. Each team can check the suggestions against its own schedule and services before applying them.", "口コミ365會提出營業時間修正建議，並協助整理服務與項目資訊。各店人員可核對實際情況後再更新。", "口コミ365会提出营业时间修改建议，并协助整理服务与项目信息。各店人员可核实实际情况后再更新。"],
    "product.source": ["運営会社の機能説明", "Read the operator’s feature announcement", "查看營運公司的功能說明", "查看运营公司的功能说明"],
    "case.kicker": ["本部公表のサロン事例", "A salon case published by Kuchikomi365", "總部公布的沙龍案例", "总部公布的沙龙案例"],
    "case.result": ["導入4か月で口コミが78件増加", "78 more reviews in four months", "導入四個月後新增 78 則評論", "使用四个月后新增 78 条评价"],
    "case.source": ["本部の掲載事例を見る", "View the published case", "查看總部公布的案例", "查看总部公布的案例"],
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
