export interface Company {
  id: string;
  symbol: string;
  name: string;
  sector: string;
  website: string;
  logo: string;
}

export const NIFTY100_COMPANIES: Company[] = [
  // IT Sector
  { id: "TCS", symbol: "TCS", name: "Tata Consultancy Services", sector: "IT", website: "https://www.tcs.com/", logo: "https://www.tcs.com/content/dam/tcscom/images/tcs-logo-mobile.svg" },
  { id: "INFY", symbol: "INFY", name: "Infosys", sector: "IT", website: "https://www.infosys.com/", logo: "https://www.infosys.com/-/media/infosys-website/images/infosys-logo.svg" },
  { id: "WIPRO", symbol: "WIPRO", name: "Wipro", sector: "IT", website: "https://www.wipro.com/", logo: "https://www.wipro.com/content/dam/nexus/en/client-logo/wipro-logo-blue.svg" },
  { id: "HCLTECH", symbol: "HCLTECH", name: "HCL Technologies", sector: "IT", website: "https://www.hcltech.com/", logo: "https://www.hcltech.com/content/dam/hcl-infosys-com/logo/hcl-logo.svg" },
  { id: "TECHM", symbol: "TECHM", name: "Tech Mahindra", sector: "IT", website: "https://www.techmahindra.com/", logo: "https://www.techmahindra.com/content/dam/techmahindra-website/images/logos/tech-m-logo.svg" },
  { id: "LTIM", symbol: "LTIM", name: "LTIMindtree", sector: "IT", website: "https://www.ltimindtree.com/", logo: "https://www.ltimindtree.com/content/dam/ltimindtree/logo/ltim-logo.svg" },

  // Banking Sector
  { id: "HDFCBANK", symbol: "HDFCBANK", name: "HDFC Bank", sector: "Banking", website: "https://www.hdfcbank.com/", logo: "https://www.hdfcbank.com/content/dam/hdfc-bank/logo/logo.svg" },
  { id: "ICICIBANK", symbol: "ICICIBANK", name: "ICICI Bank", sector: "Banking", website: "https://www.icicibank.com/", logo: "https://www.icicibank.com/content/dam/icici-bank/logo/icici-logo.svg" },
  { id: "SBIN", symbol: "SBIN", name: "State Bank of India", sector: "Banking", website: "https://sbi.co.in/", logo: "https://sbi.co.in/content/dam/sbiweb/images/logo/sbi-logo.svg" },
  { id: "AXISBANK", symbol: "AXISBANK", name: "Axis Bank", sector: "Banking", website: "https://www.axisbank.com/", logo: "https://www.axisbank.com/content/dam/axis-bank/logo/axis-logo.svg" },
  { id: "KOTAKBANK", symbol: "KOTAKBANK", name: "Kotak Mahindra Bank", sector: "Banking", website: "https://www.kotak.com/", logo: "https://www.kotak.com/content/dam/kotak-bank/logo/kotak-logo.svg" },
  { id: "INDUSINDBK", symbol: "INDUSINDBK", name: "IndusInd Bank", sector: "Banking", website: "https://www.indusind.com/", logo: "https://www.indusind.com/content/dam/indusind-bank/logo/logo.svg" },
  { id: "BANKBARODA", symbol: "BANKBARODA", name: "Bank of Baroda", sector: "Banking", website: "https://www.bankofbaroda.co.in/", logo: "https://www.bankofbaroda.co.in/content/dam/bob/logo/bob-logo.svg" },
  { id: "CANBK", symbol: "CANBK", name: "Canara Bank", sector: "Banking", website: "https://www.canarabank.com/", logo: "https://www.canarabank.com/content/dam/canara-bank/logo/canara-logo.svg" },
  { id: "PNB", symbol: "PNB", name: "Punjab National Bank", sector: "Banking", website: "https://www.pnbindia.in/", logo: "https://www.pnbindia.in/content/dam/pnb/logo/pnb-logo.svg" },
  { id: "UNIONBANK", symbol: "UNIONBANK", name: "Union Bank of India", sector: "Banking", website: "https://www.unionbankofindia.co.in/", logo: "https://www.unionbankofindia.co.in/content/dam/union-bank/logo/logo.svg" },

  // Energy Sector
  { id: "RELIANCE", symbol: "RELIANCE", name: "Reliance Industries", sector: "Energy", website: "https://www.ril.com/", logo: "https://www.ril.com/content/dam/reliance/logo/ril-logo.svg" },
  { id: "IOC", symbol: "IOC", name: "Indian Oil Corporation", sector: "Energy", website: "https://www.iocl.com/", logo: "https://www.iocl.com/content/dam/ioc/logo/ioc-logo.svg" },
  { id: "BPCL", symbol: "BPCL", name: "Bharat Petroleum Corporation", sector: "Energy", website: "https://www.bharatpetroleum.in/", logo: "https://www.bharatpetroleum.in/content/dam/bpcl/logo/bpcl-logo.svg" },
  { id: "ONGC", symbol: "ONGC", name: "Oil & Natural Gas Corpn", sector: "Energy", website: "https://www.ongcindia.com/", logo: "https://www.ongcindia.com/content/dam/ongc/logo/ongc-logo.svg" },
  { id: "GAIL", symbol: "GAIL", name: "GAIL (India) Ltd", sector: "Energy", website: "https://gailonline.com/", logo: "https://gailonline.com/content/dam/gail/logo/gail-logo.svg" },
  { id: "NTPC", symbol: "NTPC", name: "NTPC Ltd", sector: "Energy", website: "https://ntpc.co.in/", logo: "https://ntpc.co.in/content/dam/ntpc/logo/ntpc-logo.svg" },
  { id: "POWERGRID", symbol: "POWERGRID", name: "Power Grid Corporation of India", sector: "Energy", website: "https://www.powergrid.in/", logo: "https://www.powergrid.in/content/dam/power-grid/logo/logo.svg" },

  // Consumer Sector
  { id: "HINDUNILVR", symbol: "HINDUNILVR", name: "Hindustan Unilever", sector: "Consumer", website: "https://www.hul.co.in/", logo: "https://www.hul.co.in/content/dam/hul/logo/hul-logo.svg" },
  { id: "BRITANNIA", symbol: "BRITANNIA", name: "Britannia Industries", sector: "Consumer", website: "https://www.britannia.co.in/", logo: "https://www.britannia.co.in/content/dam/britannia/logo/britannia-logo.svg" },
  { id: "NESTLEIND", symbol: "NESTLEIND", name: "Nestle India", sector: "Consumer", website: "https://www.nestle.in/", logo: "https://www.nestle.in/content/dam/nestle/logo/nestle-logo.svg" },
  { id: "TATACONSUM", symbol: "TATACONSUM", name: "Tata Consumer Products", sector: "Consumer", website: "https://www.tataconsumer.com/", logo: "https://www.tataconsumer.com/content/dam/tata-consumer/logo/logo.svg" },
  { id: "DABUR", symbol: "DABUR", name: "Dabur India", sector: "Consumer", website: "https://www.dabur.com/", logo: "https://www.dabur.com/content/dam/dabur/logo/dabur-logo.svg" },
  { id: "DMART", symbol: "DMART", name: "Avenue Supermarts Ltd", sector: "Consumer", website: "https://www.dmartindia.com/", logo: "https://www.dmartindia.com/content/dam/dmart/logo/dmart-logo.svg" },
  { id: "VBL", symbol: "VBL", name: "Varun Beverages", sector: "Consumer", website: "https://www.varunbeverages.com/", logo: "https://www.varunbeverages.com/content/dam/varun-beverages/logo/logo.svg" },

  // Engineering Sector
  { id: "LT", symbol: "LT", name: "Larsen & Toubro", sector: "Engineering", website: "https://www.larsentoubro.com/", logo: "https://www.larsentoubro.com/content/dam/lt/logo/lt-logo.svg" },
  { id: "ABB", symbol: "ABB", name: "Abbott India", sector: "Engineering", website: "https://www.abbott.co.in/", logo: "https://www.abbott.co.in/content/dam/abbott/logo/abbott-logo.svg" },
  { id: "SIEMENS", symbol: "SIEMENS", name: "Siemens Ltd", sector: "Engineering", website: "https://www.siemens.com/in/", logo: "https://www.siemens.com/content/dam/siemens/logo/siemens-logo.svg" },
  { id: "BOSCHLTD", symbol: "BOSCHLTD", name: "Bosch Ltd", sector: "Engineering", website: "https://www.bosch.in/", logo: "https://www.bosch.in/content/dam/bosch/logo/bosch-logo.svg" },

  // Automotive Sector
  { id: "MARUTI", symbol: "MARUTI", name: "Maruti Suzuki India", sector: "Automotive", website: "https://www.marutisuzuki.com/", logo: "https://www.marutisuzuki.com/content/dam/maruti/logo/maruti-logo.svg" },
  { id: "TATAMOTORS", symbol: "TATAMOTORS", name: "Tata Motors", sector: "Automotive", website: "https://www.tatamotors.com/", logo: "https://www.tatamotors.com/content/dam/tata-motors/logo/logo.svg" },
  { id: "EICHERMOT", symbol: "EICHERMOT", name: "Eicher Motors", sector: "Automotive", website: "https://www.eicher.in/", logo: "https://www.eicher.in/content/dam/eicher/logo/eicher-logo.svg" },
  { id: "HEROMOTOCO", symbol: "HEROMOTOCO", name: "Hero MotoCorp", sector: "Automotive", website: "https://www.heromotocorp.com/", logo: "https://www.heromotocorp.com/content/dam/hero/logo/hero-logo.svg" },
  { id: "MOTHERSON", symbol: "MOTHERSON", name: "Samvardhana Motherson International", sector: "Automotive", website: "https://www.motherson.com/", logo: "https://www.motherson.com/content/dam/motherson/logo/logo.svg" },
  { id: "TVSMOTOR", symbol: "TVSMOTOR", name: "TVS Motor Company", sector: "Automotive", website: "https://www.tvsmotor.com/", logo: "https://www.tvsmotor.com/content/dam/tvs/logo/tvs-logo.svg" },

  // Financial Services Sector
  { id: "BAJAJFINSV", symbol: "BAJAJFINSV", name: "Bajaj Finserv", sector: "Financial Services", website: "https://www.bajajfinserv.in/", logo: "https://www.bajajfinserv.in/content/dam/bajaj-finserv/logo/logo.svg" },
  { id: "BAJFINANCE", symbol: "BAJFINANCE", name: "Bajaj Finance", sector: "Financial Services", website: "https://www.bajajfinserv.in/", logo: "https://www.bajajfinserv.in/content/dam/bajaj-finance/logo/logo.svg" },
  { id: "BAJAJHLDNG", symbol: "BAJAJHLDNG", name: "Bajaj Holdings & Investment", sector: "Financial Services", website: "https://www.bhil.in/", logo: "https://www.bhil.in/content/dam/bhil/logo/logo.svg" },
  { id: "SHRIRAMFIN", symbol: "SHRIRAMFIN", name: "Shriram Finance", sector: "Financial Services", website: "https://www.shriramfinance.in/", logo: "https://www.shriramfinance.in/content/dam/shriram-finance/logo/logo.svg" },
  { id: "CHOLAFIN", symbol: "CHOLAFIN", name: "Cholamandalam Investment & Finance", sector: "Financial Services", website: "https://www.cholamandalam.com/", logo: "https://www.cholamandalam.com/content/dam/chola/logo/logo.svg" },
  { id: "PFC", symbol: "PFC", name: "Power Finance Corporation", sector: "Financial Services", website: "https://www.pfcindia.com/", logo: "https://www.pfcindia.com/content/dam/pfc/logo/pfc-logo.svg" },
  { id: "RECLTD", symbol: "RECLTD", name: "REC Ltd", sector: "Financial Services", website: "https://recindia.nic.in/", logo: "https://recindia.nic.in/content/dam/rec/logo/rec-logo.svg" },
  { id: "JIOFIN", symbol: "JIOFIN", name: "Jio Financial Services", sector: "Financial Services", website: "https://www.jfs.in/", logo: "https://www.jfs.in/content/dam/jio/logo/logo.svg" },

  // Insurance Sector
  { id: "HDFCLIFE", symbol: "HDFCLIFE", name: "HDFC Life Insurance", sector: "Insurance", website: "https://www.hdfclife.com/", logo: "https://www.hdfclife.com/content/dam/hdfc-life/logo/logo.svg" },
  { id: "ICICIPRULI", symbol: "ICICIPRULI", name: "ICICI Prudential Life Insurance", sector: "Insurance", website: "https://www.iciciprulife.com/", logo: "https://www.iciciprulife.com/content/dam/icici-pru/logo/logo.svg" },
  { id: "ICICIGI", symbol: "ICICIGI", name: "ICICI Lombard General Insurance", sector: "Insurance", website: "https://www.icicilombard.com/", logo: "https://www.icicilombard.com/content/dam/icici-lombard/logo/logo.svg" },
  { id: "SBILIFE", symbol: "SBILIFE", name: "SBI Life Insurance", sector: "Insurance", website: "https://www.sbilife.co.in/", logo: "https://www.sbilife.co.in/content/dam/sbi-life/logo/logo.svg" },
  { id: "LICI", symbol: "LICI", name: "Life Insurance Corporation of India", sector: "Insurance", website: "https://www.licindia.in/", logo: "https://www.licindia.in/content/dam/lic/logo/lic-logo.svg" },

  // Telecom Sector
  { id: "BHARTIARTL", symbol: "BHARTIARTL", name: "Bharti Airtel", sector: "Telecom", website: "https://www.airtel.in/", logo: "https://www.airtel.in/content/dam/airtel/logo/airtel-logo.svg" },

  // Paints Sector
  { id: "ASIANPAINT", symbol: "ASIANPAINT", name: "Asian Paints", sector: "Paints", website: "https://www.asianpaints.com/", logo: "https://www.asianpaints.com/content/dam/asian-paints/logo/asian-paints-logo.svg" },
  { id: "SHREECEM", symbol: "SHREECEM", name: "Shree Cement", sector: "Paints & Cement", website: "https://www.shreecement.com/", logo: "https://www.shreecement.com/content/dam/shree-cement/logo/logo.svg" },

  // Pharmaceuticals Sector
  { id: "SUNPHARMA", symbol: "SUNPHARMA", name: "Sun Pharmaceuticals", sector: "Pharmaceuticals", website: "https://sunpharma.com/", logo: "https://sunpharma.com/content/dam/sun-pharma/logo/logo.svg" },
  { id: "DRREDDY", symbol: "DRREDDY", name: "Dr Reddy's Laboratories", sector: "Pharmaceuticals", website: "https://www.drreddys.com/", logo: "https://www.drreddys.com/content/dam/dr-reddy/logo/logo.svg" },
  { id: "CIPLA", symbol: "CIPLA", name: "Cipla", sector: "Pharmaceuticals", website: "https://www.cipla.com/", logo: "https://www.cipla.com/content/dam/cipla/logo/cipla-logo.svg" },
  { id: "DIVISLAB", symbol: "DIVISLAB", name: "Divis Laboratories", sector: "Pharmaceuticals", website: "https://www.divislaboratories.com/", logo: "https://www.divislaboratories.com/content/dam/divis/logo/logo.svg" },
  { id: "TORNTPHARM", symbol: "TORNTPHARM", name: "Torrent Pharmaceuticals", sector: "Pharmaceuticals", website: "https://www.torrentpharma.com/", logo: "https://www.torrentpharma.com/content/dam/torrent/logo/logo.svg" },
  { id: "ZYDUSLIFE", symbol: "ZYDUSLIFE", name: "Zydus Lifesciences", sector: "Pharmaceuticals", website: "https://www.zyduscadila.com/", logo: "https://www.zyduscadila.com/content/dam/zydus/logo/logo.svg" },

  // Healthcare Sector
  { id: "APOLLOHOSP", symbol: "APOLLOHOSP", name: "Apollo Hospitals", sector: "Healthcare", website: "https://www.apollohospitals.com/", logo: "https://www.apollohospitals.com/content/dam/apollo/logo/apollo-logo.svg" },

  // Metals & Mining Sector
  { id: "TATASTEEL", symbol: "TATASTEEL", name: "Tata Steel", sector: "Metals & Mining", website: "https://www.tatasteel.com/", logo: "https://www.tatasteel.com/content/dam/tata-steel/logo/logo.svg" },
  { id: "HINDALCO", symbol: "HINDALCO", name: "Hindalco Industries", sector: "Metals & Mining", website: "https://www.hindalco.com/", logo: "https://www.hindalco.com/content/dam/hindalco/logo/logo.svg" },
  { id: "JSWSTEEL", symbol: "JSWSTEEL", name: "JSW Steel", sector: "Metals & Mining", website: "https://www.jswsteel.in/", logo: "https://www.jswsteel.in/content/dam/jsw-steel/logo/logo.svg" },
  { id: "JINDALSTEL", symbol: "JINDALSTEL", name: "Jindal Steel & Power", sector: "Metals & Mining", website: "https://www.jindalsteelpower.com/", logo: "https://www.jindalsteelpower.com/content/dam/jindal/logo/logo.svg" },
  { id: "VEDL", symbol: "VEDL", name: "Vedanta Ltd", sector: "Metals & Mining", website: "https://www.vedantalimited.com/", logo: "https://www.vedantalimited.com/content/dam/vedanta/logo/logo.svg" },

  // Cement Sector
  { id: "ULTRACEMCO", symbol: "ULTRACEMCO", name: "UltraTech Cement", sector: "Cement", website: "https://www.ultratechcement.com/", logo: "https://www.ultratechcement.com/content/dam/ultratech/logo/logo.svg" },
  { id: "AMBUJACEM", symbol: "AMBUJACEM", name: "Ambuja Cements", sector: "Cement", website: "https://www.ambujacement.com/", logo: "https://www.ambujacement.com/content/dam/ambuja/logo/logo.svg" },

  // Chemicals & Fertilizers Sector
  { id: "PIDILITIND", symbol: "PIDILITIND", name: "Pidilite Industries", sector: "Chemicals", website: "https://www.pidilite.com/", logo: "https://www.pidilite.com/content/dam/pidilite/logo/logo.svg" },

  // Real Estate Sector
  { id: "DLF", symbol: "DLF", name: "DLF Ltd", sector: "Real Estate", website: "https://www.dlf.in/", logo: "https://www.dlf.in/content/dam/dlf/logo/dlf-logo.svg" },
  { id: "LODHA", symbol: "LODHA", name: "Macrotech Developers Ltd", sector: "Real Estate", website: "https://www.lodhagroup.com/", logo: "https://www.lodhagroup.com/content/dam/lodha/logo/logo.svg" },

  // Power & Utilities Sector
  { id: "TATAPOWER", symbol: "TATAPOWER", name: "Tata Power Company", sector: "Power", website: "https://www.tatapower.com/", logo: "https://www.tatapower.com/content/dam/tata-power/logo/logo.svg" },
  { id: "JSWENERGY", symbol: "JSWENERGY", name: "JSW Energy", sector: "Power", website: "https://www.jsw.in/", logo: "https://www.jsw.in/content/dam/jsw-energy/logo/logo.svg" },

  // Adani Group Companies
  { id: "ADANIGREEN", symbol: "ADANIGREEN", name: "Adani Green Energy", sector: "Power", website: "https://www.adanigreenenergy.com/", logo: "https://www.adanigreenenergy.com/content/dam/adani-green/logo/logo.svg" },
  { id: "ADANIPORTS", symbol: "ADANIPORTS", name: "Adani Ports & Special Economic Zone", sector: "Infrastructure", website: "https://www.adaniports.com/", logo: "https://www.adaniports.com/content/dam/adani-ports/logo/logo.svg" },
  { id: "ADANIPOWER", symbol: "ADANIPOWER", name: "Adani Power", sector: "Power", website: "https://www.adani.com/", logo: "https://www.adani.com/content/dam/adani/logo/logo.svg" },
  { id: "ADANIENT", symbol: "ADANIENT", name: "Adani Enterprises", sector: "Conglomerate", website: "https://www.adanienterprises.com/", logo: "https://www.adanienterprises.com/content/dam/adani-enterprises/logo/logo.svg" },
  { id: "ADANIENSOL", symbol: "ADANIENSOL", name: "Adani Energy Solutions", sector: "Energy", website: "https://www.adanienergysolutions.com/", logo: "https://www.adanienergysolutions.com/content/dam/adani-ensol/logo/logo.svg" },
  { id: "ATGL", symbol: "ATGL", name: "Adani Total Gas", sector: "Energy", website: "https://www.adanigas.com/", logo: "https://www.adanigas.com/content/dam/atgl/logo/logo.svg" },

  // Infrastructure & Others
  { id: "BHEL", symbol: "BHEL", name: "Bharat Heavy Electricals Limited", sector: "Engineering", website: "https://www.bhel.com/", logo: "https://www.bhel.com/content/dam/bhel/logo/bhel-logo.svg" },
  { id: "BEL", symbol: "BEL", name: "Bharat Electronics Ltd", sector: "Defense", website: "https://www.bel-india.in/", logo: "https://www.bel-india.in/content/dam/bel/logo/bel-logo.svg" },
  { id: "HAL", symbol: "HAL", name: "Hindustan Aeronautics Ltd", sector: "Defense", website: "https://hal-india.co.in/", logo: "https://hal-india.co.in/content/dam/hal/logo/hal-logo.svg" },
  { id: "COALINDIA", symbol: "COALINDIA", name: "Coal India Ltd", sector: "Mining", website: "https://www.coalindia.in/", logo: "https://www.coalindia.in/content/dam/coal-india/logo/logo.svg" },
  { id: "IRCTC", symbol: "IRCTC", name: "Indian Railway Catering & Tourism Corporation", sector: "Transport", website: "https://www.irctc.com/", logo: "https://www.irctc.com/content/dam/irctc/logo/logo.svg" },
  { id: "IRFC", symbol: "IRFC", name: "Indian Railway Finance Corporation", sector: "Finance", website: "https://irfc.co.in/", logo: "https://irfc.co.in/content/dam/irfc/logo/logo.svg" },
  { id: "GRASIM", symbol: "GRASIM", name: "Grasim Industries Ltd", sector: "Conglomerate", website: "https://www.grasim.com/", logo: "https://www.grasim.com/content/dam/grasim/logo/logo.svg" },
  { id: "GODREJCP", symbol: "GODREJCP", name: "Godrej Consumer Products", sector: "Consumer", website: "https://www.godrejcp.com/", logo: "https://www.godrejcp.com/content/dam/godrej/logo/logo.svg" },
  { id: "HAVELLS", symbol: "HAVELLS", name: "Havells India Ltd", sector: "Engineering", website: "https://havells.com/", logo: "https://havells.com/content/dam/havells/logo/havells-logo.svg" },
  { id: "ITC", symbol: "ITC", name: "ITC Ltd", sector: "Conglomerate", website: "https://www.itcportal.com/", logo: "https://www.itcportal.com/content/dam/itc/logo/itc-logo.svg" },
  { id: "NAUKRI", symbol: "NAUKRI", name: "Info Edge (India) Ltd", sector: "Internet", website: "https://www.infoedge.in/", logo: "https://www.infoedge.in/content/dam/info-edge/logo/logo.svg" },
  { id: "INDIGO", symbol: "INDIGO", name: "Interglobe Aviation Ltd", sector: "Aviation", website: "https://www.goindigo.in/", logo: "https://www.goindigo.in/content/dam/indigo/logo/indigo-logo.svg" },
  { id: "TITAN", symbol: "TITAN", name: "Titan Company Ltd", sector: "Consumer", website: "https://www.titancompany.in/", logo: "https://www.titancompany.in/content/dam/titan/logo/titan-logo.svg" },
  { id: "TRENT", symbol: "TRENT", name: "Trent Ltd", sector: "Retail", website: "https://trentlimited.com/", logo: "https://trentlimited.com/content/dam/trent/logo/logo.svg" },
  { id: "UNITDSPR", symbol: "UNITDSPR", name: "United Spirits Ltd", sector: "Beverages", website: "https://www.diageoindia.com/", logo: "https://www.diageoindia.com/content/dam/diageo/logo/logo.svg" },
  { id: "ZOMATO", symbol: "ZOMATO", name: "Zomato Ltd", sector: "Internet", website: "https://www.zomato.com/", logo: "https://www.zomato.com/content/dam/zomato/logo/zomato-logo.svg" },
  { id: "M&M", symbol: "M&M", name: "Mahindra & Mahindra Ltd", sector: "Automotive", website: "https://auto.mahindra.com/", logo: "https://auto.mahindra.com/content/dam/mahindra/logo/logo.svg" },
  { id: "BAJAJ-AUTO", symbol: "BAJAJ-AUTO", name: "Bajaj Auto Ltd", sector: "Automotive", website: "https://www.bajajauto.com/", logo: "https://www.bajajauto.com/content/dam/bajaj-auto/logo/logo.svg" },
  { id: "NHPC", symbol: "NHPC", name: "NHPC Ltd", sector: "Power", website: "https://www.nhpcindia.com/", logo: "https://www.nhpcindia.com/content/dam/nhpc/logo/logo.svg" },
];
