# Deploying to Cloudflare Pages (free)

The site is a static Vite build, so Pages hosts it for free with no server.

## One-time setup

1. Cloudflare dashboard > **Workers & Pages** > **Create** > **Pages** > **Connect to Git**.
2. Pick the `PraveenUppar/luxe-jewels` repository, branch `main`.
3. Build settings:
   - Framework preset: **Vite** (or None)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION` = `22`
4. Add the variable `VITE_SITE_URL` with the final address (for example `https://luxe.yourdomain.com`).
   It fills the share-image and canonical links. Without it the value in `.env` is used.
5. **Save and Deploy**. Every push to `main` redeploys on its own.

## Put it on your own subdomain

Pages project > **Custom domains** > **Set up a custom domain** > enter `luxe.yourdomain.com`.
If the domain's DNS is on Cloudflare the record is added for you; otherwise add the CNAME it shows.
Then update `VITE_SITE_URL` to that address and redeploy so the share image points to it.

## What is already handled

- `public/_headers` sets long caching for built files and media, plus basic security headers.
- Single page, no client-side routes, so no redirect rules are needed.
- Largest file is a 3.3 MB video, well under the 25 MB Pages file limit.

## Before sharing the link

- Check the share preview: paste the live URL into a link-preview tool or a chat app.
  Chat apps cache previews, so test with the final address.
- The appointment form is a demo and sends nothing. Wire Formspree or Web3Forms before a client uses it
  (see the comment in `src/components/AppointmentForm.tsx`).
- Imagery is AI-generated. The footer already says so.
