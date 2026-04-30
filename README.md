# Alumni Influencers Platform

Built for **6COSC022W Advanced Server-Side Web Programming** (University of Westminster / IIT).

This is a full-stack platform where university alumni build professional profiles and compete through blind bidding to become the daily featured "Alumni of the Day", displayed via an AR application on campus.

## What it does

**CW1 — Alumni Platform**
- Register with a @westminster.ac.uk email, verify via token, login with JWT
- Build a complete profile: degrees, certifications, licences, professional courses, employment history, profile image
- Blind bidding system — bid for tomorrow's featured slot. You can see if you're winning or not, but never see other people's amounts. Bidding closes at 6 PM, winner picked at midnight by cron job
- Monthly limit of 3 wins (4th if you attended a university event)
- API key management for external clients (AR app, analytics dashboard)
- 45 REST API endpoints with Swagger docs

**CW2 — University Analytics Dashboard**
- 8 interactive charts (bar, doughnut, pie, radar, line, horizontal bar) powered by Chart.js
- Filter charts by programme and graduation year
- Alumni directory filtered by programme, graduation date, industry sector
- API key scoping — each key has permissions (read:alumni, read:analytics, read:alumni_of_day). An AR app key can't access analytics endpoints and vice versa
- CSV and JSON export (alumni data, skills gap, employment, full report)
- Role-based access: alumni see profile + bidding, developers see API keys + docs
- 54 total API endpoints


Create a `.env` file from the example:

```bash
cp .env.example .env
```

Edit `.env` with your MySQL credentials:

```
DB_HOST=localhost
DB_PORT=3306
DB_NAME=alumni_influencers
DB_USER=root
DB_PASSWORD=
DB_DIALECT=mysql

JWT_SECRET=your_secret_here
SESSION_SECRET=your_session_secret

PORT=3000
NODE_ENV=development
```

Create the database and seed it:

```bash
mysql -u root -e "CREATE DATABASE IF NOT EXISTS alumni_influencers"
npm run seed
```

Start the server:

```bash
npm run dev
```

Visit http://localhost:3000

## Test accounts

| Role | Email | Password |
|------|-------|----------|
| Alumni | john.doe@westminster.ac.uk | Test@1234 |
| Alumni | jane.smith@westminster.ac.uk | Test@1234 |
| Alumni | alice.kumar@westminster.ac.uk | Test@1234 |
| Alumni | bob.patel@westminster.ac.uk | Test@1234 |
| Alumni | charlie.wang@westminster.ac.uk | Test@1234 |
| Alumni | diana.silva@westminster.ac.uk | Test@1234 |
| Developer | dev@westminster.ac.uk | Test@1234 |

## API documentation

Swagger UI is at http://localhost:3000/api-docs once the server is running.

To test API key scoping, generate keys from the Developer dashboard. Three seeded keys are also available:
- **ar_app** key — can only access `/api/v1/alumni-of-the-day`
- **analytics_dashboard** key — can access `/api/v1/analytics/*` endpoints
- **full_access** key — can access everything

## Project structure

```
├── config/           app.js, database.js, permissions.js, swagger.js
├── controllers/      12 controllers (API + web)
├── database/         schema.sql, seed.js, migrate.js
├── middlewares/       auth.js, apiAuth.js, validation.js, upload.js
├── models/           10 Sequelize models
├── public/css/       style.css, analytics.css
├── repositories/     5 repository files (database queries)
├── routes/           6 route files (54 endpoints)
├── services/         7 service files (business logic)
├── utils/            cron.js
├── views/            ~30 EJS templates
│   ├── analytics/    dashboard, skills-gap, employment, alumni-directory, export
│   ├── auth/         login, register, forgot-password, reset-password, resend-verification
│   ├── bidding/      dashboard, history, monthly-status
│   ├── developer/    dashboard, key-stats
│   ├── layouts/      main.ejs
│   └── profile/      dashboard, edit, degrees, certs, licences, courses, employments + forms
└── app.js
```

## Notes

- Email verification and password reset links print to the terminal
- Rate limit is set to 100 requests per 15 minutes — if you hit it during testing, restart the server
- The cron job runs at midnight to select the daily winner and on the 1st of each month to reset appearance counts

## Author

K Navindu Janith Fernando
