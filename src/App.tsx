/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import HomeSection from './components/HomeSection';
import MealSection from './components/MealSection';
import StarSection from './components/StarSection';
import FacilitySection from './components/FacilitySection';
import FeedbackSection from './components/FeedbackSection';
import { AnimatePresence, motion } from 'motion/react';

function AppContent() {
  const [activeTab, setActiveTab] = useState('home');
  const { isAdmin } = useAuth();

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeSection key="home" onTabChange={setActiveTab} />;
      case 'meals':
        return <MealSection key="meals" />;
      case 'facilities':
        return <FacilitySection key="facilities" />;
      case 'stars':
        return <StarSection key="stars" />;
      case 'feedback':
        return <FeedbackSection key="feedback" />;
      default:
        return <HomeSection key="home" onTabChange={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F1ED] flex flex-col max-w-lg mx-auto relative border-x-2 border-ink overflow-x-hidden font-sans">
      <Navbar />
      
      <main className="flex-1 overflow-y-auto pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {isAdmin && (
        <div className="fixed top-20 right-4 z-50">
          <div className="bg-red-600 text-white text-[10px] font-black px-2 py-1 rounded-full shadow-lg animate-pulse">
            ADMIN MODE
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </AuthProvider>
  );
}

