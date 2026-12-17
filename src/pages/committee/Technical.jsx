import React from 'react';
import { User } from 'lucide-react';

export default function Technical() {
  
  const tpcMembers = [
    { name: "Akshaya Kumar Pati", affiliation: "KIIT University, Bhubaneswar", image: "/akshaya.jpeg" },
    { name: "Amitava Halder", affiliation: "SurTech, JIS Group", image: "/Amitava Halder.jfif.jpeg" },
    { name: "Amitkumar V. Jha", affiliation: "KIIT University, Bhubaneswar", image: "/amitkumar.webp" },
    { name: "Anagha Bhattacharya", affiliation: "NIT Mizoram", image: "/anagha.jpeg" },
    { name: "Anirban Dasgupta", affiliation: "IIT Guwahati", image: "/anirband.jpeg" },
    { name: "Anirudh Nath", affiliation: "IIEST Shibpur", image: "/anirudh.jpeg" },
    { name: "Aritra Ghosh", affiliation: "B P Podder IMT, Kolkata", image: "/aritra.jpg" },
    { name: "Arnab Nandi", affiliation: "NIT Silchar", image: "/arnab.jpeg" },
    { name: "Asim Naskar", affiliation: "NIT Rourkela", image: "/asim.jpeg" },
    { name: "Badal Soni", affiliation: "NIT Silchar", image: "/badal.jpg" },
    { name: "Banani Basu", affiliation: "NIT Silchar", image: "/banani.jpeg" },
    { name: "Biman Kumar Saha Roy", affiliation: "NIT Durgapur", image: "/biman.jpg" },
    { name: "Binoy Kumar Karmakar", affiliation: "Calcutta University", image: "/binoy.jpeg" },
    { name: "Chandan Kumar", affiliation: "SITCE, Maharashtra", image: "/ChandanPic.jpg(1).jpeg" },
    { name: "Debbrota Paul Chowdhury", affiliation: "NIT Silchar", image: "/debbrota.jpg.jpeg" },
    { name: "Korra Balu", affiliation: "NIT Calicut", image: "/korra.png" },
    { name: "Lidia Ghosh", affiliation: "RCC Institute of Information Technology, Kolkata", image: "/lidia.jpg" },
    { name: "Manika Saha", affiliation: "NIT Durgapur", image: "/manika.jpg.jpeg" },
    { name: "Mayank Kumar", affiliation: "DTU, Delhi", image: "/mayank.jpg.jpeg" },
    { name: "Munmun Khanra", affiliation: "NIT Silchar", image: "/munmun.jpeg" },
    { name: "Nasirul Haque", affiliation: "NIT Calicut", image: "/nasirul.png" },
    { name: "Nirban Chakraborty", affiliation: "IEM Kolkata", image: "/nirban.jpeg" },
    { name: "Parveen Malik", affiliation: "NIT Kurukshetra", image: "/parveen.jpeg" },
    { name: "R. Murugan", affiliation: "NIT Puducherry", image: "/R murugan.jfif.jpeg" },
    { name: "Ram Krishan", affiliation: "NIT Warangal", image: "/ram.jpeg" },
    { name: "Saibal Ghosh", affiliation: "ISI Kolkata", image: "/saibal ghosh.jfif.jpeg" },
    { name: "Sanjib Ganguly", affiliation: "IIT Guwahati", image: "/sanjib.JPG" },
    { name: "Saptarshi Chatterjee", affiliation: "NIT Rourkela", image: "/saptarshi.jpeg" },
    { name: "Sayanjit Singha Roy", affiliation: "IIT Kanpur", image: "/sayanjit sinha roy.jfif.jpeg" },
    { name: "Sayanti Chaudhuri", affiliation: "Adamas University, Kolkata", image: "/sayanti choudhary.jfif.jpeg" },
    { name: "Soumya Chatterjee", affiliation: "NIT Durgapur", image: "/soumya chatterjee.jpg.jpeg" },
    { name: "Sourav Das", affiliation: "IEM Kolkata", image: "/sourab das.jpg.jpeg" },
    { name: "Sriparna Saha", affiliation: "MAKAUT, West Bengal", image: "/sriparna.jpg" },
    { name: "Subhash Mondal", affiliation: "Dayananda Sagar University, Bengaluru", image: "/subhash.jpeg" },
    { name: "Subhasish Das", affiliation: "B P Podder IMT, Kolkata", image: "/subhashish.jpeg" },
    { name: "Sudipta Chakraborty", affiliation: "NIT Silchar", image: "/sudipta.jfif.jpeg" },
    { name: "Sumit K Chattopadhyay", affiliation: "IIT Delhi", image: "/sumit_k.jpg.jpeg" },
    { name: "Supratim Gupta", affiliation: "NIT Rourkela", image: "/supratim.jpg.jpeg" },
    { name: "Suraj Gupta", affiliation: "NIT Meghalaya", image: "/suraj.jpg" },
    { name: "Tanmay Pal", affiliation: "IIEST Shibpur", image: "/tanmayp.jpeg" },
    { name: "Tripti Goel", affiliation: "NIT Silchar", image: "/Tripti_Goel.jpg.jpeg" },
    { name: "Vipin Chandra Pal", affiliation: "NIT Silchar", image: "/vipin.jpg" }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Unified Page Header */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl font-extrabold text-[#0057b2] mb-5 tracking-tight">
            Technical Program Committee
          </h1>
          <div className="w-24 h-1.5 bg-[#7ed957] mx-auto rounded-full mb-6"></div>
        </div>

        {/* Dynamic List Rendering */}
        {tpcMembers.length > 0 ? (
          /* FLEXBOX LAYOUT for centered wrapping (Pyramid style) */
          <div className="flex flex-wrap justify-center gap-8">
            {tpcMembers.map((member, idx) => (
              <div 
                key={idx} 
                className="bg-white border-t-4 border-[#0057b2] hover:border-[#7ed957] p-6 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 group flex flex-col items-center text-center w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] max-w-[360px]"
              >
                
                {/* Profile Image Container */}
                <div className="w-24 h-24 mb-5 rounded-full overflow-hidden border-4 border-slate-50 shadow-sm group-hover:border-[#7ed957]/20 transition-colors bg-slate-100 flex items-center justify-center shrink-0">
                  {member.image ? (
                    <img 
                      src={member.image} 
                      alt={member.name} 
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback if the image link is broken
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  
                  {/* Fallback Icon if no image is provided or if image fails to load */}
                  <div className={`w-full h-full flex items-center justify-center text-[#0057b2]/40 ${member.image ? 'hidden' : 'flex'}`}>
                    <User className="w-10 h-10" />
                  </div>
                </div>

                {/* Member Details */}
                <div className="text-center mt-auto px-2">
                  <h3 className="font-serif font-bold text-lg text-slate-900 group-hover:text-[#0057b2] transition-colors leading-snug mb-2">
                    {member.name}
                  </h3>
                  <p className="text-sm text-slate-600 font-medium leading-relaxed">
                    {member.affiliation}
                  </p>
                </div>
                
              </div>
            ))}
          </div>
        ) : (
          /* "To be updated" Placeholder */
          <div className="w-full flex justify-center mt-12">
            <span className="px-6 py-2 bg-slate-200 text-slate-600 font-medium rounded-full text-sm uppercase tracking-widest border border-slate-300 shadow-sm">
              To be updated
            </span>
          </div>
        )}

      </div>
    </div>
  );
}
