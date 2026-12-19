# Milton Community Robotics / FRC Team 11912 website

Static site (HTML + CSS, no build step) for GitHub Pages.

## Before pushing
- Ontario Corporation Number is filled in (from Neil, Dec 18).
- Confirm with Neil that info@11912.ca will exist in the team's Google Workspace, or change it.

## Go live
1. Create the GitHub organization (suggested name: frc11912) and add Shail, Ayden and Neil.
2. Org settings > Pages > add and verify 11912.ca (gives a TXT record for Neil to add).
3. New public repo `frc11912.github.io` (or any name), upload these files, Settings > Pages > deploy from main. Custom domain: 11912.ca. The CNAME file already says 11912.ca.
4. Neil adds the DNS records at CanSpace (below), then tick Enforce HTTPS once the check passes.

## DNS records for CanSpace
- A @ 185.199.108.153
- A @ 185.199.109.153
- A @ 185.199.110.153
- A @ 185.199.111.153
- AAAA @ 2606:50c0:8000::153 / 8001::153 / 8002::153 / 8003::153 (optional)
- CNAME www -> <org>.github.io  (e.g. frc11912.github.io)
- TXT from GitHub's domain verification step
- Don't add wildcard (*) records. Keep Google's MX/TXT records for Workspace as they are.
