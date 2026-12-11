# Blogger’s Log

A blogging project built with React, Tailwind CSS, Express, and MongoDB. The original signed-in application supports reading and writing posts, comments, a rich-text editor, and image uploads. The standalone portfolio demo is a deliberately smaller, credential-free way to try the reading and writing experience.

## Try it locally

Use Node.js **24 LTS** and npm. The demo does not require a database, account, environment file, or API key.

```sh
git clone https://github.com/vivekdotdev/Blogger-s-Log.git
cd Blogger-s-Log/client
npm ci
npm run dev -- --mode demo
```

Open the URL printed by Vite. Try searching for `checklist`, switching to the Design topic, opening an article, and previewing a fictional draft. The demo does not send or save drafts. Reloading resets them.

## Verify and deploy the demo

```sh
cd client
npm ci
npm test
npm run build:demo
npm run preview
```

For static hosting, use `client` as the root, `npm ci && npm run build:demo` as the build command, and `dist` as the publish directory. The demo runs at the site root and does not require a route rewrite. Its build intentionally excludes the existing public media directory and the authenticated application bundle. No account details or secrets should be configured for this preview.

## Run the full app locally

Use disposable test accounts and a test database. The authenticated app is separate from the static demo and will need its own backend and service configuration.

- In `server/`, install dependencies with `npm ci` and start the API with `node index.js` (port 3000).
- In `client/`, install dependencies with `npm ci` and run `npm run dev` (without the demo mode flag).
- Configure the server with a test `MONGO` connection string, the Clerk keys (`CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`) and `CLERK_WEBHOOK_SECRET` as appropriate, and ImageKit settings (`IK_PUBLIC_KEY`, `IK_PRIVATE_KEY`, `IK_URL_ENDPOINT`).
- Configure the client with `VITE_CLERK_PUBLISHABLE_KEY`, `VITE_API_URL` (normally `http://localhost:3000`), `VITE_IK_PUBLIC_KEY`, and `VITE_IK_URL_ENDPOINT`. Values named `VITE_*` are public build inputs; never put a secret there.

The test command exercises sample search and draft validation. It does not verify signed-in Clerk flows, uploads, webhooks, or MongoDB.
