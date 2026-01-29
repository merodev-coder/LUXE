import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, MessageSquare, Volume2, Users, Bell, Settings, Check, Zap } from 'lucide-react';

interface ToggleItem {
  id: string;
  label: string;
  description: string;
  icon: React.ElementType;
  enabled: boolean;
  color: string;
}

const initialToggles: ToggleItem[] = [
  { id: '1', label: 'Anti-Raid Protection', description: 'Auto-detect and block raid attempts', icon: Shield, enabled: true, color: 'emerald' },
  { id: '2', label: 'Welcome Messages', description: 'Greet new members automatically', icon: MessageSquare, enabled: true, color: 'blue' },
  { id: '3', label: 'Auto-Moderation', description: 'Filter inappropriate content', icon: Volume2, enabled: false, color: 'purple' },
  { id: '4', label: 'Leveling System', description: 'Track member activity and XP', icon: Users, enabled: true, color: 'gold' },
  { id: '5', label: 'Event Notifications', description: 'Announce events and updates', icon: Bell, enabled: false, color: 'pink' },
  { id: '6', label: 'Custom Commands', description: 'Enable server-specific commands', icon: Settings, enabled: true, color: 'cyan' },
];

export default function DashboardPreview() {
  const [toggles, setToggles] = useState<ToggleItem[]>(initialToggles);
  const [activeToggle, setActiveToggle] = useState<string | null>(null);

  // Auto-toggle animation loop
  useEffect(() => {
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * toggles.length);
      const toggleId = toggles[randomIndex].id;
      
      setActiveToggle(toggleId);
      
      setToggles(prev => prev.map(t => 
        t.id === toggleId ? { ...t, enabled: !t.enabled } : t
      ));
      
      setTimeout(() => setActiveToggle(null), 500);
    }, 3000);

    return () => clearInterval(interval);
  }, [toggles.length]);

  const handleToggle = (id: string) => {
    setToggles(prev => prev.map(t => 
      t.id === id ? { ...t, enabled: !t.enabled } : t
    ));
  };

  const enabledCount = toggles.filter(t => t.enabled).length;

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[200px]" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
            <Zap className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-zinc-300">Control Panel</span>
          </motion.div>
          
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white mb-6">
            Your <span className="gradient-text-emerald">Dashboard</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Manage your server with our intuitive control panel. Toggle features on and off with a single click.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* 3D Dashboard Mockup */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="perspective-1000"
          >
            <motion.div
              whileHover={{ rotateX: 5, rotateY: -2 }}
              transition={{ duration: 0.5 }}
              className="dashboard-3d relative"
            >
              {/* Dashboard Container */}
              <div className="glass-strong rounded-2xl p-6 border border-white/20 shadow-2xl">
                {/* Dashboard Header */}
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold">Server Control</h3>
                      <p className="text-zinc-400 text-xs">Gaming Community</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-emerald-400 text-sm">Online</span>
                  </div>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  {[
                    { label: 'Members', value: '12.5K', color: 'text-emerald-400' },
                    { label: 'Active', value: '2.3K', color: 'text-gold-400' },
                    { label: 'Features', value: `${enabledCount}/${toggles.length}`, color: 'text-blue-400' },
                  ].map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="glass-panel p-3 text-center"
                    >
                      <p className={`text-xl font-bold ${stat.color}`}>{stat.value}</p>
                      <p className="text-zinc-500 text-xs">{stat.label}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Toggle List */}
                <div className="space-y-3">
                  {toggles.slice(0, 4).map((toggle, index) => (
                    <motion.div
                      key={toggle.id}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 + index * 0.1 }}
                      className={`flex items-center justify-between p-3 rounded-lg transition-all duration-300 ${
                        toggle.enabled ? 'bg-emerald-500/10 border border-emerald-500/30' : 'bg-white/5 border border-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          toggle.enabled ? 'bg-emerald-500/20' : 'bg-white/10'
                        }`}>
                          <toggle.icon className={`w-4 h-4 ${toggle.enabled ? 'text-emerald-400' : 'text-zinc-400'}`} />
                        </div>
                        <div>
                          <p className={`text-sm font-medium ${toggle.enabled ? 'text-white' : 'text-zinc-400'}`}>
                            {toggle.label}
                          </p>
                          <p className="text-zinc-500 text-xs">{toggle.description}</p>
                        </div>
                      </div>
                      <div className={`w-10 h-5 rounded-full relative transition-colors duration-300 ${
                        toggle.enabled ? 'bg-emerald-500' : 'bg-zinc-700'
                      }`}>
                        <motion.div
                          animate={{ x: toggle.enabled ? 20 : 2 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                          className="absolute top-1 w-3 h-3 rounded-full bg-white"
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Bottom Action */}
                <div className="mt-6 pt-4 border-t border-white/10 flex justify-between items-center">
                  <p className="text-zinc-400 text-sm">Last updated: Just now</p>
                  <button className="px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-lg text-sm hover:bg-emerald-500/30 transition-colors">
                    View All
                  </button>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 glass-strong rounded-xl p-3 shadow-glass"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gold-500/20 flex items-center justify-center">
                    <Check className="w-4 h-4 text-gold-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">Auto-Save</p>
                    <p className="text-zinc-400 text-xs">Enabled</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-4 -left-4 glass-strong rounded-xl p-3 shadow-glass"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <Shield className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">Protected</p>
                    <p className="text-zinc-400 text-xs">24/7</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Interactive Toggle List */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="font-display text-2xl text-white mb-6">Feature Toggles</h3>
            <p className="text-zinc-400 mb-8">
              Click any toggle below to see how easy it is to manage your server features. 
              The dashboard preview on the left will update in real-time.
            </p>

            <div className="space-y-4">
              {toggles.map((toggle, index) => (
                <motion.div
                  key={toggle.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  onClick={() => handleToggle(toggle.id)}
                  className={`group cursor-pointer glass-panel p-4 transition-all duration-300 hover:border-emerald-500/30 ${
                    activeToggle === toggle.id ? 'scale-[1.02]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                        toggle.enabled 
                          ? 'bg-emerald-500/20 shadow-glow-emerald' 
                          : 'bg-white/5 group-hover:bg-white/10'
                      }`}>
                        <toggle.icon className={`w-6 h-6 transition-colors duration-300 ${
                          toggle.enabled ? 'text-emerald-400' : 'text-zinc-400'
                        }`} />
                      </div>
                      <div>
                        <h4 className={`font-semibold transition-colors duration-300 ${
                          toggle.enabled ? 'text-white' : 'text-zinc-300'
                        }`}>
                          {toggle.label}
                        </h4>
                        <p className="text-zinc-500 text-sm">{toggle.description}</p>
                      </div>
                    </div>

                    {/* Toggle Switch */}
                    <div className={`w-14 h-7 rounded-full relative transition-colors duration-300 ${
                      toggle.enabled ? 'bg-emerald-500 shadow-glow-emerald' : 'bg-zinc-700'
                    }`}>
                      <motion.div
                        animate={{ x: toggle.enabled ? 28 : 4 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        className="absolute top-1 w-5 h-5 rounded-full bg-white shadow-lg"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="mt-8 glass-panel p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-zinc-400 text-sm">Active Features</p>
                  <p className="text-2xl font-bold text-white">{enabledCount} <span className="text-zinc-500 text-lg">/ {toggles.length}</span></p>
                </div>
                <div className="w-16 h-16 rounded-full border-4 border-emerald-500/30 flex items-center justify-center">
                  <span className="text-emerald-400 font-bold">{Math.round((enabledCount / toggles.length) * 100)}%</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
