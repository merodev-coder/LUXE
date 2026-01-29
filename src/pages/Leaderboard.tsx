import { motion } from 'framer-motion';
import { Crown, TrendingUp, Medal, Sparkles } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../sections/Footer';

interface LeaderboardUser {
  rank: number;
  username: string;
  discriminator: string;
  avatar: string;
  level: number;
  xp: number;
  messages: number;
}

// Mock data for leaderboard
const leaderboardData: LeaderboardUser[] = [
  { rank: 1, username: 'Nexus', discriminator: '0001', avatar: 'N', level: 87, xp: 875420, messages: 45230 },
  { rank: 2, username: 'CyberWolf', discriminator: '7777', avatar: 'C', level: 82, xp: 823150, messages: 42100 },
  { rank: 3, username: 'Starlight', discriminator: '3333', avatar: 'S', level: 78, xp: 789200, messages: 38900 },
  { rank: 4, username: 'Phantom', discriminator: '4444', avatar: 'P', level: 71, xp: 712500, messages: 34500 },
  { rank: 5, username: 'NeonDream', discriminator: '5555', avatar: 'N', level: 68, xp: 684300, messages: 32100 },
  { rank: 6, username: 'DarkMatter', discriminator: '6666', avatar: 'D', level: 64, xp: 642100, messages: 29800 },
  { rank: 7, username: 'Quantum', discriminator: '8888', avatar: 'Q', level: 61, xp: 615400, messages: 27500 },
  { rank: 8, username: 'VoidWalker', discriminator: '9999', avatar: 'V', level: 58, xp: 587600, messages: 25200 },
  { rank: 9, username: 'SolarFlare', discriminator: '1212', avatar: 'S', level: 55, xp: 552800, messages: 23100 },
  { rank: 10, username: 'LunarEclipse', discriminator: '1313', avatar: 'L', level: 52, xp: 521000, messages: 21000 },
  { rank: 11, username: 'AstroNaut', discriminator: '1414', avatar: 'A', level: 49, xp: 498200, messages: 19500 },
  { rank: 12, username: 'CosmicRay', discriminator: '1515', avatar: 'C', level: 47, xp: 471500, messages: 18200 },
  { rank: 13, username: 'GalaxyBrain', discriminator: '1616', avatar: 'G', level: 44, xp: 443800, messages: 16800 },
  { rank: 14, username: 'StellarWind', discriminator: '1717', avatar: 'S', level: 42, xp: 421100, messages: 15500 },
  { rank: 15, username: 'MeteorShower', discriminator: '1818', avatar: 'M', level: 39, xp: 398400, messages: 14200 },
];

const getRankStyle = (rank: number) => {
  switch (rank) {
    case 1:
      return {
        borderClass: 'rank-gold',
        bgClass: 'bg-gradient-to-br from-yellow-400/20 to-yellow-600/20',
        icon: Crown,
        iconColor: 'text-rank-gold',
        glow: 'shadow-[0_0_30px_rgba(255,215,0,0.3)]',
      };
    case 2:
      return {
        borderClass: 'rank-silver',
        bgClass: 'bg-gradient-to-br from-gray-300/20 to-gray-500/20',
        icon: Medal,
        iconColor: 'text-rank-silver',
        glow: 'shadow-[0_0_20px_rgba(192,192,192,0.2)]',
      };
    case 3:
      return {
        borderClass: 'rank-bronze',
        bgClass: 'bg-gradient-to-br from-orange-400/20 to-orange-600/20',
        icon: Medal,
        iconColor: 'text-rank-bronze',
        glow: 'shadow-[0_0_20px_rgba(205,127,50,0.2)]',
      };
    default:
      return {
        borderClass: 'border border-white/10',
        bgClass: 'bg-white/5',
        icon: null,
        iconColor: '',
        glow: '',
      };
  }
};

const formatNumber = (num: number) => {
  return num.toLocaleString();
};

