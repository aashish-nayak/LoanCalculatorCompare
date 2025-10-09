import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingDown, Award } from 'lucide-react';

interface BestPlanSummaryProps {
  bestPlan: {
    best: string;
    savings: number;
  };
}

export default function BestPlanSummary({ bestPlan }: BestPlanSummaryProps) {
  const getColorScheme = (plan: string) => {
    const schemes = {
      'Flat': 'from-orange-500 to-red-500',
      'Reducing': 'from-blue-500 to-cyan-500',
      'Fixed': 'from-purple-500 to-pink-500',
      'Floating': 'from-emerald-500 to-teal-500'
    };
    return schemes[plan as keyof typeof schemes] || 'from-gray-500 to-gray-600';
  };

  return (
    <Card className="border-0 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 shadow-xl">
      <CardContent className="p-6">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <Award className="w-8 h-8 text-emerald-600" />
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Recommended Plan
            </h3>
            <Badge 
              className={`text-lg px-4 py-2 bg-gradient-to-r ${getColorScheme(bestPlan.best)} text-white border-0 shadow-lg`}
            >
              {bestPlan.best} Interest Rate
            </Badge>
          </div>

          {bestPlan.savings > 0 && (
            <div className="flex items-center justify-center gap-2 p-3 bg-white/60 rounded-lg backdrop-blur-sm">
              <TrendingDown className="w-5 h-5 text-green-600" />
              <div className="text-center">
                <div className="text-sm text-gray-600">You save approximately</div>
                <div className="text-xl font-bold text-green-600">
                  ₹{bestPlan.savings.toLocaleString()}
                </div>
                <div className="text-xs text-gray-500">vs next best option</div>
              </div>
            </div>
          )}

          <p className="text-sm text-gray-600 leading-relaxed">
            This recommendation is based on the lowest total amount payable for your current loan parameters.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}