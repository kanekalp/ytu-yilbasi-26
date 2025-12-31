// components/ui/Footer.js
'use client'

import { motion } from "framer-motion";
import Link from 'next/link';
import { FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";

import WavySeparator from "./WavySeparator"; 

import Logo from "@/assets/logo.svg"; 
import KanekaLogo from "./KanekaLogo";

export default function Footer({ variant = "web" }) {
  const year = new Date().getFullYear();

  const socialLinks = [
    { name: "Instagram", href: "https://www.instagram.com/kaannecipk/", icon: <FaInstagram size={22} /> },
    { name: "GitHub", href: "https://github.com/kanekalp", icon: <FaGithub size={22} /> },
    { name: "Linkedin", href: "https://www.linkedin.com/in/kaannecipk/", icon: <FaLinkedin size={22} /> },
    
  ];

  const policyLinks = [
    { name: "Ana Sayfa", href: "/" },
    { name: "Hakkımızda", href: "/" },
    { name: "Kullanım Şartları", href: "/" },
    { name: "Gizlilik Politikası", href: "/" },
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
                </div>
              </div>

              <div className="md:w-1/3 flex justify-center md:justify-end">
                <KanekaLogo/>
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