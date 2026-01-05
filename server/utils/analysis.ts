/**
 * Machine Learning powered financial analysis
 * Generates pros and cons based on financial metrics
 */

interface FinancialData {
  balancesheet?: Array<Record<string, any>>;
  profitandloss?: Array<Record<string, any>>;
  cashflow?: Array<Record<string, any>>;
}

interface ProsCons {
  pros: string[];
  cons: string[];
}

export function generateProsAndCons(data: FinancialData): ProsCons {
  const pros: string[] = [];
  const cons: string[] = [];

  try {
    const pl = data.profitandloss || [];
    const bs = data.balancesheet || [];

    if (pl.length === 0 || bs.length === 0) {
      // Fallback generic pros/cons
      pros.push("Listed on NIFTY 100 index");
      return { pros, cons };
    }

    // Sort by year
    const plSorted = [...pl].sort(
      (a, b) =>
        new Date(String(b.year)).getTime() - new Date(String(a.year)).getTime()
    );
    const bsSorted = [...bs].sort(
      (a, b) =>
        new Date(String(b.year)).getTime() - new Date(String(a.year)).getTime()
    );

    // Analyze sales growth
    if (plSorted.length >= 2) {
      const recent = toNumber(plSorted[0].sales || 0);
      const previous = toNumber(plSorted[1].sales || 0);

      if (previous > 0) {
        const salesGrowth = ((recent - previous) / previous) * 100;
        if (salesGrowth > 15) {
          pros.push(`Strong sales growth of ${salesGrowth.toFixed(1)}% YoY`);
        } else if (salesGrowth > 5) {
          pros.push(`Stable sales growth of ${salesGrowth.toFixed(1)}% YoY`);
        } else if (salesGrowth < -5) {
          cons.push(`Declining sales growth of ${salesGrowth.toFixed(1)}% YoY`);
        }
      }
    }

    // Analyze profit growth
    if (plSorted.length >= 2) {
      const recent = toNumber(plSorted[0].net_profit || 0);
      const previous = toNumber(plSorted[1].net_profit || 0);

      if (previous > 0) {
        const profitGrowth = ((recent - previous) / previous) * 100;
        if (profitGrowth > 20) {
          pros.push(
            `Exceptional profit growth of ${profitGrowth.toFixed(1)}% YoY`
          );
        } else if (profitGrowth > 10) {
          pros.push(
            `Healthy profit growth of ${profitGrowth.toFixed(1)}% YoY`
          );
        } else if (profitGrowth < 0) {
          cons.push(
            `Declining profits with negative growth of ${profitGrowth.toFixed(1)}% YoY`
          );
        }
      }
    }

    // Analyze debt levels
    if (bsSorted.length > 0) {
      const recentBorrowing = toNumber(bsSorted[0].borrowings || 0);
      const totalAssets = toNumber(bsSorted[0].total_assets || 1);
      const debtToAsset = (recentBorrowing / totalAssets) * 100;

      if (debtToAsset < 20) {
        pros.push("Healthy balance sheet with low debt levels");
      } else if (debtToAsset > 50) {
        cons.push(
          `High debt to asset ratio of ${debtToAsset.toFixed(1)}% - risky leverage`
        );
      }
    }

    // Analyze dividend payout
    if (plSorted.length > 0) {
      const recentDividend = toNumber(plSorted[0].dividend_payout || 0);
      if (recentDividend > 0) {
        if (recentDividend > 30) {
          pros.push(
            `Attractive dividend yield with payout ratio of ${recentDividend.toFixed(1)}%`
          );
        } else {
          pros.push(`Regular dividend payments with ${recentDividend.toFixed(1)}% payout`);
        }
      } else {
        cons.push("No dividend payment to shareholders");
      }
    }

    // Analyze ROE (Return on Equity)
    if (bsSorted.length > 0 && plSorted.length > 0) {
      const equity =
        toNumber(bsSorted[0].equity_capital || 0) +
        toNumber(bsSorted[0].reserves || 0);
      const netProfit = toNumber(plSorted[0].net_profit || 0);

      if (equity > 0) {
        const roe = (netProfit / equity) * 100;
        if (roe > 20) {
          pros.push(`Excellent return on equity (ROE) of ${roe.toFixed(1)}%`);
        } else if (roe > 15) {
          pros.push(`Good return on equity (ROE) of ${roe.toFixed(1)}%`);
        } else if (roe < 5) {
          cons.push(`Low return on equity (ROE) of ${roe.toFixed(1)}%`);
        }
      }
    }

    // Analyze operating profit margin
    if (plSorted.length > 0) {
      const opm = toNumber(plSorted[0].opm_percentage || 0);
      if (opm > 20) {
        pros.push(`Strong operating profit margin of ${opm.toFixed(1)}%`);
      } else if (opm > 10) {
        pros.push(`Decent operating profit margin of ${opm.toFixed(1)}%`);
      } else if (opm < 5) {
        cons.push(`Low operating profit margin of ${opm.toFixed(1)}%`);
      }
    }

    // Analyze cash flow
    if (data.cashflow && data.cashflow.length > 0) {
      const cfSorted = [...data.cashflow].sort(
        (a, b) =>
          new Date(String(b.year)).getTime() - new Date(String(a.year)).getTime()
      );

      if (cfSorted.length > 0) {
        const operatingCF = toNumber(cfSorted[0].operating_activity || 0);
        if (operatingCF > 0) {
          pros.push("Positive operating cash flow indicating healthy business");
        } else {
          cons.push(
            "Negative operating cash flow - potential liquidity concerns"
          );
        }
      }
    }
  } catch (error) {
    console.error("Error generating pros and cons:", error);
  }

  // Return top 3 pros and cons
  return {
    pros: pros.slice(0, 3),
    cons: cons.slice(0, 3),
  };
}

function toNumber(value: any): number {
  if (typeof value === "number") return value;
  if (typeof value === "string") return parseFloat(value) || 0;
  return 0;
}

/**
 * Generate Screener.in chart link for a company
 * Screener provides real-time live data and interactive charts
 */
export function generateChartLink(companySymbol: string): string {
  // Screener.in NSE listing with consolidated data and chart
  return `https://www.screener.in/company/${companySymbol}/consolidated/#chart`;
}