export default function Leaderboard() {
  return (
    <div className="relative min-h-screen bg-obsidian-950">
      {/* Noise overlay */}
      <div className="noise-overlay" />
      
      {/* Background Effects */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold-500/5 rounded-full blur-[200px]" />
      
      <Navbar />
      
      <main className="pt-32 pb-24">
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-6"
            >
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span className="text-sm text-zinc-300">Global Rankings</span>
            </motion.div>
            
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
              XP <span className="gradient-text-gold">Leaderboard</span>
            </h1>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
              The most active members across all Luxe Bot servers. Climb the ranks by being active!
            </p>
          </motion.div>

          {/* Top 3 Podium */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center items-end gap-4 mb-12"
          >
            {/* 2nd Place */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full rank-silver flex items-center justify-center mb-3 bg-gradient-to-br from-gray-300/20 to-gray-500/20">
                <span className="text-2xl font-bold text-rank-silver">2</span>
              </div>
              <div className="text-center">
                <p className="text-white font-semibold">{leaderboardData[1].username}</p>
                <p className="text-zinc-400 text-sm">Level {leaderboardData[1].level}</p>
              </div>
            </motion.div>

            {/* 1st Place */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col items-center -mt-8"
            >
              <Crown className="w-8 h-8 text-rank-gold mb-2" />
              <div className="w-28 h-28 rounded-full rank-gold flex items-center justify-center mb-3 bg-gradient-to-br from-yellow-400/20 to-yellow-600/20 shadow-[0_0_40px_rgba(255,215,0,0.4)]">
                <span className="text-4xl font-bold text-rank-gold">1</span>
              </div>
              <div className="text-center">
                <p className="text-white font-bold text-lg">{leaderboardData[0].username}</p>
                <p className="text-gold-400 text-sm">Level {leaderboardData[0].level}</p>
              </div>
            </motion.div>

            {/* 3rd Place */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full rank-bronze flex items-center justify-center mb-3 bg-gradient-to-br from-orange-400/20 to-orange-600/20">
                <span className="text-2xl font-bold text-rank-bronze">3</span>
              </div>
              <div className="text-center">
                <p className="text-white font-semibold">{leaderboardData[2].username}</p>
                <p className="text-zinc-400 text-sm">Level {leaderboardData[2].level}</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Leaderboard List */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.05, delayChildren: 0.6 }
              }
            }}
            className="space-y-2"
          >
            {leaderboardData.map((user) => {
              const rankStyle = getRankStyle(user.rank);
              const RankIcon = rankStyle.icon;

              return (
                <motion.div
                  key={user.rank}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: { opacity: 1, y: 0 }
                  }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:scale-[1.02] ${rankStyle.borderClass} ${rankStyle.bgClass} ${rankStyle.glow}`}
                >
                  {/* Rank */}
                  <div className="w-12 flex justify-center">
                    {RankIcon ? (
                      <RankIcon className={`w-6 h-6 ${rankStyle.iconColor}`} />
                    ) : (
                      <span className="text-zinc-500 font-bold">#{user.rank}</span>
                    )}
                  </div>

                  {/* Avatar */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
                    user.rank <= 3 
                      ? 'bg-gradient-to-br from-emerald-500 to-emerald-600 text-white' 
                      : 'bg-white/10 text-zinc-300'
                  }`}>
                    {user.avatar}
                  </div>

                  {/* User Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-white font-semibold truncate">{user.username}</h3>
                      <span className="text-zinc-500 text-sm">#{user.discriminator}</span>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-zinc-400">
                      <span className="flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        Level {user.level}
                      </span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="hidden sm:flex items-center gap-6 text-right">
                    <div>
                      <p className="text-emerald-400 font-semibold">{formatNumber(user.xp)}</p>
                      <p className="text-zinc-500 text-xs">XP</p>
                    </div>
                    <div>
                      <p className="text-white font-semibold">{formatNumber(user.messages)}</p>
                      <p className="text-zinc-500 text-xs">Messages</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Load More */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="text-center mt-8"
          >
            <button className="px-6 py-3 glass rounded-full text-zinc-400 hover:text-white hover:border-emerald-500/30 transition-all duration-300">
              Load More
            </button>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
