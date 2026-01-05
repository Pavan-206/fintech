import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronLeft, X, Loader } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const COMPANIES = [
  { id: "TCS", name: "Tata Consultancy Services" },
  { id: "HDFCBANK", name: "HDFC Bank" },
  { id: "INFY", name: "Infosys" },
  { id: "WIPRO", name: "Wipro" },
  { id: "SBIN", name: "State Bank of India" },
  { id: "RELIANCE", name: "Reliance Industries" },
  { id: "ICICIBANK", name: "ICICI Bank" },
  { id: "HINDUNILVR", name: "Hindustan Unilever" },
  { id: "LT", name: "Larsen & Toubro" },
  { id: "MARUTI", name: "Maruti Suzuki" },
  { id: "BAJAJFINSV", name: "Bajaj Finserv" },
  { id: "BITARTHADM", name: "Bharti Airtel" },
  { id: "AXISBANK", name: "Axis Bank" },
  { id: "ASIANPAINT", name: "Asian Paints" },
  { id: "SUNPHARMA", name: "Sun Pharma" },
];

interface CompanyMetrics {
  id: string;
  name: string;
  faceValue?: number;
  bookValue?: number;
  roce?: string;
  roe?: string;
  error?: string;
}

export default function Compare() {
  const navigate = useNavigate();
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>(["TCS", "HDFCBANK"]);
  const [searchQuery, setSearchQuery] = useState("");
  const [companiesData, setCompaniesData] = useState<Record<string, CompanyMetrics>>({});
  const [loading, setLoading] = useState(false);

  const filteredCompanies = useMemo(() => {
    if (!searchQuery.trim()) {
      return COMPANIES;
    }
    const query = searchQuery.toLowerCase();
    return COMPANIES.filter(
      (company) =>
        company.name.toLowerCase().includes(query) ||
        company.id.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  useEffect(() => {
    const fetchCompanyData = async () => {
      setLoading(true);
      const data: Record<string, CompanyMetrics> = {};

      for (const companyId of selectedCompanies) {
        try {
          const response = await fetch(`/api/company/${companyId}`);
          if (response.ok) {
            const jsonData = await response.json();
            data[companyId] = {
              id: companyId,
              name: jsonData.company.company_name,
              faceValue: jsonData.company.face_value,
              bookValue: jsonData.company.book_value,
              roce: jsonData.company.roce_percentage,
              roe: jsonData.company.roe_percentage,
            };
          } else {
            data[companyId] = {
              id: companyId,
              name: COMPANIES.find((c) => c.id === companyId)?.name || companyId,
              error: "Failed to fetch data",
            };
          }
        } catch {
          data[companyId] = {
            id: companyId,
            name: COMPANIES.find((c) => c.id === companyId)?.name || companyId,
            error: "Error loading data",
          };
        }
      }

      setCompaniesData(data);
      setLoading(false);
    };

    if (selectedCompanies.length > 0) {
      fetchCompanyData();
    }
  }, [selectedCompanies]);

  const handleAddCompany = (companyId: string) => {
    if (!selectedCompanies.includes(companyId) && selectedCompanies.length < 5) {
      setSelectedCompanies([...selectedCompanies, companyId]);
    }
  };

  const handleRemoveCompany = (companyId: string) => {
    setSelectedCompanies(selectedCompanies.filter((id) => id !== companyId));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-primary hover:text-primary/80 transition font-medium mb-4"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Home
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Compare Companies</h1>
          <p className="text-gray-600 mt-2">
            Select up to 5 companies to compare their financial metrics
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar - Company Selection */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-20">
              <h2 className="text-lg font-bold text-gray-900 mb-4">
                Selected ({selectedCompanies.length}/5)
              </h2>

              {selectedCompanies.length === 0 ? (
                <p className="text-gray-600 text-sm mb-4">
                  Select companies to compare their metrics
                </p>
              ) : (
                <div className="space-y-2 mb-6">
                  {selectedCompanies.map((companyId) => (
                    <div
                      key={companyId}
                      className="flex items-center justify-between bg-primary/10 rounded p-2"
                    >
                      <span className="text-sm font-medium text-gray-900">{companyId}</span>
                      <button
                        onClick={() => handleRemoveCompany(companyId)}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="border-t pt-4">
                <p className="text-xs font-semibold text-gray-600 mb-3 uppercase">
                  Add Companies
                </p>
                <Input
                  type="text"
                  placeholder="Search companies..."
                  className="mb-4 text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />

                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {filteredCompanies.map((company) => (
                    <button
                      key={company.id}
                      onClick={() => handleAddCompany(company.id)}
                      disabled={
                        selectedCompanies.includes(company.id) ||
                        selectedCompanies.length >= 5
                      }
                      className="w-full text-left px-3 py-2 rounded text-sm hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition"
                    >
                      {company.id}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content - Comparison Table */}
          <div className="lg:col-span-3">
            {selectedCompanies.length === 0 ? (
              <div className="bg-white rounded-lg p-12 text-center">
                <p className="text-gray-600 mb-4">Select companies from the sidebar to compare</p>
              </div>
            ) : loading ? (
              <div className="bg-white rounded-lg p-12 flex items-center justify-center">
                <div className="text-center">
                  <Loader className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
                  <p className="text-gray-600">Loading company data...</p>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-gray-50 border-b">
                      <tr>
                        <th className="px-6 py-4 text-left font-semibold text-gray-700">Metric</th>
                        {selectedCompanies.map((companyId) => (
                          <th
                            key={companyId}
                            className="px-6 py-4 text-left font-semibold text-gray-700 bg-primary/5"
                          >
                            {companyId}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900">Company Name</td>
                        {selectedCompanies.map((companyId) => (
                          <td
                            key={companyId}
                            className="px-6 py-4 text-gray-700 bg-primary/5"
                          >
                            {companiesData[companyId]?.name || "—"}
                          </td>
                        ))}
                      </tr>

                      <tr className="border-b hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900">Face Value</td>
                        {selectedCompanies.map((companyId) => (
                          <td
                            key={companyId}
                            className="px-6 py-4 text-gray-700 bg-primary/5"
                          >
                            {companiesData[companyId]?.faceValue
                              ? `₹${companiesData[companyId].faceValue}`
                              : "—"}
                          </td>
                        ))}
                      </tr>

                      <tr className="border-b hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900">Book Value</td>
                        {selectedCompanies.map((companyId) => (
                          <td
                            key={companyId}
                            className="px-6 py-4 text-gray-700 bg-primary/5"
                          >
                            {companiesData[companyId]?.bookValue
                              ? `₹${companiesData[companyId].bookValue}`
                              : "—"}
                          </td>
                        ))}
                      </tr>

                      <tr className="border-b hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900">ROCE (%)</td>
                        {selectedCompanies.map((companyId) => (
                          <td
                            key={companyId}
                            className="px-6 py-4 text-gray-700 bg-primary/5"
                          >
                            {companiesData[companyId]?.roce || "—"}
                          </td>
                        ))}
                      </tr>

                      <tr className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-medium text-gray-900">ROE (%)</td>
                        {selectedCompanies.map((companyId) => (
                          <td
                            key={companyId}
                            className="px-6 py-4 text-gray-700 bg-primary/5"
                          >
                            {companiesData[companyId]?.roe || "—"}
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            {selectedCompanies.length > 0 && (
              <div className="mt-6 flex justify-end gap-4">
                <Button
                  onClick={() => {
                    setSelectedCompanies([]);
                    setSearchQuery("");
                  }}
                  className="bg-gray-200 text-gray-900 hover:bg-gray-300"
                >
                  Clear All
                </Button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
