/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useLanguage } from '../context/LanguageContext';
import { Camera, Search } from 'lucide-react';
import { motion } from 'motion/react';

export default function FacilitySection() {
  const { t, language } = useLanguage();

  const facilities = [
    {
      id: '1',
      nameEn: 'Smart Classroom',
      nameKn: 'ಸ್ಮಾರ್ಟ್ ತರಗತಿ ಕೊಠಡಿ',
      descEn: 'Equipped with digital boards and educational software.',
      descKn: 'ಡಿಜಿಟಲ್ ಬೋರ್ಡ್‌ಗಳು ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಸಾಫ್ಟ್‌ವೇರ್‌ನೊಂದಿಗೆ ಸುಸಜ್ಜಿತವಾಗಿದೆ.',
      image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: '2',
      nameEn: 'Library',
      nameKn: 'ಗ್ರಂಥಾಲಯ',
      descEn: 'Over 5,000 books available for students and community.',
      descKn: 'ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಸಮುದಾಯಕ್ಕಾಗಿ 5,000 ಕ್ಕೂ ಹೆಚ್ಚು ಪುಸ್ತಕಗಳು ಲಭ್ಯವಿದೆ.',
      image: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: '3',
      nameEn: 'Hygiene Toilets',
      nameKn: 'ನೈರ್ಮಲ್ಯ ಶೌಚಾಲಯಗಳು',
      descEn: 'Well-maintained and clean facilities with running water.',
      descKn: 'ನೀರಾವರಿ ಸೌಲಭ್ಯದೊಂದಿಗೆ ಸುಸ್ಥಿತಿಯಲ್ಲಿರುವ ಮತ್ತು ಸ್ವಚ್ಛವಾದ ಶೌಚಾಲಯಗಳು.',
      image: 'https://images.unsplash.com/photo-1520038410233-7141be7e6f97?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: '4',
      nameEn: 'Science Lab',
      nameKn: 'ವಿಜ್ಞಾನ ಪ್ರಯೋಗಾಲಯ',
      descEn: 'Modern equipment for hand-on learning experiments.',
      descKn: 'ಪ್ರಾಯೋಗಿಕ ಕಲಿಕೆಗಾಗಿ ಆಧುನಿಕ ಉಪಕರಣಗಳು.',
      image: 'https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="p-4 flex flex-col gap-6">
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-gray-900">{t.facilities}</h2>
        <p className="text-sm text-gray-500">{t.schoolGallery}</p>
      </div>

      <div className="grid gap-6">
        {facilities.map((fac, index) => (
          <motion.div
            key={fac.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group overflow-hidden rounded-[2.5rem] bg-white border border-gray-100 shadow-lg shadow-gray-200/20"
          >
            <div className="aspect-[4/3] overflow-hidden relative">
              <img src={fac.image} alt={fac.nameEn} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
              <button className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/30 hover:bg-white/40 transition-colors">
                <Search size={18} />
              </button>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-gray-900">
                {language === 'en' ? fac.nameEn : fac.nameKn}
              </h3>
              <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                {language === 'en' ? fac.descEn : fac.descKn}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="h-20" />
    </div>
  );
}
