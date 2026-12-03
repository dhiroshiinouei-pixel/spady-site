(() => {
  'use strict';

  const translations = {
    topicLabel: ["What would you like to discuss? (required)", "您想咨询什么？（必填）", "您想諮詢什麼？（必填）"],
    topicListing: ["Maps listing and directions", "地图信息与交通路线", "地圖資訊與交通路線"],
    topicReviews: ["Review replies, including in other languages", "评价回复（含外语）", "評論回覆（含外語）"],
    topicMultiple: ["Managing several properties", "多家住宿设施的运营", "多個旅宿據點的營運"],
    topicOther: ["Other or help getting started", "其他／咨询如何开始", "其他／諮詢如何開始"],
    topicNote: ["Additional details (optional)", "补充说明（可选）", "補充說明（選填）"],
    topicNoteHint: ["For example: guests struggle to find the night entrance, or the name of the property you want reviewed.", "例如：有客人反映夜间入口难找，或填写您想诊断的住宿设施名称。", "例如：有旅客反映夜間入口難找，或填寫您想診斷的旅宿據點名稱。"],
    // English, Simplified Chinese, Traditional Chinese. Japanese is the original HTML.
    title: ['A free Google Maps assessment for your property', '免费诊断您住宿设施的 Google 地图信息', '免費診斷您住宿設施的 Google 地圖資訊'],
    lead: ['Which searches bring up your property? What comes up most often in guest reviews? Look at your Google Maps listing with a Kuchikomi365 adviser to decide what to improve.', '旅客搜索哪些词能找到您的酒店或旅馆？住客在评价中最常提到什么？您可以与口コミ365顾问一起查看 Google 地图，找出值得改进的地方。', '旅客搜尋哪些關鍵字能找到您的旅宿？住客在評論中最常提到什麼？您可以和口コミ365顧問一起檢視 Google 地圖，找出值得改善的地方。'],
    stepApply: ['Apply on this page', '在本页提交申请', '在本頁提出申請'],
    stepApplyDetail: ['Enter your property name, contact details and questions.', '请填写设施名称、联系方式和想咨询的问题。', '請填寫設施名稱、聯絡方式及想諮詢的問題。'],
    stepCall: ['Arrange a time', '商定咨询时间', '約定諮詢時間'],
    stepCallDetail: ['The Kuchikomi365 team will call you.', '口コミ365团队将与您电话联系。', '口コミ365團隊會致電與您聯絡。'],
    stepAssess: ['Meet online for your free assessment', '在线进行免费诊断', '線上進行免費診斷'],
    stepAssessDetail: ['Review your property listing together.', '与负责人一起查看住宿设施的地图信息。', '與專員一起檢視住宿設施的地圖資訊。'],
    cardTitle: ['Request a free assessment', '申请免费诊断', '申請免費診斷'],
    intro: ['Enter your property and contact details.', '请填写住宿设施信息和联系方式。', '請填寫住宿設施資訊與聯絡方式。'],
    success: ['Your request has been received.', '您的申请已受理。', '已收到您的申請。'],
    successDetail: ['The Kuchikomi365 team will contact you to arrange a time.', '口コミ365团队稍后会联系您商定咨询时间。', '口コミ365團隊稍後會與您聯絡，安排諮詢時間。'],
    unavailable: ['This form is currently unavailable. Please return to this page and try again later.', '此表单暂时无法受理申请。请稍后返回本页再试。', '此表單暫時無法受理申請。請稍後回到本頁再試。'],
    preview: ['You can explore the form in this preview. Submissions are disabled.', '您可以在预览中查看表单。此处无法提交申请。', '您可以在預覽中查看表單。此處無法送出申請。'],
    property: ['Company or property name (required)', '公司或住宿设施名称（必填）', '公司或住宿設施名稱（必填）'],
    lastName: ['Family name (required)', '姓（必填）', '姓氏（必填）'],
    firstName: ['Given name (required)', '名（必填）', '名字（必填）'],
    email: ['Email address (required)', '电子邮箱（必填）', '電子郵件（必填）'],
    phone: ['Phone number (required)', '电话号码（必填）', '電話號碼（必填）'],
    phoneNote: ['An adviser will call to schedule your assessment.', '负责人将致电与您商定诊断时间。', '專員會致電與您約定診斷時間。'],
    location: ['Property location (optional)', '设施所在地（选填）', '設施所在地（選填）'],
    locationHint: ['Prefecture in Japan, or country or region elsewhere', '日本国内请填写都道府县，海外请填写国家或地区', '日本境內請填都道府縣，海外請填國家或地區'],
    count: ['Properties you operate (optional)', '运营的住宿设施数量（选填）', '經營的住宿設施數量（選填）'],
    choose: ['Please select', '请选择', '請選擇'],
    one: ['1 property', '1家', '1間'],
    two: ['2 properties', '2家', '2間'],
    threeFive: ['3–5 properties', '3至5家', '3至5間'],
    sixTen: ['6–10 properties', '6至10家', '6至10間'],
    eleven: ['11 or more properties', '11家及以上', '11間以上'],
    consent: ['I agree that Spady may share the information needed to schedule my assessment with the company that operates Kuchikomi365 (イエロ株式会社).', '我同意 Spady 将预约诊断所需的信息提供给口コミ365的运营方イエロ株式会社。', '我同意 Spady 將安排診斷所需的資訊提供給口コミ365的營運方イエロ株式會社。'],
    readPrivacy: ['Review how we handle your information before submitting.', '提交前请查看申请信息的处理方式。', '送出前請查看申請資料的處理方式。'],
    error: ['We could not confirm your submission. Please check your details and try again later.', '未能确认提交。请检查填写内容，稍后再试。', '未能確認送出。請檢查填寫內容，稍後再試。'],
    submit: ['Request my free assessment', '提交免费诊断申请', '送出免費診斷申請'],
    afterAssessment: ['You can decide whether to use the service after your assessment.', '您可以在诊断后再决定是否使用服务。', '您可以在診斷後再決定是否使用服務。'],
    privacyTitle: ['How we handle your information', '申请信息的处理方式', '申請資料的處理方式'],
    privacyUse: ['Spady uses your information to process your request and manage referrals. With your consent, Spady shares the details needed for the assessment and scheduling with the Kuchikomi365 team at イエロ株式会社. Your form details are never sent to advertising measurement systems.', 'Spady 使用您填写的信息受理申请并管理推荐记录。经您同意，Spady 将诊断和预约所需的信息提供给口コミ365团队（イエロ株式会社）。表单中的信息不会发送给广告监测系统。', 'Spady 使用您填寫的資料受理申請並管理轉介紀錄。經您同意，Spady 會將診斷及預約所需的資訊提供給口コミ365團隊（イエロ株式會社）。表單中的資料不會傳送至廣告成效追蹤系統。'],
    privacyReferral: ['Spady records when and how often each dedicated email link is visited, to follow up and improve our outreach. If you apply, Spady may match your application to the email recipient. We do not send these link identifiers or access records to advertising services.', '为便于后续联系并改进通知内容，Spady 会按邮件收件人记录专用链接的访问时间和次数。如果您提交申请，Spady 可能会将申请信息与邮件收件人进行核对。专用链接的识别编号和访问记录不会发送给广告服务。', '為便於後續聯絡並改善通知內容，Spady 會按郵件收件人記錄專用連結的瀏覽時間與次數。如果您提交申請，Spady 可能會將申請資料與郵件收件人核對。專用連結的識別編號與瀏覽記錄不會傳送給廣告服務。'],
    privacyStorageTitle: ['How your information is stored', '申请信息的管理', '申請資料的管理'],
    privacyStorage: ['Spady encrypts information in transit and keeps application details as needed to handle your request. When the details are no longer needed, Spady reviews and removes them subject to legal retention requirements.', 'Spady 对传输中的信息进行加密，并在受理申请所需的范围内管理信息。不再需要的信息将按照法定保存要求进行清理或删除。', 'Spady 會將傳輸中的資料加密，並在受理申請所需的範圍內管理資料。不再需要的資料會依照法定保存要求整理或刪除。'],
    privacyRightsTitle: ['Questions about your personal information', '个人信息咨询', '個人資料諮詢'],
    privacyRights: ['Contact Spady to ask how your information is used, request access, correction or deletion, or ask us to stop using or sharing it with third parties. We will verify your identity and respond in accordance with applicable law.', '您可以联系 Spady，询问个人信息的使用目的，申请查阅、更正或删除，也可以要求停止使用或停止向第三方提供。我们会在核实您的身份后依法处理。', '您可以聯絡 Spady，詢問個人資料的使用目的，申請查閱、更正或刪除，也可以要求停止使用或停止向第三方提供。我們會在核實您的身分後依法處理。'],
    privacyContact: ['Contact: Spady (Hiroshi Inoue)', '联系窗口　Spady（井上博史）', '聯絡窗口　Spady（井上博史）']
  };
  const reserve = document.getElementById('reserve');
  if (!reserve) return;
  const labels = [...reserve.querySelectorAll('[data-form-text]')].map(element => ({
    element,
    japanese: element.textContent,
    variants: translations[element.dataset.formText]
  }));
  const languages = ['en', 'zh-Hans', 'zh-Hant'];
  function applyLanguage() {
    const index = languages.indexOf(document.documentElement.lang);
    for (const { element, japanese, variants } of labels) {
      element.textContent = index < 0 ? japanese : variants[index];
    }
  }
  new MutationObserver(applyLanguage).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang']
  });
  applyLanguage();

  // The shared production handler keeps its readiness and POST requests on spady.net.
  // Let visitors inspect the fields in a preview without accepting an application.
  if (location.origin !== 'https://spady.net') {
    const form = document.getElementById('diagnosisForm');
    form.addEventListener('submit', event => event.preventDefault());
    document.getElementById('formUnavailable').hidden = true;
    document.getElementById('formPreviewNote').hidden = false;
    form.hidden = false;
  }
})();
