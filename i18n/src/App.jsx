import React from 'react'
import Header from '../src/components/Header';
import Hero from '../src/components/Hero';
import './i18n';

const App = () => {
  return (
    <div className='min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors'>
      <Header />
      <Hero />
    </div>
  )
}

export default App