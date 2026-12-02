<p align="center"><img src="assets/logo.png" alt="Xaminat" width="120"></p>

<h1 align="center">Xaminat</h1>
<p align="center"><b>Is your website exposed? Xaminat knows!</b><br>
Check any website for the issues that lead to complaints, fines and lawsuits, with plain-English fixes.<br>
<a href="https://xaminat.com">xaminat.com</a> · <a href="https://xaminat.com/sample">Sample report</a> · <a href="https://xaminat.com/docs">Developer docs</a></p>

---

Xaminat checks a website's public pages the way a careful visitor would: on a phone, a laptop and at 400% zoom. It runs **143 automated checks across 18 areas**, judged by type of business, and explains every finding: where it is, why it matters and how to fix it.

**Australian law first, with checks for the US, UK and EU:** accessibility (WCAG 2.2 AA), privacy and cookies, consumer law and terms, email consent, security, SEO and AI visibility, speed, and more.

<p align="center"><img src="assets/what-we-check.jpg" alt="The 18 areas Xaminat checks" width="760"></p>

## Use it inside your AI assistant (MCP)

Xaminat is a remote MCP server. Connect it once, then ask your assistant *"Is my site ready to launch?"* and it will run the inspection, read the findings and work through the fixes with you.

**Server URL**

```
https://xaminat.com/mcp
```

| Assistant | How to connect |
|---|---|
| **Claude** (claude.ai, desktop, mobile) | Settings → Connectors → Add custom connector → paste the URL |
| **Claude Code** | `claude mcp add --transport http xaminat https://xaminat.com/mcp` |
| **Cursor** | [One-click install](https://xaminat.com/#ai), or add the URL under Settings → MCP |
| **VS Code** (GitHub Copilot agent mode) | [One-click install](https://xaminat.com/#ai), or add the URL as an MCP server |
| **ChatGPT** | Settings → Apps and Connectors (developer mode) → create a connector with the URL |
| **Gemini CLI** | `gemini extensions install https://github.com/Xaminat-X/Xaminat-X` |
| **Windsurf and others** | Any client that supports remote MCP servers over HTTP |

**Local (stdio) clients:** this repository also includes a small stdio bridge to the hosted server (no dependencies, Node.js 18+):

```
npx -y github:Xaminat-X/Xaminat-X
```

or run it with Docker (`docker build -t xaminat-mcp .` then `docker run -i --rm xaminat-mcp`). Set `XAMINAT_API_KEY` to use your licence key.

Free checks need no account. A licence key from a paid plan unlocks the full inspection: add it as a Bearer token (`Authorization: Bearer YOUR_KEY`).

### Tools

| Tool | What it does |
|---|---|
| `start_launch_inspection` | Starts an inspection of a public website |
| `get_launch_inspection` | Gets progress and results: launch status, counts and every finding |
| `explain_launch_check` | Explains a check: the rule behind it and how to fix it |
| `verify_site` | Verifies you own a site, which unlocks the security checks |
| `list_business_types` | Lists the 13 business types checks are judged against |
| `cancel_launch_inspection` | Cancels an inspection that is still running |
| `list_my_inspections` | Lists your recent inspections and report links (needs a licence or API key) |
| `get_my_account` | Shows your plan, whether it's active, sites used, verified sites and free reviews |
| `delete_launch_inspection` | Deletes one of your past inspections and its report link (needs the key that ran it) |

Every tool has a title and read-only or destructive hints.

## Other ways to use Xaminat

- **On the web:** a free check at [xaminat.com](https://xaminat.com), no sign-up needed
- **REST API and webhooks:** for website builders and publish flows ([docs](https://xaminat.com/docs), [OpenAPI](https://xaminat.com/openapi.json))
- **WordPress plugin:** [Xaminat Website Checker](https://wordpress.org/plugins/xaminat/) on the WordPress.org plugin directory (free)

<p align="center"><img src="assets/report.jpg" alt="A Xaminat report" width="760"></p>

## Plans

Free check A$0 · Site review A$49 once · Launch inspection A$79 once · Monitor A$29/month · Monitor Plus A$69/month · Agency A$199/month. [Compare plans](https://xaminat.com/#compare) · [How Xaminat compares](https://xaminat.com/compare)

## About

Xaminat was built in Melbourne, Australia, by founder Catherine Polizzi with Claude, an AI model made by Anthropic. [Read the story](https://xaminat.com/about).

Support: [hello@xaminat.com](mailto:hello@xaminat.com) · [Privacy](https://xaminat.com/privacy) · [Terms](https://xaminat.com/terms) · [Security](https://xaminat.com/security)

> Xaminat detects potential issues using automated checks. It isn't legal advice and doesn't certify compliance with any law.

This repository holds Xaminat's public documentation, connection details and a small stdio bridge, released under the [MIT licence](LICENSE). The Xaminat service, its scanning engine, name and logo are proprietary and not covered by that licence.
