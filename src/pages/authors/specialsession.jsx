import React from 'react';
import {
  FileText,
  Download,
  CalendarDays,
  Mail,
  ShieldAlert,
  Award,
  CheckCircle2,
  ClipboardList,
  AlertTriangle,
  Send
} from 'lucide-react';

// Update this filename to match your exact PDF name inside src/assets/
import specialSessionFlyerPdf from '../../assets/specialsess.pdf';
import proposalTemplate from '../../assets/template.docx';

export default function SpecialSession() {
  const proposalContent = [
    "Title of the Special Session with acronym.",
    "Brief description of the area of concern (~100 words), with special emphasis on why this is an interesting and significant topic.",
    "The name and contact information of 2 or more Special Session organizers who are willing to promote and organize a sufficient amount of quality submissions to the special session. Please also indicate the background of the organizers.",
    "A list of potential authors and their affiliations.",
    "A list of potential reviewers and their affiliations (20 minimum)."
  ];

  const restrictions = [
    "An individual cannot be (co-)author of more than two papers submitted to the same Special Session.",
    "Papers from organizers cannot exceed 40% of the contents of the Special Session."
  ];

  const importantDates = [
    { label: "Special Session Proposals Due", date: "30th December 2026" },
    { label: "Acceptance Notification", date: "10th January 2027" },
    { label: "Full Paper Submission Deadline", date: "15th January 2027" },
    { label: "Conference Dates", date: "May 24 – 26, 2027" }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Unified Page Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl font-extrabold text-[#0057b2] mb-5 tracking-tight">
            Call for Special Sessions
          </h1>
          <div className="w-24 h-1.5 bg-[#7ed957] mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 text-lg font-medium max-w-3xl mx-auto leading-relaxed mb-8">
            IEEE SPeCS 2027 invites proposals for Special Sessions focusing on emerging and high-impact topics in Signal Processing, Power Systems, and Computing Systems.
          </p>

          {/* Top Download Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={specialSessionFlyerPdf}
              download="SPeCS_2027_Call_for_Special_Sessions.pdf"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#0057b2] text-white text-sm font-bold uppercase tracking-wider rounded-lg hover:bg-[#004185] transition-colors shadow-md"
            >
              <Download className="w-4 h-4 text-[#7ed957]" />
              Call for Special Sessions (PDF)
            </a>
           <a
  href={proposalTemplate}
  download="SPeCS_2027_Special_Session_Proposal_Template.docx"
  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white text-[#0057b2] border-2 border-[#0057b2] text-sm font-bold uppercase tracking-wider rounded-lg hover:bg-[#0057b2]/5 transition-colors shadow-sm"
>
  <FileText className="w-4 h-4" />
  Special Sessions Proposal Template
</a>

          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Policies & Proposal Content */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Review Process */}
            <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm border-l-4 border-l-[#0057b2]">
              <h2 className="font-serif text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <ClipboardList className="w-6 h-6 text-[#0057b2]" />
                Review Process
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                Papers submitted to Special Sessions will undergo the same review process as regular papers. The Special Session organizers of the respective special session are responsible for organizing the review process, assuring at least three reviews per paper. This includes selection of reviewers from their peers.
              </p>
            </section>

            {/* Free Conference Registration */}
            <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm border-l-4 border-l-[#7ed957]">
              <h2 className="font-serif text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <Award className="w-6 h-6 text-[#0057b2]" />
                Free Conference Registration
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                At least one organizer of the successful Special Sessions is expected to register for and attend the conference, as well as chair the corresponding sessions. One complimentary full registration will be provided to successful Special Sessions with at least 6 papers not authored by any of the organizers.
              </p>
            </section>

            {/* Conflict of Interest */}
            <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h2 className="font-serif text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <ShieldAlert className="w-6 h-6 text-[#0057b2]" />
                Conflict of Interest
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                A conflict of interest arises where the judgement of paper quality can be influenced by the organizers being authors or knowing some of the authors. To ensure independent reviews, this conflict must be marked as such in the submission system and the Special Session Co-Chairs notified so that they can arrange the review process.
              </p>
            </section>

            {/* Restrictions */}
            <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm border-t-4 border-t-[#0057b2]">
              <h2 className="font-serif text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-[#0057b2]" />
                Restrictions
              </h2>
              <p className="text-slate-600 mb-4 text-base">
                During the review process, Special Session Organizers must take into account that:
              </p>
              <ul className="space-y-3 text-slate-700 font-medium list-disc list-outside ml-5 marker:text-[#0057b2] mb-5">
                {restrictions.map((item, idx) => (
                  <li key={idx} className="leading-relaxed text-sm md:text-base">
                    {item}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-slate-500 italic bg-slate-50 p-4 rounded-lg border border-slate-200">
                In some extenuating circumstances, Technical Program Chairs and Conference General Chairs might take full control of appointing the Session Chairs, should the Special Session organizers be unable to participate in the conference.
              </p>
            </section>

            {/* Proposal Content */}
            <section className="bg-white p-8 rounded-2xl border border-slate-200 shadow-sm border-t-4 border-t-[#7ed957]">
              <h2 className="font-serif text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <FileText className="w-6 h-6 text-[#0057b2]" />
                Proposal Content
              </h2>
              <p className="text-slate-600 mb-5 text-base">
                The Special Session proposal content should include the following information (as mentioned in the MS Word template):
              </p>
              <ul className="space-y-3.5 text-slate-700 font-medium">
                {proposalContent.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#7ed957] shrink-0 mt-0.5" />
                    <span className="leading-relaxed text-sm md:text-base">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

          </div>

          {/* Right Column: Important Dates, Submission & Quick Links */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Important Dates */}
            <div className="bg-slate-900 text-white p-7 rounded-2xl shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#0057b2] blur-3xl rounded-full opacity-50"></div>
              <h3 className="font-serif text-xl font-bold mb-6 relative z-10 flex items-center gap-3">
                <CalendarDays className="w-5 h-5 text-[#7ed957]" />
                Important Dates
              </h3>
              <div className="space-y-4 relative z-10">
                {importantDates.map((item, idx) => (
                  <div key={idx} className="border-b border-white/15 pb-3 last:border-0 last:pb-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      {item.label}
                    </p>
                    <p className="text-base font-bold text-[#7ed957] mt-1">
                      {item.date}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Special Sessions Proposal Submission */}
            <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm border-t-4 border-t-[#0057b2]">
              <h3 className="font-serif text-xl font-bold text-slate-900 mb-3 flex items-center gap-2.5">
                <Mail className="w-5 h-5 text-[#0057b2]" />
                Proposal Submission
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Please send your proposal in PDF format to the e-mail address:
              </p>
              <a
                href="mailto:specs@nits.ac.in?subject=IEEE%20SPeCS%202027%20Special%20Session%20Proposal"
                className="block text-center font-mono text-sm font-bold text-[#0057b2] bg-slate-100 py-2.5 px-3 rounded-lg border border-slate-200 hover:border-[#0057b2] transition-colors mb-5"
              >
                specs@nits.ac.in
              </a>
              <a
                href="mailto:specs@nits.ac.in?subject=IEEE%20SPeCS%202027%20Special%20Session%20Proposal"
                className="w-full flex items-center justify-center gap-2 bg-[#0057b2] text-white px-6 py-3.5 rounded-lg font-bold text-sm uppercase tracking-wider hover:bg-[#004185] transition-colors shadow-md"
              >
                Submit Proposal
                <Send className="w-4 h-4 text-[#7ed957]" />
              </a>
            </div>

            {/* Quick Links */}
            <div className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="font-serif text-lg font-bold text-[#0057b2] mb-4 border-b border-slate-100 pb-3">
                Quick Links
              </h3>
              <div className="flex flex-col space-y-3">
                <a
                  href={specialSessionFlyerPdf}
                  download="SPeCS_2027_Call_for_Special_Sessions.pdf"
                  className="flex items-center gap-2.5 text-sm font-semibold text-slate-700 hover:text-[#0057b2] transition-colors"
                >
                  <Download className="w-4 h-4 text-[#7ed957] shrink-0" />
                  Download Call for Special Sessions
                </a>
                <a
  href={proposalTemplate}
  download="SPeCS_2027_Special_Session_Proposal_Template.docx"
  className="flex items-center gap-2.5 text-sm font-semibold text-slate-700 hover:text-[#0057b2] transition-colors"
>
  <FileText className="w-4 h-4 text-[#7ed957] shrink-0" />
  Download Proposal Template
</a>

              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
