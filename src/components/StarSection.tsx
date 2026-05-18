/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useLanguage } from '../context/LanguageContext';
import { Star, Trophy, Medal, GraduationCap, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function StarSection() {
  const { t, language } = useLanguage();

  const stars = [
    {
      id: '1',
      nameEn: 'Geetha',
      nameKn: 'ಗೀತಾ',
      achievementEn: '100% Attendance for 3 months',
      achievementKn: '3 ತಿಂಗಳ ಕಾಲ 100% ಹಾಜರಾತಿ',
      categoryEn: 'Student of the Week',
      categoryKn: 'ವಾರದ ವಿದ್ಯಾರ್ಥಿ',
      imageUrl: 'https://images.unsplash.com/photo-1503946799354-cf43b45a4411?auto=format&fit=crop&q=80&w=400',
      color: 'blue'
    },
    {
      id: '2',
      nameEn: 'Ruchitha',
      nameKn: 'ರುಚಿತಾ',
      achievementEn: '1st Prize in State Level Running',
      achievementKn: 'ರಾಜ್ಯ ಮಟ್ಟದ ಓಟದಲ್ಲಿ ಪ್ರಥಮ ಬಹುಮಾನ',
      categoryEn: 'Sports Winner',
      categoryKn: 'ಕ್ರೀಡಾ ವಿಜೇತರು',
      imageUrl: 'https://images.unsplash.com/photo-1491013516836-7ad643eead0b?auto=format&fit=crop&q=80&w=400',
      color: 'orange'
    }
  ];

  const getIcon = (category: string) => {
    if (category.includes('Sports')) return <Trophy size={16} />;
    if (category.includes('Week')) return <Medal size={16} />;
    return <GraduationCap size={16} />;
  };

  return (
    <div className="p-4 flex flex-col gap-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-gray-900">{t.stars}</h2>
        <p className="text-sm text-gray-500">{t.allStars}</p>
      </div>

      <div className="grid gap-6">
        {stars.map((star, index) => (
          <motion.div
            key={star.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`relative p-5 rounded-[2.5rem] bg-white border border-gray-100 shadow-lg shadow-gray-200/40 group overflow-hidden`}
          >
            {/* Background Accent */}
            <div className={`absolute top-0 right-0 w-32 h-32 bg-${star.color}-500/5 rounded-full -mr-12 -mt-12 transition-all duration-500 group-hover:scale-150`} />

            <div className="flex items-center gap-5 relative z-10">
              <div className="relative">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-xl">
                  <img src={star.imageUrl} alt={star.nameEn} className="w-full h-full object-cover" />
                </div>
                <div className={`absolute -bottom-1 -right-1 w-9 h-9 flex items-center justify-center rounded-full bg-${star.color === 'blue' ? 'blue' : 'orange'}-600 text-white shadow-lg border-2 border-white`}>
                  {getIcon(star.categoryEn)}
                </div>
              </div>

              <div className="flex-1">
                <p className={`text-[10px] font-bold uppercase tracking-widest text-${star.color === 'blue' ? 'blue' : 'orange'}-600`}>
                  {language === 'en' ? star.categoryEn : star.categoryKn}
                </p>
                <h3 className="text-xl font-bold text-gray-900 mt-0.5">
                  {language === 'en' ? star.nameEn : star.nameKn}
                </h3>
                <p className="text-sm text-gray-500 leading-tight mt-1">
                  {language === 'en' ? star.achievementEn : star.achievementKn}
                </p>
              </div>
            </div>

            <div className={`mt-4 pt-4 border-t border-gray-50 flex items-center justify-between text-${star.color === 'blue' ? 'blue' : 'orange'}-600`}>
              <span className="text-xs font-bold uppercase tracking-wider">Pride of Our School</span>
              <button className="flex items-center gap-1 font-bold text-xs uppercase">
                Celebrate <ChevronRight size={14} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="h-20" />
    </div>
  );
}
