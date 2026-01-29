import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Shield, Music, Coins, TrendingUp, MessageSquare, ChevronDown, Terminal, Lock, User } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../sections/Footer';

interface Command {
  id: string;
  name: string;
  category: string;
  description: string;
  usage: string;
  permissions: string;
  example: string;
}

const commands: Command[] = [
  // Moderation
  { id: '1', name: '/ban', category: 'Moderation', description: 'Ban a user from the server', usage: '/ban @user [reason] [duration]', permissions: 'Ban Members', example: '/ban @spamuser Advertising 7d' },
  { id: '2', name: '/kick', category: 'Moderation', description: 'Kick a user from the server', usage: '/kick @user [reason]', permissions: 'Kick Members', example: '/kick @toxicuser Being toxic' },
  { id: '3', name: '/mute', category: 'Moderation', description: 'Mute a user in text channels', usage: '/mute @user [duration] [reason]', permissions: 'Manage Messages', example: '/mute @user 1h Spamming' },
  { id: '4', name: '/warn', category: 'Moderation', description: 'Issue a warning to a user', usage: '/warn @user [reason]', permissions: 'Manage Messages', example: '/warn @user Inappropriate language' },
  { id: '5', name: '/clear', category: 'Moderation', description: 'Delete messages in bulk', usage: '/clear [amount] [@user]', permissions: 'Manage Messages', example: '/clear 50 @user' },
  { id: '6', name: '/lock', category: 'Moderation', description: 'Lock a channel', usage: '/lock [#channel] [duration]', permissions: 'Manage Channels', example: '/lock #general 30m' },
  { id: '7', name: '/slowmode', category: 'Moderation', description: 'Set slowmode for a channel', usage: '/slowmode [seconds]', permissions: 'Manage Channels', example: '/slowmode 5' },
  
  // Music
  { id: '8', name: '/play', category: 'Music', description: 'Play a song or add to queue', usage: '/play [song name or URL]', permissions: 'Connect to Voice', example: '/play Never Gonna Give You Up' },
  { id: '9', name: '/skip', category: 'Music', description: 'Skip the current song', usage: '/skip', permissions: 'None', example: '/skip' },
  { id: '10', name: '/queue', category: 'Music', description: 'View the current music queue', usage: '/queue [page]', permissions: 'None', example: '/queue 1' },
  { id: '11', name: '/pause', category: 'Music', description: 'Pause the current playback', usage: '/pause', permissions: 'None', example: '/pause' },
  { id: '12', name: '/resume', category: 'Music', description: 'Resume paused playback', usage: '/resume', permissions: 'None', example: '/resume' },
  { id: '13', name: '/volume', category: 'Music', description: 'Adjust playback volume', usage: '/volume [1-100]', permissions: 'None', example: '/volume 75' },
  { id: '14', name: '/loop', category: 'Music', description: 'Toggle loop mode for queue or song', usage: '/loop [off/queue/song]', permissions: 'None', example: '/loop queue' },
  
  // Economy
  { id: '15', name: '/balance', category: 'Economy', description: 'Check your or another user\'s balance', usage: '/balance [@user]', permissions: 'None', example: '/balance @user' },
  { id: '16', name: '/daily', category: 'Economy', description: 'Claim your daily reward', usage: '/daily', permissions: 'None', example: '/daily' },
  { id: '17', name: '/work', category: 'Economy', description: 'Work to earn currency', usage: '/work', permissions: 'None', example: '/work' },
  { id: '18', name: '/gamble', category: 'Economy', description: 'Gamble your currency', usage: '/gamble [amount]', permissions: 'None', example: '/gamble 1000' },
  { id: '19', name: '/shop', category: 'Economy', description: 'View the server shop', usage: '/shop', permissions: 'None', example: '/shop' },
  { id: '20', name: '/buy', category: 'Economy', description: 'Buy an item from the shop', usage: '/buy [item id] [quantity]', permissions: 'None', example: '/buy 1 5' },
  { id: '21', name: '/pay', category: 'Economy', description: 'Send currency to another user', usage: '/pay @user [amount]', permissions: 'None', example: '/pay @user 500' },
  
  // Leveling
  { id: '22', name: '/rank', category: 'Leveling', description: 'View your or another user\'s rank card', usage: '/rank [@user]', permissions: 'None', example: '/rank @user' },
  { id: '23', name: '/leaderboard', category: 'Leveling', description: 'View the server XP leaderboard', usage: '/leaderboard [page]', permissions: 'None', example: '/leaderboard' },
  { id: '24', name: '/rewards', category: 'Leveling', description: 'View level-up rewards', usage: '/rewards', permissions: 'None', example: '/rewards' },
  
  // Utility
  { id: '25', name: '/poll', category: 'Utility', description: 'Create a poll', usage: '/poll "[question]" "[option1]" "[option2]" ...', permissions: 'None', example: '/poll "Best color?" "Red" "Blue" "Green"' },
  { id: '26', name: '/reminder', category: 'Utility', description: 'Set a reminder', usage: '/reminder [duration] [message]', permissions: 'None', example: '/reminder 2h Check the oven' },
  { id: '27', name: '/avatar', category: 'Utility', description: 'Get a user\'s avatar', usage: '/avatar [@user]', permissions: 'None', example: '/avatar @user' },
  { id: '28', name: '/serverinfo', category: 'Utility', description: 'View server information', usage: '/serverinfo', permissions: 'None', example: '/serverinfo' },
  { id: '29', name: '/userinfo', category: 'Utility', description: 'View user information', usage: '/userinfo [@user]', permissions: 'None', example: '/userinfo @user' },
];

