import React from 'react';
import { Briefcase, Code2, ShieldCheck, Zap, Layers, Server, Sparkles } from 'lucide-react';
import Card from '../components/Card';
import Badge from '../components/Badge';

export function About() {
  const pillars = [
    { title: 'Modular Architecture', description: 'Clean separation of services, controllers, and models prepared for future AI and analytics extensions.', icon: Layers },
    { title: 'Full Pipeline Visibility', description: 'Complete tracking of candidate status from initial application to shortlisted, interview, selection, or rejection.', icon: ShieldCheck },
    { title: 'Production Ready MERN', description: 'Built with React 18, Vite, Express 4, Node.js, MongoDB Mongoose, and Tailwind CSS.', icon: Server },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      {/* Header */}
      <div className="text-center space-y-4">
        <Badge variant="Remote">About CareerPilot</Badge>
        <h1 className="text-4xl font-extrabold text-white tracking-tight">
          Empowering modern job seekers & hiring teams
        </h1>
        <p className="text-slate-400 text-sm max-w-2xl mx-auto leading-relaxed">
          CareerPilot is a production-quality MERN platform built to streamline the job application, resume management, and recruitment tracking lifecycle.
        </p>
      </div>

      {/* Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {pillars.map((pillar, idx) => {
          const Icon = pillar.icon;
          return (
            <Card key={idx} hoverEffect className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-400 border border-brand-500/20 flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">{pillar.title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{pillar.description}</p>
            </Card>
          );
        })}
      </div>

      {/* Tech Stack Blueprint Card */}
      <Card className="bg-slate-900 border-slate-800 p-8 space-y-6">
        <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
          <Code2 className="w-6 h-6 text-brand-400" />
          <h2 className="text-xl font-bold text-white">Full Stack Tech Architecture</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-slate-300">
          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm text-brand-400">Frontend Stack</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li>• <strong className="text-slate-200">Framework:</strong> React 18 + Vite</li>
              <li>• <strong className="text-slate-200">Styling:</strong> Tailwind CSS v3 (Custom Glassmorphism)</li>
              <li>• <strong className="text-slate-200">State & Routing:</strong> Context API & React Router DOM</li>
              <li>• <strong className="text-slate-200">UI Libraries:</strong> Recharts & Lucide React</li>
              <li>• <strong className="text-slate-200">HTTP Client:</strong> Axios</li>
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="font-bold text-white text-sm text-indigo-400">Backend Stack</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li>• <strong className="text-slate-200">Runtime:</strong> Node.js + Express.js</li>
              <li>• <strong className="text-slate-200">Database:</strong> MongoDB + Mongoose ODM</li>
              <li>• <strong className="text-slate-200">Security:</strong> JWT & bcryptjs password hashing</li>
              <li>• <strong className="text-slate-200">File Storage:</strong> Multer static upload pipeline</li>
              <li>• <strong className="text-slate-200">Architecture:</strong> Modular Controllers, Models & Routes</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default About;
