# MINTYSO LLC — App Showcase & Apple Developer Compliance Website

A lightweight, static HTML/CSS/JS website built for **MINTYSO LLC** to satisfy **Apple Developer Program Organization upgrade** requirements, **App Store Connect** URL requirements, and **Google AdMob** verification.

## Files Included

| File | Purpose / App Store Connect Field |
| --- | --- |
| `index.html` | Organization Homepage & Marketing URL (`https://mintyso.com/`) |
| `support.html` | Dedicated App Store **Support URL** (`https://mintyso.com/support.html`) |
| `privacy.html` | Dedicated **Privacy Policy URL** covering Google AdMob, ad networks, ATT, Apple iCloud, and Google backups |
| `terms.html` | Terms of Service & Apple App Store minimum EULA disclosures |
| `app-ads.txt` | Authorized ad sellers file for Google AdMob (`https://mintyso.com/app-ads.txt`) |
| `js/apps.js` | Single config file where you update your apps, screenshots, videos, and email |
| `css/styles.css` | Editorial Vanilla CSS design system |

## Quick Customization Before Deploying

1. **Verify your contact email**
   All pages and forms are configured with `admin@mintyso.com`. Update it in `js/apps.js`, `index.html`, `support.html`, `privacy.html`, and `terms.html` if you ever change addresses.
2. **Add your real apps, screenshots & videos**
   - Drop your app screenshots (`.png`/`.jpg`) and demo videos (`.mp4`) into `assets/`.
   - Edit the `MINTYSO_CONFIG.apps` array in `js/apps.js` to set each app's real name, tagline, screenshots list, and `video` (`type: 'mp4'` or `type: 'youtube'`).
3. **Update `app-ads.txt`**
   Replace `pub-0000000000000000` with your real Google AdMob Publisher ID (and add any mediation ad agency lines they provide).
4. **Deploy with HTTPS on your domain**
   Because this is pure static HTML/CSS/JS, you can deploy the entire `mintyso-website` folder for free with automatic HTTPS on **Cloudflare Pages**, **Netlify**, **Vercel**, or **GitHub Pages**, then point your custom domain (`mintyso.com`) to it.

## Apple Developer Organization Upgrade Checklist

- [ ] Website is publicly live over **HTTPS** at `https://mintyso.com` (no "Under Construction" page, no login wall).
- [ ] Legal entity name (**MINTYSO LLC**) appears clearly on the homepage, footer, Privacy Policy, and Terms of Service, matching your D-U-N-S record.
- [ ] Email address uses your custom domain (`admin@mintyso.com`), not a free Gmail/Yahoo address, when submitting your Organization enrollment/upgrade.
- [ ] App Store Connect URLs are verified reachable: Marketing (`/`), Support (`/support.html`), Privacy Policy (`/privacy.html`).
