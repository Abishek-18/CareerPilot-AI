import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Github, Twitter, Linkedin, Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-400 text-xs py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 border-b border-slate-800/60">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold">
                <Briefcase className="w-4 h-4" />
              </div>
              <span className="text-lg font-extrabold text-white">Career<span className="gradient-text">Pilot</span></span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Empowering job seekers and recruiters with a modern MERN job application tracking and talent matching platform.
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-3">Platform</h4>
            <ul className="space-y-2">
              <li><Link to="/jobs" className="hover:text-white transition-colors">Explore Jobs</Link></li>
              <li><Link to="/register" className="hover:text-white transition-colors">Create Account</Link></li>
              <li><Link to="/login" className="hover:text-white transition-colors">Sign In</Link></li>
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-3">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-white transition-colors">About CareerPilot</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Support</Link></li>
              <li><a href="#privacy" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-wider uppercase mb-3">Built With MERN</h4>
            <div className="flex flex-wrap gap-1.5">
              <span className="px-2 py-1 bg-slate-900 border border-slate-800 rounded text-[11px] text-slate-300">React 18</span>
              <span className="px-2 py-1 bg-slate-900 border border-slate-800 rounded text-[11px] text-slate-300">Vite</span>
              <span className="px-2 py-1 bg-slate-900 border border-slate-800 rounded text-[11px] text-slate-300">Node.js</span>
              <span className="px-2 py-1 bg-slate-900 border border-slate-800 rounded text-[11px] text-slate-300">Express</span>
              <span className="px-2 py-1 bg-slate-900 border border-slate-800 rounded text-[11px] text-slate-300">MongoDB</span>
              <span className="px-2 py-1 bg-slate-900 border border-slate-800 rounded text-[11px] text-slate-300">Tailwind CSS</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} CareerPilot. All rights reserved.</p>
          <div className="flex items-center space-x-4">
            <a href="#github" className="hover:text-white transition-colors"><Github className="w-4 h-4" /></a>
            <a href="#twitter" className="hover:text-white transition-colors"><Twitter className="w-4 h-4" /></a>
            <a href="#linkedin" className="hover:text-white transition-colors"><Linkedin className="w-4 h-4" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
