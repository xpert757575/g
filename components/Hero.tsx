
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="bg-cream-accent flex justify-center py-12 lg:py-24 overflow-hidden">
      <div className="w-full max-w-[1200px] px-6 flex flex-col lg:flex-row items-center gap-12">
        <div className="flex-1 flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <span className="text-sage font-bold tracking-[0.2em] uppercase text-xs">Small Batch Publishing</span>
            <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight text-[#181611]">
              이야기로 자라나는 <br />
              <span className="text-primary italic">우리 아이</span>
            </h1>
            <p className="text-[#5c5446] text-lg font-medium leading-relaxed max-w-[500px]">
              아이들의 무한한 상상력을 키우고 부모님의 여정을 함께하는 따뜻한 책을 만듭니다.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <button className="bg-primary text-[#181611] px-8 py-4 rounded-xl text-lg font-bold shadow-lg hover:shadow-primary/20 transition-all hover:translate-y-[-2px] active:translate-y-0">
              책 둘러보기
            </button>
            <button className="bg-white text-[#181611] border border-[#e5e1da] px-8 py-4 rounded-xl text-lg font-bold hover:bg-background-light transition-all">
              우리의 미션
            </button>
          </div>
        </div>

        <div className="flex-1 relative w-full max-w-[600px]">
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-sage/10 rounded-full blur-3xl animate-pulse"></div>
          <div 
            className="aspect-[4/3] bg-center bg-cover rounded-3xl shadow-2xl border-8 border-white relative z-10"
            style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCVLhgaMu2z8pxlSphefORdPIj0wHGWeuuULL9PQtZQKHSLVEKFFiWSkv8oWVVEMZ2n-OomPvcFjewbYEU3_pmb8EHkRS-b3kwJTCjWEZYTZz8_P0G-2uC2ZJUJ5ekLzMakO6FrkP7fuWn9uS04LvLSm3ibDWL0j_AOB3lK4qz9eB4Dw7S4g7T7mZFG-tOWmzMZx-5c3i0sOSllmCTsYwbW6a4U3_ASGDZOycLCM7dMbH19nqne0jMg5sTT23Mpdcts_ar1sPLL5q1L")' }}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
