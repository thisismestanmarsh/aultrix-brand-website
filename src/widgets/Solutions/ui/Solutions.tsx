'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Ticket, Users, FileCheck } from 'lucide-react';

const solutions = [
  {
    title: 'Smart Ticketing',
    subtitle: 'Maintenance & Support',
    description: 'Automate service requests and track vehicle health with an integrated ticketing system.',
    icon: Ticket,
  },
  {
    title: 'Driver Ecosystem',
    subtitle: 'Workflow Optimization',
    description: 'A dedicated mobile experience for drivers to manage trips and communicate in real-time.',
    icon: Users,
  },
  {
    title: 'Digital Challans',
    subtitle: 'Zero Paperwork',
    description: 'Generate, sign, and store delivery receipts and compliance documents securely in the cloud.',
    icon: FileCheck,
  },
];

export const Solutions = () => {
  return (
    <section style={{ padding: '8rem 0', background: '#000000' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <h2 className="hero-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', lineHeight: 1.2 }}>
            Precision solutions for <br />
            <span className="hero-gradient">Complex Logistics</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2.5rem' }}>
          {solutions.map((solution, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, borderColor: 'rgba(77, 148, 255, 0.4)', boxShadow: '0 20px 40px -15px rgba(0,0,0,0.5)' }}
              transition={{ duration: 0.3 }}
              style={{ background: '#141c30', padding: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px' }}
            >
              <div style={{ width: '56px', height: '56px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
                <solution.icon size={28} />
              </div>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#3b82f6', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem', display: 'block' }}>
                {solution.subtitle}
              </span>
              <h3 style={{ fontFamily: '"Syne", sans-serif', fontSize: '1.25rem', fontWeight: 600, color: '#ffffff', marginBottom: '1rem' }}>{solution.title}</h3>
              <p style={{ fontSize: '1rem', color: '#b8c4d8', lineHeight: 1.65, fontWeight: 300 }}>{solution.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
