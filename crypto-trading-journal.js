function createCryptoJournal() {
  const ss = SpreadsheetApp.create("Crypto Trading Journal");

  const portfolioSheet = ss.getSheets()[0];
  portfolioSheet.setName("Portfolio");

  const tradesSheet = ss.insertSheet("All Trades");
  const statsSheet = ss.insertSheet("Stats");

  setupPortfolioSheet(portfolioSheet);
  setupTradesSheet(tradesSheet);
  setupStatsSheet(statsSheet, tradesSheet, portfolioSheet);

  ss.setActiveSheet(tradesSheet);

  SpreadsheetApp.getUi().createMenu("Crypto Journal")
    .addItem("Refresh Stats & Charts", "refreshStats")
    .addToUi();

  SpreadsheetApp.getUi().alert(
    "Crypto Trading Journal Created!",
    `Spreadsheet URL:\n${ss.getUrl()}`,
    SpreadsheetApp.getUi().ButtonSet.OK
  );
}

/* =======================
   PORTFOLIO SHEET
======================= */
function setupPortfolioSheet(sheet) {
  sheet.clear();
  sheet.clearFormats();
  sheet.setFrozenRows(1);

  const headers = [
    "Date",
    "Amount Invested (+ Deposit / - Withdrawal)",
    "Cumulative Invested",
    "Total PNL",
    "Current Portfolio Value"
  ];

  sheet.getRange("A1:E1").setValues([headers])
    .setFontWeight("bold")
    .setBackground("#4a86e8")
    .setFontColor("white")
    .setHorizontalAlignment("center");

  sheet.setColumnWidth(1, 120);
  sheet.setColumnWidth(2, 280);
  sheet.setColumnWidths(3, 3, 180);

  // Seed example
  sheet.getRange("A2").setValue(new Date()).setNumberFormat("yyyy-mm-dd");
  sheet.getRange("B2").setValue(70).setNumberFormat("$#,##0.00");

  const MAX = 1000;

  /* ======================
     CUMULATIVE INVESTED
  ====================== */
  sheet.getRange("C2").setFormula(`=IF(B2="","",B2)`);
  sheet.getRange(`C3:C${MAX}`).setFormulaR1C1(
    `=IF(RC[-1]="","",R[-1]C+RC[-1])`
  );

  /* ======================
     TOTAL PNL (GLOBAL)
  ====================== */
  sheet.getRange("D2").setFormula(
    `=IFERROR(SUM('All Trades'!I2:I1000),0)`
  );
  // D3:D1000 intentionally left blank

  /* ======================
     CURRENT PORTFOLIO VALUE
  ====================== */
  sheet.getRange("E2").setFormula(`=IF(C2="","",C2+$D$2)`);
  sheet.getRange(`E3:E${MAX}`).setFormulaR1C1(
    `=IF(RC[-2]="","",RC[-2]+R2C4)`
  );

  sheet.getRange(`B2:E${MAX}`).setNumberFormat("$#,##0.00");

  /* ======================
     CURRENT VALUE DISPLAY
     (ANCHOR TO LAST DEPOSIT)
  ====================== */
  sheet.getRange("A4").setValue("Current Portfolio Value:")
    .setFontWeight("bold")
    .setFontSize(14);

  sheet.getRange("B4").setFormula(
    `=IFERROR(
       INDEX(E2:E1000, MAX(FILTER(ROW(B2:B1000)-1, B2:B1000<>""))),
       "No data yet"
     )`
  )
    .setFontSize(18)
    .setFontWeight("bold")
    .setNumberFormat("$#,##0.00");

  /* ======================
     CONDITIONAL FORMATTING
  ====================== */
  const positive = SpreadsheetApp.newConditionalFormatRule()
    .whenNumberGreaterThan(0)
    .setFontColor("#00aa00")
    .setBold(true)
    .setRanges([sheet.getRange("B4")])
    .build();

  const negative = SpreadsheetApp.newConditionalFormatRule()
    .whenNumberLessThanOrEqualTo(0)
    .setFontColor("#cc0000")
    .setBold(true)
    .setRanges([sheet.getRange("B4")])
    .build();

  sheet.setConditionalFormatRules([negative, positive]);
}


