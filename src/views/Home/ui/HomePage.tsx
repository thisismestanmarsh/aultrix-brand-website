'use client';

import React from 'react';
import { Hero } from '@/widgets/Hero/ui/Hero';
import { Features } from '@/widgets/Features/ui/Features';
import { Solutions } from '@/widgets/Solutions/ui/Solutions';
import { DriverApp } from '@/widgets/DriverApp/ui/DriverApp';
import { ConsumerApps } from '@/widgets/ConsumerApps/ui/ConsumerApps';
import { Button } from '@/shared/ui/Button/Button';

export const HomePage = () => {
  return (
    <>
      <Hero />
      <Solutions />
      <DriverApp />
      <ConsumerApps />
      <Features />

      <section id="contact" className="cta-section">
        <div className="container">
          <div className="cta-card">
            <h2 className="hero-title" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>
              Ready to transform your logistics?
            </h2>
            <p className="card-text" style={{ marginBottom: '3rem' }}>
              Join leading brands using Aultrix to streamline their delivery operations.
            </p>
            <div className="cta-input-group">
              <input
                type="email"
                placeholder="Enter your email"
                className="cta-input"
              />
              <input
                type="tel"
                placeholder="Enter your phone number"
                className="cta-input"
              />
              <Button size="lg" className="px-8">
                Request Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      <footer style={{ padding: '4rem 0', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', color: '#94a3b8', fontSize: '0.875rem' }}>
        <div className="container">
          <p>© {new Date().getFullYear()} AULTRIX. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};
