# josesantoyoguilarte.github.io

Personal portfolio for **Jose Arturo Santoyo Guilarte**, published at
<https://josesantoyoguilarte.github.io/>.

Static site built with **HTML5 + Bootstrap 5** — no build step required.

## Run locally

Serve the folder with any static server (needed so the absolute paths in
`404.html` resolve), for example:

```sh
python3 -m http.server 8080
# or
npx serve .
```

Then visit <http://localhost:8080>.

## Project structure

```
.
├── index.html              # Main page
├── 404.html                # Custom 404 (uses absolute /css, /img paths)
├── css/portfolio.css       # Site styles (light + dark mode)
├── js/portfolio.js         # Typing effect, navbar behaviour, footer year
├── img/                    # Images, favicon, social preview (og-image.jpg)
└── resume/
    ├── resume.html         # Print-ready resume (source for the PDF)
    └── Jose_Santoyo_Guilarte_Resume.pdf
```

## Updating the resume

Edit `resume/resume.html`, open it in Chrome, click **Print / Save as PDF**
(scale to fit as needed) and overwrite
`resume/Jose_Santoyo_Guilarte_Resume.pdf`. Keep the content in sync with the
Experience and Projects sections of `index.html`.

## Images

Keep images web-sized before committing (screenshots ≈ 1200px wide, headshot 600px),
and use lowercase file names — GitHub Pages URLs are case-sensitive.

## Security

GitHub Pages can't send custom HTTP headers, so each page declares a
Content-Security-Policy and Referrer-Policy via `<meta>` tags. Because of the
CSP, **don't add inline `<script>` blocks, `onclick=` handlers or `style=""`
attributes to `index.html` / `404.html`** — put code in `js/` and styles in
`css/portfolio.css`. If you load a new CDN, add its origin to the CSP.

Headers that have no `<meta>` equivalent (HSTS, X-Frame-Options,
X-Content-Type-Options, Permissions-Policy) require a host that supports
custom headers (e.g. Cloudflare Pages / Netlify `_headers`, or Cloudflare in
front of a custom domain).

## Deployment

GitHub Pages deploys automatically on every push to `master`.
