import { recruitmentRoom, recruitmentArticles } from '../data/recruitment-room';
import { services } from '../data/services';
import { snsSeminar } from '../data/news';
import { metaAdsSetup } from '../data/meta-ads-setup';
import { locales } from '../i18n';
import { kaigyoPaths, kaigyoTestRelease } from '../data/akindo/site';
export const prerender = true;
export function GET() {
 const localized = locales.flatMap(l => ['', 'contact/', 'privacy/'].map(page => `/${l.id === 'ja' ? '' : `${l.id}/`}${page}`));
 // Legal is excluded until its visible publication review has been approved (noindex).
 const paths = [...localized, '/services/', '/meo-tool/', '/meo-tool2/', '/meo-tool4/', '/line/', '/line/meta-line-reservation-measurement/', '/ai/', '/ai/live-dictation/', '/ai/muse-beginners-guide/', '/ai/chatgpt-space/', '/ai/gpt-6-2/', '/ai/chat-work-codex/', '/ai-guides/', '/ai-guides/first-workflow/', recruitmentRoom.href, ...recruitmentArticles.map(article => article.href), ...services.map(s=>s.detailUrl), '/about/', '/projects/', '/support/', '/terms/', '/cancellation/', '/news/', snsSeminar.href, '/news/saas-development/', '/fullfunnelmarketing/', '/en/fullfunnelmarketing/', '/akindo/', '/ryugaku/', '/ryugaku/en/', '/ryugaku/privacy/', '/ryugaku/en/privacy/', '/book/'];
 const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[...new Set([...paths, ...(!metaAdsSetup.noindex && metaAdsSetup.canonical ? [new URL(metaAdsSetup.canonical).pathname] : []), ...(kaigyoTestRelease ? [] : kaigyoPaths)])].map(path=>`\n  <url><loc>https://spady.net${path}</loc></url>`).join('')}\n</urlset>\n`;
 return new Response(xml, {headers:{'Content-Type':'application/xml; charset=utf-8'}});
}
