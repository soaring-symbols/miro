# Publishing the Miro app

How the app reaches Miro users: deployed from `main` to miro.soaringsymbols.org, shared through its Installation URL, and, once enough teams use it, submitted to the Miro Marketplace. The fields and images Miro asks for are in [`LISTING.md`](LISTING.md).

New airlines and fixed marks need no deploy: the app loads them from the soaring-symbols package on jsDelivr. A deploy is for the app's own code, or for a new release line of the package (see "Where the data comes from" in `AGENTS.md`).

## Deploy

Every push to `main` builds and deploys the Worker (Workers Builds), and every board with the app loads the new version the next time it opens the panel. So, before pushing:

1. Run the checks:

    ```bash
    npm run typecheck && npm run lint && npm test
    ```

2. Try the change on a board with the development app (`npm run dev`, see "Development" in `README.md`): add a mark by clicking and by dragging, in color, mono and dark.
3. Set `version` in `package.json` to the soaring-symbols release the app is built against (e.g. `0.6.1`).

After a change Miro has reviewed (the panel's look, what it does, the listing), the policy asks for a new review before it goes live: submit it through the review's ticket first.

### Set the Worker up

Once, in the Cloudflare dashboard: **Workers & Pages → Create → Import a repository**, pick soaring-symbols/miro, keep the name `soaring-symbols-miro`, and set the build command to `npm run build` and the deploy command to `npx wrangler deploy`. The first deploy adds the custom domain from `wrangler.jsonc`. Then check <https://miro.soaringsymbols.org/panel.html> shows the panel and sends the headers from `src/_headers`:

```bash
curl -sI https://miro.soaringsymbols.org/panel
```

## Share it

1. In the app's settings on Miro, set **App URL** to <https://miro.soaringsymbols.org/> and the icons, as in `LISTING.md`, and install it on your own team to try it.
2. Copy the **Installation URL** from **Share app**, at the bottom of the settings: anyone with it can install the app on their team. It is in `README.md` ("Install") and on the website's ecosystem page; change both if it ever changes.

## Submit to the Marketplace

Miro takes a submission only from a Miro Partner whose app has more than 50 monthly active users in each of the last two months and more than 10 installs on different organizations. Until then, share the Installation URL.

1. Fill in the Marketplace profile (`LISTING.md`), as a Team Admin of the developer team.
2. Apply to become a partner with the Partner Interest Form, <https://miro.com/contact/partnerships/>.
3. Once accepted, fill in the submission form Miro sends (or the Typeform linked from <https://developers.miro.com/docs/submit-your-app>) from `LISTING.md`: the description, the screenshots in their order, the links, the categories and the scope justification. Run `npm audit` first.
4. Miro opens a Jira ticket for the review, with you as reporter, and all review questions go there. It may take 8 to 12 weeks. The app is on the Marketplace once approved.

## After publishing

- If the update brings a change users notice, add a `## <date>` section for it to `content/changelog/miro.md` in soaring-symbols/website, dated the day users could have it (`content/changelog/README.md` there says how).
- Keep `LISTING.md` in step with what is live.
