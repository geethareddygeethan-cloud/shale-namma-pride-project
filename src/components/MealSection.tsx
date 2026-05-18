/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useLanguage } from '../context/LanguageContext';
import { Camera, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

export default function MealSection() {
  const { t, language } = useLanguage();

  const mealHistory = [
    {
      id: '1',
      date: 'Today',
      menuEn: 'Rice, Sambar, Egg, Milk',
      menuKn: 'ಅನ್ನ, ಸಾಂಬಾರ್, ಮೊಟ್ಟೆ, ಹಾಲು',
      imageUrl: '/images/meals/rice_sambar.png'
    },
    {
      id: '2',
      date: 'Yesterday',
      menuEn: 'Vegetable Pulav with Raita',
      menuKn: 'ತರಕಾರಿ ಪುಲಾವ್ ಮತ್ತು ರಾಯಿತಾ',
      imageUrl:  '/images/meals/pulav_curd.png'
    },
    {
      id: '3',
      date: '02 May',
      menuEn: 'Dal Khichdi and Curd',
      menuKn: 'ದಾಲ್ ಖಿಚಡಿ ಮತ್ತು ಮೊಸರು',
      imageUrl: '/images/meals/khichdi_curd.png'
      },
  ];

  return (
    <div className="p-6 flex flex-col gap-10">
      <div className="flex items-end justify-between border-b-4 border-ink pb-4">
        <div className="space-y-2">
          <h2 className="text-6xl font-serif font-black italic uppercase tracking-tighter leading-none">{t.meals}</h2>
          <p className="text-xs font-black uppercase tracking-widest text-gray-500">{t.mealDesc}</p>
        </div>
      </div>

      <div className="space-y-12">
        {mealHistory.map((meal, index) => (
          <motion.div
            key={meal.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center gap-4">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 bg-ink text-white">
                {meal.date === 'Today' || meal.date === 'Yesterday' 
                  ? (language === 'en' ? meal.date : (meal.date === 'Today' ? 'ಇಂದು' : 'ನಿನ್ನೆ'))
                  : meal.date
                }
              </span>
              <div className="h-[1px] flex-1 bg-ink opacity-20" />
            </div>
            
            <div className="bg-white border-2 border-ink p-1 shadow-hard">
              <div className="aspect-[16/9] relative grayscale hover:grayscale-0 transition-all duration-700">
                <img 
                  src={meal.imageUrl}
                  alt={language === 'en' ? meal.menuEn : meal.menuKn} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-4 left-4 bg-white border-2 border-ink px-4 py-1 text-[10px] font-black uppercase tracking-widest shadow-hard-sm">
                  QUALITY VERIFIED
                </div>
              </div>
              <div className="p-6 bg-white">
                <h3 className="font-serif font-black italic text-3xl leading-none underline decoration-accent decoration-4 underline-offset-4">
                  {language === 'en' ? meal.menuEn : meal.menuKn}
                </h3>
                <p className="text-sm font-medium text-gray-700 mt-6 leading-relaxed border-l-2 border-ink pl-4">
                  {language === 'en' 
                    ? 'Strict hygiene standards maintained. Our students received a high-protein, balanced meal today as per state guidelines.' 
                    : 'ರಾಜ್ಯ ಮಾರ್ಗಸೂಚಿಗಳ ಪ್ರಕಾರ ನಮ್ಮ ವಿದ್ಯಾರ್ಥಿಗಳು ಇಂದು ಸಮತೋಲಿತ ಆಹಾರವನ್ನು ಪಡೆದಿದ್ದಾರೆ.'}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="h-20" />
    </div>
  );
}
