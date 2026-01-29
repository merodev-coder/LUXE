import { motion } from 'framer-motion';
import { Server, Users, MessageSquare, Shield } from 'lucide-react';

const stats = [
  { icon: Server, value: '50K+', label: 'Servers' },
  { icon: Users, value: '10M+', label: 'Users' },
  { icon: MessageSquare, value: '1B+', label: 'Messages' },
  { icon: Shield, value: '99.9%', label: 'Uptime' },
];

const serverLogos = [
  { name: 'Gaming Hub', color: 'from-purple-500 to-pink-500' },
  { name: 'Tech Community', color: 'from-blue-500 to-cyan-500' },
  { name: 'Music Lounge', color: 'from-emerald-500 to-teal-500' },
  { name: 'Art Studio', color: 'from-orange-500 to-red-500' },
  { name: 'Crypto Traders', color: 'from-gold-400 to-yellow-500' },
  { name: 'Dev Central', color: 'from-indigo-500 to-purple-500' },
  { name: 'Anime World', color: 'from-pink-500 to-rose-500' },
  { name: 'Study Group', color: 'from-green-500 to-emerald-500' },
];

export default function SocialProof() {
  return (
    <section className="relative py-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent" />
      
      {/* Stats Grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-2xl sm:text-3xl text-white mb-2">
            Trusted by <span className="gradient-text-emerald">50,000+</span> Server Owners
          </h2>
          <p className="text-zinc-400">Join the community of premium Discord servers</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass rounded-2xl p-6 text-center group hover:border-emerald-500/30 transition-all duration-300"
            >
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-12 h-12 mx-auto mb-4 rounded-xl bg-emerald-500/10 flex items-center justify-center group-hover:bg-emerald-500/20 transition-colors duration-300"
              >
                <stat.icon className="w-6 h-6 text-emerald-400" />
              </motion.div>
              <p className="font-display text-3xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-sm text-zinc-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Infinite Marquee */}
      <div className="relative">
        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-obsidian-950 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-obsidian-950 to-transparent z-10" />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex overflow-hidden"
        >
          <div className="flex gap-8 animate-marquee">
            {[...serverLogos, ...serverLogos].map((server, index) => (
              <div
                key={index}
                className="flex items-center gap-4 glass rounded-full px-6 py-3 whitespace-nowrap hover:border-emerald-500/30 transition-all duration-300 group"
              >
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${server.color} flex items-center justify-center`}>
                  <span className="text-white font-bold text-sm">
                    {server.name.charAt(0)}
                  </span>
                </div>
                <span className="text-zinc-300 group-hover:text-white transition-colors duration-300">
                  {server.name}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
