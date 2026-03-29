const fmt = (n) =>
  '$' + Math.round(n).toLocaleString('en-US');

function Results({ roiPercent, paybackPeriod, totalNetProfit, monthlyNetProfit }) {
  const roiPositive = roiPercent >= 0;

  return (
    <div className="card">
      <h2 className="card-title">Results</h2>
      <div className="metrics">
        <div className="metric">
          <span className="metric-label">ROI</span>
          <span className={`metric-value ${roiPositive ? 'positive' : 'negative'}`}>
            {roiPercent.toFixed(1)}%
          </span>
        </div>
        <div className="metric">
          <span className="metric-label">Payback Period</span>
          <span className="metric-value">
            {paybackPeriod === 'Never' ? 'Never' : `${paybackPeriod} mo`}
          </span>
        </div>
        <div className="metric">
          <span className="metric-label">Total Net Profit</span>
          <span className={`metric-value ${totalNetProfit >= 0 ? 'positive' : 'negative'}`}>
            {fmt(totalNetProfit)}
          </span>
        </div>
        <div className="metric">
          <span className="metric-label">Monthly Net Profit</span>
          <span className={`metric-value ${monthlyNetProfit >= 0 ? 'positive' : 'negative'}`}>
            {fmt(monthlyNetProfit)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Results;
