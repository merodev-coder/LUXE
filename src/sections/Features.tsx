import { motion } from 'framer-motion';
import { Shield, Music, Coins, BarChart3, MessageSquare, Settings } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Advanced Moderation',
    description: 'Powerful auto-moderation with AI-powered content filtering, custom rules, and detailed audit logs.',
    image: '/LUXE/feature-moderation.jpg',
    size: 'large',
    color: 'from-emerald-500 to-emerald-600',
  },
  {
    icon: MessageSquare,
    title: 'Custom Commands',
    description: 'Create unlimited custom commands with variables, conditions, and rich embeds.',
    image: '/LUXE/feature-commands.jpg',
    size: 'small',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Music,
    title: 'Music Playback',
    description: 'High-quality music streaming from YouTube, Spotify, and SoundCloud with playlist support.',
    image: '/LUXE/feature-music.jpg',
    size: 'small',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Coins,
    title: 'Economy System',
    description: 'Full-featured economy with customizable currency, shops, games, and leaderboards.',
    image: '/LUXE/feature-economy.jpg',
    size: 'small',
    color: 'from-gold-400 to-yellow-500',
  },
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description: 'Real-time insights into server activity, user engagement, and growth metrics.',
    image: '/LUXE/feature-analytics.jpg',
    size: 'large',
    color: 'from-indigo-500 to-purple-500',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, rotateX: 90 },
  visible: {
    opacity: 1,
    rotateX: 0,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export default function Features() {
  return (
    <section id="features" className="relative py-24 overflow-hidden">
      {/* Background effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[150px] -translate-y-1/2" />
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-gold-500/5 rounded-full blur-[120px]" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            <Settings className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-zinc-300">Powerful Features</span>
          </motion.div>
          
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white mb-6">
            Everything You <span className="gradient-text-gold">Need</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Powerful tools to manage and grow your community. From moderation to music, 
            we have got you covered.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className={`group relative ${
                feature.size === 'large' ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''
              }`}
            >
              <div className="card-glow h-full overflow-hidden">
                {/* Image */}
                <div className={`relative overflow-hidden ${feature.size === 'large' ? 'h-48 lg:h-64' : 'h-40'}`}>
                  <motion.img
                    src={feature.image}
                    alt={feature.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian-900 via-obsidian-900/50 to-transparent" />
                  
                  {/* Icon badge */}
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`absolute top-4 left-4 w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg`}
                  >
                    <feature.icon className="w-6 h-6 text-white" />
                  </motion.div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                  
                  {/* Learn more link */}
                  <motion.a
                    href="#"
                    whileHover={{ x: 5 }}
                    className="inline-flex items-center gap-2 mt-4 text-sm text-emerald-400 hover:text-emerald-300 transition-colors duration-300"
                  >
                    Learn more
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.a>
                </div>

                {/* Hover glow effect */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
