# jasmine's portfolio ✸

My portfolio runs around a little computer: my work opens up around it in big, overlapping folders, and jasmine vines tie it all together.

**[Visit the live site → nvmo0j.github.io](https://nvmo0j.github.io)**

[![Preview of Jasmine Jacobs's portfolio](assets/pinboard-preview.jpg)](https://nvmo0j.github.io)

## Things to try

- **Pick a blossom.** The site opens on a small jasmine vine drawn with letters. Your cursor is a lens that turns the letters back into flowers, picked blossoms fly off and tell you something about me, and the sky matches your time of day: sunrise, drifting clouds, sunset with fireflies, or stars.
- **Come on in.** The whole sky shrinks into the screen of the computer on my homepage and keeps working there. Its labeled buttons pick a blossom, change the sky (and the hills behind it), open a surprise project or replay the opening, and the keyboard jumps to each section.
- **Scroll through the folders.** Each project slides over the last with something to play with, like the grid of 256 matrix pairs where 82 commute. The tabs jump between them.
- **Put on some music.** The record player plays Afro Jazz (slowed) by фрози and 33nimb through Spotify, or come in "with music" from the opening.
- **Try Daily Dive.** It's my first Mac app, still being built. Play the record and check off the games.
- **Pull my badge**, and tap an outlined skill to see the projects that use it.
- **Save projects to your bag**, name it, and send it to me.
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
| Page | One HTML file with plain CSS and JavaScript, no framework and no build step |
| Vine and sky | WebGL2 with my own shaders, no libraries. The same scene fills the opening, then runs inside the computer, and pauses off screen |
| Hills | A few thousand blades of grass drawn once on a canvas, recolored to match the sky |
| Folders and bag | Sticky positioning stacks the folders, with backdrop blur on the bag |
| 3D iPhone | CSS 3D transforms |
| Record player | Spotify's iFrame API, loaded only when you press play |
| Live GitHub pin | GitHub's public REST API, cached for the visit |
| Chat | A small keyword-matching engine that picks the best reply in the browser |
| Hosting | GitHub Pages |

## Design choices

- **Everything works without a server.** Saved pins stay in your browser, and the chat replies are written by me, so it isn't an AI model yet. Setting `AGENT_ENDPOINT` in `index.html` connects it to a real one, and the built-in replies take over if that call fails.
- **Messages always go through.** The message button opens a small form that can use your email app or Gmail, or copy the message.
- **Fails gracefully.** If GitHub's API is down, the GitHub pin says so instead of breaking.
- **Motion is optional.** The site respects the reduced-motion setting on your device.

## Run it locally

```bash
git clone https://github.com/nvmo0j/nvmo0j.github.io.git
cd nvmo0j.github.io
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## What's where

```
index.html   the site (HTML, CSS and JavaScript in one file)
intro.js     the jasmine vine and sky
3d.html      an older 3D version, kept for reference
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
