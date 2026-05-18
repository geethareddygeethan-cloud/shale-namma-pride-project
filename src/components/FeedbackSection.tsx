/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Send, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function FeedbackSection() {
  const { t } = useLanguage();
  const [message, setMessage] = useState('');
  const [name, setName] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    
    // Simulate submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setMessage('');
      setName('');
    }, 3000);
  };

  return (
    <div className="p-6 flex flex-col gap-10">
      <div className="space-y-2 border-b-4 border-ink pb-4">
        <h2 className="text-6xl font-serif font-black italic uppercase tracking-tighter leading-none">{t.feedback}</h2>
        <p className="text-xs font-black uppercase tracking-widest text-gray-500">{t.sendFeedback}</p>
      </div>

      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white border-2 border-ink p-12 flex flex-col items-center text-center gap-6 shadow-hard"
          >
            <div className="w-20 h-20 border-4 border-ink flex items-center justify-center text-ink">
              <CheckCircle size={40} />
            </div>
            <div>
              <h3 className="text-3xl font-serif font-black italic uppercase tracking-tight">Confirmed</h3>
              <p className="text-gray-600 font-medium text-sm mt-2">Your contribution has been logged in our system.</p>
            </div>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-8"
          >
            <div className="flex flex-col gap-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <div className={`w-8 h-8 border-2 border-ink flex items-center justify-center transition-colors ${isAnonymous ? 'bg-ink text-white' : 'bg-white text-transparent'}`}>
                  <CheckCircle size={18} />
                </div>
                <input 
                  type="checkbox" 
                  checked={isAnonymous} 
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="hidden" 
                />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">{t.anonymous}</span>
              </label>
            </div>

            <div className="space-y-6">
              {!isAnonymous && (
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Identity / Name</label>
                  <input
                    type="text"
                    placeholder={t.namePlaceholder}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-0 py-3 border-b-2 border-ink bg-transparent focus:outline-none focus:border-accent text-xl font-serif italic transition-all"
                  />
                </div>
              )}

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-500">Report / Suggestion</label>
                <textarea
                  rows={4}
                  placeholder={t.messagePlaceholder}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  className="w-full px-0 py-3 border-b-2 border-ink bg-transparent focus:outline-none focus:border-accent text-xl font-serif italic transition-all resize-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-ink text-white font-black py-6 text-xs uppercase tracking-[0.3em] shadow-hard hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all active:scale-95"
            >
              {t.submit}
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      <div className="mt-8 p-8 border-2 border-dashed border-ink bg-white/50">
        <p className="text-xs text-ink leading-relaxed font-mono italic">
          \"Transparency is our founding principle. We encourage honest critique to build a better future for our students.\"
        </p>
      </div>
    </div>
  );
}
