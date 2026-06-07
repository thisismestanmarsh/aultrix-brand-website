'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const StatsSection = () => {
  return (
    <section id="problem" style={{ padding: '8rem 0', background: '#0f1525', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4d94ff', marginBottom: '1rem', display: 'inline-block', background: 'rgba(77, 148, 255, 0.1)', padding: '0.4rem 1rem', borderRadius: '20px' }}>
            The problem
          </span>
          <h2 className="hero-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', maxWidth: '800px', margin: '0 auto 1.5rem', lineHeight: 1.2 }}>
            Most operations teams are managing at scale on infrastructure built for a fraction of the size.
          </h2>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))', gap: '2rem' }}>
          
          <motion.div 
            whileHover={{ y: -10, borderColor: 'rgba(77, 148, 255, 0.4)', boxShadow: '0 20px 40px -15px rgba(0,0,0,0.5)' }}
            transition={{ duration: 0.3 }}
            style={{ background: '#141c30', padding: '3rem 2.5rem', position: 'relative', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: '3px', background: 'linear-gradient(90deg, transparent, #1a6fff, transparent)', opacity: 0.5 }}></div>
            <div style={{ fontFamily: '"Syne", sans-serif', fontSize: '3.5rem', fontWeight: 800, color: '#4d94ff', lineHeight: 1, marginBottom: '1rem' }}>8–18%</div>
            <div style={{ fontSize: '1rem', color: '#b8c4d8', fontWeight: 300, lineHeight: 1.6 }}>operational cost variance that is entirely controllable — invisible without the right system</div>
          </motion.div>
          
          <motion.div 
            whileHover={{ y: -10, borderColor: 'rgba(77, 148, 255, 0.4)', boxShadow: '0 20px 40px -15px rgba(0,0,0,0.5)' }}
            transition={{ duration: 0.3 }}
            style={{ background: '#141c30', padding: '3rem 2.5rem', position: 'relative', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: '3px', background: 'linear-gradient(90deg, transparent, #1a6fff, transparent)', opacity: 0.5 }}></div>
            <div style={{ fontFamily: '"Syne", sans-serif', fontSize: '3.5rem', fontWeight: 800, color: '#4d94ff', lineHeight: 1, marginBottom: '1rem' }}>12–18<span style={{ fontSize: '1.5rem' }}> d</span></div>
            <div style={{ fontSize: '1rem', color: '#b8c4d8', fontWeight: 300, lineHeight: 1.6 }}>average lag before a cost bleed surfaces in management reporting. The damage is already done.</div>
          </motion.div>
          
          <motion.div 
            whileHover={{ y: -10, borderColor: 'rgba(77, 148, 255, 0.4)', boxShadow: '0 20px 40px -15px rgba(0,0,0,0.5)' }}
            transition={{ duration: 0.3 }}
            style={{ background: '#141c30', padding: '3rem 2.5rem', position: 'relative', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.08)' }}
          >
            <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: '3px', background: 'linear-gradient(90deg, transparent, #1a6fff, transparent)', opacity: 0.5 }}></div>
            <div style={{ fontFamily: '"Syne", sans-serif', fontSize: '3.5rem', fontWeight: 800, color: '#4d94ff', lineHeight: 1, marginBottom: '1rem' }}>₹2–4L</div>
            <div style={{ fontSize: '1rem', color: '#b8c4d8', fontWeight: 300, lineHeight: 1.6 }}>per month in coordination overhead per 100 people — just copying data between systems that don't talk</div>
          </motion.div>

        </div>
        <p style={{ textAlign: 'center', marginTop: '4rem', fontSize: '1.1rem', color: '#6b7a99', fontStyle: 'italic', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '2rem' }}>
          "<strong>You're running a ₹20Cr operation on infrastructure built for a ₹2Cr business.</strong>"
        </p>
      </div>
    </section>
  );
};
