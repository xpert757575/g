
import React from 'react';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (val: string) => void;
}

const Header: React.FC<HeaderProps> = ({ searchTerm, onSearchChange }) => {
  return (
    <div className="flex justify-center border-b border-[#e5e1da] bg-background-light/80 backdrop-blur-md sticky top-0 z-50">
      <div className="w-full max-w-[1200px] flex flex-col">
        <header className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-2 cursor-pointer group">
              <span className="material-symbols-outlined text-primary text-3xl group-hover:scale-110 transition-transform">
                auto_stories
              </span>
              <h1 className="text-xl font-black tracking-tighter text-[#181611]">갈락시아스</h1>
            </div>
            
            <nav className="hidden md:flex items-center gap-8">
              {['그림책', '육아서', '미션', '작가진', '블로그'].map((item) => (
                <a 
                  key={item} 
                  href="#" 
                  className="text-sm font-semibold hover:text-primary transition-colors"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center bg-white border border-[#e5e1da] rounded-xl px-4 py-2 w-64 focus-within:ring-2 focus-within:ring-primary/50 transition-all">
              <span className="material-symbols-outlined text-[#897c61] text-xl">search</span>
              <input 
                type="text"
                placeholder="검색어를 입력하세요..."
                className="border-none focus:ring-0 text-sm bg-transparent w-full ml-2"
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            </div>
            
            <button className="bg-primary text-[#181611] px-5 py-2 rounded-full text-sm font-bold shadow-sm hover:scale-105 transition-transform active:scale-95">
              뉴스레터
            </button>
            
            <div 
              className="w-10 h-10 rounded-full border-2 border-primary/20 bg-center bg-cover cursor-pointer"
              style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDl_yfWPfc_FEYiosqM_sef4G7W07NKArdd47XBP5YxIoehbNHDg-v2kMzZXrb-vz6GSMqxCzSBXujIjMPkMyGmxlOKJ9hTrBwQ_5dOwLEJA2pOoNA2wN-6gWL-n45kcy6Fz9bKUWJV_2SOOsRimYEZnYydve_LA_YG0JC0LzWXdoXDNNerYuvqgNzGziHN65dXJ9DuchfaNakpoHwOi00QODlhcwOB6NLMwEoTgPE1NjXr1Z-NeXWH8li2dqGg4xQ5D7WjKxwn5l3S")' }}
            />
          </div>
        </header>
      </div>
    </div>
  );
};

export default Header;
