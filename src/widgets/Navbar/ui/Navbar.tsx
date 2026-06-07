'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/shared/ui/Button/Button';

export const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="container flex justify-between items-center">
        <a href="#hero" style={{ textDecoration: 'none', color: '#fff' }}>
          <span style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em' }}>AUL<span style={{ color: '#3b82f6' }}>T</span>RIX</span>
        </a>

        <div className="nav-links">
          <a href="#problem" className="nav-link">The Problem</a>
          <a href="#modules" className="nav-link">Platform</a>
          <a href="#verticals" className="nav-link">Solutions</a>
          <a href="#why" className="nav-link">Why Aultrix</a>
        </div>

        <div className="flex items-center" style={{ gap: '1rem' }}>
          <Button variant="secondary" size="sm" style={{ display: 'none' }} className="md-block">Sign In</Button>
          <a href="#contact" style={{ textDecoration: 'none' }}>
            <Button variant="primary" size="sm" style={{ background: '#1a6fff', color: '#ffffff', border: 'none' }}>Book Ops Audit</Button>
          </a>
        </div>
      </div>
    </nav>
  );
};
