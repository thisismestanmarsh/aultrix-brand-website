'use client';

import React from 'react';
import { motion } from 'framer-motion';

const sqItems = [
  {
    icon: '💬',
    title: 'WhatsApp groups',
    desc: 'Dispatch coordination, driver complaints, warehouse updates — all in threads nobody can audit or report on.',
    tag: 'No accountability'
  },
  {
    icon: '📊',
    title: 'Excel trackers',
    desc: 'Shared over email. Typically 3 versions behind reality. No live data, no exception flags, no single truth.',
    tag: 'Always stale'
  },
  {
    icon: '📅',
    title: 'Monthly reports',
    desc: 'Decisions made on data that\'s already 4 weeks old. By the time you see the problem, the damage is done.',
    tag: 'Too late'
  },
  {
    icon: '👤',
    title: 'Coordination headcount',
    desc: 'People whose full-time job is copying data between systems that don\'t talk to each other. Expensive glue.',
    tag: 'Avoidable cost'
  }
];

export const StatusQuo = () => {
  return (
    <section style={{ padding: '8rem 0', background: '#0f1525', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4d94ff', marginBottom: '1rem', display: 'inline-block', background: 'rgba(77, 148, 255, 0.1)', padding: '0.4rem 1rem', borderRadius: '20px' }}>
            The status quo
          </span>
          <h2 className="hero-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.5rem', lineHeight: 1.2 }}>
            The tools haven't kept up<br />with the operation.
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#b8c4d8', fontWeight: 300, maxWidth: '700px', margin: '0 auto', lineHeight: 1.75 }}>
            Most teams are running complex, multi-crore operations on a patchwork of communication threads, stale spreadsheets, and gut feel.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 350px), 1fr))', gap: '2.5rem', maxWidth: '1000px', margin: '0 auto' }}>
          {sqItems.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, borderColor: 'rgba(255,107,107,0.4)', boxShadow: '0 20px 40px -15px rgba(0,0,0,0.5)' }}
              transition={{ duration: 0.3 }}
              style={{ 
                background: '#141c30', 
                border: '1px solid rgba(255,255,255,0.08)', 
                borderRadius: '24px', 
                padding: '2.5rem', 
                display: 'flex', 
                gap: '1.5rem', 
                alignItems: 'flex-start'
              }}
            >
              <div style={{ fontSize: '2rem', flexShrink: 0 }}>{item.icon}</div>
              <div>
                <div style={{ fontFamily: '"Syne", sans-serif', fontSize: '1.25rem', fontWeight: 600, color: '#ffffff', marginBottom: '0.5rem' }}>{item.title}</div>
                <div style={{ fontSize: '1rem', color: '#b8c4d8', fontWeight: 300, lineHeight: 1.6 }}>{item.desc}</div>
                <span style={{ 
                  display: 'inline-block', 
                  marginTop: '1rem', 
                  fontSize: '0.75rem', 
                  fontWeight: 600, 
                  letterSpacing: '0.08em', 
                  textTransform: 'uppercase', 
                  padding: '4px 12px', 
                  borderRadius: '20px', 
                  background: 'rgba(255,107,107,0.1)', 
                  color: '#ff9090' 
                }}>
                  {item.tag}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
