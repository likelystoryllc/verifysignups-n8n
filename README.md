# n8n-nodes-verifysignups

[VerifySignups](https://verifysignups.com) community node for [n8n](https://n8n.io). Verify email addresses in your workflows — detect disposable, invalid, and undeliverable emails before they reach your CRM, mailing list, or database.

## Installation

In your n8n instance go to **Settings → Community Nodes → Install** and enter:

```
n8n-nodes-verifysignups
```

## Setup

1. Get your API key at [verifysignups.com/dashboard](https://verifysignups.com/dashboard)
2. In n8n, add a **VerifySignups** node to your workflow
3. Create a new credential and paste your API key

## Node: Verify Email

Takes an email address and returns:

| Field | Type | Description |
|---|---|---|
| `email` | string | The email that was checked |
| `is_valid_format` | boolean | Passes basic format validation |
| `deliverable` | boolean | Mailbox exists and can receive mail |
| `is_disposable` | boolean | Throwaway/temporary address |
| `is_role_based` | boolean | Role address (e.g. support@, info@) |
| `score` | number | Quality score 0–100 |
| `reason` | string | Human-readable explanation |

## Example Workflow

1. **Webhook** — receives a form submission with an email field
2. **VerifySignups** — verifies the email
3. **If** — checks `is_disposable = false` and `deliverable = true`
4. **HubSpot / Mailchimp / Google Sheets** — only adds clean emails

## License

MIT
