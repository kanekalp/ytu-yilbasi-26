'use client'

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Snowfall from 'react-snowfall';
import { useSearchParams } from 'next/navigation';
import useSnowflakeImages from '@/hooks/useSnowflakeImages';
import usePhaseManager, { PHASES } from '@/hooks/usePhaseManager';
import allQuestions from '@/data/questions.json';
import Link from 'next/link';

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2
        }
    }
};

const slideInUp = {
    hidden: { y: 30, opacity: 0 },
    visible: { 
        y: 0, 
        opacity: 1,
        transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }
    }
};

export default function QuestionFormContent() {
  const snowflakeImages = useSnowflakeImages();
  const searchParams = useSearchParams();
  const { currentPhase } = usePhaseManager();
  const successMessageRef = useRef(null);

  const [selectedQuestions, setSelectedQuestions] = useState([null, null, null]);
  const [answers, setAnswers] = useState(['', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [hasAlreadySubmitted, setHasAlreadySubmitted] = useState(false);
  const [checkingSubmission, setCheckingSubmission] = useState(true);
  const [snowCount, setSnowCount] = useState(100);

  const handleRandomize = () => {
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    const randomThree = shuffled.slice(0, 3);
    setSelectedQuestions(randomThree);
    setAnswers(['', '', '']);
  };

  const scrollToSuccess = () => {
    setTimeout(() => {
        if (successMessageRef.current) {
        successMessageRef.current.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
        }
    }, 0);
    };

  useEffect(() => {
    const checkSubmissionStatus = async () => {
        setCheckingSubmission(true);

        const testSubmittedParam = searchParams.get('test_submitted');

        if (testSubmittedParam === 'true') {
            setHasAlreadySubmitted(true);
            setCheckingSubmission(false);
            return;
        }
         if (testSubmittedParam === 'false') {
            setHasAlreadySubmitted(false);
            setCheckingSubmission(false);
            handleRandomize();
            return; 
        }

        console.log("test...");

        await new Promise(resolve => setTimeout(resolve, 500));
        const submittedStatus = false;
        setHasAlreadySubmitted(submittedStatus); 

        if (!submittedStatus) { 
            handleRandomize(); 
        }
        setCheckingSubmission(false);
    };

    checkSubmissionStatus();

    const calculateSnowCount = () => {
      const width = window.innerWidth;
      if (width < 640) return 30;
      if (width < 1024) return 60;
      return 100;
    };
    setSnowCount(calculateSnowCount());
    const handleResize = () => setSnowCount(calculateSnowCount());
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [searchParams]);

  const handleSelectChange = (index, event) => {
    const questionId = event.target.value;
    const newQuestion = allQuestions.find(q => q.id === questionId);

    if (selectedQuestions.some((q, i) => i !== index && q?.id === questionId)) {
        return;
    }

    const newSelected = [...selectedQuestions];
    newSelected[index] = newQuestion;
    setSelectedQuestions(newSelected);

    const newAnswers = [...answers];
    newAnswers[index] = '';
    setAnswers(newAnswers);
  };
  
  const handleChangeQuestion = (index) => {
    const newSelected = [...selectedQuestions];
    newSelected[index] = null;
    setSelectedQuestions(newSelected);

    const newAnswers = [...answers];
    newAnswers[index] = '';
    setAnswers(newAnswers);
  };

  const handleInputChange = (index, event) => {
    const newAnswers = [...answers];
    newAnswers[index] = event.target.value;
    setAnswers(newAnswers);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const submissionData = selectedQuestions.map((q, index) => ({
        questionId: q.id,
        questionText: q.text,
        answer: answers[index]
    }));

    console.log("zıt erenköy:", submissionData);

    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsLoading(false);
    setSubmitted(true);
  };

  const allSelectedAndAnswered = selectedQuestions.every(q => q !== null) && answers.every(a => a.trim() !== '');
  const allQuestionsSelected = selectedQuestions.every(q => q !== null);
  
  const getAvailableQuestions = (currentIndex) => {
      const selectedIds = selectedQuestions
          .map((q, i) => (i !== currentIndex && q ? q.id : null))
          .filter(id => id !== null);
      return allQuestions.filter(q => !selectedIds.includes(q.id));
  };

  if (currentPhase !== PHASES.REGISTRATION) {
      return (
          <>
              <Snowfall
                  images={snowflakeImages}
                  snowflakeCount={snowCount}
                  radius={[3, 10]}
                  opacity={[0.4, 0.7]}
                  style={{
                      position: 'fixed',
                      width: '100vw',
                      height: '100vh',
                      top: 0,
                      left: 0,
                      zIndex: 0
                  }}
              />
              <div className="flex-grow flex items-center justify-center relative z-20">
                  <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 sm:p-12 max-w-lg mx-4 border border-white/20"
                  >
                      <h2 className="text-3xl sm:text-4xl font-lobster text-[var(--color-brand-red)] mb-4">
                          Kayıt Süresi Sona Erdi
                      </h2>
                      <p className="text-base sm:text-lg text-[var(--color-dark-blue)]/80 mb-8 leading-relaxed">
                          Kayıt aşaması tamamlandı. Eşleştirmeler yapılıyor, lütfen bekleyin.
                      </p>
                      <Link href="/">
                          <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="bg-[var(--color-dark-teal)] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[var(--color-dark-teal)]/90 transition-all shadow-lg"
                          >
                              ← Anasayfaya Dön
                          </motion.button>
                      </Link>
                  </motion.div>
              </div>
          </>
      );
  }

  if (checkingSubmission) {
      return (
          <>
              <Snowfall
                  images={snowflakeImages}
                  snowflakeCount={snowCount}
                  radius={[3, 10]}
                  opacity={[0.4, 0.7]}
                  style={{
                      position: 'fixed',
                      width: '100vw',
                      height: '100vh',
                      top: 0,
                      left: 0,
                      zIndex: 0
                  }}
              />
              <div className="flex-grow flex items-center justify-center relative z-20">
                  <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center"
                  >
                      <div className="w-12 h-12 border-4 border-[var(--color-brand-red)] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                      <p className="text-lg font-sans text-[var(--color-dark-blue)]">Durum kontrol ediliyor...</p>
                  </motion.div>
              </div>
          </>
      );
  }

  return (
       <>
         <Snowfall
            images={snowflakeImages}
            snowflakeCount={snowCount}
            radius={[5, 20]}
            opacity={[0.6, 0.8]}
            style={{
                position: 'fixed',
                width: '100vw',
                height: '100vh',
                top: 0,
                left: 0,
                zIndex: 1
            }}
         />
         
         <div className="relative z-20 max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-[var(--color-dark-blue)] flex-grow">
           <AnimatePresence mode="wait">
             {hasAlreadySubmitted ? (
               <motion.div
                 ref={successMessageRef}
                 onAnimationComplete={scrollToSuccess}
                 key="already-submitted"
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -20 }}
                 className="text-center flex flex-col items-center justify-center min-h-[60vh]"
               >
                   <motion.div
                       initial={{ scale: 0.9, opacity: 0 }}
                       animate={{ scale: 1, opacity: 1 }}
                       transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                       className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 sm:p-12 max-w-lg mx-auto border border-white/20"
                   >
                       <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                           <svg className="w-9 h-9 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                           </svg>
                       </div>
                       <h2 className="text-3xl sm:text-4xl font-lobster text-[var(--color-brand-red)] mb-4">
                           Soruları Zaten Yanıtladın!
                       </h2>
                       <p className="text-base sm:text-lg text-[var(--color-dark-blue)]/80 mb-8 leading-relaxed">
                           Eşleştirmeler tamamlanınca bilgilendirileceksiniz ve mektubu hazırlayabileceksiniz. Sabrın için teşekkürler!
                       </p>
                        <Link href="/" passHref>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-[var(--color-dark-teal)] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[var(--color-dark-teal)]/90 transition-all shadow-lg"
                            >
                                ← Anasayfaya Dön
                            </motion.button>
                        </Link>
                    </motion.div>
               </motion.div>
             ) : submitted ? (
               <motion.div
                 ref={successMessageRef}
                 onAnimationComplete={scrollToSuccess}
                 key="confirmation"
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -20 }}
                 className="text-center flex flex-col items-center justify-center min-h-[60vh]"
               >
                   <motion.div
                       initial={{ scale: 0.8, opacity: 0 }}
                       animate={{ scale: 1, opacity: 1 }}
                       transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
                       className="bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl p-8 sm:p-12 max-w-lg mx-auto border border-white/20"
                   >
                       <motion.div
                           initial={{ scale: 0 }}
                           animate={{ scale: 1, rotate: 360 }}
                           transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                           className="w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg"
                       >
                           <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                           </svg>
                       </motion.div>
                       <h2 className="text-3xl sm:text-4xl font-lobster text-[var(--color-brand-red)] mb-4">
                           Harika!
                       </h2>
                       <p className="text-base sm:text-lg text-[var(--color-dark-blue)]/80 mb-8 leading-relaxed">
                           Cevapların başarıyla gönderildi! Eşleştirmeler tamamlanınca bilgilendirileceksiniz ve mektubu hazırlayabileceksiniz.
                       </p>
                       <Link href="/" passHref>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="bg-[var(--color-dark-teal)] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[var(--color-dark-teal)]/90 transition-all shadow-lg"
                            >
                                ← Anasayfaya Dön
                            </motion.button>
                        </Link>
                    </motion.div>
               </motion.div>
             ) : (
               <motion.div key="form-content" initial="hidden" animate="visible" variants={staggerContainer}>
                 <motion.div
                     variants={slideInUp}
                     className="text-center mb-10 sm:mb-12"
                 >
                   <motion.h1 
                       className="text-4xl sm:text-5xl lg:text-6xl font-lobster text-[var(--color-brand-red)] mb-4 drop-shadow-sm"
                   >
                     Hoş Geldin!
                   </motion.h1>
                   
                   <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 sm:p-8 max-w-3xl mx-auto border border-white/20">
                       <p className="text-base sm:text-lg text-[var(--color-dark-blue)]/90 leading-relaxed mb-4">
                         Mektup hazırlama ekranına geçmeden önce, sana mektup yazacak kişinin (eşleşeceğin kişinin) seni biraz daha iyi tanıması ve <span className="font-semibold text-[var(--color-brand-red)]">sana özel bir mektup</span> hazırlayabilmesi için aşağıdaki <span className="font-bold">3 soruyu</span> yanıtlaman gerekiyor.
                       </p>
                       <p className="text-sm sm:text-base text-[var(--color-dark-blue)]/70">
                         Cevapların <b>sadece sana yazacak kişiyle</b> anonim olarak paylaşılacaktır. Ciddi ve samimi cevaplar vermen önemli.
                       </p>
                   </div>

                    <div className="flex flex-col sm:flex-row items-stretch justify-center gap-4 mt-8">
                       <motion.button
                           onClick={handleRandomize}
                           whileHover={{ scale: 1.05, boxShadow: "0px 10px 20px rgba(0,0,0,0.1)" }}
                           whileTap={{ scale: 0.95 }}
                           className="flex items-center justify-center bg-white backdrop-blur-sm text-[var(--color-dark-blue)] font-semibold px-6 py-3.5 rounded-xl shadow-lg border border-black/10 w-full sm:w-auto min-h-[52px]"
                       >
                           <span className="mr-2 text-xl leading-none">🎲</span>
                           <span className="leading-none">Rastgele Sorular Getir</span>
                       </motion.button>
                       
                       <Link href="/" passHref className="w-full sm:w-auto">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="flex items-center justify-center bg-[var(--color-dark-teal)] text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-[var(--color-dark-teal)]/90 transition-all shadow-lg w-full min-h-[52px]"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2 flex-shrink-0">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3" />
                                </svg>
                                <span className="leading-none">Anasayfaya Dön</span>
                            </motion.button>
                        </Link>
                   </div>
                 </motion.div>

                 <motion.form
                     onSubmit={handleSubmit}
                     variants={staggerContainer}
                     className="space-y-6"
                 >
                   {[0, 1, 2].map((index) => (
                     <motion.div 
                         key={index} 
                         variants={slideInUp}
                         className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-6 sm:p-8 border border-white/20"
                     >
                         <label className="block text-lg font-semibold font-sans text-[var(--color-dark-blue)] mb-3">
                             Soru {index + 1}
                         </label>
                         
                         <AnimatePresence mode="wait">
                           {!selectedQuestions[index] ? (
                             <motion.div
                                key="select"
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                             >
                               <select
                                   id={`q-select-${index}`}
                                   value={''}
                                   onChange={(e) => handleSelectChange(index, e)}
                                   className="w-full p-3 sm:p-4 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-[var(--color-brand-red)] focus:border-[var(--color-brand-red)] text-base transition-all shadow-sm hover:border-gray-300 bg-white"
                               >
                                   <option value="" disabled>Listeden bir soru seçin...</option>
                                   {getAvailableQuestions(index).map(q => (
                                       <option key={q.id} value={q.id}>
                                           {q.text}
                                       </option>
                                   ))}
                               </select>
                             </motion.div>
                           ) : (
                             <motion.div 
                                 key={selectedQuestions[index].id}
                                 initial={{ opacity: 0, y: 10 }}
                                 animate={{ opacity: 1, y: 0 }}
                                 transition={{ duration: 0.3 }}
                                 className='space-y-4'
                             >
                                 <div className="flex justify-between items-start gap-3 p-4 sm:p-5 bg-gradient-to-br from-[var(--color-cream)]/80 to-blue-50/50 rounded-xl border-2 border-[var(--color-light-blue)]/30 shadow-inner">
                                     <p className="text-base sm:text-lg font-semibold text-gray-800 leading-relaxed flex-grow">
                                         {selectedQuestions[index].text}
                                     </p>
                                     <button
                                        type="button"
                                        onClick={() => handleChangeQuestion(index)}
                                        className="flex-shrink-0 text-xs text-[var(--color-brand-red)] hover:text-red-700 font-semibold p-1 rounded-full hover:bg-red-100 transition-colors"
                                     >
                                         Değiştir
                                     </button>
                                 </div>
                                 
                                 <div>
                                     <label htmlFor={`q-answer-${index}`} className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
                                         Cevabınız:
                                     </label>
                                     <textarea
                                         id={`q-answer-${index}`}
                                         name={`q${index + 1}`}
                                         rows={4}
                                         value={answers[index]}
                                         onChange={(e) => handleInputChange(index, e)}
                                         required
                                         placeholder="Cevabınızı buraya yazın..."
                                         className="w-full p-4 rounded-xl border-2 border-gray-200 focus:ring-2 focus:ring-[var(--color-brand-red)] focus:border-[var(--color-brand-red)] resize-none text-base sm:text-lg transition-all shadow-sm hover:border-gray-300 bg-white"
                                     />
                                 </div>
                             </motion.div>
                           )}
                         </AnimatePresence>
                     </motion.div>
                   ))}

                   <motion.div 
                       variants={slideInUp}
                       className="text-center pt-6"
                   >
                      <motion.button
                         type="submit"
                         disabled={!allSelectedAndAnswered || isLoading}
                         whileHover={{ scale: allSelectedAndAnswered && !isLoading ? 1.05 : 1, boxShadow: allSelectedAndAnswered && !isLoading ? "0px 10px 30px -10px rgba(214, 40, 40, 0.5)" : "0px 0px 0px rgba(0,0,0,0)" }}
                         whileTap={{ scale: allSelectedAndAnswered && !isLoading ? 0.95 : 1 }}
                         className={`w-full max-w-xs mx-auto bg-[var(--color-brand-red)] text-white font-bold px-6 py-3 rounded-md transition-all text-lg shadow-lg
                                     ${!allSelectedAndAnswered || isLoading ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[var(--color-brand-red)]/90'}`}
                     >
                       {isLoading ? (
                           <span className="flex items-center justify-center">
                               <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                                   <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                   <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                               </svg>
                               Gönderiliyor...
                           </span>
                       ) : 'Cevapları Gönder'}
                     </motion.button>
                     
                      <AnimatePresence>
                          {!allSelectedAndAnswered && allQuestionsSelected && (
                             <motion.p 
                                 initial={{ opacity: 0, y: -10 }}
                                 animate={{ opacity: 1, y: 0 }}
                                 exit={{ opacity: 0, y: -10 }}
                                 className="mt-4 text-sm text-red-600 flex items-center justify-center"
                             >
                                 <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                     <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                 </svg>
                                 Devam etmek için lütfen tüm soruları yanıtlayın
                             </motion.p>
                         )}
                         {!allQuestionsSelected && (
                             <motion.p 
                                 initial={{ opacity: 0, y: -10 }}
                                 animate={{ opacity: 1, y: 0 }}
                                 exit={{ opacity: 0, y: -10 }}
                                 className="mt-4 text-sm text-red-600 flex items-center justify-center"
                             >
                                 <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                     <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                                 </svg>
                                 Devam etmek için lütfen 3 soru seçin
                             </motion.p>
                         )}
                      </AnimatePresence>
                   </motion.div>
                 </motion.form>
               </motion.div>
             )}
           </AnimatePresence>
         </div>
       </>
  );
}