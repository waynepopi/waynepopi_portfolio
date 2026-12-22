import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { ContactFormData } from '@/types/portfolio';

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: '',
  });
  const [sending, setSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      return;
    }

    setSending(true);
    const text = encodeURIComponent(
      `Hi Wayne,\n\nMy name is ${formData.name.trim()} (${formData.email.trim()}).\n\n${formData.message.trim()}`
    );
    window.open(`https://wa.me/263785859500?text=${text}`, '_blank');
    setTimeout(() => {
      setSending(false);
      setFormData({ name: '', email: '', message: '' });
    }, 1000);
  };

  return (
    <div className="card-surface rounded-2xl p-6 sm:p-8">
      <div className="mb-6">
        <h3 className="font-semibold text-zinc-900 text-base sm:text-lg">Send a direct message</h3>
        <p className="text-zinc-600 text-xs mt-1">
          Inquiries, project opportunities, or technical collaboration.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-3.5">
          <div>
            <label htmlFor="contact-name" className="block text-xs font-mono text-zinc-600 mb-1.5 uppercase tracking-wider">
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              placeholder="Jane Doe"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="w-full px-3.5 py-2.5 bg-white/80 border border-terracotta/20 rounded-lg text-zinc-900 placeholder-zinc-400 focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta/30 transition-all text-xs sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-xs font-mono text-zinc-600 mb-1.5 uppercase tracking-wider">
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              placeholder="jane@company.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="w-full px-3.5 py-2.5 bg-white/80 border border-terracotta/20 rounded-lg text-zinc-900 placeholder-zinc-400 focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta/30 transition-all text-xs sm:text-sm"
            />
          </div>
        </div>
        <div>
          <label htmlFor="contact-message" className="block text-xs font-mono text-zinc-600 mb-1.5 uppercase tracking-wider">
            Message
          </label>
          <textarea
            id="contact-message"
            placeholder="Describe your project, team, or inquiry..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            required
            rows={5}
            className="w-full px-3.5 py-2.5 bg-white/80 border border-terracotta/20 rounded-lg text-zinc-900 placeholder-zinc-400 focus:border-terracotta focus:outline-none focus:ring-1 focus:ring-terracotta/30 transition-all resize-none text-xs sm:text-sm"
          />
        </div>
        <motion.button
          type="submit"
          disabled={sending}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="w-full py-2.5 rounded-lg font-medium text-xs sm:text-sm flex items-center justify-center gap-2 bg-terracotta-700 text-white hover:bg-terracotta-800 transition-colors disabled:opacity-50 shadow-sm"
        >
          {sending ? (
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full"
            />
          ) : (
            <>
              <span>Send Message</span>
              <ArrowUpRight size={14} />
            </>
          )}
        </motion.button>
      </form>
    </div>
  );
};

export default ContactForm;
