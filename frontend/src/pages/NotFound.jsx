import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FileQuestion } from 'lucide-react';
import Button from '../components/Button';

export function NotFound() {
  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12 text-center">
      <div className="max-w-md space-y-6">
        <div className="w-16 h-16 rounded-3xl bg-brand-500/10 text-brand-400 border border-brand-500/20 flex items-center justify-center mx-auto">
          <FileQuestion className="w-8 h-8" />
        </div>
        
        <h1 className="text-4xl font-extrabold text-white">404 - Page Not Found</h1>
        <p className="text-xs text-slate-400 leading-relaxed">
          The page you are looking for does not exist or has been moved.
        </p>

        <Link to="/" className="inline-block">
          <Button icon={ArrowLeft}>
            Return Home
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
