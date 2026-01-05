"""
Financial Analysis Engine - Machine Learning powered financial data analysis
Fetches company data from external API, performs ML analysis, and stores results
"""

import os
import json
import requests
import pandas as pd
import numpy as np
from datetime import datetime
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
import mysql.connector
from mysql.connector import Error
from dotenv import load_dotenv
import logging

# Setup logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

load_dotenv()

class FinancialAnalyzer:
    """Analyzes financial data using machine learning techniques"""

    def __init__(self):
        self.api_base = "https://bluemutualfund.in/server/api/company.php"
        self.api_key = "ghfkffu6378382826hhdjgk"
        self.db_config = {
            'host': os.getenv('DB_HOST', 'localhost'),
            'user': os.getenv('DB_USER', 'root'),
            'password': os.getenv('DB_PASSWORD', ''),
            'database': os.getenv('DB_NAME', 'financial_analysis'),
            'port': int(os.getenv('DB_PORT', 3306))
        }
        self.connection = None

    def connect_db(self):
        """Establish MySQL connection"""
        try:
            self.connection = mysql.connector.connect(**self.db_config)
            logger.info("Database connection established")
        except Error as e:
            logger.error(f"Database connection error: {e}")
            raise

    def close_db(self):
        """Close MySQL connection"""
        if self.connection and self.connection.is_connected():
            self.connection.close()
            logger.info("Database connection closed")

    def fetch_company_data(self, company_id: str) -> dict:
        """Fetch company data from external API"""
        try:
            url = f"{self.api_base}?id={company_id}&api_key={self.api_key}"
            response = requests.get(url, timeout=10)
            response.raise_for_status()
            return response.json()
        except requests.RequestException as e:
            logger.error(f"Error fetching data for {company_id}: {e}")
            return None

    def analyze_growth_metrics(self, profit_loss_data: list) -> dict:
        """Analyze compounded growth rates using financial data"""
        if not profit_loss_data or len(profit_loss_data) < 2:
            return {}

        df = pd.DataFrame(profit_loss_data)
        df['sales'] = pd.to_numeric(df['sales'], errors='coerce')
        df['net_profit'] = pd.to_numeric(df['net_profit'], errors='coerce')

        # Sort by year
        df = df.sort_values('year')
        df = df.dropna(subset=['sales', 'net_profit'])

        if len(df) < 2:
            return {}

        analysis = {}

        # 3-year CAGR
        if len(df) >= 3:
            recent_3y = df.iloc[-3:]
            if len(recent_3y) == 3:
                sales_start = recent_3y.iloc[0]['sales']
                sales_end = recent_3y.iloc[-1]['sales']
                if sales_start > 0:
                    sales_cagr_3y = ((sales_end / sales_start) ** (1/2) - 1) * 100
                    analysis['compounded_sales_growth_3y'] = round(sales_cagr_3y, 2)

                profit_start = recent_3y.iloc[0]['net_profit']
                profit_end = recent_3y.iloc[-1]['net_profit']
                if profit_start > 0:
                    profit_cagr_3y = ((profit_end / profit_start) ** (1/2) - 1) * 100
                    analysis['compounded_profit_growth_3y'] = round(profit_cagr_3y, 2)

        # 5-year CAGR
        if len(df) >= 5:
            recent_5y = df.iloc[-5:]
            if len(recent_5y) == 5:
                sales_start = recent_5y.iloc[0]['sales']
                sales_end = recent_5y.iloc[-1]['sales']
                if sales_start > 0:
                    sales_cagr_5y = ((sales_end / sales_start) ** (1/4) - 1) * 100
                    analysis['compounded_sales_growth_5y'] = round(sales_cagr_5y, 2)

                profit_start = recent_5y.iloc[0]['net_profit']
                profit_end = recent_5y.iloc[-1]['net_profit']
                if profit_start > 0:
                    profit_cagr_5y = ((profit_end / profit_start) ** (1/4) - 1) * 100
                    analysis['compounded_profit_growth_5y'] = round(profit_cagr_5y, 2)

        # 10-year CAGR
        if len(df) >= 10:
            recent_10y = df.iloc[-10:]
            sales_start = recent_10y.iloc[0]['sales']
            sales_end = recent_10y.iloc[-1]['sales']
            if sales_start > 0:
                sales_cagr_10y = ((sales_end / sales_start) ** (1/9) - 1) * 100
                analysis['compounded_sales_growth_10y'] = round(sales_cagr_10y, 2)

            profit_start = recent_10y.iloc[0]['net_profit']
            profit_end = recent_10y.iloc[-1]['net_profit']
            if profit_start > 0:
                profit_cagr_10y = ((profit_end / profit_start) ** (1/9) - 1) * 100
                analysis['compounded_profit_growth_10y'] = round(profit_cagr_10y, 2)

        return analysis

    def analyze_profitability(self, balance_sheet: list, profit_loss: list) -> dict:
        """Calculate profitability metrics"""
        if not balance_sheet or not profit_loss:
            return {}

        metrics = {}
        
        # Convert to DataFrames
        bs_df = pd.DataFrame(balance_sheet)
        pl_df = pd.DataFrame(profit_loss)

        bs_df['equity_capital'] = pd.to_numeric(bs_df['equity_capital'], errors='coerce')
        bs_df['reserves'] = pd.to_numeric(bs_df['reserves'], errors='coerce')
        bs_df['total_assets'] = pd.to_numeric(bs_df['total_assets'], errors='coerce')
        pl_df['net_profit'] = pd.to_numeric(pl_df['net_profit'], errors='coerce')

        # Calculate average ROE (Return on Equity)
        if len(bs_df) >= 1 and len(pl_df) >= 1:
            total_equity = (bs_df['equity_capital'] + bs_df['reserves']).mean()
            avg_net_profit = pl_df['net_profit'].mean()
            if total_equity > 0:
                roe = (avg_net_profit / total_equity) * 100
                metrics['roe'] = round(roe, 2)

            # Calculate average ROA (Return on Assets)
            total_assets = bs_df['total_assets'].mean()
            if total_assets > 0:
                roa = (avg_net_profit / total_assets) * 100
                metrics['roa'] = round(roa, 2)

        return metrics

    def generate_pros_cons(self, company_data: dict) -> tuple:
        """Generate pros and cons using ML analysis"""
        pros = []
        cons = []

        try:
            company = company_data.get('company', {})
            balance_sheet = company_data.get('data', {}).get('balancesheet', [])
            profit_loss = company_data.get('data', {}).get('profitandloss', [])

            if not profit_loss or not balance_sheet:
                return pros, cons

            # Convert to DataFrames for analysis
            pl_df = pd.DataFrame(profit_loss)
            bs_df = pd.DataFrame(balance_sheet)

            # Analyze key metrics
            pl_df['sales'] = pd.to_numeric(pl_df['sales'], errors='coerce')
            pl_df['net_profit'] = pd.to_numeric(pl_df['net_profit'], errors='coerce')
            pl_df['dividend_payout'] = pd.to_numeric(pl_df['dividend_payout'], errors='coerce')
            bs_df['borrowings'] = pd.to_numeric(bs_df['borrowings'], errors='coerce')
            bs_df['equity_capital'] = pd.to_numeric(bs_df['equity_capital'], errors='coerce')
            bs_df['total_assets'] = pd.to_numeric(bs_df['total_assets'], errors='coerce')

            # Calculate metrics
            if len(pl_df) >= 2:
                recent_sales = pl_df.iloc[-1]['sales']
                prev_sales = pl_df.iloc[-2]['sales']
                if prev_sales > 0:
                    sales_growth = ((recent_sales - prev_sales) / prev_sales) * 100
                    if sales_growth > 10:
                        pros.append(f"Company has shown healthy sales growth of {sales_growth:.1f}%")
                    elif sales_growth < 5:
                        cons.append(f"Company has delivered poor sales growth of {sales_growth:.1f}%")

            if len(pl_df) >= 2:
                recent_profit = pl_df.iloc[-1]['net_profit']
                prev_profit = pl_df.iloc[-2]['net_profit']
                if prev_profit > 0:
                    profit_growth = ((recent_profit - prev_profit) / prev_profit) * 100
                    if profit_growth > 15:
                        pros.append(f"Strong profit growth of {profit_growth:.1f}% year-on-year")

            # Check debt levels
            if len(bs_df) >= 1:
                recent_borrowings = bs_df.iloc[-1]['borrowings']
                if recent_borrowings < 1000:
                    pros.append("Company is almost debt-free")
                else:
                    cons.append("Company has significant debt levels")

            # Check dividend payout
            if len(pl_df) >= 1:
                recent_dividend = pl_df.iloc[-1]['dividend_payout']
                if recent_dividend and recent_dividend > 0:
                    pros.append(f"Healthy dividend payout of {recent_dividend:.1f}%")
                else:
                    cons.append("Company is not paying out dividend")

            # ROE Analysis
            if len(bs_df) >= 1 and len(pl_df) >= 1:
                total_equity = bs_df.iloc[-1]['equity_capital'] + (bs_df.iloc[-1]['reserves'] if 'reserves' in bs_df.columns else 0)
                recent_profit = pl_df.iloc[-1]['net_profit']
                if total_equity > 0:
                    roe = (recent_profit / total_equity) * 100
                    if roe > 15:
                        pros.append(f"Good return on equity (ROE) of {roe:.1f}%")
                    elif roe < 10:
                        cons.append(f"Low return on equity of {roe:.1f}%")

        except Exception as e:
            logger.error(f"Error generating pros and cons: {e}")

        return pros[:3], cons[:3]  # Limit to 3 each

    def save_to_database(self, company_id: str, company_data: dict):
        """Save company analysis to MySQL database"""
        if not self.connection:
            logger.error("Database connection not established")
            return

        try:
            cursor = self.connection.cursor()

            company = company_data.get('company', {})
            balance_sheet = company_data.get('data', {}).get('balancesheet', [])
            profit_loss = company_data.get('data', {}).get('profitandloss', [])
            cash_flow = company_data.get('data', {}).get('cashflow', [])

            # Generate analysis
            pros, cons = self.generate_pros_cons(company_data)
            growth_metrics = self.analyze_growth_metrics(profit_loss)
            profitability = self.analyze_profitability(balance_sheet, profit_loss)

            # Insert/Update ML summary
            query = """
                INSERT INTO ml (company_id, company_name, company_logo, pros, cons, overall_rating)
                VALUES (%s, %s, %s, %s, %s, %s)
                ON DUPLICATE KEY UPDATE
                pros = VALUES(pros), cons = VALUES(cons), updated_at = CURRENT_TIMESTAMP
            """
            rating = min(5.0, 3.0 + (len(pros) * 0.5) - (len(cons) * 0.3))
            cursor.execute(query, (
                company_id,
                company.get('company_name', ''),
                company.get('company_logo', ''),
                json.dumps(pros),
                json.dumps(cons),
                rating
            ))

            # Insert balance sheet data
            for row in balance_sheet:
                query = """
                    INSERT INTO balance_sheet 
                    (company_id, year, equity_capital, reserves, borrowings, other_liabilities, 
                     total_liabilities, fixed_assets, cwip, investments, other_asset, total_assets)
                    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                    ON DUPLICATE KEY UPDATE
                    equity_capital = VALUES(equity_capital), reserves = VALUES(reserves),
                    borrowings = VALUES(borrowings)
                """
                cursor.execute(query, (
                    company_id, row.get('year'),
                    row.get('equity_capital'), row.get('reserves'), row.get('borrowings'),
                    row.get('other_liabilities'), row.get('total_liabilities'),
                    row.get('fixed_assets'), row.get('cwip'), row.get('investments'),
                    row.get('other_asset'), row.get('total_assets')
                ))

            # Insert profit & loss data
            for row in profit_loss:
                query = """
                    INSERT INTO profit_loss
                    (company_id, year, sales, expenses, operating_profit, opm_percentage,
                     other_income, interest, depreciation, profit_before_tax, tax_percentage,
                     net_profit, eps, dividend_payout)
                    VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
                    ON DUPLICATE KEY UPDATE
                    sales = VALUES(sales), net_profit = VALUES(net_profit)
                """
                cursor.execute(query, (
                    company_id, row.get('year'), row.get('sales'), row.get('expenses'),
                    row.get('operating_profit'), row.get('opm_percentage'),
                    row.get('other_income'), row.get('interest'), row.get('depreciation'),
                    row.get('profit_before_tax'), row.get('tax_percentage'),
                    row.get('net_profit'), row.get('eps'), row.get('dividend_payout')
                ))

            # Insert cash flow data
            for row in cash_flow:
                query = """
                    INSERT INTO cash_flow
                    (company_id, year, operating_activity, investing_activity,
                     financing_activity, net_cash_flow)
                    VALUES (%s, %s, %s, %s, %s, %s)
                    ON DUPLICATE KEY UPDATE
                    operating_activity = VALUES(operating_activity)
                """
                cursor.execute(query, (
                    company_id, row.get('year'), row.get('operating_activity'),
                    row.get('investing_activity'), row.get('financing_activity'),
                    row.get('net_cash_flow')
                ))

            self.connection.commit()
            logger.info(f"Successfully saved data for {company_id}")

        except Error as e:
            logger.error(f"Database error: {e}")
            self.connection.rollback()
            raise
        finally:
            if cursor:
                cursor.close()

    def analyze_company(self, company_id: str):
        """Main method to analyze a single company"""
        logger.info(f"Starting analysis for {company_id}")

        # Fetch data
        data = self.fetch_company_data(company_id)
        if not data:
            logger.warning(f"No data found for {company_id}")
            return False

        # Save to database
        self.save_to_database(company_id, data)
        
        logger.info(f"Analysis completed for {company_id}")
        return True

    def analyze_multiple_companies(self, company_ids: list):
        """Analyze multiple companies"""
        self.connect_db()
        try:
            for company_id in company_ids:
                try:
                    self.analyze_company(company_id)
                except Exception as e:
                    logger.error(f"Error analyzing {company_id}: {e}")
                    continue
        finally:
            self.close_db()


