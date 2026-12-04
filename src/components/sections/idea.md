# Field Notes

### A thoughtful blog application built with Next.js

Field Notes is a modern, full-stack blog application designed to publish, explore, and manage thoughtful articles about design, work, creativity, and everyday ideas.

The project demonstrates how to build a complete blog platform using the Next.js App Router, React Server Components, TypeScript, server-side data access, and modern web application architecture.

Field Notes provides a public reading experience alongside a separate editorial workspace for creating and publishing articles. It also demonstrates internationalized routing, SEO-friendly pages, caching strategies, loading states, and production-oriented application structure.

---

## Project Overview

**Project Name:** Field Notes  
**Project Type:** Full-Stack Blog Application  
**Framework:** Next.js 16.x  
**Frontend:** React 19.x  
**Language:** TypeScript  
**Routing:** Next.js App Router  
**Runtime:** Node.js 26.x  
**Architecture:** Server Components, Client Components, and Data Access Layer

## Project Description

Field Notes is a digital publishing platform that makes reading and managing articles simple and organized.

Visitors can explore the homepage, browse published articles, open individual article pages, and discover content through an interactive search experience.

The application also includes an Editorial Studio where authorized editors can create and publish new articles through a validated publishing workflow.

The project focuses on clean application architecture, reusable components, server-side rendering, optimized performance, search engine visibility, and maintainable code.

## Main Features

### 1. Homepage
- Displays recently published articles.
- Introduces the Field Notes journal.
- Provides navigation to the blog and other pages.
- Highlights selected articles through reusable article cards.

### 2. Blog Listing
- Displays all published articles.
- Uses reusable article cards.
- Provides an organized article browsing experience.
- Includes an interactive search control.

### 3. Article Details
- Individual article pages using dynamic routes.
- Displays article title, summary, author, publication date, and content.
- Supports direct article URLs.
- Includes not-found handling for unavailable articles.

### 4. Editorial Studio
- Separate editorial workspace.
- Provides an article management entry point.
- Includes a form for creating new articles.
- Validates submitted article information on the server.
- Saves new articles and updates relevant cached content.

### 5. Interactive Article Preview
- Uses Next.js Parallel Routes and Intercepting Routes.
- Supports contextual article previews in a modal.
- Preserves the full article route for direct navigation.

### 6. API and Server Operations
- Read-only posts API through Route Handlers.
- Server Actions for article creation.
- Server-side validation.
- Data Access Layer for controlled data access.
- Activity updates using a server event-streaming approach.

### 7. Performance and User Experience
- Server Components for server-rendered content.
- Client Components for browser interactions.
- Loading and error experiences.
- Suspense and streaming.
- Explicit caching and cache invalidation.
- Optimized images and fonts.

### 8. SEO and Internationalization
- Page metadata and canonical URLs.
- Sitemap and robots configuration.
- English and Hindi locale-aware routes.
- Locale routing through `proxy.ts`.
- Optimized public article pages.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Full-stack application framework |
| React 19 | Component-based UI |
| TypeScript | Type safety |
| Node.js | Server runtime |
| App Router | File-system routing |
| Server Components | Server-rendered content |
| Client Components | Interactive UI |
| Server Actions | Validated data mutations |
| Route Handlers | API endpoints |
| CSS | Application styling |
| JSON repository | Local teaching data storage |

---

## Application Routes

| Route | Description |
|---|---|
| `/en` | Homepage |
| `/en/about` | About Field Notes |
| `/en/blog` | Blog listing |
| `/en/blog/[slug]` | Individual article |
| `/en/studio` | Editorial Studio |
| `/en/studio/posts/new` | Create a new article |
| `/api/posts` | Posts API |
| `/api/activity` | Activity stream |
| `/api/cache-webhook` | Cache invalidation webhook |

Hindi locale routes are also supported through the locale-aware routing architecture.

---

## Project Structure

