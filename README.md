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

### Monthly membership checkout

Configure a public hosted subscription checkout with your payment provider for INR 99 billed monthly. Set its HTTPS URL as `VITE_MEMBERSHIP_CHECKOUT_URL` in the deployment build environment or in `.env.local` for local development. Rebuild the deployment or restart the local dev server after changing the value. Use only the public checkout URL in this variable. Keep API keys and webhook signing secrets in the hosting provider’s server-side secrets store.

Open `/donate` and verify that the checkout displays the correct amount and monthly billing interval before enabling it for donors. The gateway handles checkout at this URL. Verified payment notifications, donor records, and automatic receipts require a separate server-side integration with the selected gateway.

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
Razorpay ingestion and issuance of receipts require separate integration.
The local website's Contact form saves inquiries to MySQL, where the owner
can read them and change their status.
