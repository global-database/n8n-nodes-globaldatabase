# n8n-nodes-globaldatabase

n8n community node for [Global Database](https://globaldatabase.com/): find companies by
website, name or registration number, get their filed financials, and search official
government registries for KYB checks across 400+ countries and territories.

This node wraps `https://api.globaldatabase.com/v2`. Global Database also runs a remote MCP
server (`https://mcp.globaldatabase.com/mcp`) that any n8n user can already connect to today
via n8n's built-in **MCP Client Tool** node — this package is the separate, discoverable
integration path (n8n's Community Nodes directory), not a replacement for that.

## Installation

Follow the [n8n community nodes installation guide](https://docs.n8n.io/integrations/community-nodes/installation/).
In short: **Settings → Community Nodes → Install**, then enter `n8n-nodes-globaldatabase`.

## Credentials

You need a Global Database API key. Find or generate one in your Global Database account
portal. In n8n, create a **Global Database API** credential and paste the key in.

## Operations

| Operation | What it does |
|---|---|
| Find Company by Website | Look up a company by website or domain |
| Find Company (By Name or Identifier) | Resolve a company from any combination of name, registration number, VAT number, ticker, website, email, or LinkedIn |
| Get Company Financials | Filed financial statements for a company, by year or full history |
| KYB / Registry Search | Search official government registries for a company — KYB and compliance checks |

## Example workflows

Ready-to-import workflows in [`examples/`](examples/). In n8n: **Workflows → Import from File**, then select your Global Database credential in each Global Database node. Each workflow has an overview note with setup steps and limitations. They store their data in n8n **Data tables**, so they need no account other than Global Database (plus a chat model credential where noted). The KYB, lead, watchlist and lookups workflows were tested on n8n 3.5.6 with this package at 0.1.1.

| Workflow | Problem it solves | |
|---|---|---|
| [Screen suppliers for KYB risk](examples/supplier-kyb-screening.json) | Procurement and compliance: checks each new supplier against the official registry and its latest filed accounts, and writes back a `Low` / `Review` / `High` risk level with the reasons (liquidation, young company, stale accounts, losses, negative net worth). Unmatched suppliers are flagged, not dropped. | [image](examples/images/supplier-kyb-screening.png) |
| [Qualify inbound B2B leads](examples/lead-qualification.json) | Sales: a hosted form collects demo requests; the company is found from the website or work email, sized by employees and filed turnover, and stored as `Qualified`, `Nurture` or `Manual review`. Personal email addresses are handled. | [image](examples/images/lead-qualification.png) |
| [Weekly watchlist of registry and financial changes](examples/watchlist-change-monitor.json) | Credit control and account management: re-checks customers and suppliers every week and logs status changes, newly filed accounts and large revenue drops. | [image](examples/images/watchlist-change-monitor.png) |
| [Research companies and save briefs](examples/company-research-briefs.json) | Sales, account management, procurement and credit: a form takes a website, or a name and country; the workflow pulls up to three years of filed accounts and the official registry record, computes growth and margins, and has OpenAI write a short sourced brief that is saved to a Data table. A chat agent with Global Database tools answers follow-up questions (needs an OpenAI credential). Published as an [n8n template](https://n8n.io/workflows/24783). | |
| [Company lookups and AI agent](examples/company-lookups-and-ai-agent.json) | Getting started: runs the four operations for one company and adds an AI Agent that uses Global Database as a tool (needs a chat model credential). | |

## Compatibility

Declarative routing node (`n8nNodesApiVersion: 1`), built in `strict` mode and checked with
`n8n-node lint`.

## Development

```bash
npm install
npm run lint    # n8n-node lint (n8n's community-node ESLint rules)
npm run build
```

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [Global Database MCP server](https://github.com/global-database/mcp-server)

## License

MIT
