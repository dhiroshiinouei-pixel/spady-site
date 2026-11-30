(() => {
  'use strict';

  // English, Simplified Chinese and Traditional Chinese. Japanese comes from the HTML.
  const translations = {
    'ホテル・旅館のGoogleマップ無料診断｜口コミ365・Spady': [
      'Free Google Maps assessment for hotels and ryokan | Kuchikomi365 · Spady',
      '酒店与日式旅馆 Google 地图免费诊断｜口コミ365・Spady',
      '飯店與日式旅館 Google 地圖免費診斷｜口コミ365・Spady'
    ],
    '訪日旅行者に、駅からの道順や客室、チェックインの案内は伝わっていますか。ホテル・旅館のGoogleマップ掲載情報と宿泊後の口コミ対応を、口コミ365本部と無料で確認できます。': [
      'Can international guests find directions, room details and check-in information? Get a free assessment of your Google Maps listing and review replies with the Kuchikomi365 team.',
      '海外住客能轻松找到从车站到店的路线、客房详情和入住须知吗？您可以与口コミ365团队一起，免费查看酒店或旅馆的 Google 地图信息，讨论如何回复住客评价。',
      '海外旅客能輕鬆找到從車站到旅館的路線、客房介紹和入住須知嗎？您可以和口コミ365團隊一起，免費檢視飯店或旅館的 Google 地圖資訊，討論如何回覆住客評論。'
    ],
    'Language / 言語 / 語言': ['Language', '语言', '語言'],
    '本文へ移動': ['Skip to content', '跳至正文', '跳至主要內容'],
    '口コミ365 ページ先頭へ': ['Kuchikomi365 — back to top', '口コミ365，返回页首', '口コミ365，回到頁首'],
    '口コミ': ['Kuchikomi', '口コミ', '口コミ'],
    'Spady 紹介窓口': ['Referred by Spady', 'Spady 推荐', 'Spady 推薦'],
    'ページ内メニュー': ['Page navigation', '本页导航', '頁面導覽'],
    '宿泊者の視点': ['The guest’s view', '住客视角', '住客視角'],
    '導入事例': ['Case study', '客户案例', '客戶案例'],
    '活用方法': ['How it works', '使用方法', '使用方式'],
    '無料診断を申し込む': ['Request a free assessment', '申请免费诊断', '申請免費診斷'],
    '訪日旅行者を迎えるホテル・旅館の方へ': ['For hotels and ryokan welcoming guests to Japan', '面向接待访日旅客的酒店与日式旅馆', '給接待訪日旅客的飯店與日式旅館'],
    '地図で伝える、': ['A warm welcome ', '从地图开始，', '從地圖開始，'],
    '宿のおもてなし。': ['starts on Maps.', '迎接每一位住客。', '迎接每一位住客。'],
    '最寄り駅からの道順、客室のしつらえ、到着時のご案内。海外からのお客様が予約前に知りたいことを、Googleマップで伝えませんか。': [
      'How do I get there from the station? What are the rooms like? How do I check in? Help international guests find answers on Google Maps before they book.',
      '从最近的车站怎么走？客房是什么样的？抵达后如何入住？让海外住客在预订前，就能从 Google 地图上找到答案。',
      '從最近的車站要怎麼走？客房是什麼樣子？抵達後如何辦理入住？讓海外旅客在訂房前，就能從 Google 地圖找到答案。'
    ],
    '宿のGoogleマップを無料診断': ['Assess my Maps listing for free', '免费诊断我的地图信息', '免費檢視旅館的地圖資訊'],
    '宿泊施設の事例を見る': ['View the case study', '查看住宿设施案例', '查看旅宿案例'],
    '庭の小径と、夕暮れに灯る旅館の玄関': ['A garden path leads to a softly lit ryokan entrance at dusk', '傍晚，庭院小径通往亮着灯的旅馆入口', '黃昏時，庭園小徑通往亮著燈的旅館入口'],
    '写真・掲載画面はイメージです': ['Illustrative photo and map listing', '照片和地图界面仅供示意', '照片與地圖畫面為情境示意'],
    '宿泊施設の導入事例': ['A lodging case study', '住宿设施应用案例', '旅宿業應用案例'],
    '山梨': ['· Yamanashi', '（山梨）', '（山梨）'],
    'グランピング＆サウナ by ReZARD': ['Glamping & sauna by ReZARD', 'ReZARD 旗下的精品露营与桑拿设施', 'ReZARD 旗下的豪華露營與三溫暖設施'],
    '導入4か月で増えた口コミ': ['New reviews in four months', '使用四个月新增评价', '採用後四個月新增評論'],
    '件': [' reviews', '条', '則'],
    '「山梨 サウナ」の検索順位': ['Rank for “山梨 サウナ” (Yamanashi sauna)', '“山梨 サウナ”（山梨桑拿）的搜索排名', '「山梨 サウナ」（山梨三溫暖）的搜尋排名'],
    '圏外': ['Unranked', '榜外', '榜外'],
    '位': ['st', '名', '名'],
    '本部の公開事例を見る': ['Read the original case study', '查看总部公布的案例', '查看總部公布的案例'],
    'この施設での観測結果です。': ['Results for this property.', '以上为该设施的观测结果。', '以上為該設施的觀測結果。'],
    '初めて泊まる人が、': ['What first-time guests ', '第一次入住，', '第一次入住，'],
    '知りたいこと。': ['want to know', '住客想知道什么？', '住客想知道什麼？'],
    'フロントでよく聞かれる質問を手がかりに、': ['Use the questions your front desk hears most ', '从前台最常听到的问题入手，', '從櫃檯最常聽到的問題著手，'],
    '予約前から到着までの案内を見直せます。': ['to improve the information guests see before booking and on arrival.', '看看从预订到抵达，还能为住客补充哪些信息。', '看看從訂房到抵達，還能為住客補充哪些資訊。'],
    '庭の小径の先にある宿の入口': ['The inn entrance at the end of a garden path', '位于庭院小径尽头的旅馆入口', '庭園小徑盡頭的旅館入口'],
    '庭に面した和モダンのツイン客室': ['A modern Japanese twin room overlooking a garden', '面向庭院的现代日式双床客房', '面向庭園的現代日式雙床客房'],
    'フロントでチェックインの説明を受ける旅行者': ['A traveler checking in at the front desk', '旅客在前台听取入住说明', '旅客在櫃檯聆聽入住說明'],
    '宿を探すとき': ['Finding a place to stay', '寻找住宿时', '尋找住宿時'],
    '駅から迷わず着ける？': ['Will I find my way from the station?', '从车站出发，好找吗？', '從車站出發，好找嗎？'],
    '最寄り駅の出口、送迎バスの乗り場、夜の玄関写真。地図のピンと実際の入口を照らし合わせます。': [
      'Show the station exit, shuttle pickup point and entrance after dark. Check that the map pin points to the guest entrance.',
      '标明最近车站的出口和接驳车上车点，配上夜间入口的照片。核对地图上的定位是否对准住客入口。',
      '標明最近車站的出口和接駁車上車處，附上夜間入口的照片。核對地圖上的定位是否對準旅客入口。'
    ],
    '宿を比べるとき': ['Comparing places to stay', '比较住宿时', '比較住宿時'],
    'どんな部屋で過ごせる？': ['What will my room be like?', '房间是什么样的？', '房間是什麼樣子？'],
    'ベッドか布団か、浴室は客室内か共用か。部屋タイプごとに写真と設備の説明をそろえます。': [
      'Beds or futons? Private or shared bathrooms? Pair photos of each room type with a clear description of its amenities.',
      '是床还是日式地铺？有独立卫浴还是需要共用？按房型提供照片，并说明相应的设施。',
      '是床還是日式床鋪？有獨立衛浴還是需要共用？依房型提供照片，並說明各自的設備。'
    ],
    '到着する前に': ['Before arrival', '抵达之前', '抵達之前'],
    '遅い到着でも大丈夫？': ['Can I check in late?', '到得晚，还能入住吗？', '晚到還能辦理入住嗎？'],
    '最終チェックイン時刻、玄関が閉まる時間、遅れるときの連絡先。到着前に迷いやすい点を案内します。': [
      'List the latest check-in time, when the entrance closes and whom to contact if delayed, so guests know what to do before they arrive.',
      '列出最晚入住时间、大门关闭时间，以及延误时的联系方式，让住客在抵达前就知道该怎么办。',
      '列出最晚入住時間、大門關閉時間，以及晚到時的聯絡方式，讓旅客在抵達前就知道該怎麼辦。'
    ],
    '写真は宿泊シーンのイメージです。': ['Photos illustrate a typical stay.', '照片为住宿场景示意。', '照片為住宿情境示意。'],
    '宿泊後の口コミ対応': ['After checkout', '离店后的评价回复', '退房後的評論回覆'],
    'お見送りのあとも、': ['After checkout, ', '送别住客后，', '送別住客後，'],
    '旅の声に耳を。': ['keep listening.', '继续倾听他们的感受。', '繼續聆聽他們的感受。'],
    '口コミ365の多言語アンケートとAI返信案を、チェックアウト後の声かけに活用できます。': [
      'Use multilingual surveys and AI-assisted reply drafts from Kuchikomi365 to follow up with guests after their stay.',
      '使用口コミ365的多语言问卷和 AI 回复草稿，在住客退房后了解他们的体验。',
      '運用口コミ365的多語問卷與 AI 回覆草稿，在旅客退房後了解他們的住宿體驗。'
    ],
    '宿泊の感想を聞く': ['Ask about the stay', '询问住宿感受', '詢問住宿感受'],
    'フロントのQRコードやお礼のメッセージで、皆さまに同じアンケートをご案内。回答や口コミの投稿は、お客様ご自身が選べます。': [
      'Invite every guest to the same survey with a QR code at reception or a link in your thank-you message. Guests choose whether to respond or post a review.',
      '通过前台的二维码或感谢信息中的链接，邀请所有住客填写同一份问卷。是否填写问卷或发布评价，由住客自行决定。',
      '透過櫃檯的 QR Code 或感謝訊息中的連結，邀請每位住客填寫同一份問卷。是否填答或發表評論，由住客自行決定。'
    ],
    'その方の体験に合わせて返す': ['Make each reply personal', '针对每位住客的体验回复', '針對每位住客的體驗回覆'],
    '外国語の口コミには、AIの下書きを参考に。スタッフが事実を確かめ、宿の言葉で返信します。': [
      'For reviews in another language, start with an AI draft. Staff check the facts and reply in the property’s own voice.',
      '回复外语评价时，可以参考 AI 草稿。由员工核实具体情况，再用旅馆自己的语气回复。',
      '回覆外語評論時，可以參考 AI 草稿。由員工核實具體情況，再用旅館自己的語氣回覆。'
    ],
    '宿泊後の口コミと返信': ['Guest review and reply', '住客评价与回复', '住客評論與回覆'],
    'お客様の口コミ例': ['Example guest review', '住客评价示例', '住客評論範例'],
    '夜に着いたとき、玄関の写真が目印になりました。': ['', '我们到达时天已经黑了，多亏入口的照片才找到了旅馆。', '我們抵達時天已經黑了，多虧入口的照片才找到旅館。'],
    '宿からの返信例': ['Example reply from the inn', '旅馆回复示例', '旅館回覆範例'],
    '画面・口コミ・返信は説明用のイメージです。': ['The screen, review and reply are illustrative examples.', '界面、评价及回复均为说明用的示例。', '畫面、評論及回覆均為說明用的範例。'],
    '口コミ365 公式動画': ['Kuchikomi365 official video', '口コミ365 官方视频', '口コミ365 官方影片'],
    'サービスを動画で見る': ['See how the service works', '观看服务介绍', '觀看服務介紹'],
    'アンケートや口コミ返信など、口コミ365のサービス内容を公式チャンネルでご紹介しています。': [
      'The official Kuchikomi365 channel shows how surveys, review replies and other features work.',
      '在口コミ365官方频道，了解问卷、评价回复等服务的使用方法。',
      '在口コミ365官方頻道，了解問卷、評論回覆等服務的使用方式。'
    ],
    'YouTubeで紹介動画を見る': ['Watch the video on YouTube', '在 YouTube 上观看介绍视频', '在 YouTube 觀看介紹影片'],
    '無料診断について': ['About the free assessment', '关于免费诊断', '關於免費診斷'],
    'よくあるご質問': ['Frequently asked questions', '常见问题', '常見問題'],
    '無料診断では何を相談できますか？': ['What can we discuss during the assessment?', '免费诊断时可以咨询什么？', '免費診斷時可以諮詢什麼？'],
    '宿のGoogleマップを見ながら、アクセス案内、客室や設備の写真、外国語の口コミへの対応など、気になる点を本部担当者とオンラインで確認できます。': [
      'Meet online with the Kuchikomi365 team to review your Google Maps listing together. Discuss directions, photos of rooms and amenities, or how to reply to reviews in other languages.',
      '您可以在线与口コミ365团队一起查看旅馆在 Google 地图上的信息，讨论交通指引、客房和设施照片，或如何回复外语评价。',
      '您可以在線上和口コミ365團隊一起檢視旅館的 Google 地圖資訊，討論交通指引、客房與設備照片，或如何回覆外語評論。'
    ],
    '申し込むとその場で日程が決まりますか？': ['When is the appointment scheduled?', '提交申请后就确定时间了吗？', '送出申請後就會確定時間嗎？'],
    'お申し込み後、口コミ365本部からご連絡し、ご都合に合わせて日程を調整します。': [
      'After you apply, the Kuchikomi365 team will contact you to arrange a time that suits you.',
      '提交申请后，口コミ365团队会联系您，约定合适的时间。',
      '送出申請後，口コミ365團隊會與您聯絡，約定合適的時間。您無須事先準備資料或譯文。'
    ],
    '無料診断のあとに費用はかかりますか？': ['Are there any fees after the assessment?', '免费诊断后会产生费用吗？', '免費診斷後會產生費用嗎？'],
    'お申し込みと診断は無料です。導入を希望される場合は、本部担当者が有料プランの料金と利用条件をご案内します。': [
      'Both the application and assessment are free. If you would like to use the service, the Kuchikomi365 team will explain prices and terms for the paid plans.',
      '申请和诊断均免费。如有意使用服务，口コミ365团队会为您介绍付费方案的价格和使用条件。',
      '申請與診斷均免費。如有意採用服務，口コミ365團隊會為您說明付費方案的價格與使用條件。'
    ],
    '申込情報の取り扱い': ['How we handle your information', '申请信息的处理方式', '申請資料的處理方式']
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
      const key = original.trim();
      if (Object.hasOwn(translations, key)) entries.push({ node, attribute, original, key });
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
      for (const { node, attribute, original, key } of entries) {
        const value = index < 0 ? original : original.replace(key, () => translations[key][index]);
        if (attribute) node.setAttribute(attribute, value);
        else node.data = value;
      }
      document.querySelector('.translation').hidden = language === 'en';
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
