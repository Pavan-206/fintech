import { RequestHandler } from "express";
import { CompanyResponse } from "@shared/api";
import { generateProsAndCons, generateChartLink } from "../utils/analysis";

const EXTERNAL_API_BASE = "https://bluemutualfund.in/server/api/company.php";
const API_KEY = "ghfkffu6378382826hhdjgk";

export const handleCompanyData: RequestHandler = async (req, res) => {
  try {
    let { companyId } = req.params;

    if (!companyId) {
      res.status(400).json({ error: "Company ID is required" });
      return;
    }

    // Normalize company ID - trim and uppercase
    companyId = companyId.trim().toUpperCase();

    // Log the request for debugging
    console.log(`Fetching company data for: ${companyId}`);

    // Fetch data from external API with timeout
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const response = await fetch(
      `${EXTERNAL_API_BASE}?id=${encodeURIComponent(companyId)}&api_key=${API_KEY}`,
      { signal: controller.signal }
    );

    clearTimeout(timeoutId);

    if (!response.ok) {
      console.error(
        `External API returned status ${response.status} for company: ${companyId}`
      );
      res.status(404).json({
        error: "Company not found",
        details: `The external API returned status ${response.status}`
      });
      return;
    }

    const text = await response.text();
    let data: CompanyResponse;

    try {
      data = JSON.parse(text);
    } catch (parseError) {
      console.error("Failed to parse API response:", text.substring(0, 200));
      res.status(500).json({ error: "Invalid response format from external API" });
      return;
    }

    // Validate response structure
    if (!data.company || !data.data) {
      console.error("Response missing required fields:", { hasCompany: !!data.company, hasData: !!data.data });
      res.status(500).json({ error: "Invalid response structure from external API" });
      return;
    }

    // Override chart_link to use Screener.in (provides real-time live data for all companies)
    data.company.chart_link = generateChartLink(companyId);

    // Generate pros and cons if not present or enhance existing data
    if (!data.data.prosandcons || data.data.prosandcons.length === 0) {
      const { pros, cons } = generateProsAndCons(data.data);
      data.data.prosandcons = [{ pros: pros.join("\n"), cons: cons.join("\n") }];
    }

    res.json(data);
  } catch (error) {
    if (error instanceof Error) {
      console.error("Error fetching company data:", error.message);
      if (error.name === "AbortError") {
        res.status(504).json({ error: "Request timeout" });
        return;
      }
    }
    res.status(500).json({
      error: "Failed to fetch company data",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
};
