import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const SAMPLE_COMPANIES = [
  { id: "HDFCBANK", name: "HDFC Bank" },
  { id: "TCS", name: "TCS" },
  { id: "INFY", name: "Infosys" },
  { id: "WIPRO", name: "Wipro" },
  { id: "SBIN", name: "SBI Life Insurance" },
];

export default function Index() {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/company/${searchQuery.toUpperCase()}`);
    }
  };

  const navigateToCompany = (companyId: string) => {
    navigate(`/company/${companyId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">Stock Analytics</div>
          <nav className="hidden sm:flex gap-8 text-sm font-medium text-gray-700">
            <a href="/" className="hover:text-primary transition">
              Home
            </a>
            <a href="/view-all" className="hover:text-primary transition">
              Companies
            </a>
            <a href="/compare" className="hover:text-primary transition">
              Compare
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        {/* Hero Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Left Side - Text & Search */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Find the best with
              <br />
              <span className="text-primary">Stock Analytics</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Analyze financial data with machine learning powered insights. Compare companies, 
              view detailed financial statements, and make informed investment decisions.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="relative mb-8">
              <div className="relative flex items-center">
                <Search className="absolute left-4 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search for a company"
                  className="pl-12 pr-4 py-3 text-lg rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none transition w-full"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </form>

            {/* Sample Companies */}
            <div>
              <p className="text-sm font-medium text-gray-600 mb-4">For Example :</p>
              <div className="flex flex-wrap gap-3">
                {SAMPLE_COMPANIES.map((company) => (
                  <button
                    key={company.id}
                    onClick={() => navigateToCompany(company.id)}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium rounded-full transition duration-200"
                  >
                    {company.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Illustration */}
          <div className="hidden md:flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Decorative background shapes */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl blur-3xl"></div>
              
              {/* Illustration SVG */}
              <svg
                viewBox="0 0 400 400"
                className="relative w-full h-auto"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Background circle */}
                <circle cx="200" cy="200" r="150" fill="#f0f4ff" opacity="0.5" />

                {/* Left person */}
                <g transform="translate(120, 100)">
                  {/* Head */}
                  <circle cx="0" cy="0" r="20" fill="#fdbf4d" />
                  {/* Body - red shirt */}
                  <rect x="-15" y="25" width="30" height="40" rx="5" fill="#ff6b6b" />
                  {/* Pants */}
                  <rect x="-12" y="65" width="24" height="30" fill="#1a1a1a" />
                  {/* Shoes */}
                  <rect x="-14" y="95" width="10" height="8" fill="#000" />
                  <rect x="4" y="95" width="10" height="8" fill="#000" />
                </g>

                {/* Right person */}
                <g transform="translate(280, 110)">
                  {/* Head */}
                  <circle cx="0" cy="0" r="20" fill="#fdbf4d" />
                  {/* Body - orange shirt */}
                  <rect x="-15" y="25" width="30" height="40" rx="5" fill="#ffa500" />
                  {/* Pants */}
                  <rect x="-12" y="65" width="24" height="30" fill="#1a1a1a" />
                  {/* Shoes */}
                  <rect x="-14" y="95" width="10" height="8" fill="#000" />
                  <rect x="4" y="95" width="10" height="8" fill="#000" />
                </g>

                {/* Chart elements - center */}
                <g transform="translate(200, 200)">
                  {/* Bar chart */}
                  <rect x="-60" y="-20" width="12" height="40" fill="#7c3aed" opacity="0.8" />
                  <rect x="-35" y="-35" width="12" height="55" fill="#7c3aed" opacity="0.8" />
                  <rect x="-10" y="-45" width="12" height="65" fill="#8b5cf6" opacity="0.8" />
                  <rect x="15" y="-30" width="12" height="50" fill="#a78bfa" opacity="0.8" />
                  <rect x="40" y="-25" width="12" height="45" fill="#c4b5fd" opacity="0.8" />

                  {/* Line chart */}
                  <polyline
                    points="-70,30 -45,10 -20,-5 5,-15 30,-10 60,0"
                    stroke="#06b6d4"
                    strokeWidth="3"
                    fill="none"
                  />
                  <circle cx="-70" cy="30" r="4" fill="#06b6d4" />
                  <circle cx="-45" cy="10" r="4" fill="#06b6d4" />
                  <circle cx="-20" cy="-5" r="4" fill="#06b6d4" />
                  <circle cx="5" cy="-15" r="4" fill="#06b6d4" />
                  <circle cx="30" cy="-10" r="4" fill="#06b6d4" />
                  <circle cx="60" cy="0" r="4" fill="#06b6d4" />
                </g>

                {/* Corner decorative elements */}
                <circle cx="50" cy="50" r="8" fill="#7c3aed" opacity="0.3" />
                <circle cx="350" cy="80" r="12" fill="#06b6d4" opacity="0.2" />
                <rect x="320" y="320" width="30" height="30" fill="#1abc9c" opacity="0.1" rx="5" />
              </svg>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 py-12 border-t border-gray-200">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
              <span className="text-primary font-bold text-xl">📊</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Financial Analysis
            </h3>
            <p className="text-gray-600">
              Deep dive into balance sheets, profit & loss, and cash flow statements
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-accent/10 rounded-lg mb-4">
              <span className="text-accent font-bold text-xl">🤖</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              ML Insights
            </h3>
            <p className="text-gray-600">
              Machine learning powered analysis to identify company strengths and weaknesses
            </p>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
              <span className="text-blue-600 font-bold text-xl">📈</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Growth Metrics
            </h3>
            <p className="text-gray-600">
              Track compounded growth over 3, 5, and 10 year periods
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-bold mb-4">Stock Analytics</h4>
              <p className="text-gray-400 text-sm">
                Machine learning powered financial analysis for informed investing
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">API</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-400 text-sm text-center">
              © 2025 Stock Analytics. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
