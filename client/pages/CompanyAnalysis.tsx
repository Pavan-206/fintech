import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { ChevronLeft, ExternalLink, Loader } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CompanyData {
  company: {
    id: string;
    company_logo: string;
    company_name: string;
    chart_link: string;
    about_company: string;
    website: string;
    nse_profile: string;
    bse_profile: string;
    face_value: number;
    book_value: number;
    roce_percentage: string;
    roe_percentage: string;
  };
  data: {
    balancesheet: Array<{
      year: string;
      equity_capital: string;
      reserves: number;
      borrowings: number;
      other_liabilities: number;
      total_liabilities: number;
      fixed_assets: number;
      cwip: number;
      investments: number;
      other_asset: number;
      total_assets: number;
    }>;
    profitandloss: Array<{
      year: string;
      sales: number;
      expenses: number;
      operating_profit: number;
      opm_percentage: number;
      other_income: number;
      interest: number;
      depreciation: number;
      profit_before_tax: number;
      tax_percentage: string;
      net_profit: number;
      eps: number;
      dividend_payout: string;
    }>;
    cashflow: Array<{
      year: string;
      operating_activity: number;
      investing_activity: number;
      financing_activity: number;
      net_cash_flow: number;
    }>;
    analysis: Array<{
      compounded_sales_growth: string;
      compounded_profit_growth: string;
      stock_price_cagr: string;
      roe: string;
    }>;
    prosandcons: Array<{
      pros: string;
      cons: string;
    }>;
    documents: Array<{
      Year: number;
      Annual_Report: string;
    }>;
  };
}

