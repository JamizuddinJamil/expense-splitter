# 🚀 Quick Setup Guide for Beginners

This guide will help you get the Expense Splitter app running on your computer in VS Code.

## Step 1: Install Node.js

Node.js is required to run this project.

1. Go to https://nodejs.org/
2. Download the **LTS version** (it will have a green "Recommended For Most Users" label)
3. Run the installer and follow the installation wizard
4. Keep clicking "Next" and accept all defaults
5. Once installed, verify by opening a terminal:
   - **Windows**: Press `Win + R`, type `cmd`, press Enter
   - **Mac**: Press `Cmd + Space`, type `terminal`, press Enter
   - Type: `node --version` and press Enter
   - You should see something like `v20.x.x`

## Step 2: Open Project in VS Code

1. Download/extract the `expense-splitter` folder to your computer
2. Open VS Code
3. Go to: **File → Open Folder**
4. Select the `expense-splitter` folder
5. Click "Select Folder" or "Open"

## Step 3: Open Terminal in VS Code

There are 3 ways to open the terminal:

1. **Keyboard**: Press `` Ctrl + ` `` (that's Control + backtick key, usually above Tab)
2. **Menu**: Go to **Terminal → New Terminal**
3. **Top menu**: Click **View → Terminal**

You should see a terminal panel open at the bottom of VS Code.

## Step 4: Install Dependencies

In the terminal, type this command and press Enter:

```bash
npm install
```

**What's happening?**
- This downloads all the code libraries the app needs
- You'll see lots of text scrolling by - this is normal!
- It might take 1-2 minutes depending on your internet speed
- When done, you'll see a summary and get the command prompt back

**Common Issues:**
- If you see "npm: command not found", Node.js isn't installed properly. Go back to Step 1.
- If it fails, try closing VS Code and opening it again, then retry `npm install`

## Step 5: Start the App

In the terminal, type:

```bash
npm run dev
```

**What to expect:**
- You'll see some text appear
- Look for lines that say:
  ```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
  ```
- The app is now running!

## Step 6: Open in Browser

**Option 1: Click the link**
- Hold `Ctrl` (or `Cmd` on Mac) and click on `http://localhost:5173/`
- Your browser will open automatically

**Option 2: Manual**
- Open any web browser (Chrome, Firefox, Edge, Safari)
- Type in the address bar: `http://localhost:5173`
- Press Enter

You should now see the Expense Splitter app! 🎉

## Step 7: Use the App

1. Click "Add First Person" to add people to your group
2. Click "Add Expense" to record a shared expense
3. Choose how to split the bill (equal, percentage, or custom amounts)
4. View settlements to see who owes whom
5. Download or share PDF reports

## Making Changes

- Edit any `.jsx` or `.css` file in the `src` folder
- Save the file (`Ctrl + S`)
- Your browser will automatically reload with the changes!
- No need to restart the server

## Stopping the App

To stop the development server:

1. Click in the terminal
2. Press `Ctrl + C`
3. Type `Y` if asked to confirm
4. The server will stop

To restart later, just run `npm run dev` again!

## Viewing on Your Phone

1. Make sure your phone and computer are on the same WiFi
2. In the terminal, look for the "Network:" line (e.g., `http://192.168.1.100:5173`)
3. Open that URL in your phone's browser
4. The app works on mobile too!

## Troubleshooting

### "Cannot find module" error
```bash
rm -rf node_modules
npm install
```

### Port 5173 is already in use
- Another app is using that port
- Close other dev servers or
- The terminal will suggest using a different port automatically

### Browser shows blank page
- Check the terminal for errors (red text)
- Open browser console: Press F12, click "Console" tab
- Try hard refresh: `Ctrl + Shift + R`

### Changes not showing
- Save the file (`Ctrl + S`)
- Check terminal is still running (should say "ready in xxx ms")
- Hard refresh browser: `Ctrl + Shift + R`

## File Structure Quick Reference

```
src/
├── components/          ← React components (UI pieces)
│   ├── AddPersonModal.jsx
│   ├── AddExpenseModal.jsx
│   └── SettlementSummary.jsx
├── utils/              ← Helper functions
│   ├── calculations.js  ← Math for splitting
│   ├── storage.js       ← Saving data
│   └── pdfExport.js     ← PDF generation
├── App.jsx             ← Main app (start here!)
├── main.jsx            ← App entry point
└── index.css           ← Styles
```

## Next Steps

- Customize the colors in `tailwind.config.js`
- Add more currencies in `src/utils/calculations.js`
- Modify the PDF layout in `src/utils/pdfExport.js`
- Deploy to the web (see README.md for deployment guide)

## Getting Help

- **VS Code**: Press `F1` and search for help
- **React**: Check https://react.dev
- **Tailwind CSS**: Check https://tailwindcss.com
- **Vite**: Check https://vitejs.dev

---

🎉 **You're all set!** Happy coding!
