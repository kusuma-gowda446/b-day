import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Feather, Sparkles } from 'lucide-react';

export default function Screen9Letter({ config }) {
  const letterConfig = config.screen6 || config.screen7 || {};
  const friendName = config.friendName || 'Bestie';
  const senderName = config.senderName || 'Your Best Friend';
  const paragraphs = letterConfig.paragraphs || [];

  return (
    <div className="flex flex-col items-center justify-center max-w-2xl mx-auto px-2 sm:px-4 py-2 sm:py-5 w-full">
      {/* Chapter Tag */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-rose-100/80 text-rose-700 text-xs font-semibold tracking-wider uppercase mb-2"
      >
        <Feather className="w-3.5 h-3.5 text-rose-500" />
        <span>{letterConfig.tag || 'Chapter 5 • Straight From The Heart'}</span>
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-editorial text-2xl sm:text-4xl md:text-5xl text-slate-800 tracking-tight text-center mb-1"
      >
        {letterConfig.heading || 'A Letter Just For You 📜'}
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-sans text-xs sm:text-sm text-slate-500 text-center mb-3 sm:mb-4"
      >
        {letterConfig.subheading || 'Words of appreciation for an unforgettable friend.'}
      </motion.p>

      {/* Elegant Letter Paper Card with Opening Animation */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full bg-[#fdfbf7] p-4 sm:p-8 rounded-3xl shadow-xl border border-amber-200/80 text-left max-h-[56vh] sm:max-h-[66vh] overflow-y-auto"
      >
        <div className="washi-tape-gold" />

        {/* Floating subtle ambient sparkle */}
        <div className="absolute top-3 right-3 flex items-center gap-1 text-amber-400 opacity-60">
          <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
        </div>

        {/* Salutation */}
        <div className="flex items-center justify-between border-b border-amber-200/50 pb-2.5 mb-4">
          <h3 className="font-handwriting text-2xl sm:text-4xl text-rose-600 font-bold">
            {letterConfig.salutation || 'Dear'} {friendName}, ❤️
          </h3>
          <span className="text-[10px] sm:text-xs text-amber-700/60 font-serif italic">
            {letterConfig.dateNote || 'On your special day'}
          </span>
        </div>

        {/* Letter Body */}
        <div className="font-handwriting text-base sm:text-xl md:text-2xl text-slate-700 leading-relaxed space-y-4">
          {paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}

          {letterConfig.highlightQuote && (
            <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-pink-50 via-rose-50 to-amber-50 border border-pink-100 my-3 sm:my-4 text-center">
              <p className="font-handwriting text-xl sm:text-3xl text-rose-600 font-bold leading-snug">
                {letterConfig.highlightQuote}
              </p>
            </div>
          )}

          {letterConfig.closingParagraph && <p>{letterConfig.closingParagraph}</p>}
        </div>

        {/* Closing Signature Section with Animation */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-6 pt-4 border-t border-amber-200/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
        >
          <div>
            <p className="font-handwriting text-xl sm:text-2xl text-slate-600">
              {letterConfig.closingGreeting || 'With lots of love,'}
            </p>
            <p className="font-handwriting text-2xl sm:text-4xl text-rose-600 font-bold flex items-center gap-1.5">
              <span>{senderName} ❤️</span>
            </p>
          </div>

          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex items-center gap-1 text-[11px] sm:text-xs text-rose-600 bg-rose-50 px-3 py-1 rounded-full border border-rose-200 shadow-sm font-sans font-medium"
          >
            <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
            <span>{letterConfig.badgeText || 'Best Friends Forever'}</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
