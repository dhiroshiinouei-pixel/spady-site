(() => {
  'use strict';

  // English, Simplified Chinese, Traditional Chinese. Values sent to intake stay in their original format.
  const copy = {
    "オンライン無料診断": ["Free online assessment", "免费在线诊断", "免費線上診斷"],
    "貴院のGoogleマップを無料で診断": ["A free Google Maps assessment for your clinic", "免费查看贵院的 Google 地图资料", "免費檢視貴院的 Google 地圖商家資訊"],
    "地域名と院種で検索すると、各院は何番目に表示されるでしょうか。無料診断では、気になる検索キーワードや口コミへの返信について、口コミ365本部の担当者に相談できます。": ["Where does each clinic appear when someone searches for your type of practice in your area? In the free assessment, you can ask the Kuchikomi365 team about the search terms you care about and how to manage review replies.", "当人们用地区名和机构类型搜索时，您的各家机构排在第几位？您可以通过免费评估，向口コミ365 团队咨询您关注的搜索词，以及如何回复评价。", "當人們用地區名稱和院所類型搜尋時，您的各間院所排在第幾位？您可以透過免費評估，向口コミ365 團隊諮詢您關注的搜尋關鍵字，以及如何回覆評論。"],
    "このページで申し込む": ["Apply on this page", "在此页面提交申请", "在本頁提出申請"],
    "院名とご連絡先、ご相談内容を入力します。": ["Enter your clinic name, contact details and question.", "填写机构名称、联系方式及想咨询的问题。", "填寫院所名稱、聯絡方式及想諮詢的問題。"],
    "本部と日程を決める": ["Arrange a time", "与总部确认时间", "與總部確認時間"],
    "口コミ365の担当者から日程のご連絡があります。": ["Kuchikomi365 will contact you to arrange a time.", "口コミ365的工作人员会联系您安排时间。", "口コミ365的專員會聯絡您安排時間。"],
    "オンラインで改善点を相談": ["Discuss improvements online", "在线讨论如何改进", "線上討論改善方向"],
    "担当者と各院の掲載状況を確認し、優先して見直す点を相談します。": ["Review your clinics’ listings with the team and discuss which changes to prioritize.", "与团队一起查看各家机构的商家资料，讨论应优先改进的地方。", "與團隊一起檢視各間院所的商家資訊，討論應優先改善的地方。"],
    "紹介窓口": ["Referral contact", "推荐窗口", "推薦窗口"],
    "Spady（井上博史）": ["Spady (Hiroshi Inoue)", "Spady（井上博史）", "Spady（井上博史）"],
    "相談・サービス提供": ["Consultation and service provider", "咨询与服务提供方", "諮詢與服務提供單位"],
    "口コミ365本部（イエロ株式会社）": ["Kuchikomi365 (イエロ株式会社)", "口コミ365 总部（イエロ株式会社）", "口コミ365 總部（イエロ株式会社）"],
    "無料診断のお申し込み": ["Free assessment application", "免费诊断申请", "免費診斷申請"],
    "対象の院名とご連絡先、ご相談になりたいことをご記入ください。": ["Enter the clinic name, your contact details and what you’d like to discuss.", "请填写您想咨询的机构名称、联系方式及咨询内容。", "請填寫您想諮詢的院所名稱、聯絡方式及諮詢內容。"],
    "プレビュー専用フォームです。架空の情報でお試しください。入力内容は送信されません。": ["Preview form. Use made-up details to try it. Nothing you enter will be sent.", "此表单仅供预览。请使用虚构信息测试，填写的内容不会发送。", "本表單僅供預覽。請使用虛構資料測試，填寫的內容不會送出。"],
    "お申し込みを受け付けました。": ["Your application has been received.", "已收到您的申请。", "已收到您的申請。"],
    "後日、口コミ365本部から日程調整のご連絡があります。": ["Kuchikomi365 will contact you to arrange a time.", "口コミ365总部稍后会联系您安排时间。", "口コミ365 總部稍後會聯絡您安排時間。"],
    "模擬送信が完了しました。": ["Simulated submission complete.", "模拟提交已完成。", "模擬送出已完成。"],
    "プレビューのため、実際のお申し込みは受け付けていません。": ["This was a preview. No application was submitted.", "这是预览操作，未提交实际申请。", "這是預覽操作，未送出實際申請。"],
    "フォーム受付の準備中です。無料診断をご希望の方は、Spadyへお問い合わせください。": ["The application form is being prepared. To request a free assessment, please contact Spady.", "申请表正在准备中。如希望获得免费诊断，请联系 Spady。", "申請表正在準備中。如希望獲得免費診斷，請聯絡 Spady。"],
    "Spadyにメールで相談する": ["Email Spady", "给 Spady 发邮件", "寄信給 Spady"],
    "法人名・院名（必須）": ["Organization or clinic name (required)", "机构或院区名称（必填）", "機構或院所名稱（必填）"],
    "個人で運営されている方は院名をご入力ください。": ["If you run the clinic independently, enter its name.", "如为个人经营，请填写机构名称。", "如為個人經營，請填寫院所名稱。"],
    "姓（必須）": ["Family name (required)", "姓（必填）", "姓（必填）"],
    "名（必須）": ["Given name (required)", "名（必填）", "名（必填）"],
    "メールアドレス（必須）": ["Email address (required)", "电子邮件地址（必填）", "電子郵件地址（必填）"],
    "電話番号（必須）": ["Phone number (required)", "电话号码（必填）", "電話號碼（必填）"],
    "口コミ365の担当者から、無料診断の日程調整のためにお電話します。": ["A Kuchikomi365 representative will call you to arrange your free assessment.", "口コミ365 的工作人员会致电与您安排免费诊断的时间。", "口コミ365 的工作人員會致電與您安排免費診斷的時間。"],
    "ご相談内容（必須）": ["What would you like to discuss? (required)", "咨询内容（必填）", "諮詢內容（必填）"],
    "記入例　「吉祥寺 整体」での自院の順位を知りたい。各院の口コミへの返信にかかる時間も減らしたい。": ["For example, “Where does our practice rank for ‘Kichijoji seitai’? We’d also like to spend less time replying to reviews across our clinics.”", "填写示例：“我想知道本机构在‘吉祥寺 整体’这一搜索词下的排名，也想缩短各家机构回复评价所花的时间。”", "填寫範例：「我想知道本院以『吉祥寺 整體』為關鍵字時的搜尋排名，也想縮短各間院所回覆評論所花的時間。」"],
    "院の所在地（任意）": ["Clinic location (optional)", "机构所在地（选填）", "院所所在地（選填）"],
    "都道府県、海外の場合は国・地域": ["Japanese prefecture, or country/region if outside Japan", "日本的都道府县，或海外的国家／地区", "日本的都道府縣，或海外的國家／地區"],
    "運営している院の数（任意）": ["Number of clinics you operate (optional)", "运营的院区数量（选填）", "經營的院所數量（選填）"],
    "選択してください": ["Select an option", "请选择", "請選擇"],
    "1院": ["1 clinic", "1 家", "1 間"],
    "2院": ["2 clinics", "2 家", "2 間"],
    "3〜5院": ["3–5 clinics", "3–5 家", "3–5 間"],
    "6〜10院": ["6–10 clinics", "6–10 家", "6–10 間"],
    "11院以上": ["11 or more clinics", "11 家及以上", "11 間以上"],
    "日程調整に必要な情報を、Spadyから口コミ365の運営元（イエロ株式会社）へ共有することに同意します。": ["I agree that Spady may share the information needed to schedule my assessment with the company that operates Kuchikomi365 (イエロ株式会社).", "我同意 Spady 将安排诊断时间所需的信息提供给口コミ365 的运营方（イエロ株式会社）。", "我同意 Spady 將安排診斷時間所需的資訊提供給口コミ365 的營運方（イエロ株式会社）。"],
    "送信前に申込情報の取り扱いをご確認ください。": ["Please review how we handle application information before submitting.", "提交前请查看申请信息的处理方式。", "送出前請查看申請資訊的處理方式。"],
    "無料診断を申し込む": ["Request a free assessment", "申请免费诊断", "申請免費診斷"],
    "模擬送信を試す": ["Try a simulated submission", "试用模拟提交", "試用模擬送出"],
    "お申し込みだけで契約やお支払いは発生しません。": ["Submitting this request does not create a contract or require payment.", "提交申请不会产生合同或付款义务。", "提交申請不會產生合約或付款義務。"],
    "送信を確認できませんでした。入力内容を確認し、時間をおいて再度お試しください。": ["We could not confirm submission. Check your details and try again later.", "未能确认提交。请检查填写内容，稍后重试。", "未能確認送出。請檢查填寫內容，稍後重試。"],
    "このフォームを利用するにはJavaScriptを有効にしてください。": ["Enable JavaScript to use this form.", "请启用 JavaScript 以使用此表单。", "請啟用 JavaScript 以使用此表單。"],
    "申込情報の取り扱い": ["How we handle application information", "申请信息的处理方式", "申請資訊的處理方式"],
    "入力情報は、Spadyが受付・紹介管理に利用し、診断のご案内と日程調整のため、同意いただいたうえで口コミ365本部（イエロ株式会社）へ共有します。入力情報は広告計測に送りません。": ["Spady uses your details to receive and manage referrals and shares them with the operator of Kuchikomi365 (イエロ株式会社) with your consent to arrange the assessment. We do not send form details to advertising services.", "Spady 使用您的信息受理申请及管理介绍。在您同意后，信息将提供给口コミ365总部（イエロ株式会社）以安排诊断。表单信息不会发送给广告服务。", "Spady 使用您的資訊受理申請及管理介紹。在您同意後，資訊將提供給口コミ365 總部（イエロ株式会社）以安排診斷。表單資訊不會傳送給廣告服務。"],
    "メールの専用リンクから申し込んだ場合、Spadyは申込情報と送信先を照合することがあります。": ["If you apply using a link sent by email, Spady may match your application with the message recipient.", "如果您通过专用邮件链接提交申请，Spady 可能会将申请信息与收件人进行核对。", "如果您透過專用電子郵件連結提出申請，Spady 可能會將申請資料與收件人核對。"],
    "Spadyのプライバシーポリシー": ["Spady privacy policy", "Spady 隐私政策", "Spady 隱私政策"],
  };
  const reserve = document.getElementById('reserve');
  const form = document.getElementById('diagnosisForm');
  const languageIndex = { en: 0, 'zh-Hans': 1, 'zh-Hant': 2 };
  const entries = [];
  const walker = document.createTreeWalker(reserve, NodeFilter.SHOW_TEXT);
  for (let text = walker.nextNode(); text; text = walker.nextNode()) {
    const japanese = text.data.trim();
    if (Object.hasOwn(copy, japanese)) entries.push({ text, japanese });
  }
  function translate() {
    const index = languageIndex[document.documentElement.lang];
    for (const { text, japanese } of entries) {
      text.data = copy[japanese][index] || japanese;
    }
  }
  translate();
  new MutationObserver(translate).observe(document.documentElement, {
    attributes: true, attributeFilter: ['lang'],
  });

  // Production readiness, submission, referral attribution and retries belong to the shared intake script.
  if (location.origin === 'https://spady.net') return;

  form.method = 'dialog';
  form.removeAttribute('action');

  // The preview runs entirely in memory. It never posts applicant information or invokes the intake API.
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.isConnected || !form.reportValidity()) return;
    form.reset();
    form.remove();
    document.getElementById('formIntro').hidden = true;
    document.getElementById('diagnosisPreviewNote').hidden = true;
    const success = document.getElementById('applicationSuccess');
    success.hidden = false;
    success.focus();
  });
  for (const element of reserve.querySelectorAll('[data-live-copy]')) element.hidden = true;
  for (const element of reserve.querySelectorAll('[data-sample-copy]')) element.hidden = false;
  document.getElementById('diagnosisPreviewNote').hidden = false;
  document.getElementById('formIntro').hidden = false;
  document.getElementById('formUnavailable').hidden = true;
  document.getElementById('applicationSubmit').disabled = false;
  form.hidden = false;
})();
