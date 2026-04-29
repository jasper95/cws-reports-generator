# CWS Barangay Reports

This project is a Next.js dashboard for generating Community Water System (CWS) reports from a MySQL database. It lets users view monthly or annual report data by barangay, visualize results in charts, and export report output to Excel.

## What This Project Does

The application reads operational data from a CWS database and generates summary reports for:

- Collection by barangay
- Collectibles by barangay
- Expenses by category
- Water consumption by barangay
- Active consumers by barangay
- Inactive consumers by barangay
- Total consumers by barangay

Users can choose a month or year, generate a report, inspect the charted results in the UI, and download the data as an `.xlsx` file.

## Stack

- Next.js 15
- React 19
- TypeScript
- Drizzle ORM
- MySQL via `mysql2`
- Tailwind CSS
- Recharts
- `xlsx` and `file-saver` for Excel export

## Prerequisites

Before running or deploying this project, make sure you have:

- Node.js 20 or newer
- `pnpm` installed globally
- Access to the existing MySQL database server on the local network
- A MySQL user account for this app
- A `DATABASE_URL` connection string

Recommended:

- A read-only MySQL user for safety
- A fixed LAN IP or stable hostname for the database server
- A fixed LAN IP or reserved DHCP lease for the Windows machine hosting the app

## System Requirements

### Application Server

Minimum requirements for the Windows machine running this app:

- Windows 10 or Windows 11
- 1 to 2 CPU cores
- 2 GB RAM
- 1 to 2 GB free disk space for the app, dependencies, and build output
- Reliable LAN access to the MySQL server

Recommended for smoother operation:

- 2 to 4 CPU cores
- 4 to 8 GB RAM
- SSD storage

### Database Server Access

The app server must be able to:

- Reach the MySQL host over the network
- Connect to the MySQL port, usually `3306`
- Authenticate using the configured database credentials

### Network Requirements

- The Windows machine hosting the app should allow inbound TCP traffic on the app port, usually `3000`
- Client devices must be on the same network, or have routed access to the Windows machine
- Firewalls on both the app server and database server must allow the required traffic

## Database

The project is configured for a MySQL-backed CWS schema. The schema definitions live in:

- `lib/schema.ts` for Drizzle models
- `lib/schema.sql` for the SQL schema reference

The database connection is read from `DATABASE_URL`.

Example format:

```env
DATABASE_URL=mysql://username:password@localhost:3306/new_cws_db
```

## Getting Started

1. Install dependencies:

```bash
pnpm install
```

2. Create a local environment file and set your database connection:

```bash
DATABASE_URL=mysql://username:password@localhost:3306/new_cws_db
```

3. Start the development server:

```bash
pnpm dev
```

4. Open the app at `http://localhost:3000`.

## Local Network Deployment

If your MySQL database is hosted on another server in the same local network, you can deploy this app on a separate machine that has network access to that database server.

1. Copy this project to the machine that will run the app.

2. Install dependencies:

```bash
pnpm install
```

3. Create an environment file for production and point it to the database host on your local network:

```env
DATABASE_URL=mysql://username:password@192.168.1.50:3306/new_cws_db
```

Replace `192.168.1.50` with the actual LAN IP or hostname of the database server.

4. Build the app:

```bash
pnpm build
```

5. Start the app so other devices on the network can reach it:

```bash
pnpm start:lan
```

6. Open the app from another device on the same network:

```text
http://YOUR_APP_SERVER_IP:3000
```

Example:

```text
http://192.168.1.25:3000
```

### Local Deployment Notes

- The machine running this app must be allowed to connect to the MySQL server over the database port, usually `3306`.
- The MySQL server should grant read access for the application user from the app server's IP address.
- For safety, use a database user with read-only permissions if possible.
- Make sure the app server firewall allows inbound traffic on the port you use for Next.js, such as `3000`.
- For always-on internal use, run the app behind a process manager or service such as `pm2`, `systemd`, or Docker.

## Windows Startup Deployment

If this app will run on a Windows machine and should start automatically after reboot, the simplest reliable setup is:

1. Install Node.js and `pnpm` on the Windows machine.
2. Copy the project to a stable folder such as:

```text
C:\apps\cws-barangay-reports
```

3. Create the environment file:

```text
C:\apps\cws-barangay-reports\.env.local
```

Example contents:

```env
DATABASE_URL=mysql://readonly_user:password@192.168.1.50:3306/new_cws_db
```

4. Open a terminal in the project folder and install dependencies:

```powershell
pnpm install
```

5. Build the production app:

```powershell
pnpm build
```

6. Confirm it works locally:

```powershell
pnpm start:lan
```

7. Make it start automatically on boot using Windows Task Scheduler.

### Task Scheduler Setup

Create a scheduled task with these settings:

- Trigger: `At startup`
- Run whether user is logged on or not
- Start in:

```text
C:\apps\cws-barangay-reports
```

- Program/script:

```text
C:\Windows\System32\cmd.exe
```

- Add arguments:

```text
/c pnpm start:lan
```

This makes Windows start the production server automatically after reboot.

### Recommended Task Scheduler Flow

- Use one separate task for `pnpm build` only when you deploy a new version.
- Use the startup task only for running the already-built app.
- After updating code, run:

```powershell
pnpm install
pnpm build
```

- Then restart the scheduled task or reboot the machine.

### Windows Notes

- Open Windows Firewall for TCP port `3000` if other devices on the local network need access.
- Keep the app folder path fixed so the scheduled task does not break.
- Use a dedicated read-only MySQL user for this app if possible.
- If `pnpm` is not available to Task Scheduler, replace the command with `cmd /c npx pnpm start:lan` or point directly to the `pnpm.cmd` path.
- If you want the app to restart automatically after a crash, a Windows service tool such as `nssm` is even stronger than Task Scheduler.

## Usage

1. Select a report type.
2. Choose whether the report is monthly or annual.
3. Pick the target month and year when applicable.
4. Click the generate action in the UI.
5. Review the chart and table output.
6. Export the current result set to Excel if needed.

## Available Scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm start:lan
pnpm lint
```

## Database Guardrails

This project is intended to read from an existing MySQL database, not manage schema changes by default.

- The app should connect to an existing database using `DATABASE_URL` and run read-only reporting queries.
- If schema work is ever needed in the future, it should be done deliberately in a separate maintenance workflow, not as part of normal app usage.

## Notes

- The app currently uses direct report queries in `lib/report-queries.ts`.
- The repository name still references its earlier template origin, but the current implementation is a CWS reporting dashboard.
- Some in-app copy may still need cleanup if you want the UI branding to fully match the new purpose.
