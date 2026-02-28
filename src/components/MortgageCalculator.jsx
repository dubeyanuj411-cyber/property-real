import { useState } from 'react';
import Input from './ui/Input';
import Button from './ui/Button';

export default function MortgageCalculator({ propertyPrice }) {
  const [loanAmount, setLoanAmount] = useState(propertyPrice * 0.8);
  const [interestRate, setInterestRate] = useState(3.5);
  const [loanTerm, setLoanTerm] = useState(30);
  const [monthlyPayment, setMonthlyPayment] = useState(null);

  const calculatePayment = () => {
    const principal = parseFloat(loanAmount);
    const rate = parseFloat(interestRate) / 100 / 12;
    const payments = parseFloat(loanTerm) * 12;
    
    const payment = principal * (rate * Math.pow(1 + rate, payments)) / (Math.pow(1 + rate, payments) - 1);
    setMonthlyPayment(payment.toFixed(2));
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg sticky top-4">
      <h3 className="text-xl font-semibold mb-4">Mortgage Calculator</h3>
      <div className="space-y-4">
        <Input
          label="Loan Amount ($)"
          type="number"
          value={loanAmount}
          onChange={(e) => setLoanAmount(e.target.value)}
        />
        <Input
          label="Interest Rate (%)"
          type="number"
          step="0.1"
          value={interestRate}
          onChange={(e) => setInterestRate(e.target.value)}
        />
        <Input
          label="Loan Term (years)"
          type="number"
          value={loanTerm}
          onChange={(e) => setLoanTerm(e.target.value)}
        />
        <Button onClick={calculatePayment} className="w-full">
          Calculate
        </Button>
        {monthlyPayment && (
          <div className="mt-4 p-4 bg-blue-50 rounded">
            <p className="text-sm text-gray-600">Estimated Monthly Payment</p>
            <p className="text-2xl font-bold text-blue-600">${monthlyPayment}</p>
          </div>
        )}
      </div>
    </div>
  );
}