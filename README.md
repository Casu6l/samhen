# samhen — Custom 14.04 WebKit host

One-button HEN for PS4 firmware 14.04 with selector for GoldHEN / HEN / nexHEN.

Static site for GitHub Pages. After first visit the PS4 browser caches it (AppCache + SW), so subsequent cold boots need no PC.

## Deploy

1. Push this repo to GitHub.
2. Enable Pages: Settings → Pages → Deploy from branch → main / root.
3. On PS4 browser open `https://casu6l.github.io/samhen/`
4. Wait for button to say JB, choose payload, press it.

## Payload selector

- GoldHEN v2.4b19 (default)
- HEN 2.2.0
- nexHEN (requires the matching payload.bin in patches/ and gates updated in stages/02_hen_def.js)

Based on azmoe/1404hen. Custom UI by Sam.

## Notes

- Cold-boot required for each JB.
- Stage gating 1/7 → 7/7.
- Bins for GoldHEN and HEN are included; add nexHEN bin yourself.
