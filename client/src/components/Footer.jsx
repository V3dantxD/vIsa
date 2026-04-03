// import { Link } from 'react-router-dom';
// import { Globe2, Mail, Phone, MapPin, Linkedin, Twitter, Instagram } from 'lucide-react';

// export default function Footer() {
//   return (
//     <footer className="bg-[#060d16] border-t border-[#d4a017]/10 pt-16 pb-8">
//       <div className="max-w-7xl mx-auto px-6">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
//           {/* Brand */}
//           <div className="md:col-span-2">
//             <div className="flex items-center gap-2 mb-4">
//               <Globe2 className="text-[#d4a017] w-6 h-6" />
//               <span className="font-display font-bold text-xl">
//                 Viza<span className="text-gold-gradient">Elite</span>
//               </span>
//             </div>
//             <p className="text-[#e8e4dc]/50 text-sm leading-relaxed max-w-xs font-body">
//               A premium immigration consultancy delivering expertly crafted visa solutions for
//               individuals and businesses across 60+ countries.
//             </p>
//             <div className="flex gap-4 mt-6">
//               {[Linkedin, Twitter, Instagram].map((Icon, i) => (

//                   key={i}
//                   href="#"
//                   className="w-9 h-9 border border-[#d4a017]/20 flex items-center justify-center text-[#e8e4dc]/40 hover:border-[#d4a017] hover:text-[#d4a017] transition-all duration-300"
//                 >
//                   <Icon className="w-4 h-4" />
//                 </a>
//               ))}
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h4 className="text-xs uppercase tracking-widest text-[#d4a017] mb-5 font-body font-medium">
//               Navigation
//             </h4>
//             <ul className="space-y-3">
//               {['Home', 'About', 'Services', 'Case Studies', 'Contact'].map((item) => (
//                 <li key={item}>
//                   <Link
//                     to={`/${item === 'Home' ? '' : item.toLowerCase().replace(' ', '-')}`}
//                     className="text-sm text-[#e8e4dc]/50 hover:text-[#d4a017] transition-colors font-body"
//                   >
//                     {item}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Contact */}
//           <div>
//             <h4 className="text-xs uppercase tracking-widest text-[#d4a017] mb-5 font-body font-medium">
//               Contact
//             </h4>
//             <ul className="space-y-3">
//               <li className="flex items-start gap-3 text-sm text-[#e8e4dc]/50 font-body">
//                 <MapPin className="w-4 h-4 text-[#d4a017] mt-0.5 flex-shrink-0" />
//                 <span>Level 12, Empire Tower<br />Business Bay, Dubai, UAE</span>
//               </li>
//               <li className="flex items-center gap-3 text-sm text-[#e8e4dc]/50 font-body">
//                 <Phone className="w-4 h-4 text-[#d4a017]" />
//                 +971 4 000 0000
//               </li>
//               <li className="flex items-center gap-3 text-sm text-[#e8e4dc]/50 font-body">
//                 <Mail className="w-4 h-4 text-[#d4a017]" />
//                 hello@vizaelite.com
//               </li>
//             </ul>
//           </div>
//         </div>

//         <div className="border-t border-[#d4a017]/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
//           <p className="text-xs text-[#e8e4dc]/30 font-body">
//             © {new Date().getFullYear()} VizaElite Consultancy. All rights reserved.
//           </p>
//           <p className="text-xs text-[#e8e4dc]/20 font-body">
//             Privacy Policy · Terms of Service · Cookie Policy
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }

import React from "react";

const Footer = () => {
  return <div>Footer</div>;
};

export default Footer;
