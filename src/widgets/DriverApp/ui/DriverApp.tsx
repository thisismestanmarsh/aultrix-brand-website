'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, MapPin, Camera, Bell } from 'lucide-react';

export const DriverApp = () => {
  return (
    <section className="app-section" id="solutions">
      <div className="container">
        <div className="app-grid">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="hero-title" style={{ textAlign: 'left', fontSize: '3.5rem' }}>
              Empower your <br />
              <span className="hero-gradient">Fleet on the go</span>
            </h2>
            <p className="card-text" style={{ fontSize: '1.1rem', marginBottom: '3rem', maxWidth: '500px' }}>
              Our dedicated driver application simplifies complex logistics into intuitive tasks.
              Real-time route optimization and instant challan generation.
            </p>

            <div className="feature-list">
              {[
                { icon: MapPin, title: 'Real-time Tracking', text: 'GPS-synced updates for every delivery.' },
                { icon: Smartphone, title: 'One-Tap Challans', text: 'Generate digital receipts in seconds.' },
                { icon: Camera, title: 'Proof of Ride', text: 'Secure photo and signature capture.' },
                { icon: Bell, title: 'Instant Alerts', text: 'Notifications for new assignments.' },
              ].map((item, idx) => (
                <div key={idx} className="feature-item">
                  <div className="feature-icon-wrapper">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 700, marginBottom: '0.25rem' }}>{item.title}</h4>
                    <p className="card-text" style={{ fontSize: '0.85rem' }}>{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="phone-mockup">
              <div className="phone-screen">
                <div className="phone-header">
                  <span>9:41</span>
                  <div className="flex" style={{ gap: '4px' }}>
                    <div style={{ width: '16px', height: '8px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px' }} />
                    <div style={{ width: '16px', height: '8px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px' }} />
                  </div>
                </div>

                <div className="phone-card" style={{ borderColor: 'rgba(59, 130, 246, 0.3)' }}>
                  <span style={{ fontSize: '10px', color: '#3b82f6', fontWeight: 800, textTransform: 'uppercase' }}>Current Trip</span>
                  <p style={{ fontWeight: 700, fontSize: '0.875rem', marginTop: '4px' }}>Zone A-42 Delivery</p>
                </div>

                <div className="phone-card" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                  <div style={{ flex: 1, background: 'rgba(255,255,255,0.03)', borderRadius: '12px', marginBottom: '1rem', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MapPin size={32} style={{ opacity: 0.1, color: '#3b82f6' }} />
                  </div>
                  <div style={{ height: '8px', width: '60%', background: 'rgba(255,255,255,0.05)', borderRadius: '4px', marginBottom: '0.5rem' }} />
                  <div style={{ height: '8px', width: '40%', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }} />
                </div>

                <button style={{ marginTop: '1.5rem', background: '#fff', color: '#000', border: 'none', padding: '1rem', borderRadius: '16px', fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer' }}>
                  Complete
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
