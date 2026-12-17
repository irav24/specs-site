import React from 'react';
import sponsorshipOpportunityImg from '../../assets/ss2.jpeg';
import callForSponsorsImg from '../../assets/ss1.jpeg';

export default function CallForSponsor() {
  return (
    <div className="bg-slate-50 min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-14">
          <h1 className="font-serif text-4xl md:text-5xl font-extrabold text-[#0057b2] mb-5 tracking-tight">
            Sponsorship &amp; Exhibition
          </h1>
          <div className="w-24 h-1.5 bg-[#7ed957] mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 text-lg font-medium max-w-2xl mx-auto leading-relaxed">
            Partner with IEEE SPeCS 2027 to showcase your brand to a global audience of researchers, engineers, and industry leaders.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* 1. Sponsorship Opportunity (Portrait) */}
          <div className="lg:col-span-5 bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
              <h2 className="font-serif text-2xl font-bold text-[#0057b2] text-center">
                Sponsorship Opportunity
              </h2>
            </div>
            <div className="p-4 sm:p-5">
              <img
                src={sponsorshipOpportunityImg}
                alt="IEEE SPeCS 2027 Sponsorship Opportunity"
                className="w-full h-auto rounded-lg"
                loading="lazy"
              />
            </div>
          </div>

          {/* 2. Call for Sponsors (Landscape) */}
          <div className="lg:col-span-7 bg-white rounded-2xl shadow-md border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
              <h2 className="font-serif text-2xl font-bold text-[#0057b2] text-center">
                Call for Sponsors
              </h2>
            </div>
            <div className="p-4 sm:p-5">
              <img
                src={callForSponsorsImg}
                alt="IEEE SPeCS 2027 Call for Sponsors"
                className="w-full h-auto rounded-lg"
                loading="lazy"
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
