import React from 'react';
import { motion } from 'motion/react';
import { Mail, Phone, Linkedin, Globe, MapPin, Send, ArrowUpRight } from 'lucide-react';
import { DATA } from '../data';
import SectionHeader from './SectionHeader';

export default function Contact() {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = React.useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMsg, setStatusMsg] = React.useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setStatusMsg('Message sent successfully! I will get back to you soon.');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setStatusMsg(data.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setStatus('error');
      setStatusMsg('Failed to connect to the server.');
    }
  };

  return (
    <section id="contact" className="py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeader 
          number="08" 
          category="CONTACT" 
          title="Let's build something together." 
          subtitle="Interested in collaboration or have a specific project in mind? Reach out and let's discuss how we can work together."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Left: Contact Info */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 h-fit"
          >
            <ContactMethod 
              icon={<Mail className="text-text" size={18} />}
              label="EMAIL"
              value={DATA.socials.email}
              href={`mailto:${DATA.socials.email}`}
            />
            <ContactMethod 
              icon={<Phone className="text-text" size={18} />}
              label="PHONE"
              value={DATA.socials.phone}
              href={`tel:${DATA.socials.phone}`}
            />
            <ContactMethod 
              icon={<Linkedin className="text-text" size={18} />}
              label="LINKEDIN"
              value={DATA.socials.linkedin}
              href={`https://linkedin.com/in/${DATA.socials.linkedin}`}
            />
            <ContactMethod 
              icon={<MapPin className="text-text" size={18} />}
              label="LOCATION"
              value={DATA.location}
            />
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="bg-surface border border-border rounded-[2rem] p-8 md:p-12 shadow-xl shadow-black/5">
              <div className="flex items-center gap-3 text-brand text-[10px] font-bold tracking-[0.4em] mb-12 uppercase">
                <span>~/send-message</span>
              </div>

              <form className="space-y-8" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] text-text/40 font-bold tracking-widest uppercase">Name *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-text/5 border border-border rounded-xl px-6 py-4 text-text focus:outline-none focus:border-brand/50 transition-colors"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] text-text/40 font-bold tracking-widest uppercase">Email *</label>
                    <input 
                      type="email" 
                      required
                      placeholder="john.doe@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-text/5 border border-border rounded-xl px-6 py-4 text-text focus:outline-none focus:border-brand/50 transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] text-text/40 font-bold tracking-widest uppercase">Subject</label>
                  <input 
                    type="text" 
                    placeholder="Strategic Partnership / Project Inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-text/5 border border-border rounded-xl px-6 py-4 text-text focus:outline-none focus:border-brand/50 transition-colors"
                  />
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] text-text/40 font-bold tracking-widest uppercase">Message *</label>
                  <textarea 
                    rows={6}
                    required
                    placeholder="Briefly describe your project or the nature of your inquiry..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-text/5 border border-border rounded-xl px-6 py-4 text-text focus:outline-none focus:border-brand/50 transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-col gap-4">
                  <button 
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full md:w-auto bg-brand text-black font-bold py-4 px-10 rounded-xl flex items-center justify-center gap-3 hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(var(--color-brand-rgb),0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === 'loading' ? (
                      <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                    ) : (
                      <Send size={18} />
                    )}
                    {status === 'loading' ? 'Sending...' : 'Send Message'}
                  </button>

                  {status !== 'idle' && (
                    <p className={`text-sm font-bold ${status === 'success' ? 'text-green-500' : 'text-red-500'}`}>
                      {statusMsg}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </motion.div>
        </div>
        
        <motion.footer 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-32 pt-12 border-t border-border flex flex-col md:flex-row justify-between items-center gap-8 text-text"
        >
           <div className="flex items-center gap-2 font-display font-medium text-lg">
             <span className="text-brand">&lt;</span>
             <span>Lingesh</span>
             <span className="text-brand">/&gt;</span>
           </div>
           <div className="flex gap-8 text-[10px] font-bold text-text/30 tracking-widest uppercase">
             <a href="#" className="hover:text-brand transition-colors">Privacy</a>
             <a href="#" className="hover:text-brand transition-colors">Terms</a>
           </div>
        </motion.footer>
      </div>
    </section>
  );
}

function ContactMethod({ icon, label, value, href }: { icon: React.ReactNode, label: string, value: string, href?: string }) {
  const content = (
    <div className="flex-grow">
      <p className="text-[8px] text-text/30 font-bold tracking-[0.2em] mb-1 uppercase">{label}</p>
      <p className="text-base font-bold text-text group-hover:text-brand transition-colors">{value}</p>
    </div>
  );

  return (
    <div className="group">
      {href ? (
        <a href={href} className="bg-surface border border-border rounded-2xl p-6 flex items-center gap-6 hover:border-brand/30 transition-all duration-300 w-full text-left">
          <div className="w-12 h-12 rounded-xl bg-text/5 flex items-center justify-center group-hover:scale-110 transition-transform">
            {icon}
          </div>
          {content}
          <ArrowUpRight className="text-text/10 group-hover:text-brand transition-colors" size={18} />
        </a>
      ) : (
        <div className="bg-surface border border-border rounded-2xl p-6 flex items-center gap-6 w-full text-left">
          <div className="w-12 h-12 rounded-xl bg-text/5 flex items-center justify-center">
            {icon}
          </div>
          {content}
        </div>
      )}
    </div>
  );
}
