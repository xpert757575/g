
import React, { useState } from 'react';

const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`뉴스레터 구독 감사합니다: ${email}`);
    setEmail('');
  };

  return (
    <section className="flex justify-center py-20 bg-primary/5">
      <div className="w-full max-w-[1200px] px-6">
        <div className="bg-[#221c10] rounded-[2.5rem] p-12 lg:p-20 relative overflow-hidden flex flex-col items-center text-center">
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/20 rounded-full blur-[80px]"></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-sage/20 rounded-full blur-[80px]"></div>
          
          <span className="material-symbols-outlined text-primary text-6xl mb-6 animate-bounce">
            mail
          </span>
          
          <div className="flex flex-col gap-4 mb-10">
            <h2 className="text-white text-4xl lg:text-5xl font-black tracking-tight">갈락시아스 뉴스레터 구독</h2>
            <p className="text-white/60 text-lg max-w-[600px] leading-relaxed">
              매달 엄선된 추천 도서, 신간 출시 사전 안내, 그리고 전문가의 육아 팁을 이메일로 받아보세요.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="w-full max-w-[500px] flex flex-col sm:flex-row gap-4 relative z-10">
            <input 
              type="email"
              required
              placeholder="이메일 주소를 입력하세요"
              className="flex-1 h-14 rounded-xl px-6 bg-white/10 border-none text-white placeholder:text-white/40 focus:ring-2 focus:ring-primary transition-all"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button 
              type="submit"
              className="h-14 px-8 bg-primary text-[#181611] font-black rounded-xl hover:bg-primary/90 transition-all hover:scale-105"
            >
              구독하기
            </button>
          </form>
          
          <p className="mt-8 text-white/30 text-xs">
            스팸은 보내지 않습니다. 오직 이야기와 지원만 담았습니다. 언제든 해지 가능합니다.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
