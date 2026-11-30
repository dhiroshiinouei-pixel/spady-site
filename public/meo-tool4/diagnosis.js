(() => {
  'use strict';

  // English, Simplified Chinese, Traditional Chinese. Values sent to intake stay in their original format.
  const copy = {
    "お困りごと（必須）": ["Main topic (required)", "主要咨询主题（必填）", "主要諮詢主題（必填）"],
    "口コミ返信をチームで続けたい": ["Share responsibility for review replies", "让团队持续回复评价", "讓團隊持續回覆評論"],
    "複数店舗の情報更新を揃えたい": ["Keep listings consistent across locations", "统一多家门店的信息更新", "統一多間門市的資訊更新"],
    "Googleマップの見え方を確認したい": ["Check visibility on Google Maps", "检查在 Google 地图上的展示情况", "查看在 Google 地圖上的曝光情形"],
    "料金・利用条件を知りたい": ["Understand pricing and terms", "了解费用与使用条件", "了解費用與使用條件"],
    "どこから始めるか相談したい": ["Discuss where to start", "咨询从哪里开始", "諮詢從哪裡開始"],
    "補足（任意）": ["Additional details (optional)", "补充说明（选填）", "補充說明（選填）"],
    "受付はSpady（井上博史）。お申し込み後、口コミ365本部（イエロ株式会社）が無料のオンライン診断の日程をご連絡します。": ["Spady (Hiroshi Inoue) handles your application. Kuchikomi365 HQ (イエロ株式会社) will contact you to schedule the free online assessment.", "由 Spady（井上博史）受理申请。提交后，口コミ365总部（イエロ株式会社）会联系您安排免费在线诊断。", "由 Spady（井上博史）受理申請。提交後，口コミ365總部（イエロ株式会社）會聯絡您安排免費線上健檢。"],

    "オンライン無料診断": ["Free online assessment", "免费在线诊断", "免費線上診斷"],
    "サロンのGoogleマップを無料で診断": ["A free Google Maps assessment for your salon", "免费诊断沙龙的 Google 地图资料", "免費診斷沙龍的 Google 地圖商家資料"],
    "見つけてほしい地域と、予約を増やしたいメニューをお聞かせください。Googleマップの検索順位や、初めてのお客様に口コミから何が伝わるかを、口コミ365本部の担当者と相談できます。": ["Tell us where you’d like clients to find you and which service you’d like them to book. Talk with the Kuchikomi365 team about where your salon appears on Google Maps and what a first-time client can learn from your reviews.", "您希望哪个地区的顾客找到您的沙龙？希望哪个项目获得更多预约？您可以和口コミ365 团队讨论沙龙在 Google 地图上的搜索排名，以及新顾客能从评价中了解什么。", "您希望哪個地區的顧客找到您的沙龍？希望哪項服務能獲得更多預約？您可以和口コミ365 團隊討論沙龍在 Google 地圖上的搜尋排名，以及新顧客能從評論中了解什麼。"],
    "このページで申し込む": ["Apply on this page", "在此页面提交申请", "在本頁提出申請"],
    "店舗名とご連絡先、ご相談内容を入力します。": ["Enter your business name, contact details and question.", "填写店名、联系方式及咨询内容。", "填寫店名、聯絡方式及諮詢內容。"],
    "本部と日程を決める": ["Arrange a time", "与总部确认时间", "與總部確認時間"],
    "口コミ365の担当者から日程のご連絡があります。": ["Kuchikomi365 will contact you to arrange a time.", "口コミ365的工作人员会联系您安排时间。", "口コミ365的專員會聯絡您安排時間。"],
    "オンラインで無料診断": ["Get a free online assessment", "接受免费线上诊断", "接受免費線上健檢"],
    "気になる検索語や口コミをもとに、サロンの掲載内容を見直します。": ["Review your salon’s listing with the search terms and customer reviews you want to discuss.", "结合您关心的搜索词和顾客评价，一起查看沙龙的商家资料。", "從您關心的搜尋詞和顧客評論出發，一起檢視沙龍的商家資料。"],
    "紹介窓口": ["Referral contact", "推荐窗口", "推薦窗口"],
    "Spady（井上博史）": ["Spady (Hiroshi Inoue)", "Spady（井上博史）", "Spady（井上博史）"],
    "相談・サービス提供": ["Consultation and service provider", "咨询与服务提供方", "諮詢與服務提供單位"],
    "口コミ365本部（イエロ株式会社）": ["Kuchikomi365 (イエロ株式会社)", "口コミ365 总部（イエロ株式会社）", "口コミ365 總部（イエロ株式会社）"],
    "無料診断のお申し込み": ["Free assessment application", "免费诊断申请", "免費診斷申請"],
    "サロンの情報とご連絡先を入力してください。": ["Enter your salon details and contact information.", "请填写沙龙信息及联系方式。", "請填寫沙龍資訊及聯絡方式。"],
    "プレビュー専用フォームです。架空の情報でお試しください。入力内容は送信されません。": ["Preview form. Use made-up details to try it. Nothing you enter will be sent.", "此表单仅供预览。请使用虚构信息测试，填写的内容不会发送。", "本表單僅供預覽。請使用虛構資料測試，填寫的內容不會送出。"],
    "お申し込みを受け付けました。": ["Your application has been received.", "已收到您的申请。", "已收到您的申請。"],
    "後日、口コミ365本部から日程調整のご連絡があります。": ["Kuchikomi365 will contact you to arrange a time.", "口コミ365总部稍后会联系您安排时间。", "口コミ365 總部稍後會聯絡您安排時間。"],
    "模擬送信が完了しました。": ["Simulated submission complete.", "模拟提交已完成。", "模擬送出已完成。"],
    "プレビューのため、実際のお申し込みは受け付けていません。": ["This was a preview. No application was submitted.", "这是预览操作，未提交实际申请。", "這是預覽操作，未送出實際申請。"],
    "フォームが表示されない場合は、時間をおいてこのページでもう一度お試しください。": ["If the form does not appear, please try this page again later.", "如果未显示表单，请稍后回到此页面重试。", "如果未顯示表單，請稍後回到本頁再試一次。"],
    "受付についてのお問い合わせ": ["Questions about applying", "申请咨询", "申請諮詢"],
    "会社名・店舗名（必須）": ["Company or store name (required)", "公司或店名（必填）", "公司或店名（必填）"],
    "個人事業主の方はサロン名をご入力ください。": ["If you are a sole proprietor, enter your salon name.", "个体经营者请填写沙龙名称。", "自營業者請填寫沙龍名稱。"],
    "姓（必須）": ["Family name (required)", "姓（必填）", "姓（必填）"],
    "名（必須）": ["Given name (required)", "名（必填）", "名（必填）"],
    "メールアドレス（必須）": ["Email address (required)", "电子邮件地址（必填）", "電子郵件地址（必填）"],
    "電話番号（必須）": ["Phone number (required)", "电话号码（必填）", "電話號碼（必填）"],
    "口コミ365の担当者から、無料診断の日程調整のためにお電話します。": ["A Kuchikomi365 representative will call you to arrange your free assessment.", "口コミ365 的工作人员会致电与您安排免费诊断的时间。", "口コミ365 的工作人員會致電與您安排免費診斷的時間。"],
    "ご相談内容（必須）": ["What would you like to discuss? (required)", "咨询内容（必填）", "諮詢內容（必填）"],
    "例：「吉祥寺 白髪ぼかし」での順位を知りたい。初めての方がカラーを選ぶとき、どんな口コミが参考になるかも相談したい。": ["For example, where does my salon rank for “吉祥寺 白髪ぼかし” (gray blending in Kichijoji)? Which reviews might help someone choose a color service for their first visit?", "例如：想了解顾客搜索“吉祥寺 白髪ぼかし”（吉祥寺白发融合染）时，我的沙龙排在第几位。也想咨询哪些评价能帮助新顾客选择染发项目。", "例如：想了解顧客搜尋「吉祥寺 白髪ぼかし」（吉祥寺白髮融合染）時，我的沙龍排在第幾位。也想諮詢哪些評論能幫助新顧客選擇染髮服務。"],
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
    "無料診断を申し込む": ["Request a free assessment", "申请免费诊断", "申請免費診斷"],
    "模擬送信を試す": ["Try a simulated submission", "试用模拟提交", "試用模擬送出"],
    "お申し込みだけで契約やお支払いは発生しません。": ["Submitting this request does not create a contract or require payment.", "提交申请不会产生合同或付款义务。", "提交申請不會產生合約或付款義務。"],
    "送信を確認できませんでした。入力内容を確認し、時間をおいて再度お試しください。": ["We could not confirm submission. Check your details and try again later.", "未能确认提交。请检查填写内容，稍后重试。", "未能確認送出。請檢查填寫內容，稍後重試。"],
    "このフォームを利用するにはJavaScriptを有効にしてください。": ["Enable JavaScript to use this form.", "请启用 JavaScript 以使用此表单。", "請啟用 JavaScript 以使用此表單。"],
    "申込情報の取り扱い": ["How we handle application information", "申请信息的处理方式", "申請資訊的處理方式"],
    "入力情報は、Spadyが受付・紹介管理に利用し、診断のご案内と日程調整のため、同意いただいたうえで口コミ365本部（イエロ株式会社）へ共有します。入力情報は広告計測に送りません。": ["Spady uses your details to receive and manage referrals and shares them with the operator of Kuchikomi365 (イエロ株式会社) with your consent to arrange the assessment. We do not send form details to advertising services.", "Spady 使用您的信息受理申请及管理介绍。在您同意后，信息将提供给口コミ365总部（イエロ株式会社）以安排诊断。表单信息不会发送给广告服务。", "Spady 使用您的資訊受理申請及管理介紹。在您同意後，資訊將提供給口コミ365 總部（イエロ株式会社）以安排診斷。表單資訊不會傳送給廣告服務。"],
    "メールの専用リンクから申し込んだ場合、Spadyは申込情報と送信先を照合することがあります。": ["If you apply using a link sent by email, Spady may match your application with the message recipient.", "如果您通过专用邮件链接提交申请，Spady 可能会将申请信息与收件人进行核对。", "如果您透過專用電子郵件連結提出申請，Spady 可能會將申請資料與收件人核對。"],
    "申込情報の管理": ["How your information is stored", "申请信息的管理", "申請資料的管理"],
    "Spadyは通信を暗号化し、申込情報を対応に必要な範囲で管理します。不要になった情報は、法令上の保存義務を考慮して削除・整理します。": ["Spady encrypts information in transit and keeps application details as needed to handle your request. When the details are no longer needed, Spady reviews and removes them subject to legal retention requirements.", "Spady 对传输中的信息进行加密，并在受理申请所需的范围内管理信息。不再需要的信息将按照法定保存要求进行清理或删除。", "Spady 會將傳輸中的資料加密，並在受理申請所需的範圍內管理資料。不再需要的資料會依照法定保存要求整理或刪除。"],
    "個人情報についてのお問い合わせ": ["Questions about your personal information", "个人信息咨询", "個人資料諮詢"],
    "利用目的の確認、開示、訂正、削除、利用停止、第三者提供の停止などは、Spadyへご連絡ください。ご本人であることを確認したうえで、法令に従って対応します。": ["Contact Spady to ask how your information is used, request access, correction or deletion, or ask us to stop using or sharing it with third parties. We will verify your identity and respond in accordance with applicable law.", "您可以联系 Spady，询问个人信息的使用目的，申请查阅、更正或删除，也可以要求停止使用或停止向第三方提供。我们会在核实您的身份后依法处理。", "您可以聯絡 Spady，詢問個人資料的使用目的，申請查閱、更正或刪除，也可以要求停止使用或停止向第三方提供。我們會在核實您的身分後依法處理。"],
    "受付窓口　Spady（井上博史）": ["Contact at Spady: Hiroshi Inoue", "联系窗口　Spady（井上博史）", "聯絡窗口　Spady（井上博史）"],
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
