/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  BookOpen, 
  Monitor, 
  Play, 
  Settings, 
  Layout, 
  Type,
  Calculator,
  Calendar,
  Grid
} from 'lucide-react';
import { LESSONS, LessonData, SlideData } from './constants';

export default function App() {
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const currentLesson = LESSONS[currentLessonIndex];
  const currentSlide = currentLesson.slides[currentSlideIndex];

  const nextSlide = () => {
    if (currentSlideIndex < currentLesson.slides.length - 1) {
      setCurrentSlideIndex(currentSlideIndex + 1);
    } else if (currentLessonIndex < LESSONS.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
      setCurrentSlideIndex(0);
    }
  };

  const prevSlide = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex(currentSlideIndex - 1);
    } else if (currentLessonIndex > 0) {
      const prevLesson = LESSONS[currentLessonIndex - 1];
      setCurrentLessonIndex(currentLessonIndex - 1);
      setCurrentSlideIndex(prevLesson.slides.length - 1);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
      if (e.key === 'f') setIsFullscreen(!isFullscreen);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentLessonIndex, currentSlideIndex, isFullscreen]);

  const selectLesson = (index: number) => {
    setCurrentLessonIndex(index);
    setCurrentSlideIndex(0);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className={`min-h-screen bg-brand-charcoal font-sans text-brand-charcoal selection:bg-brand-yellow selection:text-brand-charcoal ${isFullscreen ? 'p-0' : 'p-2 md:p-6'}`}>
      <div className={`max-w-7xl mx-auto flex flex-col h-full bg-brand-beige transition-all duration-500 overflow-hidden ${isFullscreen ? 'border-0' : 'border-[12px] border-brand-charcoal shadow-2xl rounded-sm'}`}>
        
        {/* Header */}
        {!isFullscreen && (
          <header className="px-6 py-3 bg-brand-charcoal text-white flex items-center justify-between shrink-0">
            <div className="flex items-center gap-4">
              <div className="w-6 h-6 bg-brand-yellow rounded-sm" />
              <h1 className="text-sm font-bold tracking-widest uppercase">
                ការរចនាមេរៀន EXCEL 2019 - ឆ្នាំសិក្សា ២០២៦
              </h1>
            </div>
            <div className="flex items-center gap-6">
              <div className="hidden lg:flex gap-2">
                <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
              </div>
              <button 
                onClick={() => setIsFullscreen(!isFullscreen)}
                className="text-[10px] font-black uppercase tracking-widest border border-white/30 px-3 py-1 hover:bg-white hover:text-brand-charcoal transition-all"
                id="fullscreen-toggle"
              >
                {isFullscreen ? 'Exit Presentation' : 'Start Presentation'}
              </button>
              <button 
                onClick={handlePrint}
                className="text-[10px] font-black uppercase tracking-widest bg-brand-yellow text-brand-charcoal px-3 py-1 hover:bg-white transition-all flex items-center gap-2"
                id="print-btn"
              >
                <Monitor className="w-3 h-3" />
                Print to PDF
              </button>
            </div>
          </header>
        )}

        <div className="flex flex-1 flex-col md:flex-row overflow-hidden relative">
          
          {/* Sidebar - Lesson List */}
          {!isFullscreen && (
            <aside className="w-full md:w-64 bg-brand-paper border-r border-[#C7C7C2] flex flex-col overflow-hidden hidden md:flex shrink-0">
              <div className="p-4 border-b border-[#C7C7C2]">
                <h2 className="text-[10px] font-black text-brand-charcoal uppercase tracking-[0.2em] opacity-40">
                  Course Navigator
                </h2>
              </div>
              <nav className="flex-1 overflow-y-auto p-2 space-y-2">
                {LESSONS.map((lesson, idx) => (
                  <button
                    key={lesson.id}
                    onClick={() => selectLesson(idx)}
                    className={`w-full text-left p-3 flex gap-3 transition-all group ${
                      currentLessonIndex === idx 
                        ? 'bg-brand-charcoal text-white shadow-xl translate-x-2' 
                        : 'hover:bg-black/5 text-brand-charcoal'
                    }`}
                  >
                    <span className={`text-[10px] font-black mt-0.5 shrink-0 transition-opacity ${currentLessonIndex === idx ? 'opacity-100' : 'opacity-30'}`}>
                      {String(lesson.id).padStart(2, '0')}
                    </span>
                    <span className="text-xs font-bold leading-relaxed">{lesson.title}</span>
                  </button>
                ))}
              </nav>
            </aside>
          )}

          {/* Main Slide Area */}
          <main className="flex-1 relative flex flex-col bg-white overflow-hidden no-print">
            
            {/* Decorative Number Backdrop */}
            <div className="absolute top-20 left-10 text-brand-charcoal opacity-[0.03] font-serif text-[24rem] leading-none pointer-events-none select-none z-0">
              {String(currentSlideIndex + 1).padStart(2, '0')}
            </div>

            {/* Slide Content */}
            <div className="flex-1 flex flex-col p-8 md:p-16 relative z-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${currentLessonIndex}-${currentSlideIndex}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
                  className="flex-1 flex flex-col"
                >
                  {/* Lesson Badge */}
                  <div className="mb-8">
                    <span className="inline-block px-3 py-1 bg-brand-charcoal text-white text-[10px] font-black uppercase tracking-tighter mb-4 shadow-sm">
                      {currentLesson.title}
                    </span>
                    <h2 className="text-5xl md:text-7xl font-black text-[#1A1A1A] leading-[1.1] tracking-tighter italic">
                      {currentSlide.title.split(' ').map((word, i) => (
                        <span key={i} className={i === currentSlide.title.split(' ').length - 1 ? 'text-brand-red underline decoration-8 underline-offset-[12px]' : ''}>
                          {word}{' '}
                        </span>
                      ))}
                    </h2>
                  </div>

                  {/* Slide Content Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 flex-1 items-start mt-8">
                    <div className="lg:col-span-3 space-y-8">
                      {currentSlide.content.map((item, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 + idx * 0.1 }}
                          className="flex gap-6 items-start"
                        >
                          <div className="w-8 h-8 bg-brand-charcoal text-white flex items-center justify-center font-black text-sm shrink-0 border-2 border-brand-charcoal">
                            {idx + 1}
                          </div>
                          <p className="text-lg md:text-xl font-medium text-slate-700 leading-relaxed max-w-2xl">
                            {item}
                          </p>
                        </motion.div>
                      ))}
                    </div>

                    {/* Sidebar / Example area */}
                    <div className="lg:col-span-2">
                      {currentSlide.example ? (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.4 }}
                          className="bg-brand-beige border-2 border-dashed border-brand-charcoal p-8 text-center relative"
                        >
                          <div className="absolute -top-3 left-6 px-3 bg-white border border-brand-charcoal text-[10px] font-black uppercase tracking-widest italic translate-y-[-50%] inline-block">
                            Example Reference
                          </div>
                          <p className="font-serif italic text-xl md:text-2xl text-brand-charcoal leading-snug">
                            "{currentSlide.example}"
                          </p>
                          <div className="mt-8 w-12 h-1.5 bg-brand-red mx-auto shadow-sm" />
                        </motion.div>
                      ) : (
                        <div className="h-full border border-slate-100 flex items-center justify-center rounded-sm opacity-20">
                          <Layout className="w-24 h-24 text-brand-charcoal stroke-[0.5]" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Metadata Footer */}
                  <div className="mt-auto pt-10 flex justify-between items-end border-t border-slate-100">
                    <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest flex flex-col gap-1">
                      <span>Course: MS EXCEL 2019</span>
                      <span>Level: Basic to Advance</span>
                    </div>
                    <div className="text-6xl font-black text-brand-charcoal italic opacity-5 select-none hover:opacity-10 transition-opacity">
                      LEARNING
                    </div>
                    <div className="text-[10px] font-mono text-slate-400 tracking-widest uppercase">
                      Slide {String(currentSlideIndex + 1).padStart(2, '0')} / {String(currentLesson.slides.length).padStart(2, '0')}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Floating Navigation Controls */}
            <div className={`p-6 flex items-center justify-between z-30 transition-opacity ${isFullscreen ? 'opacity-0 hover:opacity-100 bg-white/80 backdrop-blur-sm absolute bottom-0 left-0 right-0 border-t border-brand-charcoal' : ''}`}>
              <button
                onClick={prevSlide}
                className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-widest py-3 px-6 bg-white border-2 border-brand-charcoal hover:bg-brand-charcoal hover:text-white transition-all active:scale-95 disabled:opacity-20 shadow-[4px_4px_0px_0px_#2D3035]"
                disabled={currentLessonIndex === 0 && currentSlideIndex === 0}
                id="prev-btn"
              >
                <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                Previous Slide
              </button>

              <div className="hidden lg:flex gap-3">
                {currentLesson.slides.map((_, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setCurrentSlideIndex(idx)}
                    className={`h-1.5 transition-all duration-300 ${
                      currentSlideIndex === idx ? 'w-12 bg-brand-red' : 'w-4 bg-brand-paper hover:bg-slate-300'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextSlide}
                className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-widest py-3 px-8 bg-brand-charcoal text-white hover:bg-black transition-all active:scale-95 disabled:opacity-20 shadow-[4px_4px_0px_0px_#E63946]"
                disabled={currentLessonIndex === LESSONS.length - 1 && currentSlideIndex === currentLesson.slides.length - 1}
                id="next-btn"
              >
                Next Slide
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </main>
        </div>
      </div>

      {/* Print View (Hidden on screen, visible only during print) */}
      <div className="hidden print:block absolute inset-0 bg-white">
        {LESSONS.map((lesson) => (
          <div key={lesson.id}>
            {lesson.slides.map((slide, sIdx) => (
              <div key={slide.id} className="slide-container p-16 flex flex-col h-screen border-b border-slate-200">
                <div className="mb-8">
                  <span className="inline-block px-3 py-1 bg-brand-charcoal text-white text-[10px] font-black uppercase tracking-tighter mb-4 shadow-sm">
                    {lesson.title}
                  </span>
                  <h2 className="text-5xl font-black text-[#1A1A1A] leading-[1.1] tracking-tighter italic">
                    {slide.title}
                  </h2>
                </div>
                <div className="grid grid-cols-5 gap-12 flex-1 items-start mt-8">
                  <div className="col-span-3 space-y-8">
                    {slide.content.map((item, idx) => (
                      <div key={idx} className="flex gap-6 items-start">
                        <div className="w-8 h-8 bg-brand-charcoal text-white flex items-center justify-center font-black text-sm shrink-0 border-2 border-brand-charcoal">
                          {idx + 1}
                        </div>
                        <p className="text-xl font-medium text-slate-700 leading-relaxed">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="col-span-2">
                    {slide.example && (
                      <div className="bg-brand-beige border-2 border-dashed border-brand-charcoal p-8 text-center relative">
                        <p className="font-serif italic text-xl text-brand-charcoal leading-snug">
                          "{slide.example}"
                        </p>
                        <div className="mt-8 w-12 h-1.5 bg-brand-red mx-auto shadow-sm" />
                      </div>
                    )}
                  </div>
                </div>
                <div className="mt-auto pt-10 flex justify-between items-end border-t border-slate-100">
                  <div className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                    Course: MS EXCEL 2019
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 tracking-widest uppercase">
                    Slide {sIdx + 1} / {lesson.slides.length}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Presentation Help */}
      {!isFullscreen && (
        <div className="max-w-6xl mx-auto mt-6 px-4 pb-12">
          <div className="flex flex-wrap items-center gap-6 text-slate-500 text-[10px] font-black tracking-widest uppercase">
            <div className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-brand-charcoal text-white rounded shadow-sm">Space</kbd>
              <span>ឬ</span>
              <kbd className="px-2 py-1 bg-brand-charcoal text-white rounded shadow-sm">→</kbd>
              <span>ស្លាយបន្ទាប់</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-brand-charcoal text-white rounded shadow-sm">←</kbd>
              <span>ស្លាយមុន</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-brand-charcoal text-white rounded shadow-sm">F</kbd>
              <span>ពេញអេក្រង់</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
