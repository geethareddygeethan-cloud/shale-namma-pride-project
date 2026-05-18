/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Home, Utensils, Layout, Star, MessageSquare } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const { t } = useLanguage();

  const menuItems = [
    { id: 'home', label: t.home, icon: Home },
    { id: 'meals', label: t.meals, icon: Utensils },
    { id: 'facilities', label: t.facilities, icon: Layout },
    { id: 'stars', label: t.stars, icon: Star },
    { id: 'feedback', label: t.feedback, icon: MessageSquare },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-2 py-2 flex items-center justify-around shadow-[0_-4px_12px_rgba(0,0,0,0.03)] z-50">
      {menuItems.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => setActiveTab(id)}
          className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 min-w-[64px] ${
            activeTab === id 
              ? 'text-blue-600' 
              : 'text-gray-400 hover:text-gray-500'
          }`}
        >
          <div className={`p-1.5 rounded-lg ${activeTab === id ? 'bg-blue-50' : 'bg-transparent'}`}>
            <Icon size={20} fill={activeTab === id ? 'currentColor' : 'none'} className={activeTab === id ? 'fill-blue-600' : ''} />
          </div>
          <span className="text-[10px] font-medium leading-none">{label}</span>
          {activeTab === id && (
            <div className="w-1 h-1 rounded-full bg-blue-600 mt-0.5" />
          )}
        </button>
      ))}
    </div>
  );
}
