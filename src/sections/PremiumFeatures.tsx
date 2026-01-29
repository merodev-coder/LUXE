import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Headphones, LineChart, Palette, Check } from 'lucide-react';

const premiumFeatures = [
  {
    icon: Headphones,
    title: 'Priority Support',
    description: 'Get instant help from our dedicated support team. Average response time under 5 minutes, 24/7 availability, and direct access to our developers for feature requests.',
    image: '/LUXE/premium-support.jpg',
    benefits: ['24/7 Live Chat', '5min Response Time', 'Developer Access'],
  },
  {
    icon: LineChart,
    title: 'Advanced Analytics',
    description: 'Unlock deep insights into your server performance. Track user engagement, message trends, activity heatmaps, and export detailed reports for your community.',
    image: '/LUXE/feature-analytics.jpg',
    benefits: ['Real-time Metrics', 'Custom Reports', 'Data Export'],
  },
  {
    icon: Palette,
    title: 'Custom Branding',
    description: 'Make the bot truly yours with full customization. Upload your logo, choose custom colors, set your own command prefixes, and create a seamless brand experience.',
    image: '/LUXE/premium-branding.jpg',
    benefits: ['Custom Logo', 'Theme Colors', 'White Label'],
  },
];

export default function PremiumFeatures() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.05, 1]);
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [1, 1, 1, 0.8]);

  return (
    <section ref={containerRef} className="relative py-24">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gold-500/5 to-transparent" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white mb-6">
            Why Go <span className="gradient-text-gold">Premium</span>?
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Unlock the full potential of your server with our premium features 
            designed for serious communities.
          </p>
        </motion.div>

        {/* Split Layout */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Text Content */}
          <div className="space-y-8">
            {premiumFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onMouseEnter={() => setActiveIndex(index)}
                className={`relative p-6 rounded-2xl transition-all duration-500 cursor-pointer ${
                  activeIndex === index
                    ? 'glass-strong border-emerald-500/30'
                    : 'glass border-transparent hover:border-white/10'
                }`}
              >
                {/* Active indicator */}
                <motion.div
                  layoutId="activeIndicator"
                  className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-12 rounded-r-full bg-gradient-to-b from-emerald-400 to-emerald-600 ${
                    activeIndex === index ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                    activeIndex === index
                      ? 'bg-gradient-to-br from-gold-400 to-gold-600'
                      : 'bg-white/5'
                  }`}>
                    <feature.icon className={`w-6 h-6 transition-colors duration-300 ${
                      activeIndex === index ? 'text-white' : 'text-zinc-400'
                    }`} />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className={`font-display text-xl font-bold mb-2 transition-colors duration-300 ${
                      activeIndex === index ? 'text-white' : 'text-zinc-300'
                    }`}>
                      {feature.title}
                    </h3>
                    <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                      {feature.description}
                    </p>
                    
                    {/* Benefits */}
                    <div className="flex flex-wrap gap-2">
                      {feature.benefits.map((benefit) => (
                        <span
                          key={benefit}
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs"
                        >
                          <Check className="w-3 h-3" />
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right: Sticky Image */}
          <div className="lg:sticky lg:top-32">
            <motion.div
              style={{ scale: imageScale, opacity: imageOpacity }}
              className="relative"
            >
              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-radial-gold opacity-30 blur-3xl scale-110" />
              
              {/* Image container */}
              <div className="relative rounded-2xl overflow-hidden border border-white/10">
                {premiumFeatures.map((feature, index) => (
                  <motion.img
                    key={feature.title}
                    src={feature.image}
                    alt={feature.title}
                    initial={false}
                    animate={{
                      opacity: activeIndex === index ? 1 : 0,
                      scale: activeIndex === index ? 1 : 1.1,
                    }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className={`w-full ${activeIndex === index ? 'relative' : 'absolute inset-0'}`}
                  />
                ))}
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-transparent" />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-4 -right-4 glass-strong rounded-xl p-4 shadow-glass"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">PRO</span>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-400">Starting at</p>
                    <p className="text-lg font-bold text-white">$9.99/mo</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
