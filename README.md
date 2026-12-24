# 11912.ca

The website for FRC Team 11912, run by Milton Community Robotics. It's one HTML page, one stylesheet and one script, no build step. GitHub Pages serves whatever is on `main`, so a commit shows up on the site a minute or two later. Leave `CNAME` alone, it's what ties this repo to 11912.ca.

## Things you'll probably want to change

**Add to "So far".** Copy a table row in `index.html`, put the newest one on top and give it the next letter.

**Add a photo.** Put it in `img` (about 1600px wide is plenty) and paste this between two sections:

```html
<section>
  <img src="img/team.jpg" alt="Say what's in the picture" style="width:100%;height:auto">
  <p>Who, where, when</p>
</section>
```

Get an OK from anyone in the photo first.

**Add a sponsor.** Their name or logo goes in the sponsor section, under the six levels.

**When there's a real robot.** Take out "This isn't our robot" and the last line of the footer, and swap the pictures.

## How the opening works

The drawing that turns into a robot is a stack of pictures, and scrolling picks which one you see. `frames/p` has 60 upright ones for phones, `frames/l` has 42 wide ones for laptops. The first one loads with the page and the rest come after it. If someone has reduced motion turned on, they get one still picture and no movement.

The pictures are renders of an example drive base, not our robot.

The season line in the middle is drawn to scale, one day is three units wide. It's an SVG inside `index.html`, and `site.js` moves the robot along it. The dates are also in a plain list right under it for screen readers, so change both.

## DNS (Neil manages this at CanSpace)

- A records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- CNAME for `www`: frc11912.github.io
- TXT for GitHub's domain check, from the org's Pages settings
- No wildcard records, and leave the Google Workspace MX and TXT records as they are

The font is Zalando Sans, under the SIL Open Font License.
