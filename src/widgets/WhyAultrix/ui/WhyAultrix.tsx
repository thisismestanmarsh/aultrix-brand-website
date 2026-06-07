'use client';

import React from 'react';

export const WhyAultrix = () => {
  return (
    <section id="why" style={{ padding: '8rem 0', background: '#0f1525', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
      <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#4d94ff', marginBottom: '1rem', display: 'inline-block', background: 'rgba(77, 148, 255, 0.1)', padding: '0.4rem 1rem', borderRadius: '20px' }}>
            Why Aultrix
          </span>
          <h2 className="hero-title" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.5rem', lineHeight: 1.2 }}>
            Not a dashboard.<br />Not another SaaS.
          </h2>
          <p style={{ fontSize: '1.1rem', color: '#b8c4d8', fontWeight: 300, lineHeight: 1.75, maxWidth: '700px', margin: '0 auto' }}>
            An operating layer that plugs into your existing business and systematically removes cost from every process it touches.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 400px), 1fr))', gap: '4rem', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
            <div style={{ display: 'flex', gap: '1.25rem' }}>
              <div style={{ fontFamily: '"Syne", sans-serif', fontSize: '1rem', fontWeight: 700, color: '#4d94ff', flexShrink: 0, marginTop: '2px', width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(26,111,255,0.1)', border: '1px solid rgba(26,111,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>01</div>
              <div>
                <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#ffffff', marginBottom: '8px' }}>Built for Indian mobility & logistics ops</div>
                <div style={{ fontSize: '1rem', color: '#b8c4d8', fontWeight: 300, lineHeight: 1.6 }}>ERPs are too broad and too slow. Point tools are siloed. Nobody built for the Indian ops stack — until now.</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1.25rem' }}>
              <div style={{ fontFamily: '"Syne", sans-serif', fontSize: '1rem', fontWeight: 700, color: '#4d94ff', flexShrink: 0, marginTop: '2px', width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(26,111,255,0.1)', border: '1px solid rgba(26,111,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>02</div>
              <div>
                <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#ffffff', marginBottom: '8px' }}>A competitor using Aultrix has a structural cost advantage</div>
                <div style={{ fontSize: '1rem', color: '#b8c4d8', fontWeight: 300, lineHeight: 1.6 }}>15% lower OPEX compounds. The window to build an operational moat is open. It won't stay that way.</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1.25rem' }}>
              <div style={{ fontFamily: '"Syne", sans-serif', fontSize: '1rem', fontWeight: 700, color: '#4d94ff', flexShrink: 0, marginTop: '2px', width: '36px', height: '36px', borderRadius: '8px', background: 'rgba(26,111,255,0.1)', border: '1px solid rgba(26,111,255,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>03</div>
              <div>
                <div style={{ fontSize: '1.1rem', fontWeight: 600, color: '#ffffff', marginBottom: '8px' }}>Deploy in weeks, not quarters</div>
                <div style={{ fontSize: '1rem', color: '#b8c4d8', fontWeight: 300, lineHeight: 1.6 }}>No 6-month implementations. No long contracts to start. One module, one metric, one month — then decide.</div>
              </div>
            </div>
          </div>
          
          <div style={{ position: 'relative', background: '#141c30', border: '1px solid rgba(26,111,255,0.3)', borderRadius: '24px', padding: '2rem', overflow: 'hidden', boxShadow: '0 30px 60px -15px rgba(0,0,0,0.5)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', borderBottom: '1px solid rgba(255,255,255,0.08)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ padding: '1rem', fontSize: '0.85rem', background: '#1a2540', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#ff9090' }}>Without Aultrix</div>
                <div style={{ padding: '1rem', fontSize: '0.85rem', background: '#1a2540', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4cdb82' }}>With Aultrix</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ padding: '1rem', fontSize: '0.95rem', color: '#6b7a99', position: 'relative', paddingLeft: '2rem' }}><span style={{ position: 'absolute', left: '0.5rem', color: '#ff6b6b' }}>✕</span> WhatsApp for dispatch</div>
                <div style={{ padding: '1rem', fontSize: '0.95rem', color: '#b8c4d8', position: 'relative', paddingLeft: '2rem' }}><span style={{ position: 'absolute', left: '0.5rem', color: '#4cdb82' }}>✓</span> Automated dispatch engine</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ padding: '1rem', fontSize: '0.95rem', color: '#6b7a99', position: 'relative', paddingLeft: '2rem' }}><span style={{ position: 'absolute', left: '0.5rem', color: '#ff6b6b' }}>✕</span> Excel for fleet tracking</div>
                <div style={{ padding: '1rem', fontSize: '0.95rem', color: '#b8c4d8', position: 'relative', paddingLeft: '2rem' }}><span style={{ position: 'absolute', left: '0.5rem', color: '#4cdb82' }}>✓</span> Live fleet intelligence</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ padding: '1rem', fontSize: '0.95rem', color: '#6b7a99', position: 'relative', paddingLeft: '2rem' }}><span style={{ position: 'absolute', left: '0.5rem', color: '#ff6b6b' }}>✕</span> Monthly cost reports</div>
                <div style={{ padding: '1rem', fontSize: '0.95rem', color: '#b8c4d8', position: 'relative', paddingLeft: '2rem' }}><span style={{ position: 'absolute', left: '0.5rem', color: '#4cdb82' }}>✓</span> Real-time EBITDA view</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ padding: '1rem', fontSize: '0.95rem', color: '#6b7a99', position: 'relative', paddingLeft: '2rem' }}><span style={{ position: 'absolute', left: '0.5rem', color: '#ff6b6b' }}>✕</span> No picker efficiency data</div>
                <div style={{ padding: '1rem', fontSize: '0.95rem', color: '#b8c4d8', position: 'relative', paddingLeft: '2rem' }}><span style={{ position: 'absolute', left: '0.5rem', color: '#4cdb82' }}>✓</span> Picks/hr tracked live</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ padding: '1rem', fontSize: '0.95rem', color: '#6b7a99', position: 'relative', paddingLeft: '2rem' }}><span style={{ position: 'absolute', left: '0.5rem', color: '#ff6b6b' }}>✕</span> SLA violations on invoice</div>
                <div style={{ padding: '1rem', fontSize: '0.95rem', color: '#b8c4d8', position: 'relative', paddingLeft: '2rem' }}><span style={{ position: 'absolute', left: '0.5rem', color: '#4cdb82' }}>✓</span> Pre-breach alerts fired</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ padding: '1rem', fontSize: '0.95rem', color: '#6b7a99', position: 'relative', paddingLeft: '2rem' }}><span style={{ position: 'absolute', left: '0.5rem', color: '#ff6b6b' }}>✕</span> No per-driver P&L</div>
                <div style={{ padding: '1rem', fontSize: '0.95rem', color: '#b8c4d8', position: 'relative', paddingLeft: '2rem' }}><span style={{ position: 'absolute', left: '0.5rem', color: '#4cdb82' }}>✓</span> Revenue per operator tracked</div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1px', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ padding: '1rem', fontSize: '0.95rem', color: '#6b7a99', position: 'relative', paddingLeft: '2rem' }}><span style={{ position: 'absolute', left: '0.5rem', color: '#ff6b6b' }}>✕</span> Churn discovered at exit</div>
                <div style={{ padding: '1rem', fontSize: '0.95rem', color: '#b8c4d8', position: 'relative', paddingLeft: '2rem' }}><span style={{ position: 'absolute', left: '0.5rem', color: '#4cdb82' }}>✓</span> Early churn signals surfaced</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
