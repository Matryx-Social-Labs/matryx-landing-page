"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Activity {
  id: number;
  name: string;
  action: string;
  location: string;
  avatarSeed: string;
  time: string;
}

const activities: Activity[] = [
  { id: 1, name: "Alex", action: "connected with", location: "Tech Conference 2024", avatarSeed: "alex-tech", time: "2m ago" },
  { id: 2, name: "Maya", action: "waved at", location: "Co-working Space", avatarSeed: "maya-cowork", time: "5m ago" },
  { id: 3, name: "James", action: "met", location: "Music Festival", avatarSeed: "james-music", time: "8m ago" },
  { id: 4, name: "Zara", action: "connected with", location: "Startup Meetup", avatarSeed: "zara-startup", time: "12m ago" },
  { id: 5, name: "Ryan", action: "waved at", location: "Airport Lounge", avatarSeed: "ryan-airport", time: "15m ago" },
];

export default function LiveActivityFeed() {
  const [currentActivities, setCurrentActivities] = useState<Activity[]>([]);

  useEffect(() => {
    // Show activities one by one
    const interval = setInterval(() => {
      setCurrentActivities((prev) => {
        if (prev.length < activities.length) {
          return [...prev, activities[prev.length]];
        }
        return prev;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-2">
      {currentActivities.map((activity, index) => (
        <motion.div
          key={activity.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.2 }}
          className="flex items-center gap-3 text-sm text-gray-400"
        >
          <div className="relative">
            <img
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${activity.avatarSeed}&backgroundColor=b6e3f4,c0aede,ffd5dc,ffdfbf,d1d4f9&radius=50`}
              alt={activity.name}
              className="w-8 h-8 rounded-full border border-violet-500/30 object-cover"
            />
            <motion.div
              className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-green-500 rounded-full border border-slate-900"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
          <div className="flex-1">
            <span className="text-white font-medium">{activity.name}</span>{" "}
            <span className="text-gray-500">{activity.action}</span>{" "}
            <span className="text-violet-400">{activity.location}</span>
          </div>
          <span className="text-gray-600 text-xs">{activity.time}</span>
        </motion.div>
      ))}
    </div>
  );
}

