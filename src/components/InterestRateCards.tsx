import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { LoanData } from '@/pages/Index';

interface InterestRateCardsProps {
  loanData: LoanData;
  setLoanData: (data: LoanData) => void;
}

export default function InterestRateCards({ loanData, setLoanData }: InterestRateCardsProps) {
  const updateLoanData = (field: keyof LoanData, value: number) => {
    setLoanData({ ...loanData, [field]: value });
  };

  const rateCards = [
    {
      title: 'Flat Interest Rate',
      field: 'flatRate' as keyof LoanData,
      value: loanData.flatRate,
      color: 'from-orange-50 to-red-50',
      textColor: 'text-orange-600',
      description: 'Simple interest on full principal'
    },
    {
      title: 'Reducing Balance Rate',
      field: 'reducingRate' as keyof LoanData,
      value: loanData.reducingRate,
      color: 'from-blue-50 to-cyan-50',
      textColor: 'text-blue-600',
      description: 'Interest on outstanding balance'
    },
    {
      title: 'Fixed Interest Rate',
      field: 'fixedRate' as keyof LoanData,
      value: loanData.fixedRate,
      color: 'from-purple-50 to-pink-50',
      textColor: 'text-purple-600',
      description: 'Constant rate throughout tenure'
    },
    {
      title: 'Floating Interest Rate',
      field: 'floatingRate' as keyof LoanData,
      value: loanData.floatingRate,
      color: 'from-emerald-50 to-teal-50',
      textColor: 'text-emerald-600',
      description: 'Variable rate based on market'
    }
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Interest Rates for Plans</h3>
      
      {rateCards.map((card) => (
        <Card key={card.field} className={`border-0 bg-gradient-to-br ${card.color} shadow-lg hover:shadow-xl transition-all duration-300`}>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold text-gray-800 flex justify-between items-center">
              <div>
                <div>{card.title}</div>
                <div className="text-xs text-gray-500 font-normal mt-1">{card.description}</div>
              </div>
              <span className={`text-2xl font-bold ${card.textColor}`}>
                {card.value}%
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Slider
              value={[card.value]}
              onValueChange={(value) => updateLoanData(card.field, value[0])}
              max={20}
              min={1}
              step={0.1}
              className="w-full"
            />
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-500">1%</span>
              <Input
                type="number"
                value={card.value}
                onChange={(e) => updateLoanData(card.field, Number(e.target.value))}
                min={1}
                max={20}
                step={0.1}
                className="w-20 text-center font-semibold"
              />
              <span className="text-sm text-gray-500">20%</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}