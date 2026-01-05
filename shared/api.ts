/**
 * Shared code between client and server
 * Useful to share types between client and server
 * and/or small pure JS functions that can be used on both client and server
 */

/**
 * Example response type for /api/demo
 */
export interface DemoResponse {
  message: string;
}

/**
 * Company financial data response
 */
export interface CompanyResponse {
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
    balancesheet: Array<Record<string, unknown>>;
    profitandloss: Array<Record<string, unknown>>;
    cashflow: Array<Record<string, unknown>>;
    analysis: Array<Record<string, unknown>>;
    prosandcons: Array<Record<string, unknown>>;
    documents: Array<Record<string, unknown>>;
  };
}
