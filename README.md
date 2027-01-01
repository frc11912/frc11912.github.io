# 11912.ca

The website for FRC Team 11912, run by Milton Community Robotics. Five HTML pages, one stylesheet and two small scripts, no build step. GitHub Pages serves whatever is on `main`, so a commit shows up on the site a minute or two later. Leave `CNAME` alone, it's what ties this repo to 11912.ca.

| Page | What's on it |
|---|---|
| `index.html` | The opening, the example robot, links to the rest |
| `who-we-are.html` | The not-for-profit, its street address, mission, program |
| `season.html` | The season line, the dates table, "So far" |
| `sponsor.html` | Levels and what we could use besides money |
| `join.html` | Students, mentors, community events |

The menu and the footer are copied into every page. If you change a menu item, the email or the corporation number, change it in all five. The street address is only on `who-we-are.html`.

## Things you'll probably want to change

**Add to "So far".** Copy a table row in `season.html`, put the newest one on top.

**Add a photo.** Put it in `img` (about 1600px wide is plenty) and paste this between two sections:

```html
<section>
  <img src="img/team.jpg" alt="Say what's in the picture" style="width:100%;height:auto">
  <p>Who, where, when</p>
</section>
```

Get an OK from anyone in the photo first.

**Add a sponsor.** Their name or logo goes in `sponsor.html`, under the six levels.

**Change a date.** It's in two places in `season.html`, the drawing and the table under it.

**When there's a real robot.** Take out the last line of every footer and swap the pictures.

**Keep the text to facts.** No captions that explain the pictures or tell people to scroll.

## How the opening works

The drawing that turns into a robot is a stack of pictures, and scrolling picks which one you see. `frames/tall` has 140 upright ones for phones and upright tablets, `frames/wide` has 145 for laptops and sideways tablets. If you change how many there are, change `sets` at the top of `opening.js` too. The first one loads with the page and the rest come after it. `opening.js` only keeps the ones near where you are unpacked and fades each one into the next, which is what keeps it smooth on a phone. If someone has reduced motion turned on, they get one still picture and no movement.

The pictures are renders of an example drive base, not our robot.

`site.js` moves the things on the other pages: the robot on the season line, the gears and the sponsor bars. The season line is drawn to scale, one day is three units wide. It's two SVGs inside `season.html`, the line and the robot, so moving the robot doesn't redraw the line.

## DNS (Neil manages this at CanSpace)

- A records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- CNAME for `www`: frc11912.github.io
- TXT for GitHub's domain check, from the org's Pages settings
- No wildcard records, and leave the Google Workspace MX and TXT records as they are

The font is Zalando Sans, under the SIL Open Font License.