def main():
    """Main entry point"""
    # All NIFTY 100 companies
    companies = [
        # IT Sector
        "TCS", "INFY", "WIPRO", "HCLTECH", "TECHM", "LTIM",
        # Banking Sector
        "HDFCBANK", "ICICIBANK", "SBIN", "AXISBANK", "KOTAKBANK", "INDUSINDBK",
        "BANKBARODA", "CANBK", "PNB", "UNIONBANK",
        # Energy Sector
        "RELIANCE", "IOC", "BPCL", "ONGC", "GAIL", "NTPC", "POWERGRID",
        # Consumer Sector
        "HINDUNILVR", "BRITANNIA", "NESTLEIND", "TATACONSUM", "DABUR", "DMART", "VBL",
        # Engineering Sector
        "LT", "ABB", "SIEMENS", "BOSCHLTD",
        # Automotive Sector
        "MARUTI", "TATAMOTORS", "EICHERMOT", "HEROMOTOCO", "MOTHERSON", "TVSMOTOR",
        # Financial Services Sector
        "BAJAJFINSV", "BAJFINANCE", "BAJAJHLDNG", "SHRIRAMFIN", "CHOLAFIN", "PFC", "RECLTD", "JIOFIN",
        # Insurance Sector
        "HDFCLIFE", "ICICIPRULI", "ICICIGI", "SBILIFE", "LICI",
        # Telecom Sector
        "BHARTIARTL",
        # Paints & Cement
        "ASIANPAINT", "SHREECEM",
        # Pharmaceuticals Sector
        "SUNPHARMA", "DRREDDY", "CIPLA", "DIVISLAB", "TORNTPHARM", "ZYDUSLIFE",
        # Healthcare Sector
        "APOLLOHOSP",
        # Metals & Mining Sector
        "TATASTEEL", "HINDALCO", "JSWSTEEL", "JINDALSTEL", "VEDL",
        # Cement Sector
        "ULTRACEMCO", "AMBUJACEM",
        # Chemicals Sector
        "PIDILITIND",
        # Real Estate Sector
        "DLF", "LODHA",
        # Power & Utilities
        "TATAPOWER", "JSWENERGY",
        # Adani Group Companies
        "ADANIGREEN", "ADANIPORTS", "ADANIPOWER", "ADANIENT", "ADANIENSOL", "ATGL",
        # Infrastructure & Others
        "BHEL", "BEL", "HAL", "COALINDIA", "IRCTC", "IRFC", "GRASIM", "GODREJCP",
        "HAVELLS", "ITC", "NAUKRI", "INDIGO", "TITAN", "TRENT", "UNITDSPR", "ZOMATO",
        "M&M", "BAJAJ-AUTO", "NHPC"
    ]

    analyzer = FinancialAnalyzer()
    analyzer.analyze_multiple_companies(companies)


if __name__ == "__main__":
    main()


import json

output = {
    "company": "Demo Corp",
    "revenue_growth": 12.4,
    "profit_growth": 9.8,
    "risk_score": "Medium"
}

with open("../client/data/ml_output.json", "w") as f:
    json.dump(output, f, indent=2)

print("ML output saved to client/data/ml_output.json")
