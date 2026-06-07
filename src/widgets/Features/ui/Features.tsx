'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Package, Activity, Users, Wallet, Monitor } from 'lucide-react';

const modules = [
  {
    title: 'Dispatch & Route Engine',
    icon: Truck,
    eliminates: [
      'Dead mileage & empty runs',
      'Milk run inefficiency',
      'Manual beat planning',
      'Late dispatch & missed SLAs'
    ],
    metric: 'Tracks → trips/day · cost/km · on-time %'
  },
  {
    title: 'Warehouse Ops',
    icon: Package,
    eliminates: [
      'Low picker efficiency',
      'Dock & putaway bottlenecks',
      'Manual inbound reconciliation',
      'Dispatch throughput drops'
    ],
    metric: 'Tracks → picks/hr · dock utilisation · error rate'
  },
  {
    title: 'Fleet Intelligence',
    icon: Activity,
    eliminates: [
      'Idle time & asset waste',
      'Unplanned breakdowns',
      'Fuel pilferage',
      'No per-vehicle P&L'
    ],
    metric: 'Tracks → utilisation % · cost/vehicle/day'
  },
  {
    title: 'Workforce Hub',
    icon: Users,
    eliminates: [
      'Slow onboarding workflows',
      'Attendance & compliance gaps',
      'High churn with no early signal',
      'Incentive misallocation'
    ],
    metric: 'Tracks → retention rate · revenue/operator'
  },
  {
    title: 'Cost & Vendor Control',
    icon: Wallet,
    eliminates: [
      'Vendor rate overcharges',
      'SLA violations discovered late',
      'Manual reconciliation cost',
      'Fuel card fraud'
    ],
    metric: 'Tracks → vendor cost variance · leakage %'
  },
  {
    title: 'Control Tower',
    icon: Monitor,
    eliminates: [
      'Blind spots in live ops',
      'Reactive, late decisions',
      'No real-time EBITDA view',
      'Disconnected team reporting'
    ],
    metric: 'Tracks → real-time EBITDA · ops health score'
  }
];

export const Features = () => {
  return (
    <section id="modules" style={{ padding: '8rem 0', background: '#0a0e1a' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4d94ff', marginBottom: '1rem', display: 'inline-block', background: 'rgba(77, 148, 255, 0.1)', padding: '0.4rem 1rem', borderRadius: '20px' }}>
            The platform
          </span>
          <h2 className="hero-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.5rem', lineHeight: 1.2 }}>
            One platform.<br />Every cost lever.
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#b8c4d8', fontWeight: 300, lineHeight: 1.75, maxWidth: '700px', margin: '0 auto' }}>
            Each module is independent — start with the biggest problem, prove ROI, then expand. Every deployment ships with a tracked output metric. Not a vanity dashboard.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '2.5rem' }}>
          {modules.map((mod, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, borderColor: 'rgba(77, 148, 255, 0.4)', boxShadow: '0 20px 40px -15px rgba(0,0,0,0.5)' }}
              transition={{ duration: 0.3 }}
              style={{ background: '#141c30', padding: '2.5rem', position: 'relative', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '24px' }}
            >
              <div style={{ fontSize: '1.8rem', marginBottom: '1.5rem', color: '#1a6fff', background: 'rgba(26,111,255,0.1)', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '14px' }}>
                <mod.icon size={28} />
              </div>
              <h3 style={{ fontFamily: '"Syne", sans-serif', fontSize: '1.25rem', fontWeight: 600, color: '#ffffff', marginBottom: '1rem' }}>{mod.title}</h3>
              <div style={{ fontSize: '0.85rem', color: '#6b7a99', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 }}>Eliminates</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, marginBottom: '1.5rem' }}>
                {mod.eliminates.map((item, i) => (
                  <li key={i} style={{ fontSize: '0.95rem', color: '#b8c4d8', padding: '4px 0', fontWeight: 300, display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#1a6fff', flexShrink: 0, marginTop: '8px' }}></div>
                    {item}
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: 'auto', fontSize: '0.85rem', color: '#4d94ff', fontWeight: 600, paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                {mod.metric}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
