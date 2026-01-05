# Machine Learning Financial Analysis

This module provides automated financial analysis and machine learning powered insights for NSE-listed Indian companies.

## Overview

The system fetches financial data from the StockTicker API, performs machine learning analysis, and stores results in a MySQL database. The analysis includes:

- **Growth Analysis**: Compounded Annual Growth Rate (CAGR) for sales and profits
- **Profitability Metrics**: ROE (Return on Equity), ROA (Return on Assets)
- **Risk Assessment**: Debt levels, cash flow analysis
- **Pros & Cons Generation**: ML-powered insights about company strengths and weaknesses

## Setup

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Configure Database

Set up MySQL and create the database using the provided schema:

```bash
mysql -u root -p < ../DATABASE_SCHEMA.sql
```

### 3. Environment Variables

Create a `.env` file in the `ml_analysis` directory:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=financial_analysis
DB_PORT=3306
```

## Usage

### Analyze Single Company

```python
from financial_analyzer import FinancialAnalyzer

analyzer = FinancialAnalyzer()
analyzer.analyze_company("TCS")
```

### Analyze Multiple Companies

```python
from financial_analyzer import FinancialAnalyzer

analyzer = FinancialAnalyzer()
companies = ["TCS", "INFY", "HDFCBANK", "ICICIBANK"]
analyzer.analyze_multiple_companies(companies)
```

### Run Full Analysis

```bash
python financial_analyzer.py
```

## Data Sources

- **API**: https://bluemutualfund.in/server/api/company.php
- **API Key**: ghfkffu6378382826hhdjgk
- **Companies**: NSE-listed Indian companies (IDs available in provided Excel file)

## Output

Analysis results are stored in the MySQL database with the following information:

### ML Table
- `pros`: List of positive indicators
- `cons`: List of negative indicators
- `overall_rating`: Computed rating (0-5)

### Financial Tables
- `balance_sheet`: Assets, liabilities, equity data
- `profit_loss`: Revenue, expenses, profit metrics
- `cash_flow`: Operating, investing, financing activities

## ML Analysis Features

### 1. Growth Analysis
- 3-year, 5-year, and 10-year CAGRs
- Sales and profit growth trends
- Stability indicators

### 2. Profitability Analysis
- Return on Equity (ROE)
- Return on Assets (ROA)
- Operating profit margins
- Net profit margins

### 3. Financial Health
- Debt-to-equity ratios
- Current ratios
- Cash flow analysis
- Dividend payout ratios

### 4. Risk Indicators
- Borrowing levels
- Interest coverage ratios
- Liquidity position

## Database Schema

See `DATABASE_SCHEMA.sql` for complete schema details.

## Sample Pros & Cons Generated

**Pros Example:**
- "Company is almost debt-free"
- "Strong profit growth of 23.5% year-on-year"
- "Healthy dividend payout of 66.2%"

**Cons Example:**
- "Company has delivered poor sales growth of 9.5%"
- "Company is not paying out dividend"
- "Low return on equity of 8.33%"

## Integration with Web App

The Node.js backend (`/api/company/:companyId`) fetches data from the external API on-demand. For production use, this module can run as a scheduled job (e.g., daily) to pre-populate the database with ML analysis results.

## Future Enhancements

- Real-time ML model training
- Sentiment analysis on annual reports
- Predictive analytics for stock performance
- Industry benchmark comparisons
- Anomaly detection for unusual financial patterns
