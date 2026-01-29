import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'How do I add Luxe Bot to my server?',
    answer: 'Simply click the "Add to Discord" button, authorize the bot with the required permissions, and it will join your server instantly. You can then start using commands right away!',
  },
  {
    question: 'Can I upgrade or downgrade my plan anytime?',
    answer: 'Absolutely! You can upgrade to Premium or Enterprise at any time. If you downgrade, your premium features will remain active until the end of your billing period.',
  },
  {
    question: 'What happens if I exceed my server limit?',
    answer: 'If you reach your server limit, you will need to upgrade to a higher plan or remove the bot from an existing server before adding it to a new one.',
  },
  {
    question: 'Is there a refund policy?',
    answer: 'Yes, we offer a 14-day money-back guarantee for all premium plans. If you are not satisfied, contact our support team for a full refund, no questions asked.',
  },
  {
    question: 'How do I get support?',
    answer: 'Free users can access our community Discord server. Premium users get priority live chat support with average response times under 5 minutes. Enterprise customers get a dedicated account manager.',
  },
  {
    question: 'Can I request custom features?',
    answer: 'Yes! Premium users can submit feature requests through our support channel. Enterprise customers get direct access to our development team for custom feature development.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="support" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-gold-500/5 rounded-full blur-[120px]" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6"
          >
            <HelpCircle className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-zinc-300">Got Questions?</span>
          </motion.div>
          
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white mb-6">
            Frequently Asked <span className="gradient-text-emerald">Questions</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Everything you need to know about Luxe Bot. Can not find what you are looking for? 
            Contact our support team.
          </p>
        </motion.div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div
                className={`rounded-xl overflow-hidden transition-all duration-300 ${
                  openIndex === index
                    ? 'glass-strong border-emerald-500/30'
                    : 'glass border-transparent hover:border-white/10'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-display text-lg text-white pr-4">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3, type: 'spring', stiffness: 300 }}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      openIndex === index
                        ? 'bg-emerald-500/20'
                        : 'bg-white/5'
                    }`}
                  >
                    <ChevronDown className={`w-5 h-5 ${
                      openIndex === index ? 'text-emerald-400' : 'text-zinc-400'
                    }`} />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 pb-6">
                        <p className="text-zinc-400 leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-zinc-400 mb-4">Still have questions?</p>
          <motion.a
            href="#"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 btn-emerald"
          >
            Contact Support
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