```text
field-notes-blog/
├── data/
│   └── posts.json
│
├── public/
│   └── images/
│       └── blog-cover.svg
│
├── src/
│   ├── app/
│   │   ├── [lang]/
│   │   │   ├── @modal/
│   │   │   ├── (site)/
│   │   │   │   ├── about/
│   │   │   │   ├── blog/
│   │   │   │   ├── page.tsx
│   │   │   │   ├── layout.tsx
│   │   │   │   └── template.tsx
│   │   │   │
│   │   │   ├── (studio)/
│   │   │   │   └── studio/
│   │   │   │       └── posts/
│   │   │   │
│   │   │   └── layout.tsx
│   │   │
│   │   ├── api/
│   │   │   ├── activity/
│   │   │   ├── cache-webhook/
│   │   │   └── posts/
│   │   │
│   │   ├── globals.css
│   │   ├── robots.ts
│   │   └── sitemap.ts
│   │
│   ├── components/
│   │   ├── activity-feed.tsx
│   │   ├── new-post-form.tsx
│   │   ├── post-card.tsx
│   │   ├── post-modal.tsx
│   │   └── post-search.tsx
│   │
│   ├── lib/
│   │   ├── dal.ts
│   │   ├── i18n.ts
│   │   ├── posts-repository.ts
│   │   ├── posts.ts
│   │   ├── session.ts
│   │   └── types.ts
│   │
│   └── proxy.ts
│
├── .env.example
├── .env.local
├── next.config.ts
├── package.json
└── tsconfig.json
```

---

## Getting Started

### Prerequisites

- Node.js compatible with the project's Node.js 26.x baseline.
- npm.
- Basic knowledge of JavaScript, React, and TypeScript.

### Installation

Create the project:

```bash
npx create-next-app@16 field-notes-blog --typescript --eslint --app --src-dir --import-alias "@/*"
```

Move into the project directory:

```bash
cd field-notes-blog
```

Install dependencies if needed:

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Open your browser:

```text
http://localhost:3000
```

The application uses the English locale at:

```text
http://localhost:3000/en
```

---

## Environment Configuration

Create a `.env.local` file for local development:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
DEMO_EDITOR=true
```

`DEMO_EDITOR=true` is intended only for the local teaching environment. Replace the development session adapter with verified authentication before production deployment. Never enable the demo editor bypass in production.

---

## Data and Architecture

The teaching implementation uses a JSON-file repository for local article storage.

The repository is isolated behind a data access layer so that a persistent database adapter can replace it without requiring major changes to the application pages, layouts, Server Actions, or Route Handlers.

**Production consideration:** JSON-file storage is not suitable for concurrent production writes or serverless environments with ephemeral or read-only filesystems. A persistent database and production authentication system are required before deploying a real publishing service.

---

## Development Goals

Field Notes demonstrates the following development concepts:

- Modern Next.js App Router architecture.
- Static and dynamic routing.
- Nested layouts and route groups.
- Server and Client Component boundaries.
- Server-side data fetching.
- Server Actions and Route Handlers.
- Data Access Layer architecture.
- Parallel Routes and Intercepting Routes.
- Suspense, streaming, and error handling.
- Next.js caching and invalidation.
- SEO and metadata management.
- Internationalization.
- Secure server-side data access.
- Production deployment planning.

---

## Future Production Improvements

- Integrate a persistent database.
- Replace the demo session adapter with production authentication.
- Add complete editorial authorization and role management.
- Introduce image uploads and media management.
- Add article editing and deletion workflows.
- Add pagination and advanced search.
- Add automated testing and monitoring.
- Configure production deployment and persistent cache infrastructure.

---

## Project Vision

Field Notes aims to be more than a basic blog. It is a structured digital publishing platform built around thoughtful content, a clean reading experience, and a maintainable editorial workflow.

The project combines modern frontend development with full-stack Next.js capabilities to demonstrate how a real-world content platform can be organized, developed, and prepared for production.

**Field Notes — Ideas, stories, and practical notes worth keeping.**