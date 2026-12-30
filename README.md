# CJIG website

The Civic Justice Initiative-Ghana website, built with Next.js, with an editor for news, people and contact details.

## Start it on this computer

You need [Node.js](https://nodejs.org) 20.9 or newer.

**Windows:** double-click `start-website.bat`. The first run installs what it needs and takes a few minutes.

**Or in a terminal:**

```
yarn install
yarn dev
```

If Yarn is missing, install it once with `npm install -g yarn`.

- Website: http://localhost:3000
- Editor: http://localhost:3000/keystatic

## Update the content

Open the editor to add or change:

- **Articles and press releases.** Fill in the full text to give an article its own page. Leave it empty to send readers to the original link instead. Newest entries come first, and the three newest show on the home page.
- **Videos.** Paste a YouTube link.
- **People.** Add portraits, names, titles, LinkedIn links and biographies.
- **Home page.** Change the rotating photos and the LinkedIn highlights.
- **Contact details and links.** Facebook, Instagram and YouTube links show on the home page once filled in.

Everything is saved as files in `content/` and `public/images/`. Other page text is in `app/(site)/`, and the brand colours are at the top of `app/(site)/globals.css`.

## Animation

Component effects use [Motion](https://motion.dev) (formerly Framer Motion).

- Wrap anything in `<Reveal>` (`components/reveal.tsx`) to fade it in as it scrolls into view. `step` staggers items in a row.
- Visitors whose device asks for reduced motion get normal scrolling and no movement.

## Turn on the contact form

The form sends email through [Resend](https://resend.com). Until it is set up, visitors are told their message was not sent.

1. Create a Resend account and verify CJIG's domain.
2. Copy `.env.example` to `.env.local`.
3. Fill in `RESEND_API_KEY`, `CONTACT_TO` (where messages go) and `CONTACT_FROM` (an address on the verified domain).
4. Restart the website and send yourself a test message.

Never commit `.env.local` or share the key.

## Put it online

1. Push this folder to a GitHub repository.
2. Import the repository at a Next.js host such as Vercel.
3. Add the settings from `.env.example` there, with `NEXT_PUBLIC_SITE_URL` set to the real address.

### Use the editor on the live site

On a public server the editor is switched off unless it is connected to GitHub, because it has no login of its own when saving to local files. To connect it:

1. Set `NEXT_PUBLIC_KEYSTATIC_GITHUB_REPO` to `owner/repository` in `.env.local`, and restart.
2. Open http://127.0.0.1:3000/keystatic and follow the steps to create the GitHub App. This writes the four remaining `KEYSTATIC` settings to `.env`.
3. Copy all the `KEYSTATIC` settings to your host and add `https://your-domain/api/keystatic/github/oauth/callback` as a callback URL in the GitHub App.

Editors then sign in with GitHub accounts that can write to the repository. Each save updates the repository, and the host rebuilds the site.

## Before launch

- [ ] Confirm CDD-Ghana's permission for the #RedMonday photos (`march`, `speaker`, `group`, `crowd`, `truck`, `constitution` and `press`), and replace them with full-size originals.
- [ ] Replace every `[TBD]` in People and Contact details.
- [ ] Set the exact article dates. The month matches LinkedIn, but the day is an estimate.
- [ ] Replace the "Read on LinkedIn" links, which open the company page, with links to each post.
- [ ] Confirm the article titles and summaries and the cocoa project wording.
- [ ] Add a cocoa farming photo to Our Work.
- [ ] Test the contact form.
