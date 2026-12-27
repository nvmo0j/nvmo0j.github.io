# jasmine's portfolio ✸

An interactive portfolio with a 3D jasmine flower, a chat in my own voice, and a shelf of little creatures guarding my projects.

**[Visit the live site → nvmo0j.github.io](https://nvmo0j.github.io)**

[![Preview of the site: Jasmine Jacobs, Computer Science at Penn State, next to a 3D jasmine flower in bloom](assets/og-preview.jpg)](https://nvmo0j.github.io)

## Things to try

- **Click the flower** to make it bloom again. It's drawn entirely in code, with no 3D model files.
- **Chat with jasmine.ai** and ask about my projects, classes, or internships. Tell it your name and it remembers.
- **Pick a creature on the shelf** to open a level: experience, Rider Report, research, classwork, or contact.
- **Swipe the 3D iPhone** in level 2 to see [Rider Report](https://apps.apple.com/us/app/rider-report-a-cta-train-app/id6738873627), the CTA safety app I helped launch on the App Store. Drag the frame to rotate it.
- **Run my research** in level 3. It multiplies all 256 pairs of 2×2 binary matrices in your browser and counts how many commute (82, or 32.03%).

## Built with

| Part | How it works |
|---|---|
| Flower and shelf | three.js, with shapes and textures generated in JavaScript |
| iPhone and laptop | CSS 3D transforms |
| Chat | A small keyword-matching engine in plain JavaScript that scores each message and picks the best reply |
| Everything else | HTML, CSS, and JavaScript, with no framework and no build step |
| Hosting | GitHub Pages |

## Design choices

- **The chat needs no server or API key.** Replies are written by me and matched in the browser, so it isn't an AI model yet. Setting `agentEndpoint` in `main.js` connects it to a real one, and the built-in replies take over if that call fails.
- **The page still works without 3D.** If three.js or WebGL can't load, my name and the rest of the content still appear.
- **Motion is optional.** The site respects the reduced-motion setting on your device.

## Run it locally

```bash
git clone https://github.com/nvmo0j/nvmo0j.github.io.git
cd nvmo0j.github.io
python3 -m http.server 8000
```

Then open <http://localhost:8000>. You'll need an internet connection, since three.js and the fonts load from the web.

## What's where

```
index.html   pinboard homepage (all-in-one HTML/CSS/JS)
3d.html      the original 3D site
styles.css   3D site layout, colors, and CSS 3D
main.js      3D site scenes, chat, and interactions
assets/      photos, app screenshots, and the preview image
```

## What's next

- [ ] Connect the chat to a real AI model
- [ ] Add new data and AI projects to the shelf

## Say hi

I'm a CS senior at Penn State, graduating May 2027 and open to software, data, and AI roles.

[LinkedIn](https://www.linkedin.com/in/jasmine-jacobs-2ab8342bb/) · [Email](mailto:jasminejacobs11@icloud.com) · [GitHub](https://github.com/nvmo0j)
