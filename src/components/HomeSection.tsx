/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useLanguage } from '../context/LanguageContext';
import { Utensils, ChevronRight, Star as StarIcon, Layout as LayoutIcon } from 'lucide-react';
import { motion } from 'motion/react';

export default function HomeSection({ onTabChange }: { onTabChange: (tab: string) => void }) {
  const { t, language } = useLanguage();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="p-6 space-y-10"
    >
      {/* Editorial Label */}
      <div className="flex items-center gap-4">
        <div className="h-[1px] flex-1 bg-ink opacity-20" />
        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-500">Volume 01 / Issue 04</span>
        <div className="h-[1px] flex-1 bg-ink opacity-20" />
      </div>

      {/* Hero Welcome */}
      <motion.div variants={item} className="bg-white border-2 border-ink p-8 shadow-hard">
        <h2 className="text-5xl font-serif font-black leading-[0.9] uppercase tracking-tighter text-ink italic">
          {language === 'en' ? 'Shale-Namma' : 'ಶಾಲೆ-ನಮ್ಮ'}
        </h2>
        <h3 className="text-2xl font-serif font-bold italic text-ink mt-2">
          {language === 'en' ? 'Modern School Portal' : 'ಆಧುನಿಕ ಶಾಲೆ ಪೋರ್ಟಲ್'}
        </h3>
        <p className="mt-4 text-gray-600 text-sm font-medium leading-relaxed max-w-[280px]">
          {t.tagline}
        </p>
        <button 
          onClick={() => onTabChange('facilities')}
          className="mt-8 bg-ink text-white text-[10px] font-black px-6 py-3 uppercase tracking-widest flex items-center gap-2 hover:bg-gray-800 transition-colors"
        >
          {t.facilities} <ChevronRight size={14} />
        </button>
      </motion.div>

      {/* Column Style Grid */}
      <div className="grid grid-cols-2 gap-6">
        <motion.button
          variants={item}
          onClick={() => onTabChange('meals')}
          className="bg-white p-6 border-2 border-ink text-left flex flex-col gap-4 shadow-hard-sm active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
        >
          <div className="w-10 h-10 border-2 border-ink flex items-center justify-center text-ink">
            <Utensils size={20} />
          </div>
          <div>
            <h3 className="font-black text-ink text-xs uppercase tracking-widest">{t.meals}</h3>
            <p className="text-[9px] text-gray-500 font-bold uppercase mt-1 tracking-wider italic">Bulletin / 2h ago</p>
          </div>
        </motion.button>

        <motion.button
          variants={item}
          onClick={() => onTabChange('stars')}
          className="bg-white p-6 border-2 border-ink text-left flex flex-col gap-4 shadow-hard-sm active:translate-x-1 active:translate-y-1 active:shadow-none transition-all"
        >
          <div className="w-10 h-10 border-2 border-ink flex items-center justify-center text-ink">
            <StarIcon size={20} />
          </div>
          <div>
            <h3 className="font-black text-ink text-xs uppercase tracking-widest">{t.stars}</h3>
            <p className="text-[9px] text-gray-500 font-bold uppercase mt-1 tracking-wider italic">Special Report</p>
          </div>
        </motion.button>
      </div>

      {/* Featured Image Section */}
      <motion.div variants={item} className="space-y-4">
        <div className="flex items-end justify-between border-b-2 border-ink pb-2">
          <h3 className="font-serif font-black italic text-2xl leading-none">{t.todaysMeal}</h3>
          <button onClick={() => onTabChange('meals')} className="text-ink font-black text-[10px] uppercase tracking-widest flex items-center gap-1 border-b border-ink">
            {language === 'en' ? 'The News' : 'ಸುದ್ದಿಗಳು'}
          </button>
        </div>
        <div className="border-2 border-ink p-1 bg-white shadow-hard">
          <div className="relative aspect-[16/9] overflow-hidden grayscale contrast-125 hover:grayscale-0 transition-all duration-700">
            <img
              src="/images/meals/rice_sambar.png"
              alt="Rice, Sambar, Egg, Milk"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-4 bg-white">
            <p className="text-ink text-[10px] font-black uppercase tracking-widest text-accent mb-1 underline">Daily Highlight</p>
            <p className="text-ink font-serif italic text-lg leading-snug">
              {language === 'en' ? 'Nutrition Report: Rice, Sambhar & Protein Egg' : 'ಪೌಷ್ಟಿಕಾಂಶ ವರದಿ: ಅನ್ನ, ಸಾಂಬಾರ್ ಮತ್ತು ಪ್ರೋಟೀನ್ ಮೊಟ್ಟೆ'}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Quick Facility Tour Preview */}
      <motion.div variants={item} className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-gray-900">{t.facilities}</h3>
          <button onClick={() => onTabChange('facilities')} className="text-blue-600 font-bold text-xs flex items-center">
            {language === 'en' ? 'Open Tour' : 'ಪ್ರವಾಸ ಕೈಗೊಳ್ಳಿ'} <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide px-0.5">
          {[1,2,3].map((i) => (
            <div key={i} className="min-w-[140px] aspect-[4/5] bg-gray-100 rounded-2xl overflow-hidden relative shadow-md">
              <img 
                src={`https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&q=80&w=300&sig=${i}`} 
                alt="Facility" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-2 left-2 right-2">
                <span className="text-[10px] font-bold text-white bg-black/40 backdrop-blur-md px-2 py-1 rounded-md">
                  {i === 1 ? 'Science Lab' : i === 2 ? 'Library' : 'Sports Room'}
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="h-20" /> {/* Spacer for bottom nav */}
    </motion.div>
  );
}
