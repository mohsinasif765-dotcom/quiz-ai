import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CreditCard, Check, Zap, Star, Crown, Calendar, Download } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { useApp } from '../contexts/AppContext';
import { BottomNav } from './BottomNav';

export function BillingScreen() {
  const { setCurrentScreen } = useApp();
  const [selectedPlan, setSelectedPlan] = useState<'free' | 'pro' | 'premium'>('free');

  const plans = [
    {
      id: 'free' as const,
      name: 'Free',
      icon: Zap,
      price: '$0',
      period: '/month',
      color: 'from-gray-500 to-gray-600',
      features: [
        '5 tests per month',
        'Basic AI analysis',
        'PDF uploads only',
        'Email support',
      ],
      current: true,
    },
    {
      id: 'pro' as const,
      name: 'Pro',
      icon: Star,
      price: '$9.99',
      period: '/month',
      color: 'from-blue-500 to-purple-600',
      features: [
        'Unlimited tests',
        'Advanced AI analysis',
        'All file formats',
        'Priority support',
        'Custom quizzes',
        'Performance analytics',
      ],
      popular: true,
    },
    {
      id: 'premium' as const,
      name: 'Premium',
      icon: Crown,
      price: '$19.99',
      period: '/month',
      color: 'from-yellow-500 to-orange-500',
      features: [
        'Everything in Pro',
        'Team collaboration',
        'API access',
        'Custom branding',
        'Dedicated support',
        'Advanced analytics',
        'Export certificates',
      ],
    },
  ];

  const billingHistory = [
    { date: 'Nov 1, 2024', plan: 'Free Plan', amount: '$0.00', status: 'Active' },
    { date: 'Oct 1, 2024', plan: 'Free Plan', amount: '$0.00', status: 'Completed' },
    { date: 'Sep 1, 2024', plan: 'Free Plan', amount: '$0.00', status: 'Completed' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950 overflow-hidden relative pb-24">
      {/* Animated Background */}
      <motion.div
        className="absolute top-20 right-10 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Header */}
      <div className="relative z-10 px-4 pt-6 pb-4">
        <div className="flex items-center gap-4 mb-6">
          <Button
            onClick={() => setCurrentScreen('dashboard')}
            variant="outline"
            size="icon"
            className="rounded-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-gray-200 dark:border-gray-700"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-gray-900 dark:text-white">Billing & Plans</h1>
        </div>
      </div>

      <div className="relative z-10 px-4 pb-6 space-y-6">
        {/* Current Plan */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-gray-900 dark:text-white mb-3">Current Plan</h3>
          <Card className="p-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-gray-700/20">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-gray-500 to-gray-600 p-3 rounded-xl">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-gray-900 dark:text-white">Free Plan</h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">Active</p>
                </div>
              </div>
              <Badge variant="secondary">Current</Badge>
            </div>
            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 text-sm">
              <Calendar className="w-4 h-4" />
              <span>Renews on November 30, 2024</span>
            </div>
          </Card>
        </motion.div>

        {/* Available Plans */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h3 className="text-gray-900 dark:text-white mb-3">Upgrade Your Plan</h3>
          <div className="space-y-3">
            {plans.map((plan, index) => {
              const Icon = plan.icon;
              return (
                <motion.div
                  key={plan.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                >
                  <Card
                    className={`p-5 backdrop-blur-xl border-2 transition-all cursor-pointer ${
                      selectedPlan === plan.id
                        ? 'border-blue-500 dark:border-blue-400 bg-white/90 dark:bg-gray-900/90'
                        : 'border-white/20 dark:border-gray-700/20 bg-white/70 dark:bg-gray-900/70'
                    }`}
                    onClick={() => setSelectedPlan(plan.id)}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className={`bg-gradient-to-br ${plan.color} p-3 rounded-xl`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-gray-900 dark:text-white">{plan.name}</h3>
                            {plan.popular && (
                              <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                                Popular
                              </Badge>
                            )}
                            {plan.current && (
                              <Badge variant="secondary">Current</Badge>
                            )}
                          </div>
                          <p className="text-gray-900 dark:text-white">
                            <span className="text-2xl">{plan.price}</span>
                            <span className="text-gray-600 dark:text-gray-400 text-sm">
                              {plan.period}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      {plan.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-green-600 dark:text-green-400 flex-shrink-0" />
                          <span className="text-gray-700 dark:text-gray-300 text-sm">
                            {feature}
                          </span>
                        </div>
                      ))}
                    </div>

                    {!plan.current && (
                      <Button
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                        size="sm"
                      >
                        Upgrade to {plan.name}
                      </Button>
                    )}
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Payment Method */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-gray-900 dark:text-white mb-3">Payment Method</h3>
          <Card className="p-5 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-gray-700/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-3 rounded-xl">
                  <CreditCard className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-900 dark:text-white">No payment method</p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Add a payment method to upgrade
                  </p>
                </div>
              </div>
              <Button variant="outline" size="sm">
                Add
              </Button>
            </div>
          </Card>
        </motion.div>

        {/* Billing History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-gray-900 dark:text-white mb-3">Billing History</h3>
          <Card className="p-4 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-gray-700/20">
            <div className="space-y-3">
              {billingHistory.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-gray-900 dark:text-white">{item.plan}</p>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">{item.date}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <p className="text-gray-900 dark:text-white">{item.amount}</p>
                        <Badge
                          variant={item.status === 'Active' ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {item.status}
                        </Badge>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  {index < billingHistory.length - 1 && <Separator className="mt-3" />}
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
