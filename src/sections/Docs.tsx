import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Book, Code, Terminal, Settings, Shield, Music, Coins, ChevronRight } from 'lucide-react';

const docCategories = [
  {
    name: 'Getting Started',
    icon: Book,
    articles: [
      { title: 'Installation', description: 'Add Luxe Bot to your server' },
      { title: 'Quick Start', description: 'Get up and running in minutes' },
      { title: 'Configuration', description: 'Set up your bot preferences' },
      { title: 'Permissions', description: 'Understanding role permissions' },
    ],
  },
  {
    name: 'Commands',
    icon: Terminal,
    articles: [
      { title: 'Moderation', description: 'Ban, kick, mute, and warn users' },
      { title: 'Utility', description: 'Polls, reminders, and more' },
      { title: 'Fun', description: 'Games, memes, and entertainment' },
      { title: 'Info', description: 'Server and user information' },
    ],
  },
  {
    name: 'Features',
    icon: Settings,
    articles: [
      { title: 'Custom Commands', description: 'Create your own commands' },
      { title: 'Auto-Moderation', description: 'Automated content filtering' },
      { title: 'Welcome Messages', description: 'Greet new members' },
      { title: 'Leveling System', description: 'Reward active members' },
    ],
  },
  {
    name: 'Music',
    icon: Music,
    articles: [
      { title: 'Playback', description: 'Play music from various sources' },
      { title: 'Queue Management', description: 'Manage your music queue' },
      { title: 'Playlists', description: 'Create and save playlists' },
      { title: 'Filters', description: 'Apply audio effects' },
    ],
  },
  {
    name: 'Economy',
    icon: Coins,
    articles: [
      { title: 'Currency', description: 'Set up server currency' },
      { title: 'Shop', description: 'Create items for purchase' },
      { title: 'Games', description: 'Economy-based mini-games' },
      { title: 'Leaderboard', description: 'Track top earners' },
    ],
  },
  {
    name: 'API',
    icon: Code,
    articles: [
      { title: 'Authentication', description: 'Get your API key' },
      { title: 'Endpoints', description: 'Available API endpoints' },
      { title: 'Rate Limits', description: 'Understanding limits' },
      { title: 'Webhooks', description: 'Real-time event notifications' },
    ],
  },
];

const popularArticles = [
  { title: 'Setting up Auto-Mod', category: 'Features' },
  { title: 'Custom Command Variables', category: 'Commands' },
  { title: 'Music Source Setup', category: 'Music' },
  { title: 'Economy Configuration', category: 'Economy' },
];

export default function Docs() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredCategories = docCategories.filter((category) =>
    selectedCategory ? category.name === selectedCategory : true
  );

  return (
    <section id="docs" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[150px]" />
      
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
            <Book className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-zinc-300">Documentation</span>
          </motion.div>
          
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white mb-6">
            Learn How to Use <span className="gradient-text-emerald">Luxe Bot</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Comprehensive guides and documentation to help you get the most out of Luxe Bot.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto mb-12"
        >
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
            <input
              type="text"
              placeholder="Search documentation..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl glass-strong text-white placeholder-zinc-500 focus:outline-none focus:border-emerald-500/50 transition-all duration-300"
            />
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="glass rounded-xl p-4 sticky top-32">
              <h3 className="font-display font-semibold text-white mb-4 px-3">Categories</h3>
              <ul className="space-y-1">
                <li>
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all duration-300 ${
                      selectedCategory === null
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Book className="w-4 h-4" />
                    All Categories
                  </button>
                </li>
                {docCategories.map((category) => (
                  <li key={category.name}>
                    <button
                      onClick={() => setSelectedCategory(category.name)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-all duration-300 ${
                        selectedCategory === category.name
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'text-zinc-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <category.icon className="w-4 h-4" />
                      {category.name}
                    </button>
                  </li>
                ))}
              </ul>

              {/* Popular Articles */}
              <div className="mt-8 pt-6 border-t border-white/10">
                <h3 className="font-display font-semibold text-white mb-4 px-3">Popular</h3>
                <ul className="space-y-2">
                  {popularArticles.map((article) => (
                    <li key={article.title}>
                      <a
                        href="#"
                        className="flex items-center gap-2 px-3 py-2 text-sm text-zinc-400 hover:text-emerald-400 transition-colors duration-300"
                      >
                        <ChevronRight className="w-4 h-4" />
                        {article.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <div className="grid sm:grid-cols-2 gap-6">
              {filteredCategories.map((category, categoryIndex) => (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
                  className="glass rounded-xl overflow-hidden hover:border-emerald-500/30 transition-all duration-300 group"
                >
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center group-hover:bg-emerald-500/30 transition-colors duration-300">
                        <category.icon className="w-5 h-5 text-emerald-400" />
                      </div>
                      <h3 className="font-display font-semibold text-white text-lg">{category.name}</h3>
                    </div>
                    
                    <ul className="space-y-3">
                      {category.articles.map((article) => (
                        <li key={article.title}>
                          <a
                            href="#"
                            className="block p-3 rounded-lg hover:bg-white/5 transition-all duration-300 group/article"
                          >
                            <h4 className="text-white font-medium mb-1 group-hover/article:text-emerald-400 transition-colors duration-300">
                              {article.title}
                            </h4>
                            <p className="text-sm text-zinc-400">{article.description}</p>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Need Help CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-8 glass rounded-xl p-8 text-center"
            >
              <Shield className="w-12 h-12 text-emerald-400 mx-auto mb-4" />
              <h3 className="font-display text-xl font-semibold text-white mb-2">Need More Help?</h3>
              <p className="text-zinc-400 mb-6">Can not find what you are looking for? Our support team is here to help.</p>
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
        </div>
      </div>
    </section>
  );
}
