// components/Footer.js
import { motion } from "framer-motion";
import WavySeparator from "@/components/WavySeparator";

export default function Footer({ variant = "web" }) {return (
    <div className={`relative z-10 w-full ${variant === 'web' ? 'bg-[var(--color-cream)] pt-24 lg:pt-32' : 'pt-16'}`}>
        <motion.footer 
          initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} 
          variants={{ visible: { opacity: 1, transition: { duration: 0.5 } }, hidden: { opacity: 0 } }}
        >
          <WavySeparator color="#1E3A3A" className="h-24 w-full" />
          <div className="bg-[var(--color-dark-teal)] text-[var(--color-cream)]/70 py-12 -mt-px">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm font-sans">
                <p>&copy; {new Date().getFullYear()} . Tüm hakları saklıdır.</p>
                <div className="mt-4 flex justify-center flex-wrap space-x-4">
                    <a href="#" className="hover:text-white transition-colors">Ana Sayfa</a>
                    <span className="text-white/30 hidden sm:inline">|</span>
                    <a href="https://www.yildizjollynewyearytu.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Hakkımızda</a>
                    <span className="text-white/30 hidden sm:inline">|</span>
                    <a href="https://jollynewyearytu.com/kvkk-metni" className="hover:text-white transition-colors">Kullanım Şartları</a>
                    <span className="text-white/30 hidden sm:inline">|</span>
                    <a href="https://jollynewyearytu.com/kvkk-metni" className="hover:text-white transition-colors">Gizlilik Politikası</a>
                </div>
                <p className="mt-4 text-xs text-[var(--color-cream)]/50">bogos binted</p>
            </div>
          </div>
        </motion.footer>
      </div>
);};