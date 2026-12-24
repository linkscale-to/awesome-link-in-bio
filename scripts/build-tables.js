// Rebuilds the comparison tables of README.md from data/*.json.
// Run: npm run readme
import { readFileSync, writeFileSync } from 'node:fs'
const root = new URL('../', import.meta.url)
const read = (p) => readFileSync(new URL(p, root), 'utf8')
const tools = JSON.parse(read('data/tools.json'))
const crawlers = JSON.parse(read('data/crawlers.json'))
const sign = { USD: '$', EUR: '€', GBP: '£' }
const ns = 'not stated'
const row = (c) => `| ${c.join(' | ')} |`
const table = (head, rows) => [row(head), row(head.map(() => '---')), ...rows.map(row)].join('\n')
const price = (t) => (t.entryPrice == null ? 'not published' : `${sign[t.currency]}${t.entryPrice}/mo (${t.entryPlan})`)

const blocks = {
  tools: (cat) =>
    table(
      ['Tool', 'What it is', 'Free plan', 'First paid plan', 'Own domain from', 'API', 'MCP server'],
      tools.filter((t) => t.category === cat).map((t) => [`[${t.name}](${t.url})`, t.description, t.freePlan ? 'yes' : 'no, 14 day trial', price(t), t.customDomainFrom ?? ns, t.api ?? ns, t.mcp ?? ns]),
    ),
  escape: () =>
    table(
      ['Tool', 'Apps it names', 'Bot filtering', 'Ad pixels'],
      tools.filter((t) => t.outsideInAppBrowser).map((t) => [t.name, t.outsideInAppBrowser.join(', '), t.botFiltering ? 'yes' : ns, t.adPixels?.join(', ') ?? ns]),
    ),
  crawlers: () =>
    table(['User agent token', 'Operator', 'What it does', 'Docs'], crawlers.map((c) => [`\`${c.token}\``, c.operator, c.purpose, c.docs ? `[official](${c.docs})` : ns])),
}
let md = read('README.md')
md = md.replace(/<!-- table:(\w+):?([\w-]*) -->[\s\S]*?<!-- \/table -->/g, (_, name, arg) => `<!-- table:${name}${arg ? ':' + arg : ''} -->\n${blocks[name](arg)}\n<!-- /table -->`)
writeFileSync(new URL('README.md', root), md)
