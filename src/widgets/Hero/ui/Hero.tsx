'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Button } from '@/shared/ui/Button/Button';
import { ChevronRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section id="hero" className="hero">
      {/* Grid Background */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundSize: '40px 40px',
        backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
        zIndex: 0,
        pointerEvents: 'none'
      }} />
      
      {/* Bottom fade for seamless blending */}
      <div style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: '250px',
        background: 'linear-gradient(to top, #000000, transparent)',
        zIndex: 0,
        pointerEvents: 'none'
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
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
            Operations Intelligence Platform
          </span>
          <h1 className="hero-title">
            Your operation <span className="hero-gradient">scaled.</span><br />
            Your tools <span style={{ textDecoration: 'underline', textDecorationColor: '#f0a500', textUnderlineOffset: '6px' }}>didn't.</span><br />
            That gap is costing you.
          </h1>
          <p className="hero-subtitle">
            From warehouse picking efficiency to vehicle dispatch, milk run planning to onboarding workflows — Aultrix gives operations teams the visibility, automation, and metrics to recover margin and move faster.
          </p>
          
          <div className="hero-actions" style={{ maxWidth: '280px', margin: '0 auto' }}>
            <a href="#modules" style={{ textDecoration: 'none', width: '100%', display: 'block' }}>
              <Button 
                variant="secondary" 
                size="md" 
                style={{ 
                  border: '1px solid rgba(255,255,255,0.3)',
                  background: 'rgba(255,255,255,0.05)',
                  color: '#ffffff',
                  width: '100%'
                }}
              >
                See the platform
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
