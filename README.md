
# Cynbit Website – Full Stack Development

A modern, responsive, full-stack website developed as part of the **Cynbit Full Stack Developer Intern Technical Assessment**.

The project focuses on improving the user experience, visual design, navigation, and functionality of Cynbit's website while integrating backend services for handling user inquiries and applications.

## Live Demo

🔗 **Live Website:** https://cynbit-delta.vercel.app 

## Tech Stack

### Frontend
- Next.js 16 (App Router)
- React
- TypeScript
- CSS3
- Responsive UI and custom animations

### Backend
- Next.js API Routes
- Node.js
- Prisma ORM
- PostgreSQL (Neon)

### Deployment & Tools
- Vercel
- Git & GitHub
- Prisma Studio

## Features

- Modern and responsive multi-page website.
- Dedicated pages for Home, About, Services, Products, Work, Careers, and Contact.
- Reusable and modular React components.
- Interactive navigation and animated UI elements.
- Filterable case study and project listings.
- Dynamic job listings with application modals.
- Contact inquiry form with backend integration.
- Product demo request form.
- Job application form.
- Server-side form validation.
- Persistent data storage using PostgreSQL.

## Backend API Routes

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/contact` | Submit contact inquiries |
| POST | `/api/product-demo` | Submit product demo requests |
| POST | `/api/job-application` | Submit job applications |

## Database

The application uses **Neon PostgreSQL** with Prisma ORM.

Database models:
- `ContactInquiry`
- `ProductDemoRequest`
- `JobApplication`

Each model includes timestamps and status fields for managing submissions.

## Project Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd YOUR_PROJECT_FOLDER
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL="your_neon_pooled_connection_string"
DIRECT_URL="your_neon_direct_connection_string"
```

Replace these values with your own Neon PostgreSQL connection strings.

**Never commit your `.env` file or expose database credentials.**

### 4. Generate Prisma Client

```bash
npx prisma generate
```

### 5. Apply database migrations

```bash
npx prisma migrate deploy
```

### 6. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm run start
```

## Deployment

The application is deployed using Vercel.

To deploy your own version:
1. Push the repository to GitHub.
2. Import the repository into Vercel.
3. Configure `DATABASE_URL` and `DIRECT_URL` in Vercel Environment Variables.
4. Deploy the application.

## Author

**Tejas Juniwal**

- GitHub: [@TejasJuniwal13](https://github.com/TejasJuniwal13)
- LinkedIn: [Tejas Juniwal](https://linkedin.com/in/tejas-juniwal-285906312/)

---

Built as part of the Cynbit Full Stack Developer Intern Assessment.
