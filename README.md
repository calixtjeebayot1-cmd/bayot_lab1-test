This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


Calixt Jee Bayot BSIT -3 Section 1
 Lab 1 - Personal Website

 Questions and Answers

### 1. Why do we await params in Next.js 16?

We use await params because Next.js 16 provides route parameters asynchronously. We need to wait for the params before getting the slug.

### 2. When does loading.tsx show, and when does error.tsx show?

The loading.tsx appears while the project page is loading. The error.tsx appears when an error happens while loading the page.

### 3. Why must error.tsx start with "use client"?

We use "use client" because error.tsx needs client-side features like button clicks and retry functions.


## Lab 3 - Searchable Projects Page

### 1. Which of your files are Client Components, and why?

The `searchable-projects.tsx` and `favorite-button.tsx` files are Client Components. They need "use client" because they use useState and handle user interactions like searching and clicking the favorite button.

### 2. Why is your /projects page not a Client Component?

The `app/projects/page.tsx` is a Server Component because it only gets the project data and displays the search component. It does not need useState or browser interactions.

### 3. How does the list get from the server page to the search box?

The server page imports the projects from `lib/projects.ts` and passes them to the SearchableProjects component using the `projects` prop. The search component then filters the list based on the text entered by the user.
