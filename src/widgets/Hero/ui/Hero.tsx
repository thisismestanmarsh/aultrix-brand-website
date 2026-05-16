'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/shared/ui/Button/Button';
import { ChevronRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="hero">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span style={{ 
            display: 'inline-block', 
            padding: '0.4rem 1rem', 
            borderRadius: '9999px', 
            background: 'rgba(59, 130, 246, 0.1)', 
            color: '#3b82f6', 
            fontSize: '0.75rem', 
            fontWeight: 700, 
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '2rem',
            border: '1px solid rgba(59, 130, 246, 0.2)'
          }}>
            Next-Gen SaaS Platform
          </span>
          <h1 className="hero-title">
            The Future of <br />
            <span className="hero-gradient">Enterprise Logistics</span>
          </h1>
          <p className="hero-subtitle">
            Streamline your fleet, manage ticketing, and automate driver workflows with Aultrix. 
            The most powerful delivery management system for modern brands.
          </p>
          
          <div className="hero-actions">
            <a href="#contact" className="w-full md-w-auto" style={{ textDecoration: 'none' }}>
              <Button size="lg" className="w-full">
                Get Started
              </Button>
            </a>
            <a href="#solutions" className="w-full md-w-auto" style={{ textDecoration: 'none' }}>
              <Button 
                variant="secondary" 
                size="md" 
                className="w-full"
                style={{ 
                  border: '1px solid #ffffff',
                  background: 'transparent',
                  color: '#ffffff'
                }}
              >
                View Solutions
              </Button>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hero-preview"
          style={{ 
            padding: 0, 
            overflow: 'hidden', 
            display: 'flex', 
            flexDirection: 'column',
            background: '#1a1a1a',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 30px 60px -12px rgba(0, 0, 0, 0.8), 0 18px 36px -18px rgba(0, 0, 0, 0.5)'
          }}
        >
          {/* Mac-style Top Bar */}
          <div style={{ 
            height: '24px', 
            background: 'rgba(255, 255, 255, 0.05)', 
            borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 12px',
            gap: '6px'
          }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff5f57' }}></div>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#febc2e' }}></div>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#28c840' }}></div>
          </div>
          
          <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
            <img 
              src="/dashboard.png" 
              alt="Aultrix Dashboard" 
              style={{ width: '100%', height: 'auto', display: 'block' }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
