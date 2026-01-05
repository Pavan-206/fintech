import mlData from "../data/ml_output.json";

export default function Dashboard() {
  return (
    <div>
      <h2>{mlData.company}</h2>
      <p>Revenue Growth: {mlData.revenue_growth}%</p>
      <p>Profit Growth: {mlData.profit_growth}%</p>
      <p>Risk Score: {mlData.risk_score}</p>
    </div>
  );
}
