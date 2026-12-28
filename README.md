# jasmine's portfolio ✸

My portfolio is a pinboard: every project, job, class and photo is a pin you can open, save, and send back to me.

**[Visit the live site → nvmo0j.github.io](https://nvmo0j.github.io)**

[![Preview of the site: Jasmine Jacobs's profile above a pinboard of projects, photos and a chat](assets/pinboard-preview.jpg)](https://nvmo0j.github.io)

## Things to try

- **Save pins to your board**, give it a name, and send it to me. It's like a shopping cart for things you liked.
- **Open the Rider Report pin** and swipe the 3D iPhone through [Rider Report](https://apps.apple.com/us/app/rider-report-a-cta-train-app/id6738873627), the CTA safety app I helped launch on the App Store. The pitch deck pin has all 14 slides we presented.
- **Pick a question in the SQL console** to watch a real query from my [We Are Tours](https://github.com/nvmo0j/we_are_tours) database project type itself out.
- **Play my hardware final.** The reaction game pin follows the same rules as the breadboard version I wired from logic chips. Open it to see a video of the real one.
- **Break my parser.** Pick a small program and see the tokens and verdicts recorded from the lexer, parser and type checker I wrote in Python.
- **Run my research.** The matrix pin multiplies all 256 pairs of 2×2 binary matrices in your browser and counts how many commute (82, or 32.03%).
- **Press ⌘K** (Ctrl+K on Windows) to search pins and run commands, or hit **</>** for dark dev mode.
- **Type `help` in the terminal pin**, or ask jasmine.ai about my projects and internships.
- **Watch the GitHub pin.** It shows my latest pushes and an activity grid, live from GitHub's public API.

## Built with

| Part | How it works |
|---|---|
| Pinboard | One HTML file with plain CSS and JavaScript, no framework and no build step |
| Layout | A masonry grid made with CSS columns |
| 3D iPhone | CSS 3D transforms |
| Live GitHub pin | GitHub's public REST API, cached for the visit |
| Chat | A small keyword-matching engine that picks the best reply in the browser |
| Hosting | GitHub Pages |

## Design choices

- **Everything works without a server.** Saved pins stay in your browser, and the chat replies are written by me, so it isn't an AI model yet. Setting `AGENT_ENDPOINT` in `index.html` connects it to a real one, and the built-in replies take over if that call fails.
- **Messages always go through.** The message button opens a small form that can use your email app or Gmail, or copy the message.
- **Fails gracefully.** If GitHub's API is down, the GitHub pin says so instead of breaking.
- **Motion is optional.** The site respects the reduced-motion setting on your device.

## The 3D version

The first version of this site, with a 3D jasmine flower and a shelf of glowing creatures built in three.js, is still live at [nvmo0j.github.io/3d.html](https://nvmo0j.github.io/3d.html).

## Run it locally

```bash
git clone https://github.com/nvmo0j/nvmo0j.github.io.git
cd nvmo0j.github.io
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## What's where

```
index.html   the pinboard (HTML, CSS and JavaScript in one file)
3d.html      the original 3D site
styles.css   3D site layout, colors, and CSS 3D
main.js      3D site scenes, chat, and interactions
pins/        redirects old /pins links to the homepage
assets/      photos, app screenshots, the pitch deck, and preview images
```

## What's next

- [ ] Connect the chat to a real AI model
- [ ] Add new data and AI projects as pins

## Say hi

I'm a CS senior at Penn State, graduating May 2027 and open to software, data, and AI roles.

[LinkedIn](https://www.linkedin.com/in/jasmine-jacobs-2ab8342bb/) · [Email](mailto:jasminejacobs11@icloud.com) · [GitHub](https://github.com/nvmo0j)
