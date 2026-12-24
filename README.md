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

## Contributing

- The site goes live from `main` only, through the deploy job in `.github/workflows/ci.yml`. Vercel does not build branches from git.
- No branch is pushed without `vercel.json` holding `"git": { "deploymentEnabled": false }`. Cut every branch from `main`; never push an empty or orphan one.
- After the first push to a new branch, read `gh api repos/Matryx-Social-Labs/matryx-landing-page/deployments`. A new deployment made by `vercel[bot]` means stop pushing to that branch and find out why.
- CI runs `npm run check:dead-code`. It fails on a code or CSS file in `app/`, `components/` or `lib/` that no page or route uses, and on a package under `dependencies` that the site does not use. It does not look at unused exports, `scripts/` or `devDependencies`. Delete what it names; if it is wrong, say so in `knip.jsonc`, with the reason. The leftovers from before this check are in `.knip-suppressions.production.json`: after deleting or using one, run `npx --no-install knip --production --prune-suppressions` and lower the number in `scripts/check-dead-code.mjs`.
