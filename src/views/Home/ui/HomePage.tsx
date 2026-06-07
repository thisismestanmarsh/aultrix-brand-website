'use client';

import React from 'react';
import { Hero } from '@/widgets/Hero/ui/Hero';
import { StatsSection } from '@/widgets/StatsSection/ui/StatsSection';
import { Verticals } from '@/widgets/Verticals/ui/Verticals';
import { StatusQuo } from '@/widgets/StatusQuo/ui/StatusQuo';
import { Solutions } from '@/widgets/Solutions/ui/Solutions';
import { Features } from '@/widgets/Features/ui/Features';
import { DriverApp } from '@/widgets/DriverApp/ui/DriverApp';
import { ConsumerApps } from '@/widgets/ConsumerApps/ui/ConsumerApps';
import { WhyAultrix } from '@/widgets/WhyAultrix/ui/WhyAultrix';
import { HowWeStart } from '@/widgets/HowWeStart/ui/HowWeStart';
import { Button } from '@/shared/ui/Button/Button';

export const HomePage = () => {
  return (
    <div className="flex flex-col gap-8 md:gap-16">
      <Hero />
      <StatsSection />
      <Verticals />
      <StatusQuo />

      <Solutions />

      <Features />

      <DriverApp />
      <ConsumerApps />

      <WhyAultrix />
      <HowWeStart />

      <section id="cta" style={{ padding: '8rem 0', background: '#0f1525', borderTop: '1px solid rgba(255,255,255,0.08)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '600px', height: '400px', background: 'radial-gradient(ellipse, rgba(26,111,255,0.12) 0%, transparent 70%)', pointerEvents: 'none' }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <span style={{ fontSize: '0.72rem', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#4d94ff', marginBottom: '1rem', display: 'block' }}>
            Get started
          </span>
          <h2 className="hero-title" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.6rem)', maxWidth: '680px', margin: '0 auto 1rem' }}>
            Give us 2 weeks. We'll show you<br />exactly what's leaking.
          </h2>
          <p style={{ fontSize: '1rem', color: '#b8c4d8', fontWeight: 300, maxWidth: '600px', margin: '0 auto 2.5rem', lineHeight: 1.75 }}>
            Run a free operational audit on one business unit. We come back with a specific number — your monthly leakage and a prioritised plan to recover it.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="mailto:aultrixai@gmail.com" style={{ textDecoration: 'none' }}>
              <Button size="lg">
                Book an Ops Audit →
              </Button>
            </a>
            <a href="mailto:aultrixai@gmail.com" style={{ textDecoration: 'none' }}>
              <Button variant="secondary" size="lg" style={{ border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.8)' }}>
                aultrixai@gmail.com
              </Button>
            </a>
          </div>
        </div>
      </section>

      <footer style={{ background: '#0a0e1a', borderTop: '1px solid rgba(255,255,255,0.08)', padding: '2rem 5%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ fontFamily: '"Syne", sans-serif', fontWeight: 800, fontSize: '1.1rem', letterSpacing: '0.06em', color: '#ffffff' }}>
          AUL<span style={{ color: '#1a6fff' }}>T</span>RIX
        </div>
        <div style={{ fontSize: '0.8rem', color: '#6b7a99' }}>
          © 2026 Aultrix. All rights reserved.
        </div>
        <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <a href="#problem" style={{ fontSize: '0.8rem', color: '#6b7a99', textDecoration: 'none', transition: 'color 0.2s' }}>The Problem</a>
          <a href="#modules" style={{ fontSize: '0.8rem', color: '#6b7a99', textDecoration: 'none', transition: 'color 0.2s' }}>Platform</a>
          <a href="#verticals" style={{ fontSize: '0.8rem', color: '#6b7a99', textDecoration: 'none', transition: 'color 0.2s' }}>Solutions</a>
          <a href="#why" style={{ fontSize: '0.8rem', color: '#6b7a99', textDecoration: 'none', transition: 'color 0.2s' }}>Why Aultrix</a>
        </div>
      </footer>
    </div>
  );
};
