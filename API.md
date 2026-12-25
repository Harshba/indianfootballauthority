# Website API

The API is implemented with Next.js route handlers and MongoDB. Configure the variables in
`.env.example` in `.env.local` for development and in the deployment platform's secret settings
for production. Never commit `.env.local` or share `ADMIN_API_KEY`.

## Public endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | Check application/database readiness |
| `GET` | `/api/events` | List events, ordered by date |
| `GET` | `/api/events/:id` | Read one event |
| `POST` | `/api/contact` | Submit a contact message as JSON |
| `POST` | `/api/license` | Submit a license application as multipart form data |

Contact JSON fields: `name`, `email`, `message` are required; `phone` and `subject` are optional.
License applications require the personal details, `agreed=yes`, and these file fields: `idProof`,
`photo`, `hivReport`, `hepatitisReport`, and `hcvReport`. Files are limited to 5 MB each and 25 MB
combined. They are stored privately in MongoDB GridFS and are not served from `public/`.

## Admin endpoints

Send `Authorization: Bearer <ADMIN_API_KEY>` with every admin request. The key must only be used
from a trusted server or API client; do not put it in browser-side JavaScript.

| Method | Path | Purpose |
| --- | --- | --- |
| `POST` | `/api/events` | Create an event |
| `PUT`, `PATCH` | `/api/events/:id` | Replace or update an event |
| `DELETE` | `/api/events/:id` | Delete an event |
| `GET` | `/api/admin/contact-messages?page=1&limit=25&status=unread` | List contact messages |
| `PATCH` | `/api/admin/contact-messages/:id` | Set status to `unread`, `read`, or `resolved` |
| `DELETE` | `/api/admin/contact-messages/:id` | Delete a contact message |
| `GET` | `/api/admin/license-applications?page=1&limit=25&status=pending` | List applications |
| `PATCH` | `/api/admin/license-applications/:id` | Set status to `pending`, `reviewing`, `approved`, or `rejected` |
| `GET` | `/api/admin/license-applications/:id/documents/:field` | Download a private application document |

Pagination is capped at 100 records per request. Application document fields are `idProofFile`,
`photoFile`, `hivReportFile`, `hepatitisReportFile`, and `hcvReportFile`. Admin responses containing
personal data are marked `Cache-Control: private, no-store`.

Create/update event JSON with `title`, `description`, `eventDate` (`YYYY-MM-DD`), `endDate` (date
or `null`), `venue`, `city`, `category`, and `imageUrl` (a local `/images/...` path or `null`).

## Email notifications

The contact and license endpoints save the submission first, then send a notification through
Resend when `RESEND_API_KEY` and `RESEND_FROM_EMAIL` are configured. The sender must be verified
with Resend. `ADMIN_NOTIFICATION_EMAIL` is the recipient (defaults to the public contact email).
If email is not configured or the provider is unavailable, the submission remains saved; the API
returns a `notification` status and the server logs a warning.
