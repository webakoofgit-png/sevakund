# Screenshot To Scene

Implement exactly the screenshot and nothing else

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://screenshot-to-scene-4036.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/2306b835-9a7f-46d8-9d09-fc20271e8bab).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

### Donations and monthly membership

Donors sign in with email and password. Existing email-only donors use “Set or reset password” once. Registration and password setup require a one-time email code via Resend (`RESEND_API_KEY` and `RECEIPT_FROM`). Regular password login works independently of mail delivery. MySQL holds donor records and history. The Node API stores salted scrypt hashes in `~/.sevakund/donor-passwords` under the server user. Keep this directory private, persistent and backed up alongside its corresponding database. Use separate server users for different deployments.

Use HTTPS with `NODE_ENV=production`. Codes expire after ten minutes or five failed attempts. Sessions expire after seven days or on sign-out. The current single-process API stores sessions and rate limits in memory, so restarting it requires a fresh login. Use a shared session store before scaling to multiple instances.

Run the Node API alongside the site. In production proxy `/sevakund-api/` over HTTPS to the API on loopback port 5181, preserving the original request body and Razorpay signature header. Deploying the frontend alone does not start this server. Initialize the existing MySQL tables with `npm run db:init`. Use separate test and live databases and accounts.

1. Configure Razorpay Standard Checkout, automatic capture and the required payment methods. Create an INR 99 plan billed every month. Set the agreed maximum number of monthly payments in `RAZORPAY_CYCLES`. The checkout displays this count. Handle cancellation requests in the Razorpay dashboard. One-time donations support whole rupees from 1 to 100000. Payment methods depend on account and bank availability.
2. Configure a signed webhook at `https://<site>/sevakund-api/payments/webhook` for payment.captured, subscription.charged, subscription.activated, subscription.pending, subscription.halted, subscription.paused, subscription.resumed, subscription.cancelled and subscription.completed. Each subscription charge needs its own payment ID. Monitor failed deliveries and retry them after service recovery. The receipt row records Resend acceptance, not inbox delivery.
3. Verify a sender domain in Resend. Configure the server variables listed in `.env.example` through Secrets. For local development use an ignored `.env.local` file and restart the API. Never prefix server secrets with VITE_. Test keys can send real emails, so use a controlled address.
4. Run `node --test database/payments.test.mjs`. Before launch use Razorpay test mode to check both checkout modes, rejection, renewals, cancellation, admin records, PDF download and the email attachment. Use the gateway dashboard to confirm a captured payment before retrying a pending checkout. Only switch to live credentials after completing these checks.
5. For GA4, set the public build variable `VITE_GA_MEASUREMENT_ID`, disable automatic browser-history page changes in enhanced measurement to avoid double counting, rebuild and check Realtime after opting in via the footer. The site tracks public page views and excludes admin routes.

### Admin Activities database

Use MySQL Community Server 8.4 and Node.js 24 or newer. Create a dedicated
Sevakund database and a user that can create and seed its Activities table.
Set `MYSQL_DATABASE_URL` in the ignored `.env.local` file using the format
`mysql://USER:PASSWORD@127.0.0.1:3306/sevakund`. URL-encode special characters
in the password. Keep the database URL server-side.

```sh
npm run db:init
npm run db:check
```

Initialization preserves existing activity rows and seeds missing activities
from the site. Each row keeps separate draft and published content.

Run `npm run dev:activities` alongside `npm run dev`. The Vite development
server forwards Activities API requests to the loopback-only Node process.
Run `database/setup-owner.ps1` locally to set the initial password for
`sevakund01@gmail.com`, then open Admin Panel → Activities. Credentials
and the password hash are stored in ignored local environment files.
Publishing updates the public Activities page on reload. This integration is
for local development. A hosted setup requires an HTTPS reverse proxy, a
secure session implementation suitable for the deployment, and a managed MySQL connection.

Open `/admin` from the footer or mobile menu and sign in. The dashboard shows the activity count from MySQL, and the Activities section supports editing, saving drafts, and publishing.


### Admin donation and contact records

Run `npm run db:init` to initialize donation and inquiry tables. A setup user
needs `CREATE` and `REFERENCES` for the foreign keys. Donation tabs read
stored gateway records and provide filters, pagination, and CSV export.
Successful payments register donors by email. Receipts are generated from verified gateway data.
The local website's Contact form saves inquiries to MySQL, where the owner
can read them and change their status.
