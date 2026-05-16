'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Ticket, Users, FileText, BarChart3, ShieldCheck } from 'lucide-react';

const features = [
  {
    title: 'Vehicle Management',
    description: 'Real-time tracking and maintenance for your entire fleet.',
    icon: Truck,
  },
  {
    title: 'Ticketing System',
    description: 'Integrated support and service request handling.',
    icon: Ticket,
  },
  {
    title: 'Driver Control',
    description: 'Empower your drivers with dedicated mobile workflows.',
    icon: Users,
  },
  {
    title: 'Digital Challans',
    description: 'Go paperless with secure cloud receipts.',
    icon: FileText,
  },
  {
    title: 'Advanced Analytics',
    description: 'Deep insights into your logistics performance.',
    icon: BarChart3,
  },
  {
    title: 'Enterprise Security',
    description: 'Bank-grade protection for your data.',
    icon: ShieldCheck,
  },
];

export const Features = () => {
  return (
    <section className="py-20" id="features">
      <div className="container">
        <div className="section-header">
          <h2 className="hero-title" style={{ fontSize: '3rem' }}>
            Built for <span className="hero-gradient">Scale</span>
          </h2>
          <p className="card-text" style={{ maxWidth: '600px', margin: '0 auto' }}>
            A complete suite of tools designed to optimize every aspect of your vehicle delivery operations.
          </p>
        </div>

        <div className="grid-bento">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card"
            >
              <div className="card-icon">
                <feature.icon size={24} />
              </div>
              <h3 className="card-title" style={{ fontSize: '1.25rem' }}>{feature.title}</h3>
              <p className="card-text">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
