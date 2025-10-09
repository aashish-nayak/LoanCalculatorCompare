import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import LoanInputs from '@/components/LoanInputs';
import InterestRateCards from '@/components/InterestRateCards';
import ResultsSection from '@/components/ResultsSection';
import BestPlanSummary from '@/components/BestPlanSummary';
import InfoSection from '@/components/InfoSection';

export interface LoanData {
  amount: number;
  tenure: number;
  flatRate: number;
  reducingRate: number;
  fixedRate: number;
  floatingRate: number;
}

export interface CalculationResult {
  emi: number;
  totalInterest: number;
  totalAmount: number;
}

export interface AllResults {
  flat: CalculationResult;
  reducing: CalculationResult;
  fixed: CalculationResult;
  floating: CalculationResult;
}

export default function Index() {
  const [loanData, setLoanData] = useState<LoanData>({
    amount: 500000,
    tenure: 2,
    flatRate: 9,
    reducingRate: 10,
    fixedRate: 10.5,
    floatingRate: 9.2,
  });

  const [results, setResults] = useState<AllResults>({
    flat: { emi: 0, totalInterest: 0, totalAmount: 0 },
    reducing: { emi: 0, totalInterest: 0, totalAmount: 0 },
    fixed: { emi: 0, totalInterest: 0, totalAmount: 0 },
    floating: { emi: 0, totalInterest: 0, totalAmount: 0 },
  });

  const [activeTab, setActiveTab] = useState<'flat' | 'reducing' | 'fixed' | 'floating'>('flat');

  // EMI calculation functions
  const calculateReducingEMI = (principal: number, annualRate: number, years: number) => {
    const monthlyRate = annualRate / 12 / 100;
    const totalMonths = years * 12;
    
    if (monthlyRate === 0) {
      return {
        emi: principal / totalMonths,
        totalAmount: principal,
        totalInterest: 0,
      };
    }
    
    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) / 
                (Math.pow(1 + monthlyRate, totalMonths) - 1);
    const totalAmount = emi * totalMonths;
    const totalInterest = totalAmount - principal;
    
    return { emi, totalAmount, totalInterest };
  };

  const calculateFlatEMI = (principal: number, annualRate: number, years: number) => {
    const totalInterest = (principal * annualRate * years) / 100;
    const totalAmount = principal + totalInterest;
    const emi = totalAmount / (years * 12);
    
    return { emi, totalAmount, totalInterest };
  };

  const calculateAll = () => {
    const { amount, tenure, flatRate, reducingRate, fixedRate, floatingRate } = loanData;

    const flatResult = calculateFlatEMI(amount, flatRate, tenure);
    const reducingResult = calculateReducingEMI(amount, reducingRate, tenure);
    const fixedResult = calculateReducingEMI(amount, fixedRate, tenure);
    const floatingResult = calculateReducingEMI(amount, floatingRate, tenure);

    setResults({
      flat: flatResult,
      reducing: reducingResult,
      fixed: fixedResult,
      floating: floatingResult,
    });
  };

  useEffect(() => {
    calculateAll();
  }, [loanData]);

  const getBestPlan = () => {
    const plans = [
      { name: 'Flat', total: results.flat.totalAmount },
      { name: 'Reducing', total: results.reducing.totalAmount },
      { name: 'Fixed', total: results.fixed.totalAmount },
      { name: 'Floating', total: results.floating.totalAmount },
    ];
    
    plans.sort((a, b) => a.total - b.total);
    const best = plans[0];
    const second = plans[1];
    const savings = Math.round(second.total - best.total);
    
    return { best: best.name, savings };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-indigo-600/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            {/* <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
              Loan Calculator
            </h1> */}
            <img src="/logo1-transparent.png" alt="logo" style={{width:'25%',margin:'auto'}} />
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Compare different loan plans and find the best option for your financial needs
            </p>
          </div>

          {/* Main Calculator */}
          <Card className="backdrop-blur-sm bg-white/80 border-0 shadow-2xl">
            <div className="p-6 md:p-8">
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Left Column - Inputs */}
                <div className="space-y-8">
                  <LoanInputs loanData={loanData} setLoanData={setLoanData} />
                  <InterestRateCards loanData={loanData} setLoanData={setLoanData} />
                </div>

                {/* Right Column - Results */}
                <div className="space-y-6">
                  <ResultsSection 
                    results={results}
                    activeTab={activeTab}
                    setActiveTab={setActiveTab}
                    loanData={loanData}
                  />
                  <BestPlanSummary bestPlan={getBestPlan()} />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Info Section */}
      <InfoSection />
    </div>
  );
}