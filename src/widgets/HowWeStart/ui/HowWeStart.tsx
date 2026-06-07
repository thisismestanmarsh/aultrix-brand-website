'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const HowWeStart = () => {
  return (
    <section id="how" style={{ padding: '8rem 0', background: '#0a0e1a' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4d94ff', marginBottom: '1rem', display: 'inline-block', background: 'rgba(77, 148, 255, 0.1)', padding: '0.4rem 1rem', borderRadius: '20px' }}>
            How we start
          </span>
          <h2 className="hero-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.5rem', lineHeight: 1.2 }}>
            A measurable result in 30 days.
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#b8c4d8', fontWeight: 300, maxWidth: '700px', margin: '0 auto', lineHeight: 1.75 }}>
            Low commitment. High signal. We earn the right to go deeper by showing you a real number first.
          </p>
        </div>

        <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2.5rem', margin: '0 auto' }}>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, borderColor: 'rgba(77, 148, 255, 0.4)', boxShadow: '0 20px 40px -15px rgba(0,0,0,0.5)' }}
            transition={{ duration: 0.3 }}
            style={{ background: '#141c30', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px', padding: '3rem 2.5rem', position: 'relative', zIndex: 1 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '2rem' }}>
              <div style={{ fontFamily: '"Syne", sans-serif', fontSize: '2rem', fontWeight: 800, color: '#1a6fff', lineHeight: 1 }}>01</div>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#b8c4d8', background: '#1a2540', border: '1px solid rgba(255,255,255,0.08)', padding: '6px 14px', borderRadius: '20px' }}>2 weeks</div>
            </div>
            <div style={{ fontFamily: '"Syne", sans-serif', fontSize: '1.25rem', fontWeight: 600, color: '#ffffff', marginBottom: '1rem' }}>Ops Audit</div>
            <div style={{ fontSize: '1rem', color: '#b8c4d8', fontWeight: 300, lineHeight: 1.7 }}>We map your operational cost structure — fleet, warehouse, workforce, vendor contracts. We need access to how you actually run today, not months of clean data.</div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, borderColor: 'rgba(77, 148, 255, 0.4)', boxShadow: '0 20px 40px -15px rgba(0,0,0,0.5)' }}
            transition={{ delay: 0.1, duration: 0.3 }}
            style={{ background: '#141c30', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px', padding: '3rem 2.5rem', position: 'relative', zIndex: 1 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '2rem' }}>
              <div style={{ fontFamily: '"Syne", sans-serif', fontSize: '2rem', fontWeight: 800, color: '#1a6fff', lineHeight: 1 }}>02</div>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#b8c4d8', background: '#1a2540', border: '1px solid rgba(255,255,255,0.08)', padding: '6px 14px', borderRadius: '20px' }}>1 week</div>
            </div>
            <div style={{ fontFamily: '"Syne", sans-serif', fontSize: '1.25rem', fontWeight: 600, color: '#ffffff', marginBottom: '1rem' }}>Identify & Prioritise</div>
            <div style={{ fontSize: '1rem', color: '#b8c4d8', fontWeight: 300, lineHeight: 1.7 }}>We return with a specific number — your top 3 cost bleeds ranked by monthly impact, with the module that addresses each and a rupee-value recovery estimate.</div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -10, borderColor: 'rgba(77, 148, 255, 0.4)', boxShadow: '0 20px 40px -15px rgba(0,0,0,0.5)' }}
            transition={{ delay: 0.2, duration: 0.3 }}
            style={{ background: '#141c30', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px', padding: '3rem 2.5rem', position: 'relative', zIndex: 1 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '2rem' }}>
              <div style={{ fontFamily: '"Syne", sans-serif', fontSize: '2rem', fontWeight: 800, color: '#1a6fff', lineHeight: 1 }}>03</div>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#b8c4d8', background: '#1a2540', border: '1px solid rgba(255,255,255,0.08)', padding: '6px 14px', borderRadius: '20px' }}>30 days live</div>
            </div>
            <div style={{ fontFamily: '"Syne", sans-serif', fontSize: '1.25rem', fontWeight: 600, color: '#ffffff', marginBottom: '1rem' }}>Deploy & Measure</div>
            <div style={{ fontSize: '1rem', color: '#b8c4d8', fontWeight: 300, lineHeight: 1.7 }}>We go live on the highest-impact module first. Every deployment has a tracked output metric. You see the number move before we discuss what comes next.</div>
          </motion.div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '4rem', fontSize: '1.05rem', fontStyle: 'italic', color: '#b8c4d8', padding: '1.5rem', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', background: 'rgba(255,255,255,0.02)', margin: '4rem auto 0' }}>
          No 6-month implementations. No long contracts to start. Just a clear number and a plan to recover it.
        </div>
      </div>
    </section>
  );
};
