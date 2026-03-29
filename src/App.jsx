import { useState } from 'react';
import InputForm from './components/InputForm';
import Results from './components/Results';
import CashFlowChart from './components/CashFlowChart';
import { calculateROI } from './utils/calculations';
import './App.css';

const DEFAULTS = {
  initialInvestment: 100000,
  monthlyRevenue: 15000,
  monthlyCosts: 5000,
  period: 12,
};

function App() {
  const [values, setValues] = useState(DEFAULTS);
  const { roiPercent, paybackPeriod, totalNetProfit, monthlyNetProfit, cashFlowData } =
    calculateROI(values);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Business ROI Calculator</h1>
        <p>Enter your project numbers to see your return on investment</p>
      </header>
      <main className="app-layout">
        <aside className="app-left">
          <InputForm values={values} onChange={setValues} />
        </aside>
        <section className="app-right">
          <Results
            roiPercent={roiPercent}
            paybackPeriod={paybackPeriod}
            totalNetProfit={totalNetProfit}
            monthlyNetProfit={monthlyNetProfit}
          />
          <CashFlowChart data={cashFlowData} />
        </section>
      </main>
    </div>
  );
}

export default App;
