import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { LoanData } from '@/pages/Index';

interface LoanInputsProps {
  loanData: LoanData;
  setLoanData: (data: LoanData) => void;
}

export default function LoanInputs({ loanData, setLoanData }: LoanInputsProps) {
  const updateLoanData = (field: keyof LoanData, value: number) => {
    setLoanData({ ...loanData, [field]: value });
  };

  return (
    <div className="space-y-6">
      {/* Loan Amount */}
      <Card className="border-0 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-lg">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold text-gray-800 flex justify-between items-center">
            Loan Amount
            <span className="text-2xl font-bold text-blue-600">
              ₹{loanData.amount.toLocaleString()}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Slider
            value={[loanData.amount]}
            onValueChange={(value) => updateLoanData('amount', value[0])}
            max={2000000}
            min={10000}
            step={10000}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-500">
            <span>₹10,000</span>
            <span>₹20,00,000</span>
          </div>
          <Input
            type="number"
            value={loanData.amount}
            onChange={(e) => updateLoanData('amount', Number(e.target.value))}
            min={10000}
            max={2000000}
            step={10000}
            className="text-center font-semibold"
          />
        </CardContent>
      </Card>

      {/* Loan Tenure */}
      <Card className="border-0 bg-gradient-to-br from-green-50 to-emerald-50 shadow-lg">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold text-gray-800 flex justify-between items-center">
            Loan Tenure
            <span className="text-2xl font-bold text-green-600">
              {loanData.tenure} {loanData.tenure === 1 ? 'Year' : 'Years'}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Slider
            value={[loanData.tenure]}
            onValueChange={(value) => updateLoanData('tenure', value[0])}
            max={30}
            min={1}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-500">
            <span>1 Year</span>
            <span>30 Years</span>
          </div>
          <Input
            type="number"
            value={loanData.tenure}
            onChange={(e) => updateLoanData('tenure', Number(e.target.value))}
            min={1}
            max={30}
            step={1}
            className="text-center font-semibold"
          />
        </CardContent>
      </Card>
    </div>
  );
}