# John's Lawn Service

A responsive Next.js website for John's Lawn Service in San Antonio, Texas.

## Run locally

1. Install Node.js (20.9 or newer).
2. From this folder, run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.

The quote form opens a prefilled email to John; it does not store submissions.

## Deploy to Netlify

For a manual deploy, run `npm install` and then `npm run build`. In the Netlify
app, drag the generated `out` folder into the manual deploy area. Upload the
contents of `out`, not the project source or the `.next` folder.

Alternatively, connect the project's Git repository to Netlify. The included
`netlify.toml` configures the build command, Node version, and publish folder.
Run a new build and redeploy after making changes.
