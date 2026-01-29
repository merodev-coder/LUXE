import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Twitter, Github, MessageCircle, Mail, Command, Trophy } from 'lucide-react';

const footerLinks = {
  Product: [
    { name: 'Features', href: '/#features' },
    { name: 'Pricing', href: '/#pricing' },
    { name: 'Commands', href: '/commands' },
    { name: 'Leaderboard', href: '/leaderboard' },
  ],
  Resources: [
    { name: 'Documentation', href: '/#docs' },
    { name: 'API Reference', href: '#' },
    { name: 'Tutorials', href: '#' },
    { name: 'Blog', href: '#' },
  ],
  Legal: [
    { name: 'Terms of Service', href: '#' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Cookie Policy', href: '#' },
    { name: 'License', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative pt-24 pb-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950 to-transparent" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-emerald-500/5 rounded-full blur-[200px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-2">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 mb-6"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-display font-bold text-xl text-white">
                LUXE<span className="gradient-text-emerald">BOT</span>
              </span>
            </motion.div>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6 max-w-xs">
              The ultimate premium Discord bot for communities that demand excellence. 
              Automate, engage, and elevate your server.
            </p>
            
            {/* Quick Links */}
            <div className="flex flex-wrap gap-2 mb-6">
              <Link
                to="/commands"
                className="inline-flex items-center gap-1 px-3 py-1.5 glass rounded-lg text-xs text-zinc-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all duration-300"
              >
                <Command className="w-3 h-3" />
                Commands
              </Link>
              <Link
                to="/leaderboard"
                className="inline-flex items-center gap-1 px-3 py-1.5 glass rounded-lg text-xs text-zinc-400 hover:text-gold-400 hover:border-gold-500/30 transition-all duration-300"
              >
                <Trophy className="w-3 h-3" />
                Leaderboard
              </Link>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: MessageCircle, href: '#' },
                { icon: Twitter, href: '#' },
                { icon: Github, href: '#' },
                { icon: Mail, href: '#' },
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-lg glass flex items-center justify-center text-zinc-400 hover:text-white hover:border-emerald-500/30 transition-all duration-300"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).slice(0, 3).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: categoryIndex * 0.1 }}
            >
              <h4 className="font-display font-semibold text-white mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    {link.href.startsWith('/#') ? (
                      <Link
                        to={link.href}
                        className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors duration-300"
                      >
                        {link.name}
                      </Link>
                    ) : (
                      <Link
                        to={link.href}
                        className="text-sm text-zinc-400 hover:text-emerald-400 transition-colors duration-300"
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl p-6 lg:p-8 mb-12"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h4 className="font-display font-semibold text-white mb-2">Stay Updated</h4>
              <p className="text-sm text-zinc-400">Get the latest features, tips, and updates delivered to your inbox.</p>
            </div>
            <div className="flex gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500/50 transition-colors duration-300 w-full lg:w-64"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="btn-emerald whitespace-nowrap"
              >
                Subscribe
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-zinc-500">
              © 2024 Luxe Bot. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors">
                Terms
              </a>
              <a href="#" className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors">
                Privacy
              </a>
              <a href="#" className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
