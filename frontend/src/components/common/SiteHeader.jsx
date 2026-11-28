import React from 'react';
import { GrainTicker } from './GrainTicker.jsx';
import { Navbar } from './Navbar.jsx';

export const SiteHeader = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <GrainTicker />
      <Navbar embedded />
    </header>
  );
};
