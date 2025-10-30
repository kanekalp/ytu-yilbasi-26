// components/ui/Footer.js
'use client'

import { motion } from "framer-motion";
import Link from 'next/link';
import { useState } from 'react';
import { FaInstagram, FaGithub } from "react-icons/fa";

import WavySeparator from "./WavySeparator"; 

import Logo from "@/assets/logo.svg"; 
import jollynewyearytuLogo from "@/assets/jollynewyearytulogo.png"; 

export default function Footer({ variant = "web" }) {
  const year = new Date().getFullYear();
  const [isHovered, setIsHovered] = useState(false);

  const socialLinks = [
    { name: "Instagram", href: "https://www.instagram.com/ytujollynewyearytu/", icon: <FaInstagram size={22} /> },
    { name: "GitHub", href: "https://github.com/jollynewyearytu-kulubu", icon: <FaGithub size={22} /> },
  ];

  const policyLinks = [
    { name: "Ana Sayfa", href: "/" },
    { name: "Hakkımızda", href: "https://www.yildizjollynewyearytu.com" },
    { name: "Kullanım Şartları", href: "https://jollynewyearytu.com/kvkk-metni" },
    { name: "Gizlilik Politikası", href: "https://jollynewyearytu.com/kvkk-metni" },
  ];

  return (
    <div className={`relative z-30 w-full ${variant === 'web' ? 'pt-24 lg:pt-32' : ''}`}>
      <motion.footer 
        initial="hidden" 
        whileInView="visible" 
        viewport={{ once: true, amount: 0.1 }} 
        variants={{ 
          visible: { opacity: 1, transition: { duration: 0.5 } }, 
          hidden: { opacity: 0 } 
        }}
        className="overflow-x-hidden"
      >
        <WavySeparator color="#1E3A3A" className="h-24 w-full" />
        
        <div className="bg-[#1E3A3A] text-[var(--color-cream)]/70 py-12 -mt-px">
          <div className="max-w-7xl mx-auto px-6 lg:px-8">
            
            <div className="flex flex-col md:flex-row justify-between items-center gap-10 md:gap-6">

              <div className="md:w-1/3 flex justify-center md:justify-start">
                 <Logo className="w-40 h-auto" alt="Yıldız'da Yılbaşı Başkadır" />
              </div>

              <div className="md:w-1/3 flex flex-col items-center gap-6 text-center">
                <div className="flex justify-center flex-wrap gap-x-8 gap-y-4 items-center">
                  {socialLinks.map((link) => (
                    <a 
                      key={link.name}
                      href={link.href} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-white/60 hover:text-white transition-colors"
                      aria-label={link.name}
                    >
                      {link.icon}
                    </a>
                  ))}
                  <a 
                      href="https://www.yildizjollynewyearytu.com" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="transition-colors"
                      aria-label=" Anasayfa"
                    >
                      <img 
                      src={jollynewyearytuLogo.src} 
                      alt=" Logo" 
                      className="w-6 h-6 opacity-60 hover:opacity-100 transition-opacity select-none"
                      draggable="false"
                    />
                  </a>
                </div>
              </div>

              <div className="md:w-1/3 flex justify-center md:justify-end">
                <motion.div 
                  className="flex items-center gap-3 cursor-default"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <motion.div 
                    className="relative w-16 h-16"
                    animate={{ 
                      rotate: isHovered ? [0, -10, 10, -10, 0] : 0,
                    }}
                    transition={{ 
                      duration: 0.6,
                      ease: "easeInOut"
                    }}
                  >
                    <motion.img 
                      src="/assets/happynewyearytulogo-beyaz.svg"
                      className="w-full h-full object-contain absolute inset-0"
                      draggable="false"
                      animate={{ 
                        opacity: isHovered ? 0 : 1,
                      }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                    />
                    <motion.img 
                      src="/assets/happynewyearytulogo-renkli.svg"
                      className="w-full h-full object-contain absolute inset-0"
                      draggable="false"
                      initial={{ opacity: 0, scale: 0.8, rotate: -180 }}
                      animate={{ 
                        opacity: isHovered ? 1 : 0,
                        scale: isHovered ? 1 : 0.8,
                        rotate: isHovered ? 0 : -180,
                      }}
                      transition={{ 
                        duration: 0.6, 
                        ease: [0.34, 1.56, 0.64, 1],
                      }}
                    />
                  </motion.div>
                  <motion.div 
                    className="text-left"
                    animate={{
                      x: isHovered ? 5 : 0,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <motion.span 
                      className="font-bold text-lg text-white block font-sans"
                      animate={{
                        background: isHovered 
                          ? "linear-gradient(90deg, #60A5FA, #A78BFA, #F472B6)" 
                          : "transparent",
                        backgroundClip: isHovered ? "text" : "border-box",
                        WebkitBackgroundClip: isHovered ? "text" : "border-box",
                        WebkitTextFillColor: isHovered ? "transparent" : "#ffffff",
                      }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                      style={{
                        backgroundSize: "200% 200%",
                      }}
                    >
                       | 
                    </motion.span>
                  </motion.div>
                </motion.div>
              </div>
            </div>

            <hr className="w-full border-t border-white/10 my-8" />

            <div className="text-center">
                <div className="flex justify-center flex-wrap gap-x-4 sm:gap-x-6 gap-y-2 text-sm font-sans mb-4">
                  {policyLinks.map((link) => (
                    <Link key={link.name} href={link.href} legacyBehavior>
                      <a className="hover:text-white transition-colors text-white/70">{link.name}</a>
                    </Link>
                  ))}
                </div>
                
                <p className="text-sm font-sans text-[var(--color-cream)]/50 mt-2">
                  &copy; {year} Yıldız'da Yılbaşı Başkadır. Tüm hakları saklıdır.
                </p>
                <p className="text-xs text-[var(--color-cream)]/30 mt-1">
                  bogos binted
                </p>
            </div>

          </div>
        </div>
      </motion.footer>
    </div>
  );
}