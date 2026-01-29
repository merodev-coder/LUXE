import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Zap, Crown } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    icon: Zap,
    description: 'Perfect for small communities',
    monthlyPrice: 0,
    yearlyPrice: 0,
    features: [
      'Basic moderation tools',
      '5 custom commands',
      'Music playback',
      'Community support',
      '1 server',
    ],
    cta: 'Get Started',
    popular: false,
  },
  {
    name: 'Premium',
    icon: Crown,
    description: 'For growing communities',
    monthlyPrice: 9.99,
    yearlyPrice: 99.99,
    features: [
      'Advanced moderation',
      'Unlimited custom commands',
      'Priority music queue',
      'Full economy system',
      'Analytics dashboard',
      'Priority support',
      '5 servers',
    ],
    cta: 'Go Premium',
    popular: true,
  },
  {
    name: 'Enterprise',
    icon: Sparkles,
    description: 'For large organizations',
    monthlyPrice: 29.99,
    yearlyPrice: 299.99,
    features: [
      'Everything in Premium',
      'Custom branding',
      'API access',
      'Dedicated manager',
      'SLA guarantee',
      'Unlimited servers',
      'White-label options',
    ],
    cta: 'Contact Sales',
    popular: false,
  },
];

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="relative py-24 overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[200px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white mb-6">
            Simple <span className="gradient-text-emerald">Pricing</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto mb-10">
            Choose the plan that fits your community. Upgrade or downgrade anytime.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-4 p-1 glass rounded-full">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                !isYearly
                  ? 'bg-emerald-500 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 flex items-center gap-2 ${
                isYearly
                  ? 'bg-emerald-500 text-white'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Yearly
              <span className="px-2 py-0.5 rounded-full bg-gold-500/20 text-gold-400 text-xs">
                Save 20%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30, rotateZ: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateZ: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`relative ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
            >
              {/* Popular badge */}
              {plan.popular && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="absolute -top-4 left-1/2 -translate-x-1/2 z-20"
                >
                  <div className="px-4 py-1 rounded-full bg-gradient-to-r from-gold-400 to-gold-600 text-black text-sm font-bold flex items-center gap-1">
                    <Sparkles className="w-4 h-4" />
                    Most Popular
                  </div>
                </motion.div>
              )}

              <div
                className={`h-full rounded-2xl p-8 transition-all duration-500 ${
                  plan.popular
                    ? 'glass-strong gradient-border-gold scale-105'
                    : 'glass hover:border-emerald-500/30'
                }`}
              >
                {/* Plan header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    plan.popular
                      ? 'bg-gradient-to-br from-gold-400 to-gold-600'
                      : 'bg-emerald-500/20'
                  }`}>
                    <plan.icon className={`w-5 h-5 ${plan.popular ? 'text-white' : 'text-emerald-400'}`} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">{plan.name}</h3>
                    <p className="text-xs text-zinc-400">{plan.description}</p>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-4xl font-bold text-white">
                      ${isYearly ? plan.yearlyPrice : plan.monthlyPrice}
                    </span>
                    <span className="text-zinc-400">/{isYearly ? 'year' : 'month'}</span>
                  </div>
                  {isYearly && plan.yearlyPrice > 0 && (
                    <p className="text-sm text-emerald-400 mt-1">
                      Save ${(plan.monthlyPrice * 12 - plan.yearlyPrice).toFixed(2)}/year
                    </p>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                        plan.popular ? 'bg-gold-500/20' : 'bg-emerald-500/20'
                      }`}>
                        <Check className={`w-3 h-3 ${plan.popular ? 'text-gold-400' : 'text-emerald-400'}`} />
                      </div>
                      <span className="text-sm text-zinc-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 rounded-lg font-medium transition-all duration-300 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-gold-400 to-gold-600 text-black hover:shadow-[0_0_30px_rgba(252,211,77,0.3)]'
                      : 'btn-emerald'
                  }`}
                >
                  {plan.cta}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Enterprise note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center text-zinc-400 text-sm mt-12"
        >
          Need a custom solution?{' '}
          <a href="#" className="text-emerald-400 hover:text-emerald-300 transition-colors">
            Contact our sales team
          </a>
        </motion.p>
      </div>
    </section>
  );
}
