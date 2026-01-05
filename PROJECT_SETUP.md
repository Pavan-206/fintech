# Machine Learning Financial Analysis Project - Complete Setup Guide

This is a production-ready financial analysis application that combines a React frontend with a Node.js backend and Python ML analysis engine.

## Project Architecture

```
├── client/                  # React SPA frontend
├── server/                  # Node.js Express backend
├── shared/                  # Shared types between client and server
├── ml_analysis/            # Python ML analysis engine
├── DATABASE_SCHEMA.sql     # MySQL database schema
├── PROJECT_SETUP.md        # This file
└── .env.example            # Environment variables template
```

## Tech Stack

### Frontend
- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS 3
- **UI Components**: Radix UI
- **Icons**: Lucide React
- **Routing**: React Router 6

### Backend
- **Runtime**: Node.js
- **Framework**: Express 5
- **Language**: TypeScript
- **API Integration**: Native fetch

### Machine Learning & Data Processing
- **Language**: Python 3.8+
- **Data Processing**: Pandas, NumPy
- **ML Models**: Scikit-learn
- **Data Source**: StockTicker API (https://bluemutualfund.in)

### Database
- **DBMS**: MySQL 5.7+
- **ORM**: Native mysql-connector-python for Python

## Prerequisites

1. **Node.js** (v16 or higher)
2. **Python** (v3.8 or higher)
3. **MySQL** (v5.7 or higher)
4. **npm** or **pnpm** package manager

## Installation

### 1. Clone and Install Dependencies

```bash
# Install Node.js dependencies
pnpm install

# Or with npm
npm install
```

### 2. Setup Environment Variables

```bash
# Copy the example env file
cp .env.example .env

# Edit .env with your database credentials
nano .env
```

Update the following variables:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=financial_analysis
DB_PORT=3306
```

### 3. Setup MySQL Database

```bash
# Create database and tables
mysql -u root -p < DATABASE_SCHEMA.sql

# When prompted, enter your MySQL root password
```

### 4. Setup Python Environment

```bash
# Create virtual environment
python -m venv ml_analysis/venv

# Activate virtual environment
# On Windows:
ml_analysis\venv\Scripts\activate

# On macOS/Linux:
source ml_analysis/venv/bin/activate

# Install Python dependencies
pip install -r ml_analysis/requirements.txt
```

## Running the Application

### Development Mode

```bash
# Start the development server (frontend + backend)
pnpm dev

# This will start:
# - Vite dev server on port 5173
# - Express backend on port 8080
# - Access the app at http://localhost:5173
```

### Frontend Only

```bash
pnpm dev --host
```

### Backend Only

```bash
pnpm dev:server
```

### ML Analysis Engine

```bash
# First, ensure you're in the virtual environment
source ml_analysis/venv/bin/activate  # or your activation command

# Run analysis for sample companies
python ml_analysis/financial_analyzer.py

# Or analyze specific companies:
python -c "
from ml_analysis.financial_analyzer import FinancialAnalyzer
analyzer = FinancialAnalyzer()
analyzer.analyze_multiple_companies(['TCS', 'INFY', 'HDFCBANK'])
"
```

## Features

### Homepage
- Beautiful hero section with company search
- Sample company shortcuts
- Feature highlights

### Company Analysis Page
- **Company Information**: Logo, description, website links
- **Financial Analysis**: Growth metrics and profitability ratios
- **ML Insights**: ML-generated pros and cons
- **Financial Statements**: 
  - Balance Sheet
  - Profit & Loss Statement
  - Cash Flow Statement
- **Documents**: Links to annual reports

### Machine Learning Analysis
- Compounded Annual Growth Rate (CAGR) calculations
- Profitability metrics (ROE, ROA)
- Risk assessment
- Automated pros & cons generation based on financial data

## API Endpoints

### Frontend API Routes

```
GET  /api/ping              - Health check
GET  /api/demo              - Demo endpoint
GET  /api/company/:id       - Fetch company financial data
```

### Example Requests

```bash
# Fetch company data
curl http://localhost:8080/api/company/TCS

# Response includes:
# - Company information (logo, name, website, etc.)
# - Balance sheet data
# - Profit & loss statements
# - Cash flow data
# - ML-generated analysis
# - Annual reports
```

## Database Schema

### Main Tables

- **ml**: ML analysis results and ratings
- **balance_sheet**: Company balance sheet data
- **profit_loss**: Income statement data
- **cash_flow**: Cash flow analysis
- **financial_analysis**: Calculated metrics
- **pros_cons**: ML-generated insights
- **documents**: Annual reports and documents

See `DATABASE_SCHEMA.sql` for detailed schema.

## Building for Production

### Build Frontend and Backend

```bash
pnpm build
```

This creates:
- `/dist/spa/` - Optimized React application
- `/dist/server/` - Production backend

### Start Production Server

```bash
pnpm start
```

## ML Analysis Integration

### Running Scheduled Analysis

For production, set up the ML analysis to run on a schedule:

```bash
# Create a cron job (Linux/macOS)
0 2 * * * cd /path/to/project && source ml_analysis/venv/bin/activate && python ml_analysis/financial_analyzer.py

# Or use a task scheduler (Windows)
# Schedule task to run: python ml_analysis\financial_analyzer.py
```

### Sample Companies for Analysis

The system includes pre-configured company IDs for NSE-listed companies:

```python
companies = [
    "TCS", "INFY", "HDFCBANK", "ICICIBANK", "HDFC",
    "SBIN", "WIPRO", "BAJAJFINSV", "RELIANCE", "MARUTI"
]
```

Get the complete list from the provided Excel file: `company_id.xlsx`

## External Data Source

- **Base URL**: https://bluemutualfund.in/server/api/company.php
- **Parameters**: `id={company_id}&api_key=ghfkffu6378382826hhdjgk`
- **Response**: Includes company info, financial statements, and analysis data

## Troubleshooting

### Database Connection Error

```
Error: connect ECONNREFUSED 127.0.0.1:3306
```

**Solution**: 
- Ensure MySQL is running: `sudo systemctl start mysql`
- Check database credentials in `.env`
- Verify database exists: `mysql -u root -p -e "SHOW DATABASES;"`

### API Fetch Error

```
Error: Failed to fetch company data
```

**Solution**:
- Check internet connection
- Verify external API is accessible: https://bluemutualfund.in/server/api/company.php?id=TCS&api_key=ghfkffu6378382826hhdjgk
- Check company ID is valid

### Python Module Import Error

```
ModuleNotFoundError: No module named 'mysql'
```

**Solution**:
- Activate virtual environment
- Reinstall dependencies: `pip install -r ml_analysis/requirements.txt`

## Performance Tips

1. **Database Indexing**: Indexes are pre-configured in the schema
2. **Batch Analysis**: Run ML analysis during off-peak hours
3. **Caching**: Consider adding Redis for caching financial data
4. **API Rate Limiting**: The external API may have rate limits

## Security Considerations

1. **API Key**: Currently in code for demo purposes. In production:
   - Move to environment variables
   - Rotate keys regularly
   - Use API key management service

2. **Database**: 
   - Use strong passwords
   - Implement database user permissions
   - Enable SSL connections

3. **Environment Variables**: Never commit `.env` file to git

## Contributing

1. Follow existing code structure
2. Use TypeScript for type safety
3. Test changes locally before deploying
4. Update documentation

## License

This project is provided as-is for educational and commercial use.

## Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the component README files
3. Check external API documentation
4. Contact your system administrator

## Next Steps

1. ✅ Setup environment and database
2. ✅ Run development server
3. ✅ Test company analysis page
4. ✅ Configure scheduled ML analysis
5. ✅ Deploy to production (Netlify/Vercel available)

---

**Last Updated**: 2025
