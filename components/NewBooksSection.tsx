
import React from 'react';
import { BOOKS } from '../constants';

const NewBooksSection: React.FC = () => {
  return (
    <section className="flex justify-center py-16">
      <div className="w-full max-w-[1200px] px-6">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-black text-[#181611]">신간 도서</h2>
          <a href="#" className="flex items-center gap-1 text-primary font-bold text-sm hover:underline decoration-2 underline-offset-4">
            전체보기
            <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </a>
        </div>

        <div className="flex overflow-x-auto gap-6 pb-6 -mx-6 px-6 no-scrollbar snap-x">
          {BOOKS.map((book) => (
            <div 
              key={book.id}
              className="min-w-[280px] flex flex-col bg-white border border-[#e5e1da] rounded-2xl overflow-hidden hover:shadow-xl transition-all hover:translate-y-[-4px] snap-start"
            >
              <div 
                className="aspect-[3/4] bg-center bg-cover"
                style={{ backgroundImage: `url(${book.imageUrl})` }}
              />
              <div className="p-6 pt-5 flex flex-col gap-4">
                <div>
                  <h3 className="text-lg font-bold text-[#181611] mb-1">{book.title}</h3>
                  <p className="text-sm text-[#897c61] font-medium">{book.author}</p>
                </div>
                <button className="w-full bg-background-light text-[#181611] py-3 rounded-xl font-bold text-sm hover:bg-primary hover:text-white transition-colors">
                  예약 주문하기
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewBooksSection;
