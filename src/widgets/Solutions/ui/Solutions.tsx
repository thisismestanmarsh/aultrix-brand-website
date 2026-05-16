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
    <section className="py-20">
      <div className="container">
        <div className="section-header">
          <h2 className="hero-title" style={{ fontSize: '3rem' }}>
            Precision solutions for <br />
            <span className="hero-gradient">Complex Logistics</span>
          </h2>
        </div>

        <div className="grid-3">
          {solutions.map((solution, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="card"
            >
              <div className="card-icon">
                <solution.icon size={24} />
              </div>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#3b82f6', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.5rem', display: 'block' }}>
                {solution.subtitle}
              </span>
              <h3 className="card-title">{solution.title}</h3>
              <p className="card-text">{solution.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
