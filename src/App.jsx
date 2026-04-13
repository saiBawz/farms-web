import React, { useState } from 'react';
import { Bird, Sprout, Factory, Globe, Mail, Phone, MapPin, Send } from 'lucide-react';

const App = () => {
  const [formStatus, setFormStatus] = useState("");

  // This handles the form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus("SENDING");
    
    // We will use Formspree - Replace 'your_endpoint' later
    const formData = new FormData(e.target);
    const response = await fetch("https://formspree.io/f/mzdybedg", {
      method: "POST",
      body: formData,
      headers: { 'Accept': 'application/json' }
    });

    if (response.ok) {
      setFormStatus("SUCCESS");
      e.target.reset();
    } else {
      setFormStatus("ERROR");
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 scroll-smooth">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-5 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="flex items-center gap-2">
          <div className="bg-green-700 p-1.5 rounded-lg">
            <Sprout className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-green-800">G FARMS</h1>
        </div>
        <div className="hidden md:flex space-x-8 font-medium text-slate-600">
          <a href="#" className="hover:text-green-700 transition">Our Divisions</a>
          <a href="#contact" className="hover:text-green-700 transition">Contact</a>
        </div>
        <a href="#contact" className="bg-green-700 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-green-800 transition shadow-md">
          Partner With Us
        </a>
      </nav>

      {/* Hero Section */}
      <header className="relative px-8 py-24 bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80')] bg-cover bg-center"></div>
        <div className="relative max-w-4xl">
          <span className="inline-block bg-green-600/20 text-green-400 px-4 py-1 rounded-full text-sm font-bold mb-6 border border-green-500/30">
            Pioneering Gambian Agri-Tech
          </span>
          <h2 className="text-6xl font-extrabold mb-6 leading-tight">
            Feeding The Gambia through <span className="text-green-500">Innovation.</span>
          </h2>
          <p className="text-xl mb-10 text-slate-300 max-w-2xl leading-relaxed">
            Leading the modernization of the agricultural sector in Sambouya with state-of-the-art poultry systems.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#contact" className="bg-green-600 hover:bg-green-500 text-white px-10 py-4 rounded-full font-bold text-lg transition shadow-lg">
              Get Started
            </a>
          </div>
        </div>
      </header>

      {/* Contact Section */}
      <section id="contact" className="px-8 py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div>
              <h3 className="text-4xl font-bold mb-6 text-slate-900">Get in Touch</h3>
              <p className="text-slate-600 mb-10 text-lg">
                Whether you are a distributor, a potential partner, or a customer, we’d love to hear from you.
              </p>
              
              <div className="space-y-6">
                <ContactInfo icon={<Mail />} label="Email" value="info@gfarms.gm" />
                <ContactInfo icon={<Phone />} label="Phone" value="+220 (Your Uncle's Office Number)" />
                <ContactInfo icon={<MapPin />} label="Location" value="Sambouya, West Coast Region, The Gambia" />
              </div>
            </div>

            {/* Form */}
            <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border border-slate-100">
              {formStatus === "SUCCESS" ? (
                <div className="text-center py-10">
                  <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="text-green-600" size={32} />
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900">Message Sent!</h4>
                  <p className="text-slate-600 mt-2">We will get back to you shortly.</p>
                  <button onClick={() => setFormStatus("")} className="mt-6 text-green-700 font-bold underline">Send another message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">First Name</label>
                      <input name="firstName" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none transition" placeholder="Sainabou" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-2">Last Name</label>
                      <input name="lastName" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none transition" placeholder="Bawor" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                    <input name="email" type="email" required className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none transition" placeholder="sainabou@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                    <textarea name="message" required rows="4" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-green-500 outline-none transition" placeholder="How can G Farms help you?"></textarea>
                  </div>
                  <button 
                    disabled={formStatus === "SENDING"}
                    className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-4 rounded-xl transition flex items-center justify-center gap-2 shadow-lg disabled:bg-slate-400"
                  >
                    {formStatus === "SENDING" ? "Sending..." : <>Send Message <Send size={18} /></>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-500 py-12 px-8 text-center border-t border-slate-900">
        <p className="font-medium">© 2026 G Farms Limited • Sambouya, The Gambia</p>
      </footer>
    </div>
  );
};

const ContactInfo = ({ icon, label, value }) => (
  <div className="flex items-center gap-4">
    <div className="bg-green-100 p-3 rounded-xl text-green-700">{icon}</div>
    <div>
      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">{label}</p>
      <p className="text-slate-900 font-semibold">{value}</p>
    </div>
  </div>
);

const CheckCircle = ({ size, className }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
);

export default App;