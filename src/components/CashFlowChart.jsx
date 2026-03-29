import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts';

const fmtDollar = (v) => '$' + Math.round(v).toLocaleString('en-US');

function CashFlowChart({ data }) {
  return (
    <div className="card">
      <h2 className="card-title">Cumulative Cash Flow</h2>
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={data} margin={{ top: 8, right: 16, left: 16, bottom: 8 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="month"
            label={{ value: 'Month', position: 'insideBottom', offset: -2, fontSize: 12 }}
            tick={{ fontSize: 12 }}
          />
          <YAxis
            tickFormatter={fmtDollar}
            tick={{ fontSize: 11 }}
            width={90}
          />
          <Tooltip formatter={(v) => fmtDollar(v)} labelFormatter={(l) => `Month ${l}`} />
          <ReferenceLine y={0} stroke="#9ca3af" strokeDasharray="6 3" label={{ value: 'Break-even', fill: '#6b7280', fontSize: 11 }} />
          <Line
            type="monotone"
            dataKey="cashFlow"
            stroke="#2563eb"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CashFlowChart;
