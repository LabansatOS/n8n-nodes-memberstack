# n8n-nodes-memberstack

This is an n8n community node. It lets you use [Memberstack](https://www.memberstack.com/) in your n8n workflows via the [Admin REST API](https://developers.memberstack.com/admin-rest-api).

Memberstack is a membership and authentication platform for websites. This node uses your **secret key** for server-side admin operations on members and free plans.

[n8n](https://n8n.io/) is a [fair-code licensed](https://docs.n8n.io/reference/license/) workflow automation platform.

[Installation](#installation)  
[Operations](#operations)  
[Credentials](#credentials)  
[Compatibility](#compatibility)  
[Usage](#usage)  
[Resources](#resources)  
[Version history](#version-history)  
[License](#license)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation.

Package name: `n8n-nodes-memberstack`

### Local development

```bash
npm install
npm run build
npm run dev
```

`npm run dev` starts a local n8n instance with this node loaded and hot reload enabled.

## Operations

### Member

| Operation | Description |
| --- | --- |
| **Add Plan** | Add a free plan (`pln_…`) to a member |
| **Create** | Create a member (email required; password optional for passwordless apps) |
| **Delete** | Permanently delete a member (optional Stripe cleanup flags) |
| **Get** | Retrieve a member by ID (`mem_…`) or email |
| **Get Many** | List members with limit, cursor pagination, and Return All |
| **Remove Plan** | Remove a free plan from a member |
| **Update** | Partially update a member |

Paid plans cannot be added or removed through the Admin API; use Memberstack’s Stripe checkout / Customer Portal flows for those.

## Credentials

Create a **Memberstack API** credential with your secret key from the Memberstack dashboard under **Dev Tools → Keys & IDs**.

| Key type | Prefix | Use |
| --- | --- | --- |
| Test | `sk_sb_…` | Development / testing (limited test members) |
| Live | `sk_…` | Production |

The key is sent as the `X-API-KEY` header. Never expose secret keys in client-side code or public repositories.

Credential test request: `GET https://admin.memberstack.com/members`

## Compatibility

- Built with `@n8n/node-cli` and `n8n-workflow` peer dependency
- Requires a current n8n release that supports community nodes (n8nNodesApiVersion `1`)
- Developed and linted against recent n8n node tooling (Node.js 22+ recommended for local builds)

## Usage

1. Install the community node (or run `npm run dev` locally).
2. Add a **Memberstack** node to a workflow.
3. Select or create a **Memberstack API** credential with your secret key.
4. Choose a **Member** operation and fill in the required fields.

### Tips

- **Get** accepts either a member ID or email. Missing members return `data: null` (HTTP 200), not a 404.
- **Get Many** with **Return All** pages through Memberstack’s cursor (`after` / `endCursor`).
- **Simplify** (Get / Get Many) returns a shorter member shape; turn it off for the full payload. Opt-in fields like `teams` or `json` are kept when the API returned them.
- **Create** without a password omits the password field (for passwordless apps).
- **Add Plan** / **Remove Plan** only work with free plan IDs starting with `pln_`.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- [Memberstack Admin REST API](https://developers.memberstack.com/admin-rest-api)
- [Member Actions](https://developers.memberstack.com/admin-rest-api/member-actions)
- [Quick Start (auth & base URL)](https://developers.memberstack.com/admin-rest-api/quick-start)

## Version history

| Version | Notes |
| --- | --- |
| `0.1.0` | Initial release: Member CRUD, Get Many with cursor pagination, Add/Remove free plan |

## License

[MIT](LICENSE.md)
