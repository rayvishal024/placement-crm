# Placement CRM

A full-stack Placement CRM built with Next.js 15, TypeScript, Prisma, and PostgreSQL.

This application helps students manage placement preparation by tracking companies, job applications, interview rounds, and placement progress through a centralized dashboard.

---

# Features

## Dashboard

* Total Companies
* Total Applications
* Total Interviews
* Total Offers
* Recent Applications
* Upcoming Interviews

## Companies Module

* Add Company
* View Companies
* Update Company
* Delete Company

## Applications Module

* Add Application
* View Applications
* Update Application Status
* Delete Application
* Company Relation Support

## Interviews Module

* Add Interview
* View Interviews
* Update Interview Details
* Delete Interview
* Track Interview Results

## Additional Features

* Responsive Layout
* Sidebar Navigation
* Modern UI using shadcn/ui
* Server Actions
* REST API Routes
* Prisma ORM
* PostgreSQL Database

---

# Tech Stack

## Frontend

* Next.js 15 (App Router)
* TypeScript
* Tailwind CSS
* shadcn/ui

## Backend

* Next.js Route Handlers
* Next.js Server Actions

## Database

* PostgreSQL (Neon)

## ORM

* Prisma

## Deployment

* Vercel
* Neon PostgreSQL

---

# Rendering Strategies

## Dashboard

Route:

/dashboard

Rendering:

SSR (Server Side Rendering)

Reason:

Dashboard data changes frequently and should always display fresh information.

---

## Companies

Route:

/companies

Rendering:

ISR (Incremental Static Regeneration)

```ts
export const revalidate = 60;
```

Reason:

Company listings do not change frequently.

---

## About

Route:

/about

Rendering:

SSG (Static Site Generation)

---

## Placement Guide

Route:

/placement-guide

Rendering:

SSG (Static Site Generation)

---

# Project Structure

```bash
app
├── dashboard
├── companies
├── applications
├── interviews
├── about
├── placement-guide
├── api
│   ├── companies
│   ├── applications
│   └── interviews

actions
├── company-actions.ts
├── application-actions.ts
└── interview-actions.ts

components
├── layout
├── dashboard
├── companies
├── applications
├── interviews
└── ui

lib
└── prisma.ts

prisma
├── schema.prisma
└── seed.ts

types
```

---

# Database Schema

## Company

```text
id
name
role
location
package
deadline
createdAt
updatedAt
```

## Application

```text
id
companyId
status
appliedDate
notes
createdAt
updatedAt
```

### Status Enum

```text
APPLIED
OA_CLEARED
INTERVIEW_SCHEDULED
REJECTED
SELECTED
```

## Interview

```text
id
companyId
round
date
result
notes
createdAt
updatedAt
```

---

# API Routes

## Companies

```http
GET    /api/companies
POST   /api/companies
PUT    /api/companies
DELETE /api/companies
```

## Applications

```http
GET    /api/applications
POST   /api/applications
PATCH  /api/applications
DELETE /api/applications
```

## Interviews

```http
GET    /api/interviews
POST   /api/interviews
PUT    /api/interviews
DELETE /api/interviews
```

---

# API Response Format

## Success Response

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {}
}
```

## Error Response

```json
{
  "success": false,
  "message": "Something went wrong",
  "error": {}
}
```

---

# Server Actions

## Company Actions

```text
createCompany()
updateCompany()
deleteCompany()
```

## Application Actions

```text
createApplication()
updateApplication()
deleteApplication()
```

## Interview Actions

```text
createInterview()
updateInterview()
deleteInterview()
```

---

# Environment Variables

Create a `.env` file:

```env
DATABASE_URL="your_postgresql_connection_string"
```

Example:

```env
DATABASE_URL="postgresql://username:password@host/database?sslmode=require"
```

---

# Installation

Clone the repository:

```bash
git clone <repository-url>
```

Install dependencies:

```bash
pnpm install
```

Generate Prisma Client:

```bash
pnpm prisma generate
```

Push schema to database:

```bash
pnpm prisma db push
```

Run development server:

```bash
pnpm dev
```

---

# Prisma Commands

Generate Client:

```bash
pnpm prisma generate
```

Push Schema:

```bash
pnpm prisma db push
```

Open Studio:

```bash
pnpm prisma studio
```

Create Migration:

```bash
pnpm prisma migrate dev
```

Seed Database:

```bash
pnpm prisma db seed
```

---

# Deployment

## Deploy Database

1. Create a Neon PostgreSQL project.
2. Copy the connection string.
3. Add it to Vercel Environment Variables.

## Deploy Application

1. Push code to GitHub.
2. Import repository into Vercel.
3. Configure environment variables.
4. Deploy.

---

# Learning Outcomes

This project demonstrates:

* Next.js 15 App Router
* File Based Routing
* Layouts
* Server Components
* SSR
* SSG
* ISR
* Route Handlers
* Server Actions
* Prisma ORM
* PostgreSQL Integration
* CRUD Operations
* Database Relationships
* Reusable Components
* TypeScript
* Modern Full Stack Development

---

# Author

Vishal Ray

