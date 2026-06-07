'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Package, Truck, Users, Wrench, Fuel, BarChart } from 'lucide-react';

const verticals = [
  {
    icon: Package,
    iconColor: '#4d94ff',
    iconBg: 'rgba(26,111,255,0.12)',
    title: 'Warehouse operations',
    description: 'Picker efficiency, putaway accuracy, dock scheduling, inbound receiving, and dispatch throughput — tracked in real time.',
    pillText: 'Supply chain',
    pillColor: '#4d94ff',
    pillBg: 'rgba(26,111,255,0.12)',
  },
  {
    icon: Truck,
    iconColor: '#4d94ff',
    iconBg: 'rgba(26,111,255,0.12)',
    title: 'Fleet & vehicle dispatch',
    description: 'Route optimisation, milk run planning, beat planning, dead mileage elimination, and live ETA — all connected.',
    pillText: 'Logistics',
    pillColor: '#4d94ff',
    pillBg: 'rgba(26,111,255,0.12)',
  },
  {
    icon: Users,
    iconColor: '#4dd9d0',
    iconBg: 'rgba(0,180,160,0.1)',
    title: 'Field & driver operations',
    description: 'Onboarding workflows, attendance, compliance tracking, performance visibility, and churn early warning signals.',
    pillText: 'Workforce',
    pillColor: '#4dd9d0',
    pillBg: 'rgba(0,180,160,0.1)',
  },
  {
    icon: Wrench,
    iconColor: '#f0a500',
    iconBg: 'rgba(240,165,0,0.1)',
    title: 'Maintenance & vendor ops',
    description: 'Predictive maintenance scheduling, breakdown cost tracking, SLA enforcement, and contract rate variance control.',
    pillText: 'Asset ops',
    pillColor: '#f0a500',
    pillBg: 'rgba(240,165,0,0.1)',
  },
  {
    icon: Fuel,
    iconColor: '#f0a500',
    iconBg: 'rgba(240,165,0,0.1)',
    title: 'Cost & fuel control',
    description: 'Per-vehicle and per-order cost tracking, pilferage detection, fuel card fraud prevention, and vendor overclaim auditing.',
    pillText: 'Cost ops',
    pillColor: '#f0a500',
    pillBg: 'rgba(240,165,0,0.1)',
  },
  {
    icon: BarChart,
    iconColor: '#4d94ff',
    iconBg: 'rgba(26,111,255,0.12)',
    title: 'Ops leadership visibility',
    description: 'Real-time EBITDA, SLA dashboards, exception alerts, and beat-vs-plan reporting for NSMs, ops heads, and COOs.',
    pillText: 'Control tower',
    pillColor: '#4d94ff',
    pillBg: 'rgba(26,111,255,0.12)',
  }
];

export const Verticals = () => {
  return (
    <section id="verticals" style={{ padding: '8rem 0', background: '#0a0e1a' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4d94ff', marginBottom: '1rem', display: 'inline-block', background: 'rgba(77, 148, 255, 0.1)', padding: '0.4rem 1rem', borderRadius: '20px' }}>
            Where Aultrix operates
          </span>
          <h2 className="hero-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.5rem', lineHeight: 1.2 }}>
            If your operation has teams,<br />workflows, and moving parts —
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#b8c4d8', fontWeight: 300, maxWidth: '700px', margin: '0 auto', lineHeight: 1.75 }}>
            Aultrix plugs into any ground-level operation where efficiency, cost, and speed need to be tracked, measured, and improved in real time.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2.5rem' }}>
          {verticals.map((v, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, borderColor: 'rgba(77, 148, 255, 0.4)', boxShadow: '0 20px 40px -15px rgba(0,0,0,0.5)' }}
              transition={{ duration: 0.3 }}
              style={{ background: '#141c30', padding: '2.5rem', display: 'flex', flexDirection: 'column', alignItems: 'flex-start', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px' }}
            >
              <div style={{ width: '56px', height: '56px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', background: v.iconBg, color: v.iconColor }}>
                <v.icon size={28} />
              </div>
              <h3 style={{ fontFamily: '"Syne", sans-serif', fontSize: '1.25rem', fontWeight: 600, color: '#ffffff', marginBottom: '0.75rem' }}>{v.title}</h3>
              <p style={{ fontSize: '1rem', color: '#b8c4d8', lineHeight: 1.65, fontWeight: 300, marginBottom: '1.5rem', flex: 1 }}>{v.description}</p>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '4px 12px', borderRadius: '20px', background: v.pillBg, color: v.pillColor }}>
                {v.pillText}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
