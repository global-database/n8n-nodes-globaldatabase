# n8n-nodes-globaldatabase

n8n community node for [Global Database](https://globaldatabase.com/): company profiles,
financials, ownership, and KYB/compliance lookups from official government registries across
400+ countries and territories.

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

**Enrich new CRM leads with company data**

1. Trigger: your CRM's "new contact" or "new deal" event (for example HubSpot or Pipedrive).
2. **Global Database → Find Company by Website**, with the lead's email domain or website.
3. Write the returned company fields (industry, size, country, registration number) back to the CRM record.

**Supplier KYB check before onboarding**

1. Trigger: a form submission or a new row in a Google Sheet with the supplier's name and country.
2. **Global Database → KYB / Registry Search**, with the company name and country code.
3. **IF** no active registry match is found, send the supplier to manual review (Slack or email); otherwise continue onboarding.

**Annual financials snapshot**

1. Trigger: a schedule (for example monthly).
2. **Global Database → Find Company (By Name or Identifier)** for each company in a watch list.
3. **Global Database → Get Company Financials**, then store the latest figures in a sheet or database.

**Ready-made workflow**

[`examples/company-lookups-and-ai-agent.json`](examples/company-lookups-and-ai-agent.json) runs the four operations for one company and adds an AI Agent that uses Global Database as a tool. In n8n: **Workflows → Import from File**, then select your Global Database credential in each Global Database node and add a chat model credential.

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
