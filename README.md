# FRC Team 11912 / Milton Community Robotics website

Static site (index.html + style.css, no build step) served by GitHub Pages at 11912.ca. Edit, commit to main, and Pages republishes in a minute or two. Keep the CNAME file as 11912.ca.

## Adding photos
Put the image in the repo (for example `img/team.jpg`), then in index.html find the `figure class="photo" hidden` line, remove `hidden`, and fill in `src`, `alt` and the caption. Sponsor logos go where the "Sponsor logos" comment is.

## DNS for 11912.ca (Neil manages it at CanSpace)
- A @ 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- CNAME www -> frc11912.github.io
- TXT for GitHub's domain verification (org settings > Pages)
- No wildcard records. Leave Google Workspace's MX/TXT records as they are.
