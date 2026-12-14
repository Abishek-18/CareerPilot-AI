import React from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Search,
  FileText,
  TrendingUp,
  ShieldCheck,
  Zap,
  ArrowRight,
  CheckCircle2,
  Users,
  Building2,
  Award,
  Sparkles,
} from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import Badge from '../components/Badge';

export function Landing() {
  const stats = [
    { label: 'Active Job Listings', value: '12,500+', icon: Briefcase },
    { label: 'Top Companies', value: '850+', icon: Building2 },
    { label: 'Resumes Analyzed', value: '45,000+', icon: FileText },
    { label: 'Successful Hires', value: '98.4%', icon: Award },
  ];

  const features = [
    {
      title: 'Smart Job Search & Filters',
      description: 'Filter opportunities by role, location, employment type, salary expectations, and required skills.',
      icon: Search,
      badge: 'Job Seeker',
    },
    {
      title: 'Resume Storage & PDF Manager',
      description: 'Upload, manage, and store multiple resume versions for instant application submission.',
      icon: FileText,
      badge: 'Core Feature',
    },
    {
      title: 'Real-Time Application Tracker',
      description: 'Track application stages from Applied to Shortlisted, Interview, Selected, or Rejected.',
      icon: TrendingUp,
      badge: 'Live Status',
    },
    {
      title: 'Skills & Profile Builder',
      description: 'Highlight your technical stack, education history, and experience to showcase your talent.',
      icon: Zap,
      badge: 'Career Boost',
    },
    {
      title: 'Admin Job Management',
      description: 'Recruiters and admins can post jobs, manage candidate pipelines, and view platform metrics.',
      icon: ShieldCheck,
      badge: 'Recruiter SaaS',
    },
    {
      title: 'Modular Future-Ready Tech Stack',
      description: 'Built on clean MERN stack architecture prepared for seamless future AI integrations.',
      icon: Sparkles,
      badge: 'Modern Stack',
    },
  ];

  const steps = [
    { step: '01', title: 'Create Account', description: 'Sign up as a job seeker or recruiter in under 60 seconds.' },
    { step: '02', title: 'Upload Resume', description: 'Upload your PDF resume and set up your skills profile.' },
    { step: '03', title: 'Apply to Jobs', description: 'Search curated job postings and submit applications effortlessly.' },
    { step: '04', title: 'Track Progress', description: 'Monitor your interview schedules and application status updates.' },
  ];

  return (
    <div className="space-y-24 py-12">
      {/* Hero Section */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center space-y-8">
        {/* Glow backdrop decorative accent */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-500/15 blur-[120px] rounded-full pointer-events-none -z-10" />

        <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Next-Generation MERN Job Application Platform</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
          Navigate Your Career Path with <span className="gradient-text">Precision & Speed</span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
          CareerPilot brings job listings, resume uploads, skill profiles, and real-time application tracking under one powerful SaaS platform.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link to="/register">
            <Button size="lg" icon={ArrowRight} iconPosition="right">
              Get Started Free
            </Button>
          </Link>
          <Link to="/jobs">
            <Button variant="outline" size="lg" icon={Search}>
              Browse Open Jobs
            </Button>
          </Link>
        </div>

        {/* Live Metrics Grid */}
        <div className="pt-12 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Card key={idx} padding="p-5" className="text-center">
                <Icon className="w-5 h-5 text-brand-400 mx-auto mb-2" />
                <div className="text-2xl font-extrabold text-white tracking-tight">{stat.value}</div>
                <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <Badge variant="Remote">Feature Highlights</Badge>
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Everything You Need to Scale Your Career Search
          </h2>
          <p className="text-slate-400 text-sm">
            Streamlined tools for applicants and hiring teams designed for high productivity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <Card key={idx} hoverEffect className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-500/10 text-brand-400 border border-brand-500/20 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <Badge>{feature.badge}</Badge>
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{feature.description}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* How it Works Workflow */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-slate-900/40 border border-slate-800/80 rounded-3xl p-8 sm:p-12 space-y-12">
        <div className="text-center space-y-3 max-w-xl mx-auto">
          <Badge variant="Applied">Seamless Workflow</Badge>
          <h2 className="text-3xl font-extrabold text-white">How CareerPilot Works</h2>
          <p className="text-slate-400 text-sm">Four simple steps to manage your entire job hunt pipeline.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {steps.map((item, idx) => (
            <div key={idx} className="relative p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
              <span className="text-3xl font-black text-brand-500/40">{item.step}</span>
              <h4 className="text-base font-bold text-white">{item.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <Card className="bg-gradient-to-r from-brand-900/40 via-indigo-900/40 to-slate-900 border-brand-500/30 p-12 space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Ready to Take Control of Your Career?
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Join thousands of job seekers and hiring professionals using CareerPilot to track applications and discover tech roles.
          </p>
          <div className="pt-2">
            <Link to="/register">
              <Button size="lg" icon={ArrowRight} iconPosition="right">
                Create Free Account
              </Button>
            </Link>
          </div>
        </Card>
      </section>
    </div>
  );
}

export default Landing;
