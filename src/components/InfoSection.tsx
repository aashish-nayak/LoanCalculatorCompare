import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, TrendingUp, Shield, BarChart3, Lightbulb } from 'lucide-react';

export default function InfoSection() {
  const interestTypes = [
    {
      title: 'Flat Interest Rate',
      icon: <BarChart3 className="w-6 h-6" />,
      color: 'from-orange-500 to-red-500',
      bgColor: 'from-orange-50 to-red-50',
      description: 'Interest is calculated on the full loan amount for the entire tenure, regardless of how much principal you\'ve already repaid.',
      pros: ['Simple to understand', 'Fixed EMI amount'],
      cons: ['Higher overall cost', 'No benefit from principal reduction']
    },
    {
      title: 'Reducing Balance Rate',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50',
      description: 'Interest is charged only on the outstanding principal balance. As you pay each EMI, the interest component reduces over time.',
      pros: ['Fairer calculation method', 'Lower total interest', 'Interest reduces over time'],
      cons: ['Slightly complex to understand']
    },
    {
      title: 'Fixed Interest Rate',
      icon: <Shield className="w-6 h-6" />,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50',
      description: 'The rate of interest remains constant throughout the loan tenure. Your EMI amount doesn\'t change, providing stability and predictability.',
      pros: ['Predictable payments', 'Easy budgeting', 'Protection from rate increases'],
      cons: ['No benefit if rates fall', 'May be higher than floating rates']
    },
    {
      title: 'Floating Interest Rate',
      icon: <TrendingUp className="w-6 h-6" />,
      color: 'from-emerald-500 to-teal-500',
      bgColor: 'from-emerald-50 to-teal-50',
      description: 'The rate fluctuates with market conditions or the bank\'s benchmark. Your EMI may increase or decrease over time.',
      pros: ['Benefit from rate reductions', 'Usually lower initial rates', 'Market-linked pricing'],
      cons: ['Uncertain payments', 'Risk of rate increases', 'Difficult to budget']
    }
  ];

  return (
    <section className="bg-gradient-to-br from-gray-50 to-slate-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <BookOpen className="w-12 h-12 text-blue-600" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Understanding Interest Rates
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            The interest rate is the percentage of the loan amount that a bank or lender charges you for borrowing money. 
            It represents the cost of credit — the price you pay for using someone else's funds.
          </p>
        </div>

        {/* Interest Types Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {interestTypes.map((type, index) => (
            <Card key={index} className={`border-0 bg-gradient-to-br ${type.bgColor} shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1`}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${type.color} text-white`}>
                    {type.icon}
                  </div>
                  <span className="text-xl font-bold text-gray-800">{type.title}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  {type.description}
                </p>
                
                <div className="grid grid-cols-1 gap-3">
                  <div>
                    <h4 className="font-semibold text-green-700 mb-2 flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      Advantages
                    </h4>
                    <ul className="space-y-1">
                      {type.pros.map((pro, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                          <div className="w-1 h-1 bg-green-400 rounded-full"></div>
                          {pro}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-red-700 mb-2 flex items-center gap-2">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                      Considerations
                    </h4>
                    <ul className="space-y-1">
                      {type.cons.map((con, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                          <div className="w-1 h-1 bg-red-400 rounded-full"></div>
                          {con}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pro Tip */}
        <Card className="border-0 bg-gradient-to-r from-amber-50 to-yellow-50 shadow-xl">
          <CardContent className="p-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-full">
                <Lightbulb className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-800 mb-3">Pro Tip</h3>
                <div className="space-y-2 text-gray-700">
                  <p>
                    <strong>If you expect interest rates to fall:</strong> A floating rate may save you money in the long run.
                  </p>
                  <p>
                    <strong>For fixed budgets and peace of mind:</strong> A fixed rate offers predictable monthly payments.
                  </p>
                  <p>
                    <strong>For the most cost-effective option:</strong> Reducing balance method typically results in lower total interest compared to flat rate calculations.
                  </p>
                </div>
                <Badge className="mt-4 bg-gradient-to-r from-amber-500 to-yellow-500 text-white border-0">
                  Always compare total payable amounts, not just EMI values
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}