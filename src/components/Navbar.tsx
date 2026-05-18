/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Home, Image, Star, MessageSquare, ShieldCheck, Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';

export default function Navbar() {
  const { t, toggleLanguage, language } = useLanguage();
  const { user, login, logout } = useAuth();

  return (
    <nav className="sticky top-0 z-50 bg-white border-b-2 border-ink px-6 py-6 flex items-center justify-between">
      <div className="flex items-baseline gap-4">
        <h1 className="text-4xl font-serif font-black uppercase tracking-tighter text-ink leading-none">{t.appName}</h1>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleLanguage}
          className="px-4 py-1 border-2 border-ink bg-white text-ink text-[10px] font-black uppercase tracking-widest hover:bg-ink hover:text-white transition-colors shadow-hard-sm"
        >
          {t.languageToggle}
        </button>
      </div>
    </nav>
  );
}
