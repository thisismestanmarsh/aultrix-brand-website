'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Shield, Zap, Search } from 'lucide-react';

export const ConsumerApps = () => {
  return (
    <section className="app-section" style={{ background: 'rgba(255,255,255,0.02)', borderTop: '1px solid var(--glass-border)' }}>
      <div className="container">
        <div className="app-grid" style={{ direction: 'rtl' }}>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            style={{ direction: 'ltr' }}
          >
            <h2 className="hero-title" style={{ textAlign: 'left', fontSize: '3.5rem' }}>
              B2B & B2C <br />
              <span className="hero-gradient">Solutions for Everyone</span>
            </h2>
            <p className="card-text" style={{ fontSize: '1.1rem', marginBottom: '3rem', maxWidth: '500px' }}>
              We build custom applications for both business partners and end consumers. 
              From bulk logistics to individual ride bookings, we've got you covered.
            </p>

            <div className="feature-list">
              {[
                { icon: Smartphone, title: 'Instant Bookings', text: 'Users can book rides or deliveries in a single tap.' },
                { icon: Shield, title: 'Secure Payments', text: 'Integrated gateways for seamless B2B transactions.' },
                { icon: Zap, title: 'Real-time Updates', text: 'Live tracking for consumers to see their ride status.' },
                { icon: Search, title: 'Smart Search', text: 'Find the nearest vehicle or service in seconds.' },
              ].map((item, idx) => (
                <div key={idx} className="feature-item">
                  <div className="feature-icon-wrapper" style={{ background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6' }}>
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
            style={{ direction: 'ltr' }}
          >
            <div className="phone-mockup">
              <div className="phone-screen" style={{ background: 'linear-gradient(180deg, #000 0%, #111 100%)' }}>
                <div className="phone-header">
                  <span>9:41</span>
                  <div className="flex" style={{ gap: '4px' }}>
                    <div style={{ width: '16px', height: '8px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px' }} />
                    <div style={{ width: '16px', height: '8px', background: 'rgba(255,255,255,0.2)', borderRadius: '2px' }} />
                  </div>
                </div>
                
                <div className="phone-card" style={{ background: 'rgba(59, 130, 246, 0.1)', borderColor: 'rgba(59, 130, 246, 0.2)' }}>
                  <p style={{ fontWeight: 700, fontSize: '0.875rem' }}>Where are you going?</p>
                </div>

                <div className="phone-card" style={{ flex: 1, padding: '0.5rem' }}>
                   <div style={{ padding: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '32px', height: '32px', background: 'rgba(59, 130, 246, 0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         <Zap size={16} color="#3b82f6" />
                      </div>
                      <div>
                         <p style={{ fontSize: '0.75rem', fontWeight: 700 }}>Aultrix Eco</p>
                         <p style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)' }}>3 mins away</p>
                      </div>
                      <p style={{ marginLeft: 'auto', fontSize: '0.75rem', fontWeight: 700 }}>Rs. 125</p>
                   </div>
                   <div style={{ padding: '0.75rem', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{ width: '32px', height: '32px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         <Zap size={16} color="#fff" />
                      </div>
                      <div>
                         <p style={{ fontSize: '0.75rem', fontWeight: 700 }}>Aultrix Plus</p>
                         <p style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.5)' }}>5 mins away</p>
                      </div>
                      <p style={{ marginLeft: 'auto', fontSize: '0.75rem', fontWeight: 700 }}>Rs. 180</p>
                   </div>
                </div>

                <button style={{ marginTop: '1.5rem', background: '#3b82f6', color: '#fff', border: 'none', padding: '1rem', borderRadius: '16px', fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer' }}>
                  Book Ride
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
