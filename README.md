# New Year Surprise Website

A responsive, mobile-first interactive surprise website inspired by the reference video.

## Preview locally
1. Download and extract the project.
2. Open `index.html` in Chrome, or use the VS Code **Live Server** extension.
3. To personalize it, edit the `CONFIG` object near the top of `script.js`.

## Add your own final photo
1. Open the `assets` folder.
2. Put your image there and rename it exactly to **`your-photo.jpg`**.
3. The image path must be `assets/your-photo.jpg`.
4. If your image is PNG, either convert it to JPG or change the `src` in `index.html` to `assets/your-photo.png`.

## Publish with GitHub Pages
1. Create a new GitHub repository.
2. Upload `index.html`, `style.css`, `script.js`, and the `assets` folder.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish your site. Your public website URL will appear in the Pages section.

## Customize
In `script.js`, change:
- `name`: the name displayed on the final screen.
- `letter`: the personal letter. Keep the backticks around the text so you can use multiple paragraphs.

The site uses Google Fonts, so the custom fonts require an internet connection. The rest of the website is plain HTML, CSS and JavaScript.

\n## Midnight countdown lock
The first screen is a countdown gate. The other pages stay hidden until **12:00 AM on 1 January 2027 (Bangladesh time, UTC+6)**. Change `unlockAt` in `script.js` for another date/time. This is a front-end gate, not secure access control; visitors can bypass it by changing their device clock or inspecting the JavaScript.
