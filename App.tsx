
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import NewBooksSection from './components/NewBooksSection';
import SpecialtySection from './components/SpecialtySection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="min-h-screen flex flex-col bg-background-light selection:bg-primary/30">
      <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      
      <main className="flex-1">
        <Hero />
        <NewBooksSection />
        <SpecialtySection />
        <Newsletter />
      </main>

      <Footer />
    </div>
  );
};

export default App;
