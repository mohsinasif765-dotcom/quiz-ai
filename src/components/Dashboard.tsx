import { motion } from 'motion/react';
import { Upload, FileText, Video, Music, User, Moon, Sun, Bell } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { useApp } from '../contexts/AppContext';
import { useTheme } from '../contexts/ThemeContext';
import { BottomNav } from './BottomNav';

export function Dashboard() {
  const { setCurrentScreen } = useApp();
  const { theme, toggleTheme } = useTheme();

  const stats = [
    { label: 'Tests Taken', value: '12', icon: FileText, color: 'from-blue-500 to-cyan-500' },
    { label: 'Avg Score', value: '85%', icon: FileText, color: 'from-purple-500 to-pink-500' },
    { label: 'Hours Learned', value: '24', icon: FileText, color: 'from-orange-500 to-red-500' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950 overflow-hidden relative pb-24">
      {/* Animated Background */}
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [0, 50, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute bottom-0 left-0 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          x: [0, -30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Header */}
      <div className="relative z-10 px-4 pt-6 pb-4">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-gray-900 dark:text-white">Dashboard</h1>
            <p className="text-gray-600 dark:text-gray-400">Welcome back!</p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={toggleTheme}
              variant="outline"
              size="icon"
              className="rounded-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-gray-200 dark:border-gray-700"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </Button>
            <Button
              onClick={() => setCurrentScreen('notifications')}
              variant="outline"
              size="icon"
              className="rounded-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-gray-200 dark:border-gray-700 relative"
            >
              <Bell className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-red-500 text-white text-xs">
                2
              </Badge>
            </Button>
            <Button
              onClick={() => setCurrentScreen('profile')}
              variant="outline"
              size="icon"
              className="rounded-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-gray-200 dark:border-gray-700"
            >
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-3 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-gray-700/20">
                <div className={`inline-block bg-gradient-to-br ${stat.color} p-2 rounded-lg mb-2`}>
                  <stat.icon className="w-4 h-4 text-white" />
                </div>
                <p className="text-gray-900 dark:text-white">{stat.value}</p>
                <p className="text-gray-600 dark:text-gray-400 text-xs">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 px-4 pb-6">
        {/* Upload Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-gray-700/20 mb-6">
            <h3 className="text-gray-900 dark:text-white mb-4">Start New Test</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Upload your learning material and let AI create a personalized quiz for you
            </p>
            <Button
              onClick={() => setCurrentScreen('upload')}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
              size="lg"
            >
              <Upload className="w-5 h-5 mr-2" />
              Upload Content
            </Button>
          </Card>
        </motion.div>

        {/* Supported Formats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-gray-900 dark:text-white mb-4">Supported Formats</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: FileText, label: 'PDF', color: 'from-red-500 to-orange-500' },
              { icon: Video, label: 'Video', color: 'from-blue-500 to-cyan-500' },
              { icon: Music, label: 'Audio', color: 'from-purple-500 to-pink-500' },
            ].map((format, index) => (
              <motion.div
                key={format.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <Card className="p-4 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-gray-700/20 text-center">
                  <div className={`inline-block bg-gradient-to-br ${format.color} p-3 rounded-xl mb-2`}>
                    <format.icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-gray-900 dark:text-white text-sm">{format.label}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
