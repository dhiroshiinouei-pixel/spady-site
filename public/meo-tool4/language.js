(() => {
  'use strict';
  const copy = {
    "meta.title": ["美容サロン・整体院・接骨院のGoogleマップ無料診断｜口コミ365・Spady", "Free Google Maps assessment for salons and clinics · Kuchikomi365 & Spady", "美容沙龍、整體調理院及接骨院的 Google 地圖免費健檢｜口コミ365・Spady", "美容沙龙、整体调理院及接骨院的 Google 地图免费诊断｜口コミ365・Spady"],
    "meta.description": ["美容サロン・整体院・接骨院のオーナーやエリア責任者へ。店舗ごとの営業時間・施術案内の更新や、受付交代時の口コミ返信について、口コミ365本部に無料で相談できます。", "For owners and area managers of salons, bodywork practices and judo therapy clinics. Talk with the Kuchikomi365 team about updating each location’s hours and services and handing over reviews between shifts.", "專為美容沙龍、整體調理院及接骨院的業主與區域主管而設。與口コミ365團隊免費討論各據點的營業時間、服務資訊，以及櫃檯換班時的評論回覆。", "面向美容沙龙、整体调理院及接骨院的业主和区域负责人。与口コミ365团队免费讨论各门店的营业时间、服务信息，以及前台交班时的评价回复。"],
    "skip": ["本文へ移動", "Skip to content", "跳至主要內容", "跳至主要内容"],
    "brand.home": ["口コミ365 ページ先頭へ", "Kuchikomi365, back to top", "口コミ365，回到頁首", "口コミ365，返回页首"],
    "brand.partner": ["Spady 紹介窓口", "Spady referrals", "Spady 轉介窗口", "Spady 咨询窗口"],
    "nav.label": ["ページ内メニュー", "On this page", "本頁導覽", "本页导航"],
    "nav.industry": ["業種別の活用例", "By business type", "各業種應用", "分行业示例"],
    "nav.reply": ["口コミ返信", "Review replies", "評論回覆", "评价回复"],
    "nav.video": ["紹介動画", "Video", "介紹影片", "介绍视频"],
    "nav.consult": ["無料診断", "Free check", "免費健檢", "免费诊断"],
    "hero.audience": ["美容サロン・整体院・接骨院の方へ", "For salons, bodywork practices and judo therapy clinics", "給美容沙龍、整體調理院與接骨院", "面向美容沙龙、整体调理院和接骨院"],
    "hero.h1a": ["営業時間も、", "Store hours. ", "營業時間、", "营业时间、"],
    "hero.h1b": ["口コミ返信も。", "Review replies. ", "評論回覆，", "评价回复，"],
    "hero.h1c": ["チームで整える。", "One team.", "團隊一起把關。", "团队共同把关。"],
    "hero.intro": ["複数店舗のオーナー・エリア責任者へ。各店の受付時間や施術メニューの掲載、シフト交代時の口コミ返信を、Googleマップの無料診断で見直せます。", "For owners and area managers with several locations or rotating teams. Start with one location and review its hours, services and shift handovers in a free Google Maps assessment.", "給管理多個據點或輪班團隊的業主與區域主管：從一家店開始，透過免費 Google 地圖健檢，檢視受理時間、服務項目和換班時的評論回覆。", "面向管理多家门店或轮班团队的业主和区域负责人：从一家门店开始，通过免费 Google 地图诊断，检查接待时间、服务项目和换班时的评价回复。"],
    "hero.cta": ["無料診断を申し込む", "Request a free assessment", "申請免費健檢", "申请免费诊断"],
    "hero.examples": ["業種別の活用例", "Explore examples", "查看各業種應用", "查看分行业示例"],
    "photo.hero": ["美容サロンでお客様と鏡を見ながら仕上がりを確認するスタッフ", "A stylist and client check the finished look in a salon mirror", "美容沙龍的造型師與客人對著鏡子確認造型", "美容沙龙的造型师和顾客对着镜子确认造型"],
    "phone.title": ["口コミ返信", "Review reply", "評論回覆", "评价回复"],
    "phone.guest": ["お客様の声", "Customer review", "顧客評論", "顾客评价"],
    "phone.review": ["受付の方が丁寧に案内してくれました。", "The front desk was so helpful.", "櫃檯人員很親切，說明也很仔細。", "前台工作人员很亲切，讲解也很仔细。"],
    "phone.ai": ["AIの返信案", "AI draft", "AI 回覆草稿", "AI 回复草稿"],
    "phone.response": ["温かいお言葉をありがとうございます。受付スタッフにも伝えます。", "Thank you! We’ll share this with our front desk team.", "謝謝您的肯定，我們會轉告櫃檯同仁。", "感谢您的肯定，我们会转告前台同事。"],
    "hero.caption": ["スマホ画面は口コミ返信の説明用イメージです。", "The phone shows an illustrative review and reply.", "手機畫面為評論與回覆的示意範例。", "手机画面为评价与回复示意图。"],
    "industry.kicker": ["業種別の活用例", "Examples by business type", "各業種應用示例", "分行业应用示例"],
    "industry.title": ["お客様が来店前に知りたいこと。", "What do visitors want to know before they arrive?", "客人來店前，想先知道什麼？", "顾客到店前，想先了解什么？"],
    "industry.intro": ["各店舗のGoogleマップを開いて、普段、電話や受付でよく聞かれることを見直してみましょう。", "Open each location on Google Maps. Can visitors find answers to the questions your team hears by phone and at the front desk?", "打開各據點的 Google 地圖頁面，看看電話和櫃檯最常接到的問題，客人能否在上面找到答案。", "打开各门店的 Google 地图页面，看看电话里和前台最常遇到的问题，顾客能否在上面找到答案。"],
    "photo.salon": ["美容サロンのスタッフが髪色の見本を確認する様子", "A salon stylist consults hair colour samples", "美容沙龍的造型師查看髮色色卡", "美容沙龙的造型师查看发色色卡"],
    "salon.name": ["美容サロン", "Beauty salons", "美容沙龍", "美容沙龙"],
    "salon.title": ["そのカラー、どの店で予約できる？", "Where can I book this colour?", "哪家分店能預約這款髮色？", "哪家门店能预约这款发色？"],
    "salon.desc": ["季節のカラーを始めたら、対象店舗とメニュー、最終受付の時刻を確認。予約画面とGoogleマップで案内が揃っているかを見直します。", "Launching a seasonal colour? Check which salons offer it, how it is listed and the last appointment time. Make sure the booking page and Google Maps agree.", "推出季節限定髮色時，確認提供服務的分店、項目名稱與最晚預約時段，再比對預約頁面與 Google 地圖的資訊。", "推出季节限定发色时，确认提供服务的门店、项目名称和最晚可预约时段，再核对预约页面与 Google 地图的信息。"],
    "photo.seitai": ["整体院でスタッフが肩の状態を確認する様子", "A bodywork practitioner checks a visitor’s shoulder", "整體調理院的工作人員查看來訪者的肩部狀況", "整体调理院的工作人员查看来访者的肩部情况"],
    "seitai.name": ["整体院", "Seitai bodywork practices", "整體調理院", "整体调理院"],
    "seitai.title": ["初回は何分？ 着替えは必要？", "How long is my first visit? Do I need to change?", "第一次要留多久？需要換衣服嗎？", "第一次要留多久？需要换衣服吗？"],
    "seitai.desc": ["受付でよく聞かれる、初回の流れや所要時間。着替えの用意など院によって異なることも、初めての方が分かる言葉で案内します。", "Explain what to expect on a first visit and how much time to allow. Include details specific to each location, such as whether a change of clothes is provided.", "把櫃檯常被問到的初次到訪流程與所需時間寫清楚。各院是否提供替換衣物，也可以用初訪者容易理解的方式說明。", "写清楚前台常被问到的初次到访流程和所需时间。各院是否提供替换衣物，也可以用初访者容易理解的方式说明。"],
    "photo.sekkotsu": ["接骨院の受付で来院者に案内するスタッフ", "A receptionist assists a visitor at a judo therapy clinic", "接骨院櫃檯人員為來訪者提供說明", "接骨院前台工作人员为来访者提供说明"],
    "sekkotsu.name": ["接骨院", "Judo therapy clinics", "接骨院", "接骨院"],
    "sekkotsu.title": ["祝日の午後も受付している？", "Are you open on holiday afternoons?", "假日下午也受理嗎？", "节假日下午也接待吗？"],
    "sekkotsu.desc": ["土曜の午後は休み、祝日は午前のみ。各院の受付表とGoogleマップの表示を照らし合わせ、変更がある日は来院前に伝わるよう整えます。", "One clinic may close on Saturday afternoons or open only in the morning on holidays. Compare its front desk schedule with Google Maps so visitors can see any changes before setting out.", "例如週六下午休息、假日只開放上午。將各院的櫃檯時間表與 Google 地圖比對，讓來訪者出門前就能知道異動。", "例如周六下午休息、节假日只在上午接待。将各院的前台时间表与 Google 地图核对，让来访者出门前就能了解变动。"],
    "industry.note": ["写真・記載内容は、各業種の運用を想定したイメージです。", "Photos and scenarios illustrate how teams might use the service.", "照片與情境僅供說明各業種的運用方式。", "照片和场景仅用于说明各行业的使用方式。"],
    "workflow.kicker": ["受付交代時の活用例", "At the front desk", "櫃檯換班時的應用", "前台交班时的应用"],
    "workflow.title1": ["返信の続きが、", "Hand over reviews ", "把待回覆的評論，", "把待回复的评价，"],
    "workflow.title2": ["次の人に伝わるように。", "at shift changes.", "交給下一班。", "交给下一班。"],
    "workflow.intro": ["夕方の受付交代。エリア責任者と各店で「誰が、いつ返信を確認するか」を決めておくと、忙しい時間に届いた声も引き継ぎやすくなります。", "At the evening handover, it helps to know who will check reviews and when. Area managers and local teams can agree on a routine so reviews that arrive during a rush carry over to the next shift.", "傍晚櫃檯換班前，區域主管可以先和各店約定由誰、在什麼時間確認評論。忙碌時收到的留言，也能交代給下一班。", "傍晚前台交班前，区域负责人可以先和各店商定由谁、在什么时间查看评价。忙碌时收到的留言，也能交接给下一班。"],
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