/* =======================
   TRADES SHEET
======================= */
function setupTradesSheet(sheet) {
  sheet.clear();
  sheet.clearFormats();
  sheet.setFrozenRows(1);

  const headers = [
    "Date",
    "Time (incl. Day)",
    "Pair / Asset",
    "Direction",
    "Position Size",
    "Stop Loss",
    "Take Profit",
    "Result",
    "PNL",
    "Emotion",
    "Rules Followed?",
    "Improvements",
    "Notes",
    "Chart Link"
  ];

  sheet.getRange("A1:N1").setValues([headers])
    .setFontWeight("bold")
    .setBackground("#333")
    .setFontColor("white")
    .setWrap(true);

  sheet.setColumnWidths(1, 14, 140);
  sheet.getRange("A2:A1000").setNumberFormat("yyyy-mm-dd");
  sheet.getRange("B2:B1000").setNumberFormat("dddd hh:mm");
  sheet.getRange("E2:I1000").setNumberFormat("$#,##0.00");

  sheet.getRange("D2:D1000").setDataValidation(
    SpreadsheetApp.newDataValidation()
      .requireValueInList(["Long", "Short"])
      .setAllowInvalid(false)
      .build()
  );

  sheet.getRange("H2:H1000").setDataValidation(
    SpreadsheetApp.newDataValidation()
      .requireValueInList(["Win", "Loss", "Breakeven"])
      .setAllowInvalid(false)
      .build()
  );
}

/* =======================
   STATS SHEET
======================= */
function setupStatsSheet(sheet) {
  sheet.clear();

  // ---------- HEADER ----------
  sheet.getRange("A1:D1").merge().setValue("Crypto Trading Statistics")
    .setFontWeight("bold")
    .setHorizontalAlignment("center");

  // ---------- STATS LABELS ----------
  const labels = [
    "Total Trades",
    "Winning Trades",
    "Losing Trades",
    "Breakeven Trades",
    "Win Rate",
    "Total PNL",
    "Avg PNL / Trade",
    "Latest Invested",
    "Portfolio Value",
    "ROI %"
  ];

  labels.forEach((label, i) => {
    sheet.getRange(i + 3, 1).setValue(label);
  });

  // ---------- STATS FORMULAS ----------
  sheet.getRange("B3").setFormula(`=COUNTA('All Trades'!A2:A)`);
  sheet.getRange("B4").setFormula(`=COUNTIF('All Trades'!H2:H,"Win")`);
  sheet.getRange("B5").setFormula(`=COUNTIF('All Trades'!H2:H,"Loss")`);
  sheet.getRange("B6").setFormula(`=COUNTIF('All Trades'!H2:H,"Breakeven")`);
  sheet.getRange("B7").setFormula(`=IF(B3=0,0,B4/B3)`);
  sheet.getRange("B8").setFormula(`=IFERROR(SUM('All Trades'!I2:I),0)`);
  sheet.getRange("B9").setFormula(`=IF(B3=0,0,B8/B3)`);
  sheet.getRange("B10").setFormula(`=IFERROR(LOOKUP(2,1/(Portfolio!B2:B<>""),Portfolio!B2:B),"")`);
  sheet.getRange("B11").setFormula(`=IFERROR(B10+B8,"")`);
  sheet.getRange("B12").setFormula(`=IF(B10=0,0,B8/B10)`);

  // ---------- HELPER TABLE FOR CHARTS (THIS FIXES YOUR ERROR) ----------
  sheet.getRange("A15").setValue("Date");
  sheet.getRange("B15").setValue("PNL");

  sheet.getRange("A16").setFormula(`=FILTER('All Trades'!A2:A,'All Trades'!I2:I<>"")`);
  sheet.getRange("B16").setFormula(`=FILTER('All Trades'!I2:I,'All Trades'!I2:I<>"")`);

  // ---------- CLEAR OLD CHARTS SAFELY ----------
  sheet.getCharts().forEach(chart => sheet.removeChart(chart));

  // ---------- CHART 1: PNL BY DAY ----------
  const pnlChart = sheet.newChart()
    .setChartType(Charts.ChartType.COLUMN)
    .addRange(sheet.getRange("A15:B"))
    .setPosition(15, 4, 0, 0)
    .setOption("title", "PNL by Trade")
    .setOption("legend", { position: "none" })
    .build();

  sheet.insertChart(pnlChart);
}



/* =======================
   REFRESH
======================= */
function refreshStats() {
  const ss = SpreadsheetApp.getActive();
  setupStatsSheet(
    ss.getSheetByName("Stats"),
    ss.getSheetByName("All Trades"),
    ss.getSheetByName("Portfolio")
  );
}
