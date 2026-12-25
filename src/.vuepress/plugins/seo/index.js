/**
 * 搜索引擎要看的东西都在这里：规范地址、各语言互相对应、每页自己的标题和说明、结构化数据、站点地图。
 *
 * 标题、说明、规范地址写进页面数据，因为 VuePress 打开页面后会按页面数据把 <head> 再写一遍。
 * 语言对应、结构化数据、站点地图在构建完以后补进 HTML。
 */
const fs = require('fs')
const path = require('path')
const { i18nInfo } = require('../../config/strings/index')
const titles = require('./titles.json')

const SITE = 'https://cleanclip.cc'
const IMAGE = SITE + '/images/twitter_card2.webp'
// 不放进站点地图：过期活动、合作推广、没有内容的目录页
const SKIP = /^(404\.html|lizhi\.html|pages\/activity-alternative-to-vote\.html|docs\/cleanclip\/(mac\/)?)$/

const locales = i18nInfo.map(i => ({ base: i.path, code: i.lang_code, lang: i.lang, hreflang: i.lang === 'en-US' ? 'en' : i.lang }))
const localeOf = p => locales.filter(l => l.base !== '/').find(l => p.startsWith(l.base)) || locales[0]
const restOf = (p, l) => p.slice(l.base.length)
const url = p => SITE + p.replace(/index\.html$/, '').replace(/\.html$/, '')
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// 正文第一段像样的话，去掉 Markdown 记号，按句子截到合适的长度
function summary (md, code) {
  const wide = /^(zh|jp|ko)$/.test(code); const max = wide ? 90 : 155; const min = wide ? 18 : 50
  const text = (md || '').replace(/^---[\s\S]*?\n---/, '').replace(/```[\s\S]*?```/g, '').replace(/<(script|style)[\s\S]*?<\/\1>/g, '')
  for (const block of text.split(/\n\s*\n/)) {
    const b = block.trim()
    if (!b || /^(#|>|\||!\[|<|:::|[-*+] |\d+[.)] |\{\{)/.test(b)) continue
    const s = b.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/<[^>]+>/g, '').replace(/\{\{.*?\}\}/g, '').replace(/[*_`]+/g, '').replace(/\s+/g, ' ').trim()
    if (s.length < min || /[:：]$/.test(s)) continue
    if (s.length <= max) return s
    const cut = s.slice(0, max); const end = Math.max(...['. ', '。', '! ', '? ', '؟ '].map(x => cut.lastIndexOf(x)))
    return end > min ? cut.slice(0, end + 1).trim() : (wide ? cut.slice(0, max - 1) : cut.slice(0, cut.lastIndexOf(' '))).replace(/[\s,，、;；]+$/, '') + '…'
  }
}

// 文章里「常见问题」下面的三级标题
function faq (html) {
  const at = html.lastIndexOf('<h2'); if (at < 0) return []
  const plain = s => s.replace(/<a[^>]*class="header-anchor"[\s\S]*?<\/a>/g, '').replace(/<\/kbd>\s*<kbd>/g, ' ').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim()
  const out = []; const re = /<h3[^>]*>([\s\S]*?)<\/h3>\s*((?:<p>[\s\S]*?<\/p>\s*)+)/g; let m
  while ((m = re.exec(html.slice(at)))) out.push({ '@type': 'Question', name: plain(m[1]), acceptedAnswer: { '@type': 'Answer', text: plain(m[2]) } })
  return out
}

module.exports = (options, ctx) => ({
  name: 'cleanclip-seo',

  extendPageData ($page) {
    const p = $page.path; const f = $page.frontmatter; const l = localeOf(p); const rest = restOf(p, l)
    const known = (titles[rest] || {})[l.code] || (l.code === 'gb' ? (titles[rest] || {}).en : null)
    f.canonicalUrl = url(p)
    if (known) { f.metaTitle = known[0]; f.description = known[1] }
    const name = f.title || $page.title
    if (!f.metaTitle && name) f.metaTitle = /CleanClip/.test(name) ? name : name + ' · CleanClip'
    if (!f.description) { const s = summary($page._strippedContent, l.code); if (s) f.description = s }
    f.meta = [
      ...(f.meta || []),
      { property: 'og:url', content: f.canonicalUrl },
      ...(f.metaTitle ? [{ property: 'og:title', content: f.metaTitle }, { name: 'twitter:title', content: f.metaTitle }] : []),
      ...(f.description ? [{ property: 'og:description', content: f.description }, { name: 'twitter:description', content: f.description }] : []),
      ...(f.updated ? [{ property: 'og:type', content: 'article' }] : [])
    ]
  },

  generated () {
    const groups = {}; const map = []
    for (const p of ctx.pages) { const l = localeOf(p.path); (groups[restOf(p.path, l)] = groups[restOf(p.path, l)] || []).push({ l, p }) }
    for (const rest of Object.keys(groups)) {
      const set = groups[rest]; const main = set.find(x => x.l.base === '/')
      const alt = set.length < 2 ? [] : set.map(x => [x.l.hreflang, url(x.p.path)]).concat(main ? [['x-default', url(main.p.path)]] : [])
      for (const { l, p } of set) {
        const file = path.join(ctx.outDir, decodeURIComponent(p.path).replace(/\/$/, '/index.html')); if (!fs.existsSync(file)) throw new Error('没有生成：' + file)
        const f = p.frontmatter; const u = url(p.path); let html = fs.readFileSync(file, 'utf8'); const ld = []
        const org = { '@type': 'Organization', name: 'CleanClip', url: SITE + '/', logo: SITE + '/images/apple-touch-icon.png' }
        if (rest === '') {
          ld.push({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'CleanClip', url: u, inLanguage: l.lang, publisher: org })
          ld.push({ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'CleanClip', url: u, description: f.description, applicationCategory: 'UtilitiesApplication', operatingSystem: 'macOS, iOS, iPadOS', image: IMAGE, offers: { '@type': 'Offer', price: '19.99', priceCurrency: 'USD' } })
        }
        if (/^(articles|developer)\/./.test(rest)) {
          const dir = rest.split('/')[0] + '/'; const top = (groups[dir] || []).find(x => x.l === l)
          ld.push(Object.assign({ '@context': 'https://schema.org', '@type': 'Article', headline: p.title, description: f.description, inLanguage: l.lang, author: org, publisher: org, image: f.images ? f.images.map(x => SITE + x) : IMAGE, mainEntityOfPage: u }, f.updated ? { dateModified: f.updated } : {}))
          ld.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [['CleanClip', url(l.base)], ...(top ? [[top.p.title || dir, url(top.p.path)]] : []), [p.title, u]].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })) })
          const q = f.updated ? faq(html) : []; if (q.length) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: q })
        }
        const tags = alt.map(([h, x]) => `<link rel="alternate" hreflang="${h}" href="${esc(x)}">`).concat(ld.map(x => `<script type="application/ld+json">${JSON.stringify(x).replace(/</g, '\\u003c')}</script>`)).join('\n    ')
        if (!html.includes('<!--seo-->')) throw new Error('页面模板里没有 <!--seo-->：' + file)
        fs.writeFileSync(file, html.replace('<!--seo-->', () => tags))
        if (!SKIP.test(rest)) map.push(`<url><loc>${esc(u)}</loc>${f.updated ? `<lastmod>${f.updated}</lastmod>` : ''}</url>`)
      }
    }
    const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + map.sort().join('\n') + '\n</urlset>\n'
    for (const n of ['sitemap.xml', 'sitemaps.xml']) fs.writeFileSync(path.join(ctx.outDir, n), xml)
  }
})
