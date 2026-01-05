-- Create database
CREATE DATABASE IF NOT EXISTS financial_analysis;
USE financial_analysis;

-- ML Analysis table - stores ML-generated insights for each company
CREATE TABLE IF NOT EXISTS ml (
  id INT PRIMARY KEY AUTO_INCREMENT,
  company_id VARCHAR(50) NOT NULL UNIQUE,
  company_name VARCHAR(255) NOT NULL,
  company_logo VARCHAR(500),
  pros TEXT,
  cons TEXT,
  overall_rating DECIMAL(3, 2),
  analysis_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_company_id (company_id),
  INDEX idx_analysis_date (analysis_date)
);

-- Balance Sheet table
CREATE TABLE IF NOT EXISTS balance_sheet (
  id INT PRIMARY KEY AUTO_INCREMENT,
  company_id VARCHAR(50) NOT NULL,
  year VARCHAR(50) NOT NULL,
  equity_capital DECIMAL(18, 2),
  reserves DECIMAL(18, 2),
  borrowings DECIMAL(18, 2),
  other_liabilities DECIMAL(18, 2),
  total_liabilities DECIMAL(18, 2),
  fixed_assets DECIMAL(18, 2),
  cwip DECIMAL(18, 2),
  investments DECIMAL(18, 2),
  other_asset DECIMAL(18, 2),
  total_assets DECIMAL(18, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_company_year (company_id, year),
  INDEX idx_company_id (company_id),
  FOREIGN KEY (company_id) REFERENCES ml(company_id)
);

-- Profit and Loss table
CREATE TABLE IF NOT EXISTS profit_loss (
  id INT PRIMARY KEY AUTO_INCREMENT,
  company_id VARCHAR(50) NOT NULL,
  year VARCHAR(50) NOT NULL,
  sales DECIMAL(18, 2),
  expenses DECIMAL(18, 2),
  operating_profit DECIMAL(18, 2),
  opm_percentage DECIMAL(5, 2),
  other_income DECIMAL(18, 2),
  interest DECIMAL(18, 2),
  depreciation DECIMAL(18, 2),
  profit_before_tax DECIMAL(18, 2),
  tax_percentage DECIMAL(5, 2),
  net_profit DECIMAL(18, 2),
  eps DECIMAL(10, 2),
  dividend_payout DECIMAL(5, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_company_year (company_id, year),
  INDEX idx_company_id (company_id),
  FOREIGN KEY (company_id) REFERENCES ml(company_id)
);

-- Cash Flow table
CREATE TABLE IF NOT EXISTS cash_flow (
  id INT PRIMARY KEY AUTO_INCREMENT,
  company_id VARCHAR(50) NOT NULL,
  year VARCHAR(50) NOT NULL,
  operating_activity DECIMAL(18, 2),
  investing_activity DECIMAL(18, 2),
  financing_activity DECIMAL(18, 2),
  net_cash_flow DECIMAL(18, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_company_year (company_id, year),
  INDEX idx_company_id (company_id),
  FOREIGN KEY (company_id) REFERENCES ml(company_id)
);

-- Financial Analysis Results table - stores ML analysis metrics
CREATE TABLE IF NOT EXISTS financial_analysis (
  id INT PRIMARY KEY AUTO_INCREMENT,
  company_id VARCHAR(50) NOT NULL,
  period VARCHAR(50),
  compounded_sales_growth DECIMAL(5, 2),
  compounded_profit_growth DECIMAL(5, 2),
  stock_price_cagr DECIMAL(5, 2),
  roe DECIMAL(5, 2),
  roce DECIMAL(5, 2),
  debt_to_equity DECIMAL(5, 2),
  current_ratio DECIMAL(5, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_company_id (company_id),
  INDEX idx_period (period),
  FOREIGN KEY (company_id) REFERENCES ml(company_id)
);

-- Pros and Cons table
CREATE TABLE IF NOT EXISTS pros_cons (
  id INT PRIMARY KEY AUTO_INCREMENT,
  company_id VARCHAR(50) NOT NULL,
  pros TEXT,
  cons TEXT,
  confidence_score DECIMAL(3, 2),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_company_id (company_id),
  FOREIGN KEY (company_id) REFERENCES ml(company_id)
);

-- Documents table
CREATE TABLE IF NOT EXISTS documents (
  id INT PRIMARY KEY AUTO_INCREMENT,
  company_id VARCHAR(50) NOT NULL,
  year INT,
  document_type VARCHAR(100),
  annual_report_url VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_company_id (company_id),
  INDEX idx_year (year),
  FOREIGN KEY (company_id) REFERENCES ml(company_id)
);
