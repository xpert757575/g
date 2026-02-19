
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="flex justify-center pt-20 pb-12 border-t border-[#e5e1da]">
      <div className="w-full max-w-[1200px] px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-2xl">auto_stories</span>
              <h2 className="text-xl font-black">갈락시아스</h2>
            </div>
            <p className="text-[#897c61] text-sm leading-relaxed max-w-[240px]">
              2018년부터 아이들에게는 경이로운 순간을, 부모님들에게는 명확한 가이드를 선사해오고 있습니다.
            </p>
            <div className="flex gap-4">
              {['share', 'camera_alt'].map((icon) => (
                <a 
                  key={icon}
                  href="#" 
                  className="w-10 h-10 rounded-full bg-background-light flex items-center justify-center text-[#181611] hover:text-primary transition-colors"
                >
                  <span className="material-symbols-outlined text-xl">{icon}</span>
                </a>
              ))}
            </div>
          </div>

          {[
            {
              title: '도서 구매',
              links: ['신간 도서', '베스트셀러', '기프트 카드', '세트 구매']
            },
            {
              title: '작가 및 원고',
              links: ['작가 소개', '원고 투고', '학교 방문', '미디어 키트']
            },
            {
              title: '고객 지원',
              links: ['고객 문의', '배송 및 반품', '개인정보 처리방침', '이용 약관']
            }
          ].map((col) => (
            <div key={col.title} className="flex flex-col gap-6">
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[#181611]">{col.title}</h4>
              <nav className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <a key={link} href="#" className="text-sm text-[#897c61] hover:text-primary transition-colors">
                    {link}
                  </a>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <div className="pt-10 border-t border-[#e5e1da] flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] text-[#897c61] font-bold">
          <p>© 2024 갈락시아스 출판사. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <span className="hidden sm:inline">호기심 많은 아이들을 위해 정성껏 만듭니다.</span>
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-xs text-primary">eco</span>
              <span>FSC 인증 친환경 용지를 사용합니다.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
