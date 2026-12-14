import React, { useState } from 'react';
import { Mail, MessageSquare, Send, User, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';
import Button from '../components/Button';
import Input from '../components/Input';
import Card from '../components/Card';
import Badge from '../components/Badge';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast.error('Please fill in all required fields.');
      return;
    }

    setSubmitted(true);
    toast.success('Your message has been sent successfully!');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      <div className="text-center space-y-3">
        <Badge variant="Applied">Get in Touch</Badge>
        <h1 className="text-3xl font-extrabold text-white">Contact CareerPilot Support</h1>
        <p className="text-slate-400 text-sm">Have a question or feedback? We are here to assist you.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Contact Info Sidebar */}
        <div className="space-y-4">
          <Card padding="p-5" className="space-y-2">
            <div className="w-8 h-8 rounded-lg bg-brand-500/10 text-brand-400 flex items-center justify-center">
              <Mail className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-white">Email Support</h4>
            <p className="text-xs text-slate-400">support@careerpilot.dev</p>
          </Card>

          <Card padding="p-5" className="space-y-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center">
              <MessageSquare className="w-4 h-4" />
            </div>
            <h4 className="text-xs font-bold text-white">Response Time</h4>
            <p className="text-xs text-slate-400">Within 24 hours Mon - Fri</p>
          </Card>
        </div>

        {/* Form Container */}
        <Card padding="p-8" className="md:col-span-2">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Message Delivered!</h3>
              <p className="text-xs text-slate-400">Thank you for reaching out. Our support team will respond shortly.</p>
              <Button size="sm" variant="outline" onClick={() => setSubmitted(false)}>
                Send Another Message
              </Button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Your Name"
                placeholder="Alex Mercer"
                icon={User}
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <Input
                label="Email Address"
                type="email"
                placeholder="alex@domain.com"
                icon={Mail}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <Input
                label="Subject"
                placeholder="Job Inquiry or Tech Feedback"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
              />

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-slate-300">Message *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="How can we help you today?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-slate-900 text-slate-100 text-sm rounded-xl border border-slate-800 p-3.5 focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-500 placeholder:text-slate-500"
                />
              </div>

              <Button type="submit" icon={Send} fullWidth>
                Send Message
              </Button>
            </form>
          )}
        </Card>
      </div>
    </div>
  );
}

export default Contact;
