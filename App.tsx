import React from 'react';
import Header from './components/Header';
import NormalizerMain from './components/NormalizerMain';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col font-sans text-content-medium bg-paper selection:bg-primary-500/30">
      <Header />
      <main className="flex-grow container mx-auto px-4 md:px-8 py-8 md:py-12 max-w-screen-2xl">
        <NormalizerMain />
      </main>
      <Footer />
    </div>
  );
};

export default App;