export default function CompanyAnalysis() {
  const { companyId } = useParams<{ companyId: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<CompanyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCompanyData = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/company/${companyId}`);
        if (!response.ok) {
          throw new Error("Company not found");
        }
        const jsonData = (await response.json()) as CompanyData;
        setData(jsonData);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    if (companyId) {
      fetchCompanyData();
    }
  }, [companyId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading company data...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="border-b border-gray-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-primary hover:text-primary/80 transition"
            >
              <ChevronLeft className="w-5 h-5" />
              Back to Home
            </button>
          </div>
        </header>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-white rounded-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Company Not Found</h2>
            <p className="text-gray-600 mb-6">
              {error || "The company you're looking for doesn't exist."}
            </p>
            <Button onClick={() => navigate("/")} className="bg-primary hover:bg-primary/90">
              Go Back Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const company = data.company;
  const balancesheet = data.data.balancesheet || [];
  const profitandloss = data.data.profitandloss || [];
  const cashflow = data.data.cashflow || [];
  const analysis = data.data.analysis || [];
  const prosandcons = data.data.prosandcons || [];
  const documents = data.data.documents || [];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition font-medium"
          >
            <ChevronLeft className="w-5 h-5" />
            Home
          </button>
          <div className="mt-3 flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{company.company_name}</h1>
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
              {company.id}
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Company Info Card */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Logo */}
            {company.company_logo && (
              <div className="flex-shrink-0">
                <img
                  src={company.company_logo}
                  alt={company.company_name}
                  className="h-20 w-20 object-contain"
                />
              </div>
            )}

            {/* Info */}
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{company.company_name}</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">{company.about_company}</p>

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Website</p>
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline flex items-center gap-2"
                  >
                    View Website <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">NSE Profile</p>
                  <a
                    href={company.nse_profile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline flex items-center gap-2"
                  >
                    NSE Profile <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">Real-Time Chart</p>
                  <a
                    href={company.chart_link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline flex items-center gap-2"
                  >
                    View on Screener <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 rounded p-3">
                  <p className="text-xs text-gray-500 mb-1">Face Value</p>
                  <p className="text-lg font-bold text-gray-900">₹{company.face_value}</p>
                </div>
                <div className="bg-gray-50 rounded p-3">
                  <p className="text-xs text-gray-500 mb-1">Book Value</p>
                  <p className="text-lg font-bold text-gray-900">₹{company.book_value}</p>
                </div>
                <div className="bg-gray-50 rounded p-3">
                  <p className="text-xs text-gray-500 mb-1">ROCE</p>
                  <p className="text-lg font-bold text-gray-900">{company.roce_percentage}%</p>
                </div>
                <div className="bg-gray-50 rounded p-3">
                  <p className="text-xs text-gray-500 mb-1">ROE</p>
                  <p className="text-lg font-bold text-gray-900">{company.roe_percentage}%</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Chart Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg shadow-sm p-8 mb-8 border border-blue-200">
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-gray-900 mb-2">📈 Live Stock Chart & Real-Time Data</h3>
              <p className="text-sm text-gray-600 mb-2">
                Access interactive charts, technical indicators, and real-time market data on Screener.in
              </p>
              <p className="text-xs text-gray-500">
                Updated in real-time with NSE market data • Multiple timeframes • Advanced charting tools
              </p>
            </div>
            <a
              href={company.chart_link}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-6 flex-shrink-0 inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition shadow-md hover:shadow-lg"
            >
              <span>View Live Chart</span>
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Analysis Section */}
        {analysis.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Analysis</h3>
            <p className="text-sm text-gray-500 mb-6"># Analysis Generated Using ML</p>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="font-bold text-primary mb-4">Compounded Sales Growth</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  {analysis.map((item, idx) => (
                    <li key={idx}>{item.compounded_sales_growth}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-primary mb-4">Compounded Profit Growth</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  {analysis.map((item, idx) => (
                    <li key={idx}>{item.compounded_profit_growth}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-primary mb-4">Return on Equity</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  {analysis.map((item, idx) => (
                    <li key={idx}>{item.roe}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Pros and Cons */}
        {prosandcons.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Pros and Cons</h3>
            <p className="text-sm text-gray-500 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 bg-gray-900 rounded-full"></span>
              Generated Using Machine Learning Analysis
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Pros */}
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white">
                <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-2xl">✓</span> Pros
                </h4>
                <ul className="space-y-3">
                  {prosandcons.map((item, idx) => {
                    // Handle both string and array formats
                    const prosList = typeof item.pros === "string"
                      ? item.pros
                          .split("\n")
                          .filter((p) => p.trim() && p !== "NULL")
                      : Array.isArray(item.pros)
                        ? item.pros.filter((p) => p && p !== "NULL")
                        : [];

                    return prosList.map((pro, pidx) => (
                      <li key={`${idx}-${pidx}`} className="text-sm leading-relaxed">
                        <span className="inline-block mr-2">•</span>
                        {String(pro).trim()}
                      </li>
                    ));
                  })}
                </ul>
                {prosandcons.every(
                  (item) =>
                    !item.pros ||
                    item.pros === "NULL" ||
                    (typeof item.pros === "string" && item.pros.trim() === "")
                ) && <p className="text-sm italic opacity-80">No pros available</p>}
              </div>

              {/* Cons */}
              <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-lg p-6 text-white">
                <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="text-2xl">⚠</span> Cons
                </h4>
                <ul className="space-y-3">
                  {prosandcons.map((item, idx) => {
                    // Handle both string and array formats
                    const consList = typeof item.cons === "string"
                      ? item.cons
                          .split("\n")
                          .filter((c) => c.trim() && c !== "NULL")
                      : Array.isArray(item.cons)
                        ? item.cons.filter((c) => c && c !== "NULL")
                        : [];

                    return consList.map((con, cidx) => (
                      <li key={`${idx}-${cidx}`} className="text-sm leading-relaxed">
                        <span className="inline-block mr-2">•</span>
                        {String(con).trim()}
                      </li>
                    ));
                  })}
                </ul>
                {prosandcons.every(
                  (item) =>
                    !item.cons ||
                    item.cons === "NULL" ||
                    (typeof item.cons === "string" && item.cons.trim() === "")
                ) && <p className="text-sm italic opacity-80">No significant cons identified</p>}
              </div>
            </div>
          </div>
        )}

        {/* Balance Sheet */}
        {balancesheet.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Balance Sheet</h3>
            <p className="text-sm text-gray-500 mb-6">
              Consolidated Financial Reports. All Figures in INR Crores
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Year</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">
                      Equity Capital
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Reserves</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">
                      Borrowings
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">
                      Other Liabilities
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">
                      Total Liabilities
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">
                      Fixed Assets
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">CWIP</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">
                      Investments
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">
                      Other Assets
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Total Assets</th>
                  </tr>
                </thead>
                <tbody>
                  {balancesheet.map((row, idx) => (
                    <tr key={idx} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-900 font-medium">{row.year}</td>
                      <td className="px-4 py-3 text-gray-700">
                        {parseFloat(row.equity_capital).toFixed(1)}
                      </td>
                      <td className="px-4 py-3 text-gray-700">{row.reserves.toLocaleString()}</td>
                      <td className="px-4 py-3 text-gray-700">{row.borrowings.toLocaleString()}</td>
                      <td className="px-4 py-3 text-gray-700">
                        {row.other_liabilities.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {row.total_liabilities.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {row.fixed_assets.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-gray-700">{row.cwip.toLocaleString()}</td>
                      <td className="px-4 py-3 text-gray-700">
                        {row.investments.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {row.other_asset.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-gray-700 font-medium">
                        {row.total_assets.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Profit and Loss */}
        {profitandloss.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Profit and Loss</h3>
            <p className="text-sm text-gray-500 mb-6">
              Consolidated Financial Reports. All Figures in INR Crores
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Year</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Sales</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Expenses</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">
                      Operating Profit
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">
                      OPM (%)
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">
                      Other Income
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Interest</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">
                      Depreciation
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">
                      Profit Before Tax
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Tax (%)</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Net Profit</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">EPS</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Dividend</th>
                  </tr>
                </thead>
                <tbody>
                  {profitandloss.map((row, idx) => (
                    <tr key={idx} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-900 font-medium">{row.year}</td>
                      <td className="px-4 py-3 text-gray-700">{row.sales.toLocaleString()}</td>
                      <td className="px-4 py-3 text-gray-700">{row.expenses.toLocaleString()}</td>
                      <td className="px-4 py-3 text-gray-700">
                        {row.operating_profit.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-gray-700">{row.opm_percentage}</td>
                      <td className="px-4 py-3 text-gray-700">
                        {row.other_income.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-gray-700">{row.interest.toLocaleString()}</td>
                      <td className="px-4 py-3 text-gray-700">
                        {row.depreciation.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {row.profit_before_tax.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-gray-700">{row.tax_percentage}</td>
                      <td className="px-4 py-3 text-gray-700 font-medium">
                        {row.net_profit.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-gray-700">{row.eps}</td>
                      <td className="px-4 py-3 text-gray-700">{row.dividend_payout}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Cash Flow */}
        {cashflow.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-2">Cash Flow</h3>
            <p className="text-sm text-gray-500 mb-6">
              Consolidated Financial Reports. All Figures in INR Crores
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Year</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">
                      Net Cash from Operating Activities
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">
                      Net Cash from Investing Activities
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">
                      Net Cash from Financing Activities
                    </th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">
                      Net Increase in Cash
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {cashflow.map((row, idx) => (
                    <tr key={idx} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-900 font-medium">{row.year}</td>
                      <td className="px-4 py-3 text-gray-700">
                        {row.operating_activity.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {row.investing_activity.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-gray-700">
                        {row.financing_activity.toLocaleString()}
                      </td>
                      <td className="px-4 py-3 text-gray-700 font-medium">
                        {row.net_cash_flow.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Documents */}
        {documents.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Documents</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Year</th>
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Annual Report</th>
                  </tr>
                </thead>
                <tbody>
                  {documents.map((doc, idx) => (
                    <tr key={idx} className="border-b hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-900 font-medium">{doc.Year}</td>
                      <td className="px-4 py-3">
                        {doc.Annual_Report && doc.Annual_Report !== "Null" ? (
                          <a
                            href={doc.Annual_Report}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary hover:underline flex items-center gap-2 w-fit"
                          >
                            View Report <ExternalLink className="w-4 h-4" />
                          </a>
                        ) : (
                          <span className="text-gray-400">Not available</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
