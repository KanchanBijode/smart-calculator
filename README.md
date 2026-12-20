# Smart Calculator

A responsive calculator application built with React, JavaScript, HTML and CSS.

## Features
- Addition, subtraction, multiplication and division
- Percentage, sign change, decimal, clear and delete
- Keyboard support
- Recent calculation history saved in localStorage
- Responsive layout for mobile and desktop

## Run locally
1. Install Node.js (LTS).
2. Open this project folder in VS Code.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL shown in the terminal (usually http://localhost:5173).

## Create a production build
```bash
npm run build
```
The production website is generated in the `dist` folder.

## Deploy free on Vercel
1. Upload this project to a GitHub repository.
2. Sign in to https://vercel.com using GitHub.
3. Select **Add New → Project** and import this repository.
4. Keep Framework Preset as **Vite**.
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Click **Deploy**.

## Deploy free on Netlify
1. Upload this project to GitHub.
2. Sign in to https://app.netlify.com and import the repository.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click **Deploy**.

## Interview explanation
"I built a responsive calculator using React. I used useState to manage the display, selected operator and calculation history. I used useEffect to save history in localStorage and to register keyboard events. The app supports basic arithmetic operations, percentage, delete, clear and keyboard input."

## Important concepts
- Components: the application UI is organized in the App component.
- State: useState stores values that change when the user interacts.
- Effects: useEffect saves history and adds/removes the keyboard event listener.
- Events: onClick handles calculator button presses.
- localStorage: keeps recent calculation history in the browser.
