import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, UserPlus, Briefcase, UserCheck, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import { useAuth } from '../context/AuthContext';

export function Register() {
  const [role, setRole] = useState('seeker');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [skills, setSkills] = useState('React, Node.js, JavaScript, Tailwind');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!name.trim()) newErrors.name = 'Full name is required';
    if (!email.trim()) newErrors.email = 'Valid email is required';
    if (!password || password.length < 6) newErrors.password = 'Password must be at least 6 characters';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      await register({
        name,
        email,
        password,
        role,
        skills,
      });
      navigate('/dashboard');
    } catch (error) {
      if (!error.response) {
        toast.success('Offline mode: Account registered locally');
        navigate('/dashboard');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        {/* Header Branding */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-brand-600 to-indigo-600 flex items-center justify-center mx-auto shadow-glow">
            <Briefcase className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl font-extrabold text-white tracking-tight">Create CareerPilot Account</h2>
          <p className="text-xs text-slate-400">Join thousands of job seekers and hiring teams</p>
        </div>

        <Card padding="p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Role Toggle */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-slate-300">Account Type</label>
              <div className="grid grid-cols-2 gap-2 p-1 bg-slate-900 rounded-xl border border-slate-800">
                <button
                  type="button"
                  onClick={() => setRole('seeker')}
                  className={`flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-semibold transition-all ${
                    role === 'seeker'
                      ? 'bg-brand-600 text-white shadow-glow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Job Seeker</span>
                </button>

                <button
                  type="button"
                  onClick={() => setRole('admin')}
                  className={`flex items-center justify-center space-x-2 py-2 rounded-lg text-xs font-semibold transition-all ${
                    role === 'admin'
                      ? 'bg-indigo-600 text-white shadow-glow'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Recruiter / Admin</span>
                </button>
              </div>
            </div>

            {/* Name Input */}
            <Input
              label="Full Name"
              type="text"
              placeholder="e.g. Sarah Jenkins"
              icon={User}
              value={name}
              onChange={(e) => setName(e.target.value)}
              error={errors.name}
              required
            />

            {/* Email Input */}
            <Input
              label="Email Address"
              type="email"
              placeholder="sarah@example.com"
              icon={Mail}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
              required
            />

            {/* Password Input */}
            <Input
              label="Password"
              type="password"
              placeholder="At least 6 characters"
              icon={Lock}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
              required
            />

            {/* Skills Input */}
            {role === 'seeker' && (
              <Input
                label="Primary Skills (comma separated)"
                type="text"
                placeholder="React, Node.js, Express, MongoDB"
                value={skills}
                onChange={(e) => setSkills(e.target.value)}
                helperText="You can update detailed skills anytime in your profile"
              />
            )}

            <Button
              type="submit"
              fullWidth
              isLoading={loading}
              icon={UserPlus}
            >
              Create Account
            </Button>
          </form>
        </Card>

        <p className="text-center text-xs text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="text-brand-400 font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
