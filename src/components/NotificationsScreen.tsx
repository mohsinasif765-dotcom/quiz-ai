import { motion } from 'motion/react';
import { ArrowLeft, Bell, CheckCheck, Trash2, Clock, Trophy, Upload as UploadIcon, Star } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { useApp } from '../contexts/AppContext';
import { BottomNav } from './BottomNav';

export function NotificationsScreen() {
  const { setCurrentScreen } = useApp();

  const notifications = [
    {
      id: 1,
      type: 'achievement',
      icon: Trophy,
      title: 'New Achievement Unlocked!',
      message: 'You earned the "Perfect Score" badge',
      time: '5 minutes ago',
      read: false,
      color: 'from-yellow-500 to-orange-500',
    },
    {
      id: 2,
      type: 'test',
      icon: CheckCheck,
      title: 'Test Completed',
      message: 'Your "Machine Learning Basics" test has been graded',
      time: '1 hour ago',
      read: false,
      color: 'from-green-500 to-emerald-500',
    },
    {
      id: 3,
      type: 'upload',
      icon: UploadIcon,
      title: 'Content Processed',
      message: 'AI has finished analyzing your uploaded PDF',
      time: '3 hours ago',
      read: true,
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 4,
      type: 'reminder',
      icon: Clock,
      title: 'Study Reminder',
      message: 'Time for your daily learning session!',
      time: '1 day ago',
      read: true,
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 5,
      type: 'streak',
      icon: Star,
      title: 'Streak Milestone',
      message: 'You\'ve maintained a 7-day learning streak!',
      time: '2 days ago',
      read: true,
      color: 'from-orange-500 to-red-500',
    },
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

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

      {/* Header */}
      <div className="relative z-10 px-4 pt-6 pb-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button
              onClick={() => setCurrentScreen('dashboard')}
              variant="outline"
              size="icon"
              className="rounded-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-gray-200 dark:border-gray-700"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-gray-900 dark:text-white">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  {unreadCount} unread
                </p>
              )}
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="text-blue-600 dark:text-blue-400"
          >
            Mark all read
          </Button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="relative z-10 px-4 pb-6 space-y-3">
        {notifications.map((notification, index) => {
          const Icon = notification.icon;
          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card
                className={`p-4 backdrop-blur-xl border-white/20 dark:border-gray-700/20 ${
                  notification.read
                    ? 'bg-white/50 dark:bg-gray-900/50'
                    : 'bg-white/80 dark:bg-gray-900/80'
                }`}
              >
                <div className="flex gap-4">
                  <div className={`flex-shrink-0 bg-gradient-to-br ${notification.color} p-3 rounded-xl`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="text-gray-900 dark:text-white">
                        {notification.title}
                      </h3>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 mt-2" />
                      )}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                      {notification.message}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-gray-500 dark:text-gray-500 text-xs">
                        {notification.time}
                      </span>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0 text-gray-400 hover:text-red-500"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <BottomNav />
    </div>
  );
}
