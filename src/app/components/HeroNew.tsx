import { useState } from 'react';
import { Send } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function HeroNew() {
  const scrollToContact = () => {
    const element = document.getElementById('contact-section');
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-[80vh] flex items-center justify-center px-4 py-20 bg-white mt-16">
      <div className="max-w-4xl mx-auto text-center">
        <div className="mb-3 text-slate-600 text-sm uppercase tracking-wider">
          Поставки промышленных запчастей
        </div>
        
        <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6 text-slate-900">
          TECHNIXA
        </h1>
        
        <p className="text-2xl md:text-3xl text-slate-800 mb-4 leading-tight">
          Запчасти для станков с ЧПУ<br />и спецоборудования
        </p>
        
        <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
          Параллельный импорт из Европы и Азии. Находим сложные детали. Работаем напрямую с производителями.
        </p>

        <button
          onClick={scrollToContact}
          className="px-10 py-4 bg-[#FF9500] text-white hover:bg-[#e68600] transition-colors text-lg rounded"
        >
          Запросить запчасть
        </button>
      </div>
    </section>
  );
}