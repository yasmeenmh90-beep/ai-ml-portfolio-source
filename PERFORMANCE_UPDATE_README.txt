MOBILE PERFORMANCE UPDATE — October 11, 2026

Changes:
- Reduced requested Google Fonts weights from 8 to 4.
- Added small inline first-paint layout fallback for mobile and desktop.
- Removed mobile hero image preload; the hero illustration is below the mobile introductory copy.
- Kept desktop hero preload for wide screens only.
- Deferred the hero illustration with native lazy loading; existing below-fold project images stay lazy.
- Corrected caching of unversioned assets: removed immutable year-long caching to avoid stale CSS/images after deployment.
- Preserved design, projects, contact form, filters, external links and script.

IMPORTANT: This build has not been measured with a fresh deployed Lighthouse run. Do not claim a score of 100.
Deploy the ZIP contents to Netlify, then run mobile and desktop PageSpeed Insights. Compare FCP, LCP, Speed Index and screenshots. If mobile LCP regresses because the image is visible immediately on your device, remove loading=lazy from the hero image and test again.