const categories = [
  { name: 'All', icon: Terminal },
  { name: 'Moderation', icon: Shield },
  { name: 'Music', icon: Music },
  { name: 'Economy', icon: Coins },
  { name: 'Leveling', icon: TrendingUp },
  { name: 'Utility', icon: MessageSquare },
];

export default function Commands() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedCommand, setExpandedCommand] = useState<string | null>(null);

  const filteredCommands = commands.filter((cmd) => {
    const matchesSearch = cmd.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         cmd.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || cmd.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="relative min-h-screen bg-obsidian-950">
      {/* Noise overlay */}
      <div className="noise-overlay" />
      
      <Navbar />
      
      <main className="pt-32 pb-24">
        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
              Command <span className="gradient-text-gold">Library</span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              Explore all available commands. Search by name or filter by category.
            </p>
          </motion.div>

          {/* Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto mb-10"
          >
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-400" />
              <input
                type="text"
                placeholder="Search commands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 rounded-xl glass-panel text-white placeholder-zinc-500 focus:outline-none focus:border-gold-400/50 transition-all duration-300 focus:shadow-[0_0_20px_rgba(245,158,11,0.2)]"
              />
            </div>
          </motion.div>

          {/* Category Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-2 mb-10"
          >
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.name)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category.name
                    ? 'bg-emerald-500 text-white shadow-glow-emerald'
                    : 'glass text-zinc-400 hover:text-white hover:border-emerald-500/30'
                }`}
              >
                <category.icon className="w-4 h-4" />
                {category.name}
              </button>
            ))}
          </motion.div>

          {/* Commands Count */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center mb-8"
          >
            <span className="text-zinc-500 text-sm">
              Showing {filteredCommands.length} command{filteredCommands.length !== 1 ? 's' : ''}
            </span>
          </motion.div>

          {/* Commands List */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.05 }
              }
            }}
            className="space-y-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredCommands.map((command) => (
                <motion.div
                  key={command.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="glass-panel overflow-hidden hover:border-emerald-500/30 transition-all duration-300"
                >
                  {/* Command Header - Always Visible */}
                  <button
                    onClick={() => setExpandedCommand(expandedCommand === command.id ? null : command.id)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                        <Terminal className="w-5 h-5 text-emerald-400" />
                      </div>
                      <div>
                        <h3 className="font-display font-semibold text-white text-lg">{command.name}</h3>
                        <p className="text-zinc-400 text-sm">{command.description}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="px-3 py-1 rounded-full bg-white/5 text-zinc-400 text-xs">
                        {command.category}
                      </span>
                      <motion.div
                        animate={{ rotate: expandedCommand === command.id ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ChevronDown className="w-5 h-5 text-zinc-400" />
                      </motion.div>
                    </div>
                  </button>

                  {/* Expanded Content */}
                  <AnimatePresence>
                    {expandedCommand === command.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="border-t border-white/5"
                      >
                        <div className="p-5 grid sm:grid-cols-3 gap-6">
                          {/* Usage */}
                          <div>
                            <h4 className="text-xs text-zinc-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                              <Terminal className="w-3 h-3" />
                              Usage
                            </h4>
                            <code className="block p-3 rounded-lg bg-black/30 text-emerald-400 text-sm font-mono">
                              {command.usage}
                            </code>
                          </div>

                          {/* Permissions */}
                          <div>
                            <h4 className="text-xs text-zinc-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                              <Lock className="w-3 h-3" />
                              Required Permissions
                            </h4>
                            <div className="flex items-center gap-2 p-3 rounded-lg bg-black/30">
                              <User className="w-4 h-4 text-gold-400" />
                              <span className="text-zinc-300 text-sm">{command.permissions}</span>
                            </div>
                          </div>

                          {/* Example */}
                          <div>
                            <h4 className="text-xs text-zinc-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                              <MessageSquare className="w-3 h-3" />
                              Example
                            </h4>
                            <code className="block p-3 rounded-lg bg-black/30 text-gold-400 text-sm font-mono">
                              {command.example}
                            </code>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredCommands.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <Terminal className="w-16 h-16 text-zinc-600 mx-auto mb-4" />
              <h3 className="text-xl text-white mb-2">No commands found</h3>
              <p className="text-zinc-400">Try adjusting your search or filter</p>
            </motion.div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
