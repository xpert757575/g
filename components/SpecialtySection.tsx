
import React from 'react';
import { SPECIALTIES } from '../constants';

const SpecialtySection: React.FC = () => {
  return (
    <section className="bg-[#f0eee9] flex justify-center py-24">
      <div className="w-full max-w-[1200px] px-6">
        <div className="text-center flex flex-col items-center gap-4 mb-16">
          <h2 className="text-4xl font-black text-[#181611]">우리의 전문 분야</h2>
          <p className="text-[#5c5446] text-lg font-medium max-w-[600px] leading-relaxed">
            아이들에게는 상상력을, 부모님께는 육아의 여정에 따뜻한 지혜를 전하는 도서를 큐레이션합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SPECIALTIES.map((s) => (
            <div key={s.id} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg transition-all group">
              <div 
                className="aspect-video bg-center bg-cover rounded-2xl mb-8 group-hover:scale-[1.02] transition-transform duration-500"
                style={{ backgroundImage: `url(${s.imageUrl})` }}
              />
              <div className="flex flex-col gap-2">
                <div className={`flex items-center gap-2 ${s.tagColor}`}>
                  <span className="material-symbols-outlined text-lg">{s.icon}</span>
                  <span className="text-xs font-black uppercase tracking-widest">{s.tag}</span>
                </div>
                <h3 className="text-2xl font-black text-[#181611]">{s.title}</h3>
                <p className="text-[#5c5446] leading-relaxed">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialtySection;
