import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ChevronLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { NIFTY100_COMPANIES, type Company } from "@/data/companies";

export default function ViewAll() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const filteredCompanies = useMemo(() => {
    if (!searchQuery.trim()) {
      return NIFTY100_COMPANIES;
    }
    const query = searchQuery.toLowerCase();
    return NIFTY100_COMPANIES.filter(
      (company) =>
        company.name.toLowerCase().includes(query) ||
        company.symbol.toLowerCase().includes(query) ||
        company.id.toLowerCase().includes(query) ||
        company.sector.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const handleCompanyClick = (companyId: string) => {
    navigate(`/company/${companyId}`);
  };

  // Group companies by sector
  const groupedCompanies = useMemo(() => {
    const groups: Record<string, Company[]> = {};
    filteredCompanies.forEach((company) => {
      if (!groups[company.sector]) {
        groups[company.sector] = [];
      }
      groups[company.sector].push(company);
    });
    return groups;
  }, [filteredCompanies]);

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
          <h1 className="text-2xl font-bold text-gray-900">View All Companies</h1>
          <p className="text-gray-600 mt-2">
            Browse and analyze {NIFTY100_COMPANIES.length} companies with detailed financial metrics
          </p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search by company name, ticker, or sector..."
              className="pl-12 pr-4 py-3 text-base rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none transition w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Results Summary */}
        <div className="mb-6">
          <p className="text-gray-600">
            Found <span className="font-bold text-gray-900">{filteredCompanies.length}</span> company
            {filteredCompanies.length !== 1 ? "ies" : ""}
            {searchQuery && ` matching "${searchQuery}"`}
          </p>
        </div>

        {filteredCompanies.length === 0 ? (
          <div className="bg-white rounded-lg p-12 text-center">
            <p className="text-gray-600 mb-4">No companies found matching your search</p>
            <Button
              onClick={() => setSearchQuery("")}
              className="bg-primary hover:bg-primary/90"
            >
              Clear Search
            </Button>
          </div>
        ) : (
          <div className="space-y-8">
            {Object.entries(groupedCompanies).map(([sector, companies]) => (
              <div key={sector}>
                <h2 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-primary/20">
                  {sector}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {companies.map((company) => (
                    <button
                      key={company.id}
                      onClick={() => handleCompanyClick(company.id)}
                      className="bg-white rounded-lg p-4 hover:shadow-lg transition border border-gray-200 hover:border-primary/50 text-left flex flex-col h-full"
                    >
                      <div className="mb-4 flex items-center justify-center h-16 bg-gray-50 rounded">
                        <img
                          src={company.logo}
                          alt={company.name}
                          className="max-h-12 max-w-full object-contain"
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-sm font-bold text-gray-900 mb-2 line-clamp-2">
                          {company.name}
                        </h3>
                        <p className="text-xs text-gray-600 mb-3 font-semibold">{company.symbol}</p>
                        <span className="inline-block bg-primary/10 text-primary px-2 py-1 rounded text-xs font-medium">
                          {company.sector}
                        </span>
                      </div>
                      <div className="mt-4 text-right">
                        <div className="text-primary font-bold text-lg">→</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
