# 📊 Crypto Trading Journal - Google Apps Script

A Google Sheets-based trading journal to track and analyze your cryptocurrency trades. Built with Google Apps Script, this tool helps you maintain discipline, track performance, and improve your trading strategy over time.

## ✨ Features

### 📈 Portfolio Tracking
- **Deposit/Withdrawal Management**: Track all money flowing in and out
- **Cumulative Investment Tracking**: See your total invested capital over time
- **Real-time Portfolio Value**: Automatically calculated based on deposits and PNL
- **Visual Indicators**: Color-coded positive/negative values

### 📝 Trade Logging
- **Comprehensive Trade Data**: Date, time, pair/asset, direction (Long/Short)
- **Risk Management Metrics**: Stop loss and take profit levels
- **Trade Outcomes**: Win/Loss/Breakeven classification with PNL tracking
- **Psychological Insights**: Log emotions, rules followed, and areas for improvement
- **Chart References**: Add links to your trading charts for future review

### 📊 Performance Statistics
- **Win Rate Calculation**: Track your success rate
- **Total PNL**: Overall profit and loss
- **Average PNL per Trade**: Understand your typical trade performance
- **ROI Percentage**: Return on investment based on capital deployed
- **Visual Charts**: PNL by trade visualization

## 🚀 Setup Instructions

### 1. Access Google Apps Script
1. Go to [Google Apps Script](https://script.google.com/)
2. Create a new project
3. Delete any default code

### 2. Add the Script
1. Copy the contents of `crypto-trading-journal.js`
2. Paste it into your Google Apps Script editor
3. Save the project (File → Save or `Cmd + S`)

### 3. Create Your Journal
1. Run the `createCryptoJournal` function:
   - Click on the function dropdown (should show `createCryptoJournal`)
   - Click the "Run" button (▶️)
2. **First-time authorization**:
   - Click "Review Permissions"
   - Select your Google account
   - Click "Advanced" → "Go to [Your Project Name] (unsafe)"
   - Click "Allow"
3. A popup will appear with your new spreadsheet URL - click "OK"
4. Your trading journal is now ready to use!

## 📖 How to Use

### Portfolio Sheet
1. Enter the date in column A
2. Add your deposit amount (positive) or withdrawal (negative) in column B
3. The sheet automatically calculates:
   - Cumulative invested amount
   - Total PNL from all trades
   - Current portfolio value

### All Trades Sheet
1. **Date**: Enter the trade date (YYYY-MM-DD format)
2. **Time**: Enter the trade time (includes day of week)
3. **Pair/Asset**: e.g., BTC/USD, ETH/USD, SOL/USDT
4. **Direction**: Select "Long" or "Short" from dropdown
5. **Position Size**: Total size of your position
6. **Stop Loss**: Your stop loss level
7. **Take Profit**: Your take profit target
8. **Result**: Select "Win", "Loss", or "Breakeven"
9. **PNL**: Enter your profit or loss (positive for profit, negative for loss)
10. **Emotion**: Note your emotional state during the trade
11. **Rules Followed?**: Did you follow your trading plan?
12. **Improvements**: What could you improve next time?
13. **Notes**: Any additional observations
14. **Chart Link**: Paste a link to your trading chart screenshot or analysis

### Stats Sheet
The Stats sheet automatically updates with:
- Total number of trades
- Win/Loss/Breakeven counts
- Win rate percentage
- Total and average PNL
- ROI percentage
- PNL visualization chart

**To refresh stats manually**: Use the custom menu `Crypto Journal → Refresh Stats & Charts`

## 🎯 Trading Journal Best Practices

1. **Log Every Trade**: Consistency is key to meaningful insights
2. **Be Honest**: Record emotions and mistakes accurately
3. **Review Regularly**: Weekly or monthly review of your stats
4. **Track Patterns**: Look for recurring mistakes or successful setups
5. **Note Improvements**: Always write what you learned from each trade
6. **Keep Charts**: Save chart screenshots for visual reference

## 🔧 Customization

### Modify Headers
Edit the `headers` arrays in the `setupTradesSheet()` or `setupPortfolioSheet()` functions to add/remove columns.

### Add Validation Rules
Modify the `setDataValidation()` calls in `setupTradesSheet()` to add custom dropdown options.

### Adjust Formulas
All formulas are defined in the respective `setup*Sheet()` functions and can be customized to your needs.

### Change Colors
Modify the `.setBackground()` and `.setFontColor()` calls to match your preferred color scheme.

## 📊 Understanding Your Metrics

- **Win Rate**: Percentage of winning trades (aim for >50% for mean-reversion, can be lower for momentum)
- **Total PNL**: Your overall profit/loss across all trades
- **Avg PNL/Trade**: How much you make/lose per trade on average
- **ROI %**: Return on investment as a percentage of capital deployed

## 🤝 Contributing

Feel free to fork this project and customize it for your trading style. Suggestions and improvements are welcome!

## 📝 License

Open source - feel free to use and modify for your personal trading journey.

## ⚠️ Disclaimer

This is a tracking tool only. It does not provide trading advice. Cryptocurrency trading carries significant risk. Always do your own research and never invest more than you can afford to lose.

---

**Happy Trading! 🚀💰**
