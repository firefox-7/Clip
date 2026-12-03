/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Sparkles, Volume2, TreePine, Droplet, Sun, Cloud, 
  Award, CheckCircle2, HelpCircle, Heart, Star, Shield, 
  ArrowRight, ArrowLeft, RefreshCw
} from 'lucide-react';

// Exact Asset Paths uploaded by user
const IMAGES = {
  chikooMascot: '/assets/aistudio/Duck-ai-image-2026-12-03-10-43_195f65f8.jpeg',
  kidsPlanting: '/assets/aistudio/file_00000000928081f587636bf1ceff49f7_19fd9287.png',
  waterTap: '/assets/aistudio/file_00000000380c81f5aae46b17eb294b07_becd3be1.png',
  dustbins: '/assets/aistudio/file_00000000258c81f5a6a53f5c7ab5a9a7_bd8bf28e.png',
  motherEarth: '/assets/aistudio/file_00000000d95881f59536f19c380db611_3977fe16.png',
  collage: '/assets/aistudio/file_00000000e63481f58f50080242070935_d919f9ff.png'
};

// Reusable Asset Card Container in Claude aesthetic style
function AssetCardImage({ src, alt, aspectRatio = "aspect-video" }: { src: string; alt: string; aspectRatio?: string }) {
  return (
    <div className={`w-full ${aspectRatio} bg-white rounded-3xl p-4 shadow-[0_1px_4px_rgba(31,30,29,0.04)] border border-[#E6E3DA] flex items-center justify-center relative overflow-hidden`}>
      <img 
        src={src} 
        alt={alt} 
        className="w-full h-full object-contain rounded-2xl" 
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

export default function App() {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [ecoStars, setEcoStars] = useState<number>(0);

  // Step 1: Chikoo Card Index (0 to 4)
  const [chikooIndex, setChikooIndex] = useState<number>(0);
  const [chikooRead, setChikooRead] = useState<{ [key: number]: boolean }>({});

  // Step 2: Quiz Question Index (0 to 4)
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [quizSelected, setQuizSelected] = useState<{ [key: number]: number }>({});
  const [quizAnswered, setQuizAnswered] = useState<{ [key: number]: boolean }>({});

  // Step 3: Super-Rule Flip Tiles (0 to 4)
  const [flippedRules, setFlippedRules] = useState<{ [key: number]: boolean }>({});
  const [ruleCompleted, setRuleCompleted] = useState<{ [key: number]: boolean }>({});

  // Step 4: Pledge Promise
  const [selectedPromise, setSelectedPromise] = useState<string | null>(null);
  const [pledgeDone, setPledgeDone] = useState<boolean>(false);

  // Web Speech API (hi-IN)
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'hi-IN';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 70,
      spread: 70,
      colors: ['#D97757', '#4A7C59', '#C99238', '#F0EEE6'],
      origin: { y: 0.6 }
    });
  };

  const addStar = () => {
    setEcoStars(prev => prev + 1);
    triggerConfetti();
  };

  // Step 1 Data mapped to exact images
  const chikooCards = [
    { title: "मीठा और मुलायम फल", desc: "बाहर से भूरा • वैज्ञानिक नाम: Manilkara zapota", img: IMAGES.chikooMascot, alt: "Chikoo Mascot" },
    { title: "ताकत और ऊर्जा", desc: "विटामिन, फाइबर और खनिज से भरपूर", img: IMAGES.chikooMascot, alt: "Chikoo Mascot" },
    { title: "सालभर हरा पेड़", desc: "देता है ठंडी छाया और मीठे फल", img: IMAGES.kidsPlanting, alt: "Kids Planting" },
    { title: "बीज से नया पौधा", desc: "जन्मदिन पर लगाओ एक चीकू का पौधा!", img: IMAGES.kidsPlanting, alt: "Kids Planting" },
    { title: "पौधे की देखभाल", desc: "रोज़ पानी दो 💧 और रक्षा करो", img: IMAGES.waterTap, alt: "Water Tap" }
  ];

  // Step 2 Data
  const quizQuestions = [
    { q: "चीकू का रंग कैसा होता है?", options: ["भूरा", "नीला", "लाल"], correct: 0 },
    { q: "चीकू का स्वाद कैसा होता है?", options: ["मीठा", "खट्टा", "तीखा"], correct: 0 },
    { q: "चीकू हमें कहाँ से मिलता है?", options: ["पेड़ से", "पानी से", "बाल्टी से"], correct: 0 },
    { q: "चीकू खाने से क्या मिलता है?", options: ["ऊर्जा और ताकत", "नींद", "थकान"], correct: 0 },
    { q: "फलदार पेड़ क्यों लगाएँ?", options: ["फल और छाया के लिए", "कचरे के लिए", "शोर के लिए"], correct: 0 }
  ];

  // Step 3 Data
  const superRules = [
    { title: "पेड़ लगाओ 🌱", tip: "हवा, छाया और फल देते हैं।", img: IMAGES.kidsPlanting, alt: "Kids Planting" },
    { title: "कूड़ेदान में कचरा 🗑️", tip: "गीला और सूखा कचरा अलग रखो।", img: IMAGES.dustbins, alt: "Dustbins" },
    { title: "पानी बचाओ 💧", tip: "हर बूँद कीमती है।", img: IMAGES.waterTap, alt: "Water Tap" },
    { title: "प्लास्टिक कम करो ♻️", tip: "कपड़े का थैला इस्तेमाल करो।", img: IMAGES.dustbins, alt: "Dustbins" },
    { title: "हरा-भरा स्कूल 🏫", tip: "स्कूल को साफ और हरा रखो।", img: IMAGES.kidsPlanting, alt: "Kids Planting" }
  ];

  const promiseList = [
    { id: 'plant', label: 'नया पौधा लगाऊँगा 🌱', img: IMAGES.kidsPlanting },
    { id: 'water', label: 'पानी बचाऊँगा 💧', img: IMAGES.waterTap },
    { id: 'bin', label: 'कचरा कूड़ेदान में डालूँगा 🗑️', img: IMAGES.dustbins },
    { id: 'plastic', label: 'प्लास्टिक कम करूँगा ♻️', img: IMAGES.motherEarth }
  ];

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#1F1E1D] pb-16 selection:bg-[#F9EBE5] selection:text-[#D97757]">
      
      {/* Top Header & Star Counter (Claude Parchment Style) */}
      <header className="sticky top-0 z-50 bg-[#FAF9F5]/90 backdrop-blur-md border-b border-[#E6E3DA] px-4 py-3 shadow-[0_1px_3px_rgba(31,30,29,0.02)]">
        <div className="max-w-xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-[#D97757] text-white flex items-center justify-center font-bold text-xl shadow-xs">
              🌳
            </div>
            <div>
              <h1 className="font-heading text-lg font-bold text-[#1F1E1D] leading-tight">चीकू और पर्यावरण रक्षक</h1>
              <p className="text-[11px] text-[#66635E]">नन्हे बच्चों के लिए आसान और मजेदार</p>
            </div>
          </div>

          <div className="flex items-center gap-2 bg-[#FBF3E4] border border-[#C99238]/30 rounded-full px-4 py-1.5">
            <Star className="w-4 h-4 text-[#C99238] fill-[#C99238]" />
            <span className="font-heading font-bold text-[#8C6219] text-sm">⭐ {ecoStars}/20</span>
          </div>
        </div>

        {/* 4-Step Progress Dots */}
        <div className="max-w-xs mx-auto flex items-center justify-between mt-3 px-2">
          {[1, 2, 3, 4].map((stepNum) => (
            <button
              key={stepNum}
              onClick={() => setCurrentStep(stepNum)}
              className={`w-8 h-8 rounded-full font-heading font-bold text-xs flex items-center justify-center transition-all cursor-pointer ${
                currentStep === stepNum 
                  ? 'bg-[#D97757] text-white shadow-xs ring-4 ring-[#F9EBE5]' 
                  : currentStep > stepNum 
                  ? 'bg-[#4A7C59] text-white' 
                  : 'bg-[#F0EEE6] text-[#66635E]'
              }`}
            >
              {stepNum}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-xl mx-auto px-4 mt-6">

        {/* ================= STEP 1 ================= */}
        {currentStep === 1 && (
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-[#E6E3DA] shadow-[0_1px_4px_rgba(31,30,29,0.04)] space-y-6">
            <div className="flex items-center justify-between border-b border-[#E6E3DA] pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D97757] bg-[#F9EBE5] px-3 py-1 rounded-full">
                स्टेप 1 / 4 • 🌳 चीकू को जानो
              </span>
              <button 
                onClick={() => speakText(`${chikooCards[chikooIndex].title}. ${chikooCards[chikooIndex].desc}`)}
                className="flex items-center gap-1.5 bg-[#F0EEE6] hover:bg-[#E6E3DA] text-[#1F1E1D] text-xs font-bold px-3 py-1.5 rounded-full transition cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-[#D97757]" /> सुनो 🔊
              </button>
            </div>

            {/* Asset Image */}
            <AssetCardImage src={chikooCards[chikooIndex].img} alt={chikooCards[chikooIndex].alt} aspectRatio="aspect-video" />

            <div className="text-center space-y-2 py-1">
              <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#1F1E1D]">
                {chikooCards[chikooIndex].title}
              </h2>
              <p className="text-[#66635E] text-base md:text-lg font-medium">
                {chikooCards[chikooIndex].desc}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#E6E3DA]">
              <button
                disabled={chikooIndex === 0}
                onClick={() => setChikooIndex(prev => Math.max(0, prev - 1))}
                className={`px-4 py-2 rounded-xl font-heading font-bold text-sm flex items-center gap-1 ${chikooIndex === 0 ? 'opacity-40 cursor-not-allowed bg-[#F0EEE6] text-[#66635E]' : 'bg-[#F0EEE6] hover:bg-[#E6E3DA] text-[#1F1E1D] cursor-pointer'}`}
              >
                <ArrowLeft className="w-4 h-4" /> पीछे
              </button>

              <span className="text-xs font-bold text-[#66635E]">{chikooIndex + 1} / 5</span>

              <button
                onClick={() => {
                  if (!chikooRead[chikooIndex]) {
                    setChikooRead({ ...chikooRead, [chikooIndex]: true });
                    addStar();
                  }
                  if (chikooIndex < 4) {
                    setChikooIndex(prev => prev + 1);
                  } else {
                    setCurrentStep(2);
                  }
                }}
                className="px-6 py-2.5 rounded-xl bg-[#D97757] hover:bg-[#C46344] text-white font-heading font-bold text-base flex items-center gap-2 shadow-xs transition cursor-pointer"
              >
                {chikooIndex === 4 ? 'अगला स्टेप ➡️' : 'आगे बढ़ो ➡️'}
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 2 ================= */}
        {currentStep === 2 && (
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-[#E6E3DA] shadow-[0_1px_4px_rgba(31,30,29,0.04)] space-y-6">
            <div className="flex items-center justify-between border-b border-[#E6E3DA] pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D97757] bg-[#F9EBE5] px-3 py-1 rounded-full">
                स्टेप 2 / 4 • ❓ छोटा चीकू क्विज़
              </span>
              <button 
                onClick={() => speakText(quizQuestions[quizIndex].q)}
                className="flex items-center gap-1.5 bg-[#F0EEE6] hover:bg-[#E6E3DA] text-[#1F1E1D] text-xs font-bold px-3 py-1.5 rounded-full transition cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-[#D97757]" /> सुनो 🔊
              </button>
            </div>

            {/* Chikoo Mascot Quiz Buddy */}
            <div className="w-24 h-24 mx-auto bg-white rounded-full p-2 shadow-xs border border-[#E6E3DA] flex items-center justify-center">
              <img src={IMAGES.chikooMascot} alt="Chikoo Mascot" className="w-full h-full object-contain rounded-full" />
            </div>

            <div className="text-center space-y-2">
              <h2 className="font-heading text-xl md:text-2xl font-bold text-[#1F1E1D]">
                {quizQuestions[quizIndex].q}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {quizQuestions[quizIndex].options.map((opt, oIdx) => {
                const isSelected = quizSelected[quizIndex] === oIdx;
                const isDone = quizAnswered[quizIndex];
                let btnColor = "bg-[#FAF9F5] hover:bg-[#F0EEE6] border-[#E6E3DA] text-[#1F1E1D]";
                if (isDone) {
                  if (oIdx === quizQuestions[quizIndex].correct) {
                    btnColor = "bg-[#EAF2EC] border-[#4A7C59] text-[#2B4A34] font-bold";
                  } else if (isSelected) {
                    btnColor = "bg-[#F9EBE5] border-[#D97757] text-[#8C3E25]";
                  }
                }

                return (
                  <button
                    key={oIdx}
                    onClick={() => {
                      setQuizSelected({ ...quizSelected, [quizIndex]: oIdx });
                      setQuizAnswered({ ...quizAnswered, [quizIndex]: true });
                      if (oIdx === quizQuestions[quizIndex].correct) {
                        addStar();
                      }
                    }}
                    className={`w-full p-4 rounded-2xl border text-center font-heading font-bold text-lg transition cursor-pointer shadow-xs ${btnColor}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {quizAnswered[quizIndex] && (
              <div className="bg-[#EAF2EC] border border-[#4A7C59]/40 p-3 rounded-2xl text-center text-[#2B4A34] font-bold text-sm">
                ✨ शाबाश! बहुत बढ़िया! ⭐
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-[#E6E3DA]">
              <button
                onClick={() => setCurrentStep(1)}
                className="px-4 py-2 rounded-xl bg-[#F0EEE6] hover:bg-[#E6E3DA] text-[#1F1E1D] font-heading font-bold text-sm flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> पीछे
              </button>

              <span className="text-xs font-bold text-[#66635E]">सवाल {quizIndex + 1} / 5</span>

              <button
                onClick={() => {
                  if (quizIndex < 4) {
                    setQuizIndex(prev => prev + 1);
                  } else {
                    setCurrentStep(3);
                  }
                }}
                className="px-6 py-2.5 rounded-xl bg-[#D97757] hover:bg-[#C46344] text-white font-heading font-bold text-base flex items-center gap-2 shadow-xs transition cursor-pointer"
              >
                {quizIndex === 4 ? 'अगला स्टेप ➡️' : 'आगे बढ़ो ➡️'}
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 3 ================= */}
        {currentStep === 3 && (
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-[#E6E3DA] shadow-[0_1px_4px_rgba(31,30,29,0.04)] space-y-6">
            <div className="flex items-center justify-between border-b border-[#E6E3DA] pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#4A7C59] bg-[#EAF2EC] px-3 py-1 rounded-full">
                स्टेप 3 / 4 • 🌍 पर्यावरण के 5 सुपर-रूल
              </span>
              <button 
                onClick={() => speakText("पर्यावरण के 5 सुपर-रूल। टैप करके सीखें।")}
                className="flex items-center gap-1.5 bg-[#F0EEE6] hover:bg-[#E6E3DA] text-[#1F1E1D] text-xs font-bold px-3 py-1.5 rounded-full transition cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-[#4A7C59]" /> सुनो 🔊
              </button>
            </div>

            <div className="space-y-4">
              {superRules.map((rule, idx) => {
                const isFlipped = flippedRules[idx];
                const isDone = ruleCompleted[idx];

                return (
                  <div 
                    key={idx}
                    onClick={() => {
                      setFlippedRules({ ...flippedRules, [idx]: true });
                      if (!isDone) {
                        setRuleCompleted({ ...ruleCompleted, [idx]: true });
                        addStar();
                      }
                    }}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer shadow-xs ${
                      isDone ? 'bg-[#EAF2EC] border-[#4A7C59]/40' : 'bg-[#FAF9F5] border-[#E6E3DA] hover:border-[#D97757]/60'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-heading font-bold text-[#1F1E1D] text-lg">
                        {rule.title}
                      </span>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${isDone ? 'bg-[#4A7C59] text-white' : 'bg-[#F0EEE6] text-[#66635E]'}`}>
                        {isDone ? 'सीख लिया ✓' : 'टैप करके पलटें 🔄'}
                      </span>
                    </div>

                    <div className="mb-2">
                      <AssetCardImage src={rule.img} alt={rule.alt} aspectRatio="aspect-[21/9]" />
                    </div>

                    {isFlipped && (
                      <div className="bg-white p-3 rounded-xl border border-[#E6E3DA] text-[#1F1E1D] font-medium text-sm">
                        💡 टिप: {rule.tip}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#E6E3DA]">
              <button
                onClick={() => setCurrentStep(2)}
                className="px-4 py-2 rounded-xl bg-[#F0EEE6] hover:bg-[#E6E3DA] text-[#1F1E1D] font-heading font-bold text-sm flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> पीछे
              </button>

              <button
                onClick={() => setCurrentStep(4)}
                className="px-6 py-2.5 rounded-xl bg-[#D97757] hover:bg-[#C46344] text-white font-heading font-bold text-base flex items-center gap-2 shadow-xs transition cursor-pointer"
              >
                अगला स्टेप ➡️
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 4 ================= */}
        {currentStep === 4 && (
          <div className="bg-white rounded-3xl p-6 md:p-8 border border-[#E6E3DA] shadow-[0_1px_4px_rgba(31,30,29,0.04)] space-y-6 text-center">
            <div className="flex items-center justify-between border-b border-[#E6E3DA] pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#D97757] bg-[#F9EBE5] px-3 py-1 rounded-full">
                स्टेप 4 / 4 • 🌏 धरती माँ से वादा
              </span>
              <button 
                onClick={() => speakText("धरती माँ को बचाने के लिए तुम कौन सा वादा करोगे?")}
                className="flex items-center gap-1.5 bg-[#F0EEE6] hover:bg-[#E6E3DA] text-[#1F1E1D] text-xs font-bold px-3 py-1.5 rounded-full transition cursor-pointer"
              >
                <Volume2 className="w-4 h-4 text-[#D97757]" /> सुनो 🔊
              </button>
            </div>

            <div className="space-y-2">
              <h2 className="font-heading text-xl md:text-2xl font-bold text-[#1F1E1D]">
                "धरती माँ को बचाने के लिए तुम कौन-सा 1 काम करोगे?"
              </h2>
              <p className="text-xs text-[#66635E]">नीचे दिए गए वादों में से कोई 1 चुनें:</p>
            </div>

            {/* Mother Earth Centerpiece */}
            <div className="max-w-xs mx-auto">
              <AssetCardImage src={IMAGES.motherEarth} alt="Happy Mother Earth" aspectRatio="aspect-square" />
            </div>

            {/* Promise Buttons with Asset Thumbnail */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
              {promiseList.map((item) => {
                const isSelected = selectedPromise === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedPromise(item.id);
                      setPledgeDone(true);
                      addStar();
                    }}
                    className={`p-3 rounded-2xl border font-heading font-bold text-sm transition cursor-pointer flex items-center gap-3 shadow-xs ${
                      isSelected ? 'bg-[#F9EBE5] border-[#D97757] text-[#8C3E25]' : 'bg-[#FAF9F5] border-[#E6E3DA] hover:border-[#D97757]/60 text-[#1F1E1D]'
                    }`}
                  >
                    <div className="w-10 h-10 bg-white rounded-xl p-1 border border-[#E6E3DA] shrink-0">
                      <img src={item.img} alt={item.id} className="w-full h-full object-contain" />
                    </div>
                    <span className="flex-1">{item.label}</span>
                    {isSelected && <CheckCircle2 className="w-5 h-5 text-[#D97757] shrink-0" />}
                  </button>
                );
              })}
            </div>

            {pledgeDone && (
              <div className="bg-[#FAF9F5] p-6 rounded-3xl border border-[#D97757]/40 shadow-sm text-center space-y-4 mt-6">
                <div className="max-w-xs mx-auto mb-3">
                  <AssetCardImage src={IMAGES.collage} alt="Celebration Collage" aspectRatio="aspect-video" />
                </div>
                
                <h3 className="font-heading text-2xl font-bold text-[#1F1E1D]">
                  🎉 संकल्प कार्ड (Pledge Card) 🎉
                </h3>

                <div className="space-y-3 text-sm md:text-base font-heading font-bold text-[#1F1E1D] bg-white p-4 rounded-2xl border border-[#E6E3DA]">
                  <p className="text-[#4A7C59]">🌿 "पेड़ लगाएँ, फल पाएँ, प्रकृति से मित्रता बढ़ाएँ।"</p>
                  <p className="text-[#1F1E1D]">🌱 "एक बच्चा, एक पौधा – हरा-भरा हो देश हमारा!"</p>
                  <p className="text-[#D97757]">🌍 "स्वच्छता अपनाएँगे, हरियाली बढ़ाएँगे, धरती माँ को सुंदर बनाएँगे!"</p>
                </div>

                <p className="text-xs font-bold text-[#4A7C59]">
                  आपने कुल ⭐ {ecoStars} स्टार्स जीत लिए हैं! आप बहुत अच्छे पर्यावरण रक्षक हैं।
                </p>
              </div>
            )}

            <div className="flex items-center justify-between pt-4 border-t border-[#E6E3DA]">
              <button
                onClick={() => setCurrentStep(3)}
                className="px-4 py-2 rounded-xl bg-[#F0EEE6] hover:bg-[#E6E3DA] text-[#1F1E1D] font-heading font-bold text-sm flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> पीछे
              </button>

              <button
                onClick={() => {
                  setCurrentStep(1);
                  setEcoStars(0);
                  setChikooIndex(0);
                  setQuizIndex(0);
                  setSelectedPromise(null);
                  setPledgeDone(false);
                  setChikooRead({});
                  setQuizSelected({});
                  setQuizAnswered({});
                  setFlippedRules({});
                  setRuleCompleted({});
                }}
                className="px-5 py-2.5 rounded-xl bg-[#4A7C59] hover:bg-[#3B6347] text-white font-heading font-bold text-sm flex items-center gap-2 shadow-xs transition cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" /> दोबारा खेलें 🔄
              </button>
            </div>
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="max-w-xl mx-auto px-4 mt-12 text-center text-xs text-[#66635E]">
        <p className="font-heading font-bold text-[#1F1E1D]">चीकू और पर्यावरण रक्षक (Chikoo & Eco-Guardians)</p>
        <p>बच्चों के लिए विशेष ऐप • सर्वाधिकार सुरक्षित © 2026</p>
      </footer>

    </div>
  );
}
