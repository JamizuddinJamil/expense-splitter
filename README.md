# 💰 Expense Splitter - Split Bills with Friends

A modern, feature-rich expense splitting application built with React + Vite. Split bills fairly among friends with support for multiple currencies, different split types, and PDF export/sharing.

## ✨ Features

- ✅ **Add Multiple People** - Manage groups of friends/roommates
- 💵 **Multiple Currencies** - Support for USD, EUR, GBP, JPY, MYR, SGD, INR, AUD, CAD
- 📊 **Flexible Splitting** - Equal, percentage-based, or custom amounts
- 💾 **Auto-Save** - Data persists in browser storage
- 📄 **PDF Export** - Download detailed expense reports
- 📱 **Share** - Share PDF summaries via Web Share API
- 🎯 **Smart Settlement** - Minimizes number of transactions needed
- 📱 **Responsive Design** - Works on desktop and mobile

## 🚀 Quick Start

### Prerequisites

You need to have **Node.js** installed on your computer. Node.js includes npm (Node Package Manager) which we'll use to install dependencies.

**Download Node.js:**
- Visit: https://nodejs.org/
- Download the **LTS version** (Long Term Support)
- Install it following the installer instructions
- Verify installation by opening a terminal and typing:
  ```bash
  node --version
  npm --version
  ```

### Installation Steps

1. **Extract/Download the Project**
   - Download the `expense-splitter` folder to your computer
   - Open it in VS Code (Right-click folder → "Open with Code")

2. **Open Terminal in VS Code**
   - Press `` Ctrl + ` `` (backtick) or
   - Menu: Terminal → New Terminal

3. **Install Dependencies**
   ```bash
   npm install
   ```
   This will download all required packages (React, Vite, Tailwind CSS, etc.)
   It may take 1-2 minutes.

4. **Start Development Server**
   ```bash
   npm run dev
   ```
   
5. **Open in Browser**
   - The terminal will show a URL like: `http://localhost:5173`
   - Hold `Ctrl` and click the link, or
   - Open your browser and go to `http://localhost:5173`

## 🎮 Usage Guide

### Adding People
1. Click "Add First Person" or the "+" button next to "People"
2. Enter their name
3. Click "Add Person"

### Adding Expenses
1. Click "Add Expense" button
2. Fill in:
   - **Description**: What was purchased (e.g., "Dinner at restaurant")
   - **Amount**: Total cost
   - **Currency**: Select currency
   - **Paid by**: Who paid for it
   - **Split Type**: Choose how to split
     - **Equal**: Divide evenly among selected people
     - **Percentage**: Specify percentage for each person (must total 100%)
     - **Custom**: Enter exact amount for each person
   - **Participants**: Check who's involved in this expense

### Viewing Settlements
- See who owes whom in the "Settlement Summary" section
- The app minimizes the number of transactions needed

### Export & Share
- **Download PDF**: Creates a detailed PDF report
- **Share PDF**: Use native sharing (WhatsApp, Email, etc.) on mobile devices

### Clear Data
- Use "Clear All Data" to reset everything
- Data is saved automatically in browser storage

## 📁 Project Structure

```
expense-splitter/
├── src/
│   ├── components/
│   │   ├── AddPersonModal.jsx      # Modal to add new people
│   │   ├── AddExpenseModal.jsx     # Modal to add expenses
│   │   └── SettlementSummary.jsx   # Shows who owes whom
│   ├── utils/
│   │   ├── calculations.js         # Balance and settlement logic
│   │   ├── storage.js              # localStorage operations
│   │   └── pdfExport.js            # PDF generation
│   ├── App.jsx                     # Main application component
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Tailwind CSS imports
├── index.html                      # HTML template
├── package.json                    # Dependencies and scripts
├── vite.config.js                  # Vite configuration
├── tailwind.config.js              # Tailwind CSS configuration
└── README.md                       # This file
```

## 🛠️ Available Scripts

```bash
# Start development server (with hot reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🔧 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **jsPDF** - PDF generation
- **currency.js** - Accurate currency calculations
- **lucide-react** - Beautiful icons

## 💡 Tips

1. **Hot Reload**: Changes you make are instantly reflected in the browser
2. **Multiple Currencies**: You can mix currencies in different expenses
3. **Mobile Friendly**: Works great on phones and tablets
4. **Data Persistence**: Your data is saved automatically in the browser
5. **Browser Storage**: Data is stored locally - clearing browser data will delete it

## 🐛 Troubleshooting

### Port Already in Use
If you see an error about port 5173 being in use:
```bash
# The terminal will suggest an alternative port
# Or manually specify a different port:
npm run dev -- --port 3000
```

### Module Not Found Errors
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Browser Won't Load
- Make sure the dev server is running (look for "Local: http://localhost:5173")
- Try hard refresh: `Ctrl + Shift + R` (Windows/Linux) or `Cmd + Shift + R` (Mac)
- Check browser console for errors (F12 → Console tab)

## 📱 Mobile Access

To test on your phone while developing:

1. Make sure your phone and computer are on the same WiFi
2. Look for "Network:" URL in the terminal (e.g., `http://192.168.1.5:5173`)
3. Open that URL on your phone's browser

## 🚀 Building for Production

When you're ready to deploy:

```bash
# Create optimized production build
npm run build

# Preview the production build locally
npm run preview
```

The built files will be in the `dist/` folder, ready to deploy to any static hosting service (Netlify, Vercel, GitHub Pages, etc.).

## 📄 License

This project is open source and available for personal and commercial use.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

---

**Need Help?** Open an issue or reach out for support.

Happy splitting! 💰✨
