'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/shared/ui/Button/Button';

export const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container flex justify-between items-center">
        <span className="hero-gradient" style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em' }}>AULTRIX</span>

        <div className="nav-links">
          <a href="#solutions" className="nav-link">Solutions</a>
          <a href="#features" className="nav-link">Platform</a>
          <a href="#contact" className="nav-link">Contact</a>
        </div>

        <div className="flex items-center" style={{ gap: '1rem' }}>
          <Button variant="secondary" size="sm" style={{ display: 'none' }} className="md-block">Sign In</Button>
          <a href="#contact">
            <Button variant="primary" size="sm">Get Started</Button>
          </a>
        </div>
      </div>
    </nav>
  );
};
