import { motion } from 'motion/react';
import { ArrowLeft, User, Mail, Trophy, Target, Clock, Award, Settings, LogOut, Moon, Sun, Edit2, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { useApp } from '../contexts/AppContext';
import { useTheme } from '../contexts/ThemeContext';
import { BottomNav } from './BottomNav';

export function ProfileScreen() {
  const { setCurrentScreen, setIsAuthenticated } = useApp();
  const { theme, toggleTheme } = useTheme();

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentScreen('auth');
  };

  // Mock user data
  const user = {
    name: 'John Doe',
    email: 'john.doe@example.com',
    joinedDate: 'January 2024',
    avatar: '',
  };

  const stats = [
    { label: 'Tests Completed', value: '24', icon: Trophy, color: 'from-blue-500 to-cyan-500' },
    { label: 'Average Score', value: '85%', icon: Target, color: 'from-purple-500 to-pink-500' },
    { label: 'Study Hours', value: '48h', icon: Clock, color: 'from-orange-500 to-red-500' },
    { label: 'Achievements', value: '12', icon: Award, color: 'from-green-500 to-emerald-500' },
  ];

  const recentTests = [
    { title: 'Introduction to AI', score: 92, date: '2 days ago', topics: 5 },
    { title: 'Data Structures', score: 88, date: '5 days ago', topics: 8 },
    { title: 'Web Development', score: 95, date: '1 week ago', topics: 6 },
    { title: 'Machine Learning', score: 78, date: '2 weeks ago', topics: 10 },
  ];

  const achievements = [
    { name: 'First Test', icon: '🎯', unlocked: true },
    { name: 'Perfect Score', icon: '💯', unlocked: true },
    { name: 'Week Streak', icon: '🔥', unlocked: true },
    { name: 'Fast Learner', icon: '⚡', unlocked: true },
    { name: '50 Tests', icon: '🏆', unlocked: false },
    { name: 'Master', icon: '👑', unlocked: false },
  ];

  const settingsOptions = [
    { label: 'Edit Profile', icon: Edit2, action: () => {} },
    { label: 'Theme', icon: theme === 'light' ? Moon : Sun, action: toggleTheme },
    { label: 'Settings', icon: Settings, action: () => {} },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-blue-950 dark:to-indigo-950 overflow-hidden relative pb-24">
      {/* Animated Background */}
      <motion.div
        className="absolute top-20 right-10 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl"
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
        className="absolute bottom-0 left-0 w-96 h-96 bg-purple-400/10 rounded-full blur-3xl"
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
        <div className="flex items-center gap-4 mb-6">
          <Button
            onClick={() => setCurrentScreen('dashboard')}
            variant="outline"
            size="icon"
            className="rounded-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-gray-200 dark:border-gray-700"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-gray-900 dark:text-white">Profile</h1>
        </div>
      </div>

      <div className="relative z-10 px-4 space-y-6">
        {/* User Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-6 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-gray-700/20">
            <div className="flex items-center gap-4 mb-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <Avatar className="w-20 h-20 border-4 border-white dark:border-gray-800">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-2xl">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
              </motion.div>
              <div className="flex-1">
                <h2 className="text-gray-900 dark:text-white">{user.name}</h2>
                <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400 mb-1">
                  <Mail className="w-4 h-4" />
                  <p className="text-sm">{user.email}</p>
                </div>
                <p className="text-gray-500 dark:text-gray-500 text-sm">Joined {user.joinedDate}</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="grid grid-cols-2 gap-3">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.05 }}
              >
                <Card className="p-4 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-gray-700/20">
                  <div className={`inline-block bg-gradient-to-br ${stat.color} p-2 rounded-lg mb-2`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-gray-900 dark:text-white mb-1">{stat.value}</p>
                  <p className="text-gray-600 dark:text-gray-400 text-xs">{stat.label}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-gray-900 dark:text-white mb-3">Achievements</h3>
          <Card className="p-4 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-gray-700/20">
            <div className="grid grid-cols-3 gap-3">
              {achievements.map((achievement, index) => (
                <motion.div
                  key={achievement.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + index * 0.05 }}
                  className={`text-center p-3 rounded-xl ${
                    achievement.unlocked
                      ? 'bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30'
                      : 'bg-gray-100 dark:bg-gray-800 opacity-50'
                  }`}
                >
                  <div className="text-3xl mb-1">{achievement.icon}</div>
                  <p className="text-gray-900 dark:text-white text-xs">{achievement.name}</p>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Recent Tests */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-gray-900 dark:text-white mb-3">Recent Tests</h3>
          <Card className="p-4 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-gray-700/20">
            <div className="space-y-3">
              {recentTests.map((test, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-gray-900 dark:text-white">{test.title}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <p className="text-gray-600 dark:text-gray-400 text-sm">{test.date}</p>
                        <Badge variant="secondary" className="text-xs">
                          {test.topics} topics
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-lg ${
                        test.score >= 90
                          ? 'text-green-600 dark:text-green-400'
                          : test.score >= 70
                          ? 'text-blue-600 dark:text-blue-400'
                          : 'text-orange-600 dark:text-orange-400'
                      }`}>
                        {test.score}%
                      </p>
                    </div>
                  </div>
                  {index < recentTests.length - 1 && (
                    <Separator className="mt-3" />
                  )}
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Settings Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-gray-900 dark:text-white mb-3">Settings</h3>
          <Card className="p-2 bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl border-white/20 dark:border-gray-700/20">
            <div className="space-y-1">
              {settingsOptions.map((option, index) => (
                <button
                  key={option.label}
                  onClick={option.action}
                  className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <option.icon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    <span className="text-gray-900 dark:text-white">{option.label}</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Logout Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
            size="lg"
          >
            <LogOut className="w-5 h-5 mr-2" />
            Logout
          </Button>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
