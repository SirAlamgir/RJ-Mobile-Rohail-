import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-xl mx-auto space-y-2">
        <h1 className="text-3xl sm:text-4xl font-black text-brand-navy tracking-tight">
          Get in Touch
        </h1>
        <p className="text-xs sm:text-sm text-brand-grey">
          Have inquiries regarding phone availability, PTA registration, or express delivery? We're here to help!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-sm space-y-4 text-xs">
            <h3 className="font-bold text-sm text-brand-navy">Contact Details</h3>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-brand-navy">Direct Helpline</div>
                <div className="text-slate-600">+92 300 1234567 / +92 321 7654321</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-brand-navy">Email Support</div>
                <div className="text-slate-600">support@rjmobile.pk</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-brand-navy">Main Store & Office</div>
                <div className="text-slate-600">Shop #42, Hafeez Centre, Gulberg III, Lahore, Pakistan</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-brand-navy">Support Timings</div>
                <div className="text-slate-600">Monday to Saturday: 10:00 AM – 10:00 PM (PKT)</div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 p-5 rounded-2xl text-xs text-brand-blue font-semibold">
            ⚡ Need immediate answers on current stock? Call our Hafeez Centre hotline for instant phone bookings.
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm">
          {submitted ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <h3 className="text-lg font-bold text-brand-navy">Message Received!</h3>
              <p className="text-xs text-brand-grey max-w-sm mx-auto">
                Thank you for contacting RJ Mobile. One of our technical representatives will reach out within 2 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="bg-brand-blue text-white text-xs font-bold px-6 py-2.5 rounded-full"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ali Raza"
                    className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-brand-blue focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-700 block mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="0300-1234567"
                    className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-brand-blue focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="ali@example.com"
                  className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-brand-blue focus:bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">Message / Inquiry *</label>
                <textarea
                  required
                  rows="4"
                  placeholder="Ask about phone availability, installment plans, or warranty claims..."
                  className="w-full bg-slate-50 border border-slate-200 text-xs px-3.5 py-2.5 rounded-xl outline-none focus:border-brand-blue focus:bg-white"
                ></textarea>
              </div>

              <button
                type="submit"
                className="bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-xs px-8 py-3 rounded-xl transition-all shadow-md shadow-brand-blue/20 flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                Submit Inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
