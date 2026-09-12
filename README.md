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

## Compatibility

Tested against n8n's declarative routing node API (`n8nNodesApiVersion: 1`).

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/community-nodes/)
- [Global Database MCP server](https://github.com/global-database/mcp-server)

## License

MIT
