'use client';

import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Loader, Building } from 'lucide-react';

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    industry: '',
    machineInquiry: '',
    description: '',
  });

  const [syncSpreadsheetId, setSyncSpreadsheetId] = useState<string>('');
  const [recipientEmail, setRecipientEmail] = useState<string>('');
  const [contactAddress, setContactAddress] = useState<string>('Biratnagar-5, Morang, Nepal');
  const [contactPhone, setContactPhone] = useState<string>('9851218867');
  const [contactEmail, setContactEmail] = useState<string>('contact@techsol.com.np');
  const [googleMapsEmbedUrl, setGoogleMapsEmbedUrl] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    async function fetchSystemConfig() {
      try {
        const res = await fetch('/api/content?scope=config');
        if (res.ok) {
          const result = await res.json();
          if (result.success && result.data) {
            const sheetIdItem = result.data.find((c: any) => c.key === 'spreadsheet_id');
            const emailItem = result.data.find((c: any) => c.key === 'recipient_emails');
            const addressItem = result.data.find((c: any) => c.key === 'contact_address');
            const phoneItem = result.data.find((c: any) => c.key === 'contact_phone');
            const emailItem2 = result.data.find((c: any) => c.key === 'contact_email');
            const mapsItem = result.data.find((c: any) => c.key === 'google_maps_embed_url');

            if (sheetIdItem?.value) setSyncSpreadsheetId(sheetIdItem.value);
            if (emailItem?.value) setRecipientEmail(emailItem.value);
            if (addressItem?.value) setContactAddress(addressItem.value);
            if (phoneItem?.value) setContactPhone(phoneItem.value);
            if (emailItem2?.value) setContactEmail(emailItem2.value);
            if (mapsItem?.value) setGoogleMapsEmbedUrl(mapsItem.value);
          }
        }
      } catch {
        // Keep clean defaults
      }
    }

    fetchSystemConfig();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const activeToken = typeof window !== 'undefined' ? localStorage.getItem('techsol_auth_token') : null;

      const res = await fetch('/api/submit-lead', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'contact',
          ...formData,
          spreadsheetId: syncSpreadsheetId,
          accessToken: activeToken,
          recipientEmail: recipientEmail || 'contact@techsol.com.np',
        }),
      });

      if (res.ok) {
        setSubmitStatus('success');

        try {
          const targetRecipient = recipientEmail || 'contact@techsol.com.np';
          fetch(`https://formsubmit.co/ajax/${encodeURIComponent(targetRecipient)}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              _subject: `[Techsol Alert] CONTACT Enquiry from ${formData.name} (${formData.machineInquiry || 'General Inquiry'})`,
              _template: 'table',
              _captcha: 'false',
              _replyto: formData.email || 'noreply@techsol.international',
              'Client Name': formData.name,
              'Phone Number': formData.phone || 'N/A',
              'Client Email': formData.email || 'N/A',
              'Office / Site Address': formData.address || 'N/A',
              'Industry Domain': formData.industry || 'Other',
              'Solution Requested': formData.machineInquiry || 'General Inquiry',
              'Enquiry Channel': 'CONTACT',
              'Logged Timestamp': new Date().toLocaleString('en-US', { timeZone: 'Asia/Kathmandu' }),
              'Client Specification Details': formData.description || 'None',
            }),
          }).catch(() => {});
        } catch {
          // Ignore redundant browser beacon error
        }

        setFormData({
          name: '',
          phone: '',
          email: '',
          address: '',
          industry: '',
          machineInquiry: '',
          description: '',
        });
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 bg-slate-50 py-10 sm:py-14 md:py-16 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 min-h-[500px]">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-600 font-mono block">
                Contact Desk &middot; Response Within 12 Working Hours
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-none uppercase">
                Request a Quote or Custom Flavour Samples
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md">
                Connect directly with Techsol International&apos;s plant engineers and food technologists headquartered in Biratnagar-5, Morang. We serve manufacturing partners across Biratnagar, Birgunj, Bhairahawa, Nepalgunj, Pokhara, and Kathmandu Valley.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-slate-200 text-xs sm:text-sm text-slate-600 font-mono">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-extrabold text-slate-900 block pb-0.5">Headquarters</span>
                  <span>{contactAddress}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-extrabold text-slate-900 block pb-0.5">Direct Desk</span>
                  <a href={`tel:${contactPhone}`} className="hover:text-amber-600 underline-offset-2 hover:underline">
                    {contactPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-extrabold text-slate-900 block pb-0.5">Official Inbox</span>
                  <a href={`mailto:${contactEmail}`} className="hover:text-amber-600 underline-offset-2 hover:underline">
                    {contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <span className="font-extrabold text-slate-900 block pb-0.5">Industrial Corridors Served</span>
                  <span>Biratnagar, Birgunj, Bhairahawa, Nepalgunj, Pokhara &amp; Kathmandu Valley</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Enquiry Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 flex flex-col justify-between shadow-sm h-full">
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-500 font-mono mb-6">
              Industrial Enquiry &amp; Sample Request Form
            </h2>

            {submitStatus === 'success' && (
              <div
                id="contact-success-msg"
                className="bg-emerald-50 border border-emerald-200 text-emerald-900 p-4 sm:p-5 mb-6 rounded-xl flex items-start gap-3 font-mono text-xs shadow-xs"
              >
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <span className="font-extrabold block uppercase tracking-wider text-sm text-emerald-900">
                    Enquiry Submitted &amp; Routed!
                  </span>
                  <p className="text-emerald-800 font-sans text-xs leading-relaxed">
                    Your enquiry has been dispatched directly to{' '}
                    <strong className="font-mono text-slate-900 font-bold">contact@techsol.com.np</strong>{' '}
                    and saved to our database. Our engineering team will contact you shortly.
                  </p>
                </div>
              </div>
            )}

            {submitStatus === 'error' && (
              <div
                id="contact-error-msg"
                className="bg-rose-50 border border-rose-200 text-rose-800 p-4 mb-6 rounded-xl flex items-start gap-3 font-mono text-xs"
              >
                <AlertCircle className="h-5 w-5 text-rose-600 shrink-0" />
                <div className="space-y-1">
                  <span className="font-extrabold block uppercase tracking-wider">Submission Notice</span>
                  <span>
                    We were unable to route this inquiry. Please check your connection or email{' '}
                    <strong className="font-mono">contact@techsol.com.np</strong> directly.
                  </span>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-semibold text-slate-700 block">
                    Representative Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Binayak Adhikari"
                    className="w-full border border-slate-200 focus:border-amber-600 focus:bg-white bg-slate-50 transition-colors px-4 min-h-[44px] leading-tight placeholder-slate-400 text-sm text-slate-900 rounded-lg outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-phone" className="text-xs font-semibold text-slate-700 block">
                    Phone Number (Nepal) *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. 9851000000"
                    className="w-full border border-slate-200 focus:border-amber-600 focus:bg-white bg-slate-50 transition-colors px-4 min-h-[44px] leading-tight placeholder-slate-400 text-sm text-slate-900 rounded-lg outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-address" className="text-xs font-semibold text-slate-700 block">
                    Site or Industrial Corridor *
                  </label>
                  <input
                    id="contact-address"
                    name="address"
                    type="text"
                    required
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="e.g. Biratnagar, Birgunj, Kathmandu"
                    className="w-full border border-slate-200 focus:border-amber-600 focus:bg-white bg-slate-50 transition-colors px-4 min-h-[44px] leading-tight placeholder-slate-400 text-sm text-slate-900 rounded-lg outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-semibold text-slate-700 block">
                    Email Address <span className="text-slate-400 font-normal">(Optional)</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. office@company.com.np"
                    className="w-full border border-slate-200 focus:border-amber-600 focus:bg-white bg-slate-50 transition-colors px-4 min-h-[44px] leading-tight placeholder-slate-400 text-sm text-slate-900 rounded-lg outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-industry" className="text-xs font-semibold text-slate-700 block">
                    Industry Sector
                  </label>
                  <select
                    id="contact-industry"
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    className="w-full border border-slate-200 focus:border-amber-600 bg-slate-50 focus:bg-white transition-colors px-4 min-h-[44px] leading-tight text-sm text-slate-900 rounded-lg outline-none"
                  >
                    <option value="">-- Select Industry Sector --</option>
                    <option value="Bakery & Confectionery">Bakery &amp; Confectionery</option>
                    <option value="Beverages">Beverages &amp; Juices</option>
                    <option value="Dairy & Ice Cream">Dairy &amp; Ice Cream</option>
                    <option value="Snacks, Noodles & Namkeen">Snacks, Noodles &amp; Namkeen</option>
                    <option value="Rice, Flour & Dal Mill">Rice, Flour &amp; Dal Mill</option>
                    <option value="Turnkey Food Factory">New Turnkey Food Factory</option>
                    <option value="Other">Other Category</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-machine" className="text-xs font-semibold text-slate-700 block">
                    Inquiry Type
                  </label>
                  <select
                    id="contact-machine"
                    name="machineInquiry"
                    value={formData.machineInquiry}
                    onChange={handleChange}
                    className="w-full border border-slate-200 focus:border-amber-600 bg-slate-50 focus:bg-white transition-colors px-4 min-h-[44px] leading-tight text-sm text-slate-900 rounded-lg outline-none"
                  >
                    <option value="">-- Select Solution Category --</option>
                    <option value="Custom Flavour Samples">Custom Flavour Samples (R&amp;D)</option>
                    <option value="Turnkey Food Factory Setup">Turnkey Food Factory Setup &amp; DPR</option>
                    <option value="Food Processing Line Automation">Food Processing Line &amp; Automation</option>
                    <option value="Grain Processing Plant (Rice/Flour/Dal Mill)">Grain Processing Plant (Rice/Flour/Dal Mill)</option>
                    <option value="Optical Color Sorter & Silos">Optical Color Sorter &amp; Grain Silos</option>
                    <option value="Wholesale Food Flavours (Liquid/Powder)">Wholesale Food Flavours (Liquid/Powder)</option>
                    <option value="Snack & Noodle Seasonings">Snack &amp; Noodle Seasonings</option>
                    <option value="Packaging & Conveyor Lines">Packaging &amp; Conveyor Lines</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-description" className="text-xs font-semibold text-slate-700 block">
                  Factory Capacity (TPH / Batch Size) or Flavour Brief
                </label>
                <textarea
                  id="contact-description"
                  name="description"
                  rows={4}
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="e.g. Planning a 5 TPH automated rice mill in Biratnagar, OR requesting custom sample kit for bake-stable butter & mango beverage flavour..."
                  className="w-full border border-slate-200 focus:border-amber-600 focus:bg-white bg-slate-50 transition-colors p-4 leading-relaxed placeholder-slate-400 text-sm text-slate-900 rounded-lg outline-none resize-none"
                />
              </div>

              <button
                id="contact-submit"
                type="submit"
                disabled={isSubmitting}
                className="w-full min-h-[48px] bg-slate-900 text-white hover:bg-amber-600 transition-colors py-3.5 font-bold text-sm tracking-wide rounded-lg disabled:opacity-50 mt-4 cursor-pointer flex items-center justify-center gap-2 shadow-sm"
              >
                {isSubmitting ? (
                  <>
                    <Loader className="h-4 w-4 animate-spin text-white" />
                    <span>Routing Lead Enquiry...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Submit Enquiry</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Full-Width Map Integration */}
        <div className="mt-14 border border-slate-200 bg-white p-2 rounded-2xl shadow-xs">
          <div className="border border-slate-100 rounded-xl h-[400px] w-full relative overflow-hidden bg-slate-50">
            <iframe
              src={
                googleMapsEmbedUrl ||
                'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57142.87809941695!2d87.2435425!3d26.4524746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ef744704331cc5%3A0x6d9a85e45c54b3fc!2sBiratnagar%2056613%2C%20Nepal!5e0!3m2!1sen!2snp!4v1718049183424!5m2!1sen!2snp'
              }
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full"
              title="Techsol International Biratnagar Headquarters Map"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
