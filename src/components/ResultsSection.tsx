import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ChartDisplay from '@/components/ChartDisplay';
import { AllResults, LoanData } from '@/pages/Index';

interface ResultsSectionProps {
  results: AllResults;
  activeTab: 'flat' | 'reducing' | 'fixed' | 'floating';
  setActiveTab: (tab: 'flat' | 'reducing' | 'fixed' | 'floating') => void;
  loanData: LoanData;
}

export default function ResultsSection({ results, activeTab, setActiveTab, loanData }: ResultsSectionProps) {
  const tabs = [
    { 
      value: 'flat' as const, 
      label: 'Flat', 
      color: 'from-orange-500 to-red-500',
      bgColor: 'from-orange-50 to-red-50'
    },
    { 
      value: 'reducing' as const, 
      label: 'Reducing', 
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50'
    },
    { 
      value: 'fixed' as const, 
      label: 'Fixed', 
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50'
    },
    { 
      value: 'floating' as const, 
      label: 'Floating', 
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'from-emerald-50 to-teal-50'
    }
  ];

  const formatCurrency = (amount: number) => {
    return `₹${Math.round(amount).toLocaleString()}`;
  };

  return (
    <Card className="border-0 bg-white/90 backdrop-blur-sm shadow-xl">
      <CardContent className="p-6">
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as 'flat' | 'reducing' | 'fixed' | 'floating')}>
          <TabsList className="grid w-full grid-cols-4 mb-6 bg-gray-100">
            {tabs.map((tab) => (
              <TabsTrigger 
                key={tab.value} 
                value={tab.value}
                className="data-[state=active]:bg-white data-[state=active]:shadow-md transition-all duration-300"
              >
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          {tabs.map((tab) => (
            <TabsContent key={tab.value} value={tab.value} className="mt-0">
              <div className={`bg-gradient-to-br ${tab.bgColor} rounded-xl p-6`}>
                <div className="grid md:grid-cols-2 gap-6 items-center">
                  {/* Chart */}
                  <div className="flex justify-center">
                    <ChartDisplay
                      principal={loanData.amount}
                      interest={results[tab.value].totalInterest}
                      type={tab.value}
                    />
                  </div>

                  {/* Results */}
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-sm text-gray-600 mb-1">Monthly EMI</div>
                      <div className={`text-3xl font-bold bg-gradient-to-r ${tab.color} bg-clip-text text-transparent`}>
                        {formatCurrency(results[tab.value].emi)}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="text-center p-3 bg-white/60 rounded-lg backdrop-blur-sm">
                        <div className="text-xs text-gray-600 mb-1">Total Interest</div>
                        <div className="text-lg font-semibold text-gray-800">
                          {formatCurrency(results[tab.value].totalInterest)}
                        </div>
                      </div>
                      <div className="text-center p-3 bg-white/60 rounded-lg backdrop-blur-sm">
                        <div className="text-xs text-gray-600 mb-1">Total Payable</div>
                        <div className="text-lg font-semibold text-gray-800">
                          {formatCurrency(results[tab.value].totalAmount)}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="text-center p-2 bg-white/40 rounded-lg">
                        <div className="text-xs text-gray-600">Loan Amount</div>
                        <div className="font-medium">{formatCurrency(loanData.amount)}</div>
                      </div>
                      <div className="text-center p-2 bg-white/40 rounded-lg">
                        <div className="text-xs text-gray-600">Tenure</div>
                        <div className="font-medium">{loanData.tenure} years</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
}