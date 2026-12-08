import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  Brain,
  Heart,
  Users,
  Headphones,
  Shield,
  GraduationCap,
  Cpu,
  TrendingUp,
  Handshake,
  Menu,
  X,
  ArrowRight,
  Quote as QuoteIcon,
  Mail,
  Phone,
  MapPin,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Sparkles,
  Play,
  CheckCircle2,
  Lightbulb,
  Globe,
  Zap,
  Award,
  Building2,
} from 'lucide-react';

// ---------- BRAND ICONS (official brand colors — Facebook blue, Instagram gradient) ----------
function FacebookIcon({ size = 14, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="fb-gradient" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#18ACFE" />
          <stop offset="100%" stopColor="#0163E0" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="12" fill="url(#fb-gradient)" />
      <path
        d="M15.402 15.5l.532-3.469h-3.328V9.88c0-.949.465-1.874 1.956-1.874h1.513V5.053s-1.374-.235-2.686-.235c-2.741 0-4.533 1.662-4.533 4.669v2.544H6.809v3.469h3.047v8.385a12.09 12.09 0 003.047 0V15.5h2.499z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

function InstagramIcon({ size = 14, className = '' }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="ig-gradient" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#FDF497" />
          <stop offset="5%" stopColor="#FDF497" />
          <stop offset="45%" stopColor="#FD5949" />
          <stop offset="60%" stopColor="#D6249F" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="24" height="24" rx="6" fill="url(#ig-gradient)" />
      <path
        d="M12 6.163c1.965 0 2.197.008 2.973.043 2.006.091 2.942 1.042 3.033 3.033.035.776.043 1.008.043 2.973 0 1.965-.008 2.197-.043 2.973-.091 1.99-1.026 2.942-3.033 3.033-.776.035-1.006.043-2.973.043-1.965 0-2.197-.008-2.973-.043-2.01-.091-2.942-1.045-3.033-3.033-.035-.776-.043-1.008-.043-2.973 0-1.965.008-2.197.043-2.973.091-1.99 1.026-2.942 3.033-3.033.776-.035 1.008-.043 2.973-.043zM12 4.06c-1.999 0-2.25.008-3.035.044-2.65.122-4.14 1.615-4.262 4.262-.036.785-.044 1.036-.044 3.035 0 1.999.008 2.25.044 3.035.122 2.645 1.609 4.14 4.262 4.262.785.036 1.033.044 3.035.044 1.999 0 2.25-.008 3.035-.044 2.649-.122 4.14-1.615 4.262-4.262.036-.785.044-1.033.044-3.035 0-1.999-.008-2.25-.044-3.035-.122-2.645-1.61-4.14-4.262-4.262-.785-.036-1.036-.044-3.035-.044zm0 3.878a4.062 4.062 0 100 8.124 4.062 4.062 0 000-8.124zM12 14a2 2 0 110-4 2 2 0 010 4zm5.18-6.222a.948.948 0 11-1.897 0 .948.948 0 011.897 0z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

import logo from './assets/logo.png';
import slide1Left  from './assets/hero/slide1-left.jpg';
import slide1Right from './assets/hero/slide1-right.jpg';
import slide2Left  from './assets/hero/slide2-left.jpg';
import slide2Right from './assets/hero/slide2-right.jpg';
import slide3Left  from './assets/hero/slide3-left.jpg';
import slide3Right from './assets/hero/slide3-right.jpg';
import slide4Left  from './assets/hero/slide4-left.jpg';
import slide4Right from './assets/hero/slide4-right.jpg';
import slide5Left  from './assets/hero/slide5-left.jpg';
import slide5Right from './assets/hero/slide5-right.jpg';
import slide6Left  from './assets/hero/slide6-left.jpg';

import slide6Right from './assets/hero/slide6-right.jpg';
import aboutVideo from './assets/video/AMPLIFY 1.0.mp4';
import anniversaryVideo from './assets/video/ANNIVERSARY VIDEO.mp4';
import personMarvellous from './assets/people/marvellous.jpg';
import personLaraba from './assets/people/laraba.jpg';
import personTunani from './assets/people/tunani.jpg';
import personEmmanuel from './assets/people/emmanuel.jpg'; // Added Emmanuel

//Executives Images 
import personFavour from './assets/people/favour.jpg';
import executive1 from './assets/executives/executive-1.jpg';
// import executive2 from './assets/executives/executive-2.jpg';
import executive3 from './assets/executives/executive-3.jpg';
import executive4 from './assets/executives/executive-4.png'; // Changed to .png
import executive5 from './assets/executives/executive-5.jpg';
import personGoodluck from './assets/executives/Afemikhe Goodluck(Acting secetary) - Copy.jpg'; // Added Goodluck

// Values background images
import valueEmpathyImg from './assets/values/empathy.jpg';
import valueIntegrityImg from './assets/values/integrity.jpg';
import valueInclusivityImg from './assets/values/inclusivity.jpg';
import valueInnovationImg from './assets/values/innovation.jpg';
import valueDiversityImg from './assets/values/diversity.jpg';
import valueResilienceImg from './assets/values/resilience.jpg';
import valueAccountabilityImg from './assets/values/accountability.jpg';
import valueExcellenceImg from './assets/values/excellence.jpg';

import journey01 from './assets/journey/journey-01.jpg';
import journey02 from './assets/journey/journey-02.jpg';
import journey03 from './assets/journey/journey-03.jpg';
import journey04 from './assets/journey/journey-04.jpg';
import journey05 from './assets/journey/journey-05.jpg';
import journey06 from './assets/journey/journey-06.jpg';
import journey07 from './assets/journey/journey-07.jpg';

// ---------- SMOOTH SCROLL + NAVBAR OFFSET ----------
// Adds smooth scrolling and room for the fixed header when jumping to a section.
if (typeof window !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    html {
      scroll-behavior: smooth;
    }
    section[id], div[id^="value-"] {
      scroll-margin-top: 140px;
    }
    @media (max-width: 1024px) {
      section[id], div[id^="value-"] {
        scroll-margin-top: 160px;
      }
    }
    @media (max-width: 640px) {
      section[id], div[id^="value-"] {
        scroll-margin-top: 150px;
      }
    }
    @keyframes donate-pulse {
      0%   { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0.55); transform: scale(1); }
      50%  { box-shadow: 0 0 0 12px rgba(220, 38, 38, 0); transform: scale(1.03); }
      100% { box-shadow: 0 0 0 0 rgba(220, 38, 38, 0); transform: scale(1); }
    }
    .donate-highlight {
      animation: donate-pulse 0.9s ease-in-out 2;
      border-radius: 1rem;
    }
  `;
  document.head.appendChild(style);
}

// ---------- BRAND EVOLUTION POPUP ----------
function BrandEvolutionModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [stage, setStage] = useState<0 | 1 | 2>(0);

  // Reset animation stage each time it opens
  useEffect(() => {
    if (open) {
      setStage(0);
      const t1 = setTimeout(() => setStage(1), 1400);
      const t2 = setTimeout(() => setStage(2), 3200);
      return () => {
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }
  }, [open]);

  // Escape + scroll lock
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="evo-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            className="fixed inset-0 z-[200] bg-[#05101c]/90 backdrop-blur-md"
          />

          {/* Modal shell */}
          <motion.div
            key="evo-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label="Fortinova brand evolution"
            className="fixed inset-0 z-[201] flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl rounded-3xl overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)] ring-1 ring-white/10"
            >
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#06361f] via-[#0b1a2e] to-[#2a1245]" />

              {/* Dot grid */}
              <div
                className="absolute inset-0 opacity-[0.1] pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />

              {/* Ambient blobs */}
              <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-fgif-purple/30 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-fgif-green/25 blur-3xl pointer-events-none" />

              {/* Close button */}
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-3 right-3 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md ring-1 ring-white/20 flex items-center justify-center transition"
              >
                <X size={18} />
              </button>

              <div className="relative px-6 sm:px-10 pt-4 pb-6 sm:pb-8 text-center text-white">



                {/* STAGE 0 — Old Logo fading out (collapses when stage 2 starts) */}
                <motion.div 
                  animate={{ 
                    height: stage >= 2 ? 0 : 'auto', 
                    opacity: stage >= 2 ? 0 : 1,
                    marginBottom: stage >= 2 ? 0 : 16
                  }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="relative flex items-center justify-center overflow-hidden h-[120px] sm:h-[140px]"
                >
                  <AnimatePresence mode="wait">
                    {stage === 0 && (
                      <motion.div
                        key="old-logo"
                        initial={{ opacity: 0, scale: 0.8, filter: 'blur(8px)' }}
                        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, scale: 1.1, filter: 'blur(12px)' }}
                        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="relative"
                      >
                        <img 
                          src={logo} 
                          alt="Fortinova Logo" 
                          className="w-32 h-32 sm:w-40 sm:h-40 object-contain drop-shadow-2xl opacity-80" 
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* STAGE 2 — New Logo revealing with brand name */}
                <div className="relative mt-2">
                  <AnimatePresence>
                    {stage >= 2 && (
                      <motion.div
                        key="new-logo-reveal"
                        initial={{ opacity: 0, y: 20, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-col items-center justify-center"
                      >                        <motion.img
                          src={logo}
                          alt="Fortinova Global Impact Foundation"
                          className="w-16 h-16 sm:w-20 sm:h-20 object-contain drop-shadow-[0_0_20px_rgba(248,182,54,0.3)]"
                          animate={{ 
                            scale: [1, 1.05, 1],
                          }}
                          transition={{ 
                            duration: 3, 
                            repeat: Infinity, 
                            ease: "easeInOut" 
                          }}
                        />
                        <h2 className="mt-3 font-heading text-xl sm:text-2xl font-bold tracking-tight leading-tight text-white text-center">
                          Fortinova <br className="sm:hidden" />
                          <span className="text-fgif-amber">Global Impact</span> Foundation
                        </h2>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Tagline — appears with new name */}
                <AnimatePresence>
                  {stage >= 2 && (
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 0.4 }}
                      className="mt-4 text-sm text-white/70 leading-relaxed max-w-sm mx-auto"
                    >
                      The name is new. The commitment is not. Same heart, same mission, and a bigger stage: 
                      <span className="text-fgif-amber font-semibold"> inspiring minds</span> and
                      <span className="text-fgif-green font-semibold"> transforming lives</span> across communities.
                    </motion.p>
                  )}
                </AnimatePresence>

                {/* CTA — appears last */}
                <AnimatePresence>
                  {stage >= 2 && (
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 1.0 }}
                      className="mt-8 flex flex-wrap justify-center gap-3"
                    >
                      <button
                        onClick={onClose}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-fgif-amber text-slate-950 font-heading font-semibold text-sm shadow-lg shadow-fgif-amber/25 hover:brightness-105 transition"
                      >
                        Step Inside <ArrowRight size={16} />
                      </button>
                      <button
                        onClick={onClose}
                        className="px-5 py-3 rounded-full text-sm font-heading font-semibold text-white/70 hover:text-white hover:bg-white/10 transition"
                      >
                        Close
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Skip hint */}
                <AnimatePresence>
                  {stage < 2 && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: 0.8 }}
                      className="mt-8 text-[10px] uppercase tracking-[0.3em] text-white/35 font-semibold"
                    >
                      The story continues…
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
// ---------- SITE LOADER ----------
function SiteLoader({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="site-loader"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-[#06361f] via-[#0b1a2e] to-[#2a1245]"
        >
          {/* Soft dot-grid background */}
          <div
            className="absolute inset-0 opacity-[0.06] pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />

          {/* Two soft ambient glows */}
          <div className="absolute -top-40 -left-40 w-[30rem] h-[30rem] rounded-full bg-fgif-purple/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-40 -right-40 w-[30rem] h-[30rem] rounded-full bg-fgif-green/20 blur-3xl pointer-events-none" />

          <div className="relative flex flex-col items-center px-6">
            {/* Logo with a single slow rotating ring */}
            <div className="relative w-40 h-40 sm:w-48 sm:h-48 flex items-center justify-center">
              <motion.svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 200 200"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx="100"
                  cy="100"
                  r="92"
                  fill="none"
                  stroke="#F8B636"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                  strokeDasharray="4 14"
                />
              </motion.svg>

              {/* Logo — gentle fade-in then calm pulse */}
              <motion.img
                src={logo}
                alt="Fortinova Global Impact Foundation"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: [1, 1.03, 1] }}
                transition={{
                  opacity: { duration: 1.0, ease: 'easeOut' },
                  scale: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="relative w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-[0_0_25px_rgba(248,182,54,0.3)]"
              />
            </div>

            {/* Brand name — slow fade up */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1.0, ease: 'easeOut' }}
              className="mt-10 text-center"
            >
              <p className="font-heading font-bold text-white text-lg sm:text-xl tracking-wide">
                Fortinova Global Impact Foundation
              </p>
              <p className="text-fgif-amber text-[10px] sm:text-xs tracking-[0.35em] uppercase mt-3 font-semibold">
                Inspire Minds · Transform the Future
              </p>
            </motion.div>

            {/* Simple loading text with animated dots */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="mt-8 text-[10px] sm:text-[11px] uppercase tracking-[0.35em] text-white/45 font-semibold flex items-center"
            >
              Loading
              <motion.span
                className="inline-flex ml-1"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                ...
              </motion.span>
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ---------- BRAND LOGO SVG ----------
function FortinovaLogo({ light = true }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-3 select-none">
      <img
        src={logo}
        alt="Fortinova Global Impact Foundation logo"
        className="h-11 w-11 object-contain shrink-0"
      />
      <div className="flex items-center gap-2.5">
        <div className={`h-8 w-[1.5px] ${light ? 'bg-white/40' : 'bg-slate-300'}`} />
        <div
          className={`leading-[1.12] font-heading font-semibold text-xs sm:text-sm ${
            light ? 'text-white' : 'text-slate-900'
          }`}
        >
          <div>Fortinova</div>
          <div className="text-[10px] sm:text-[11px] opacity-80 mt-0.5">Global Impact Foundation</div>
        </div>
      </div>
    </div>
  );
}

// ---------- HERO SLIDES (Image + Synchronized Text) ----------
const heroSlides = [
  {
    id: 1,
    badge: 'Inspire Minds • Transform the Future',
    headlineTop: 'Inspire Minds, ',
    headlineHighlight: 'Transform the Future',
    description:
      'We break the silence around mental health through awareness campaigns, confidential free counselling, and trauma-informed care for vulnerable communities.',
    
          leftImage: slide1Left,
    rightImage: slide1Right,
        imagePosition: 'object-[center_35%]',
    ctaPrimary: 'Explore Our Mission',
    ctaHref: '#about',
    statNumber: '1,100+',
    statLabel: 'Children & Caregivers Reached',
  },
  {
    id: 2,
    badge: 'Education • AI & Digital Inclusion',
    headlineTop: 'Advance Potential via',
    headlineHighlight: 'Digital Innovation',
    description:
      'Equipping youth, women, and underserved communities with AI literacy, practical technology skills, and resilience training to thrive in the modern economy.',
    leftImage: slide2Left,
    rightImage: slide2Right,
    imagePosition: 'object-[center_30%]',
    ctaPrimary: 'Our Programmes',
    ctaHref: '#programmes',
    statNumber: '8 Pillars',
    statLabel: 'Constitutional Impact Areas',
  },
  {
    id: 3,
    badge: 'Human Rights • Economic Empowerment',
    headlineTop: 'Build Stronger Futures',
    headlineHighlight: 'Leaving No One Behind',
    description:
      'Partnering with institutions to protect human dignity, support persons with disabilities and incarcerated individuals, and foster sustainable livelihoods.',
    leftImage: slide3Left,
    rightImage: slide3Right,
    imagePosition: 'object-[center_20%]',
    imageOffsetY: 80,
    ctaPrimary: 'Partner With Us',
    ctaHref: '#contact',
    statNumber: '24/7 Care',
    statLabel: 'Free Confidential Support',
  },
  {
    id: 4,
    badge: 'Crisis Support • Always Available',
    headlineTop: 'Find Hope When',
    headlineHighlight: 'You Need It Most',
    description:
      'Free, confidential counselling for anyone in crisis. With over 720,000 lives lost to suicide worldwide each year, timely emotional support can be the difference between despair and survival.',
    leftImage: slide4Left,
    rightImage: slide4Right,
    imagePosition: 'object-[center_30%]',
    ctaPrimary: 'Get Free Support',
    ctaHref: '#contact',
    statNumber: 'Free',
    statLabel: 'Confidential Counselling',
  },
  {
    id: 5,
    badge: 'Economic Empowerment • Sustainable Livelihoods',
    headlineTop: 'Build Skills That',
    headlineHighlight: 'Transform Livelihoods',
    description:
      'Through entrepreneurship support, vocational training, and financial literacy, we help individuals and families build sustainable incomes - because financial security is a foundation of wellbeing.',
    leftImage: slide5Left,
    rightImage: slide5Right,
    imagePosition: 'object-[center_35%]',
    ctaPrimary: 'Explore Empowerment',
    ctaHref: '#programmes',
    statNumber: '',
    statLabel: '',
  },
  {
    id: 6,
    badge: 'Strategic Partnerships • Institutional Growth',
    headlineTop: 'Partner With Us to',
    headlineHighlight: 'Scale Lasting Impact',
    description:
      'We collaborate with governments, international agencies, NGOs and the private sector to build centres, facilities and programmes that deliver sustained change across health, education and technology.',
    leftImage: slide6Left,
    rightImage: slide6Right,
    imagePosition: 'object-[center_30%]',
    ctaPrimary: 'Become a Partner',
    ctaHref: '#contact',
    statNumber: 'Together',
    statLabel: 'We Go Further',
  },
];

// ---------- DATA ----------
const objectives = [
  {
    icon: Brain,
    title: 'Mental Health Awareness & Support',
    desc: 'Expanding awareness, reducing stigma, improving access to care and psychosocial support.',
    longDesc:
      'We break the silence around mental health. Through awareness campaigns, confidential counselling, trauma-informed care, and specialised programmes for men, women, youth and justice-involved individuals, we reduce stigma and make healing accessible to those who need it most.',
    focus: ['Awareness Campaigns', 'Free Counselling', 'Trauma-Informed Care', 'Psychosocial Support'],
  },
  {
    icon: Users,
    title: 'Gender & Social Empowerment',
    desc: "Gender-responsive development through men's initiatives, women's programmes and vulnerable populations.",
    longDesc:
      'We design programmes that respond to the unique realities of men, women and communities. By advancing gender equality and strengthening local support networks, we create safer, more supportive environments where every person has the opportunity to thrive.',
    focus: ["Men's Initiatives", "Women's Empowerment", 'Vulnerable Populations', 'Community Networks'],
  },
  {
    icon: Shield,
    title: 'Human Rights & Advocacy',
    desc: 'Promoting fundamental rights, equality, inclusive policies, social justice and protection.',
    longDesc:
      'Every person deserves dignity and equal protection. We advocate for legal reforms, inclusive policies and systemic change that end discrimination, protect vulnerable populations and uphold fundamental human rights — including for persons with disabilities and incarcerated individuals.',
    focus: ['Legal Reform', 'Inclusive Policies', 'Social Justice', 'Rights Protection'],
  },
  {
    icon: GraduationCap,
    title: 'Education & Resilience',
    desc: 'Educational outreach, workshops, digital campaigns and practical life skills.',
    longDesc:
      'Knowledge transforms lives. We deliver practical education, life-skills training, community workshops and empowerment programmes that build resilience, promote early help-seeking and equip people to thrive in every stage of life.',
    focus: ['Life Skills', 'Community Workshops', 'Digital Campaigns', 'Resilience Training'],
  },
  {
    icon: Heart,
    title: 'Physical Health & Wellness',
    desc: 'Wellness initiatives, fitness and recreational facilities for holistic well-being.',
    longDesc:
      'Strong bodies support strong minds. We create wellness centres, fitness spaces and holistic health programmes that improve physical wellbeing and, in turn, strengthen mental health and overall quality of life.',
    focus: ['Wellness Centres', 'Fitness & Recreation', 'Holistic Health', 'Community Programmes'],
  },
  {
    icon: Cpu,
    title: 'Technology & Digital Inclusion',
    desc: 'AI education, digital literacy and technology skills for the digital economy.',
    longDesc:
      'The future belongs to those who can participate in it. We provide AI education, digital literacy and technology skills training so individuals can access opportunities, reduce poverty and improve their mental and economic wellbeing.',
    focus: ['AI Education', 'Digital Literacy', 'Tech Skills', 'Digital Economy Access'],
  },
  {
    icon: TrendingUp,
    title: 'Economic & Financial Empowerment',
    desc: 'Entrepreneurship, vocational training, financial literacy and sustainable livelihoods.',
    longDesc:
      'Financial security is a foundation of wellbeing. Through skills development, entrepreneurship support, vocational training and financial literacy, we help people build sustainable livelihoods and greater independence.',
    focus: ['Entrepreneurship', 'Vocational Training', 'Financial Literacy', 'Sustainable Livelihoods'],
  },
  {
    icon: Handshake,
    title: 'Partnerships & Institutional Development',
    desc: 'Strategic partnerships, centres, facilities and sustainable programmes.',
    longDesc:
      'Real change requires collaboration and lasting structures. We partner with governments, international agencies, NGOs and the private sector, while establishing centres, facilities and programmes that deliver sustained impact across health, education, technology and economic development.',
    focus: ['Strategic Alliances', 'Institutional Centres', 'Infrastructure', 'Sustainable Programmes'],
  },
];

const values = [
  {
    name: 'Empathy',
    icon: Heart,
    tagline: 'Understanding precedes action',
    desc: 'We approach every individual with compassion, dignity, and active understanding.',
    longDesc:
      'Empathy is the foundation of our work. We prioritize active listening and trauma-informed care. Before designing any intervention, we engage directly with the communities we serve to ensure our solutions are rooted in their lived experiences. Our teams are trained to recognize and respect the diverse emotional realities of the people we support.',
    highlights: [
      'Trauma-informed engagement practices',
      'Community-led programme design',
      'Dignity-first communication standards',
    ],
    stat: { value: '1,100+', label: 'individuals supported' },
    accent: '#673187',
    accentSoft: 'rgba(103,49,135,0.08)',
    image: valueEmpathyImg,
  },
  {
    name: 'Integrity',
    icon: Shield,
    tagline: 'Accountability in every action.',
    desc: 'We maintain strict transparency, honesty, and ethical standards in all our operations.',
    longDesc:
      'Integrity is essential to maintaining trust with our partners, donors, and communities. We enforce rigorous financial oversight and transparent reporting. Every programme we implement undergoes independent evaluation to ensure that our promises translate into measurable impact. We uphold the highest ethical standards, even when no one is watching.',
    highlights: [
      'Independent financial audits',
      'Open reporting to donors and partners',
      'Strict ethical review of all engagements',
    ],
    stat: { value: '100%', label: 'transparent reporting' },
    accent: '#1e5c3a',
    accentSoft: 'rgba(30,92,58,0.08)',
    image: valueIntegrityImg,
  },
  {
    name: 'Inclusivity',
    icon: Users,
    tagline: 'Access for all, without exception.',
    desc: 'We design our programmes to actively include and serve marginalized populations.',
    longDesc:
      'Inclusivity requires intentional effort. We systematically remove barriers to access—whether physical, digital, or economic—so that marginalized groups can fully participate in our programmes. We specifically prioritize partnerships with persons with disabilities, justice-involved individuals, and underserved communities to ensure no one is left behind.',
    highlights: [
      'Accessible digital and physical spaces',
      'Programmes co-designed with marginalized groups',
      'Local language and cultural adaptation',
    ],
    stat: { value: '9', label: 'priority communities' },
    accent: '#00B83E',
    accentSoft: 'rgba(0,184,62,0.08)',
    image: valueInclusivityImg,
  },
  {
    name: 'Innovation',
    icon: Lightbulb,
    tagline: 'Practical solutions for complex challenges.',
    desc: 'We use evidence-based technology and new approaches to solve systemic problems.',
    longDesc:
      'We apply innovation pragmatically. By integrating digital tools, AI literacy, and data-driven strategies, we address challenges that traditional methods fail to reach. We are committed to continuous learning and iteration, ensuring our technological interventions are both effective and sustainable.',
    highlights: [
      'AI literacy and digital skills training',
      'Digital tools for remote mental health support',
      'Data-driven programme iteration',
    ],
    stat: { value: '8', label: 'innovation-driven pillars' },
    accent: '#F8B636',
    accentSoft: 'rgba(248,182,54,0.12)',
    image: valueInnovationImg,
  },
  {
    name: 'Diversity',
    icon: Globe,
    tagline: 'Strength through varied perspectives.',
    desc: 'We value diverse backgrounds, cultures, and experiences in our team and our work.',
    longDesc:
      'Diversity drives better outcomes. We build teams and partnerships that reflect the varied cultural, linguistic, and experiential backgrounds of the communities we serve. By actively including underrepresented voices in our leadership and programme design, we ensure our work is relevant, equitable, and comprehensive.',
    highlights: [
      'Representative leadership and governance',
      'Cross-cultural programme delivery',
      'Targeted inclusion of underrepresented voices',
    ],
    stat: { value: '3', label: 'primary demographic focus areas' },
    accent: '#673187',
    accentSoft: 'rgba(103,49,135,0.08)',
    image: valueDiversityImg,
  },
  {
    name: 'Resilience',
    icon: Zap,
    tagline: 'Adaptability in the face of adversity.',
    desc: 'We maintain operational stability and focus during difficult circumstances.',
    longDesc:
      'We operate with long-term sustainability in mind. When faced with funding shortages, community crises, or operational setbacks, we adapt our strategies while maintaining our core mission. We build resilience into our programs and our teams, ensuring we can continue to support our communities regardless of external pressures.',
    highlights: [
      'Contingency planning for all programmes',
      'Psychological resilience training for staff and youth',
      'Continuous operational adaptation',
    ],
    stat: { value: '2025', label: 'founded and growing', plain: true },
    accent: '#1e5c3a',
    accentSoft: 'rgba(30,92,58,0.08)',
    image: valueResilienceImg,
  },
  {
    name: 'Accountability',
    icon: CheckCircle2,
    tagline: 'Commitments backed by measurable results.',
    desc: 'We take full ownership of our objectives and track our progress rigorously.',
    longDesc:
      'Accountability means we measure what we promise. Every initiative has defined goals and is subject to independent monitoring. We actively solicit feedback from the communities we serve and adjust our methods based on their input. We report our successes and our setbacks transparently to maintain the trust placed in us.',
    highlights: [
      'Public impact reports',
      'Continuous community feedback loops',
      'Independent outcome evaluations',
    ],
    stat: { value: '100+', label: 'caregivers monitored and supported' },
    accent: '#F8B636',
    accentSoft: 'rgba(248,182,54,0.12)',
    image: valueAccountabilityImg,
  },
  {
    name: 'Excellence',
    icon: Award,
    tagline: 'High standards, consistently applied.',
    desc: 'We deliver quality services and hold ourselves to the highest professional standards.',
    longDesc:
      'Excellence is a discipline. We prioritize continuous professional development for our staff and maintain rigorous quality benchmarks for all our programmes. We review our performance annually, learn from our challenges, and consistently raise the standard of care and support we provide to our communities.',
    highlights: [
      'Continuous professional development',
      'Rigorous quality assurance protocols',
      'Annual performance reviews',
    ],
    stat: { value: '24/7', label: 'service availability' },
    accent: '#00B83E',
    accentSoft: 'rgba(0,184,62,0.08)',
    image: valueExcellenceImg,
  },
];
// ---------- PEOPLE ----------
export type Person = {
  name: string;
  role: string;
  title: string;
  image: string;
  longBio: string;
  education: string[];
  focus: string[];
  publications?: { title: string; url: string }[];
  linkedin?: string;
};

const trustees = [
  {
    name: 'Dr. Laraba Samuel Baba',
    role: 'Chairman, Board of Trustees',
    title: 'Experimental Psychologist | Senior Lecturer | Researcher | Counsellor',
    image: personLaraba,
    longBio:
      'Dr. Laraba Samuel Baba is an accomplished Experimental Psychologist and Senior Lecturer in the Department of Psychology, Nasarawa State University, Keffi, Nigeria. Her expertise spans experimental psychology, learning, and human behaviour, with a strong commitment to advancing psychological knowledge through research, teaching, and practice. A dedicated academic, researcher, and counsellor, she has contributed to scholarly literature through publications in local and international journals. Her work reflects a deep interest in understanding human behaviour and applying psychological principles to improve learning, personal development, and human wellbeing. Beyond academia, Dr. Baba is a passionate advocate for community development and social progress. Through public education, awareness programmes, and community engagement, she promotes psychological awareness, positive behavioural change, and a more informed society. Her guiding belief is that knowledge should not end in the classroom — it should transform lives, strengthen communities, and shape a better society.',
    education: [
      'Ph.D. Experimental Psychology',
      'Senior Lecturer, Department of Psychology, Nasarawa State University, Keffi',
      'Published researcher in local and international journals',
    ],
    focus: [
      'Experimental Psychology',
      'Learning & Human Behaviour',
      'Counselling',
      'Community Development',
      'Public Education',
    ],
    publications: [
      {
        title: 'Aphria Journal of Social & Behavioural Sciences',
        url: 'https://journals.aphriapub.com/index.php/AJSBS/article/view/851',
      },
      {
        title: 'International Journal of Medical Sciences',
        url: 'https://valleyinternational.net/index.php/ijmsci/article/view/85',
      },
      {
        title: 'Instruments & Credits to Author (Criminology)',
        url: 'https://www.studocu.com/ph/document/john-paul-college/criminology/instruments-credits-to-author/102018982',
      },
    ],
    linkedin: 'https://www.linkedin.com/in/laraba-samuel-759a341a5/',
  },
  {
    name: 'Marvellous Chimzurum Ojinkeya',
    role: 'Lead Project Coordinator',
    title: 'Physiologist | Psychologist | Innovator',
    image: personMarvellous,
    longBio:
      'Marvellous Chimzurum Ojinkeya is a visionary leader, physiologist, psychologist, and innovator passionate about transforming lives through psychology, neuroscience, and technology. A keen observer of human behaviour and cognitive processes, he is currently specialising in neurophysiology with a strong interest in neuropsychology. Through Fortinova, he is committed to advancing mental health access across Africa through innovative, technology-driven solutions and impactful psychological models that inspire meaningful change.',
    education: [
      'B.Sc. Human Physiology',
      'M.Sc. Human Physiology',
      'PGD in Human Psychology',
      'Specialising in Neurophysiology',
    ],
    focus: [
      'Mental Health Access',
      'Neurophysiology',
      'Neuropsychology',
      'Psychology & Neuroscience',
      'Technology-Driven Innovation',
      'Grant & Funding',
      'Project Coordination',
    ],
    linkedin: 'https://www.linkedin.com/in/marvellous-ojinkeya-1386b6453/',
  },
  {
    name: 'Tunani Jude Bulus',
    role: 'National Director',
    title: 'HR Manager | Public Health Professional',
    image: personTunani,
    longBio:
      'Tunani Jude Bulus is an administrative, human resource and stakeholder engagement professional with experience in grants management, ICT coordination, and international NGO operations. He holds a B.Sc. in Physical and Health Education and is currently pursuing a Master of Science (M.Sc.) in Public Health, specialising in Substance Use Prevention and Recovery, with a specialisation in Nonprofit Public Health Management. With professional certifications in human resource management, project management and customer engagement, he brings expertise in organisational administration, stakeholder relations, communications, logistics and operational coordination. As National Director, he is committed to advancing institutional excellence, professionalism, effective leadership and sustainable programme delivery through strategic management and people-centred development.',
    education: [
      'B.Sc. Physical and Health Education',
      'M.Sc. Public Health (In View) – Substance Use Prevention and Recovery',
      'Specialisation: Nonprofit Public Health Management',
      'Certified in Human Resource Management',
      'Certified in Project Management'
    ],
    focus: [
      'Public Health & Substance Use Prevention',
      'Nonprofit Management',
      'Human Resource Management',
      'Stakeholder Engagement',
      'Grants & ICT Coordination',
      'Organisational Operations'
    ],
    linkedin: 'https://www.linkedin.com/in/tunani-jude-bulus-a53470127',
  },
  {
    name: 'Favour Chioma Anaebo',
    role: 'Lead, Development and Innovation',
    title: 'Economist | Grant Writer | Development Professional',
    image: personFavour,
    longBio:
      'Favour Chioma Anaebo is an economist and development professional specialising in grant writing, project innovation, strategic planning, and programme coordination. With strong research, communication, organisational and collaborative skills, she excels at developing community-focused initiatives and translating strategic ideas into practical development solutions. Her work advances institutional growth, fosters innovation, and creates meaningful, lasting change in the communities Fortinova serves.',
    education: [
      'B.Sc. Economics',
      'Specialist in grant writing, project innovation & strategic planning',
    ],
    focus: [
      'Grant Writing',
      'Project Innovation',
      'Strategic Planning',
      'Programme Coordination',
      'Community Development',
      'Institutional Growth',
    ],
    linkedin: 'https://www.linkedin.com/in/favour-anaebo-074805453',
  },
  
    {
    name: 'Hanson Damilare Dennis',
    role: 'Board Member',
    title: 'HR / Operations Manager',
    image: executive1,
    longBio:
      'Damilare oversees the human resources and operational frameworks at Fortinova. He is dedicated to building a highly effective, compassionate team and ensuring that the Foundation’s day-to-day operations run smoothly, allowing our programmes to create maximum impact in the communities we serve.',
    education: ['Human Resource Management'],
    focus: ['Operations', 'Human Resources', 'Team Building'],
  },

  {
    name: 'Goodluck Afemikhe',
    role: 'Board Member & Acting Secretary',
    title: 'Acting Secretary & Community Advocate',
    image: personGoodluck,
    longBio:
      'Goodluck is a passionate, determined, and growth-oriented individual deeply committed to continuous learning, personal development, and creating positive change in society. With a strong foundation in Leadership, Education, and Community development, he is driven by a clear vision: to become a distinguished legal practitioner. His passion lies in justice, fairness, equity, and leveraging the law as a powerful instrument to defend the rights of the vulnerable, uphold human dignity, and build a more just society for all.',
    education: ['Legal Studies', 'Leadership & Community Development'],
    focus: ['Justice', 'Human Rights', 'Leadership', 'Community Advocacy'],
  },
  {
    name: 'Anwana Victory',
    role: 'Board Member',
    title: 'Lead Branding and Design',
    image: executive3,
    longBio:
      'Victory drives the visual identity and brand story of Fortinova. With a keen eye for design and a deep understanding of our mission, she ensures that every message, graphic, and campaign resonates with empathy, professionalism, and the core values of the Foundation.',
    education: ['Graphic Design & Visual Communications'],
    focus: ['Brand Strategy', 'Visual Design', 'Communications'],
  },
  {
    name: 'Prince Vincent',
    role: 'Board Member',
    title: 'Lead Tech Innovator',
    image: executive4,
    longBio:
      'Prince Vincent is a highly skilled Full-Stack Web/App Developer and UI/UX Designer with over 4 years of experience and 50+ successfully delivered projects. He is proficient in modern technologies such as HTML, CSS, JavaScript, React and more, and is known for building user-centered, high-performance applications that solve real-world problems. Driven by empathy and a strong passion for humanity, he combines technical excellence with meaningful design to drive innovations to underserved communities.',
    education: ['Full-Stack Development', 'UI/UX Design'],
    focus: ['Tech Innovation', 'Full-Stack Development', 'UI/UX Design'],
  },
  {
    name: 'Solomon Isaac',
    role: 'Board Member',
    title: 'Developer',
    image: executive5,
    longBio:
      'Solomon is the architectural backbone of Fortinova’s digital initiatives. Specializing in backend development, he builds secure, scalable, and robust systems that power our mental health and community outreach platforms. His work ensures that our technological infrastructure is reliable and ready to serve communities efficiently.',
    education: ['Software Engineering'],
    focus: ['Backend Development', 'System Architecture', 'Security'],
  },
];

const executives = [
  {
    name: 'Hanson Damilare Dennis',
    role: 'HR / Operations Manager',
    title: 'Operations & HR',
    image: executive1,
    longBio:
      'Damilare oversees the human resources and operational frameworks at Fortinova. He is dedicated to building a highly effective team and ensuring our day-to-day operations run smoothly.',
    education: ['Human Resource Management'],
    focus: ['Operations', 'Human Resources', 'Team Building'],
  },
  {
    name: 'Goodluck Afemikhe',
    role: 'Acting Secretary',
    title: 'Aspiring Legal Practitioner | Leader | Community Advocate',
    image: personGoodluck,
    longBio:
      'Goodluck is a passionate, determined, and growth-oriented individual deeply committed to continuous learning, personal development, and creating positive change in society. With a strong foundation in Leadership, Education, and Community development, he is driven by a clear vision: to become a distinguished legal practitioner. His passion lies in justice, fairness, equity, and leveraging the law as a powerful instrument to defend the rights of the vulnerable, uphold human dignity, and build a more just society for all.',
    education: ['Legal Studies', 'Community Development'],
    focus: ['Justice', 'Human Rights', 'Leadership', 'Advocacy'],
  },
  {
    name: 'Anwana Victory',
    role: 'Lead Branding and Design',
    title: 'Brand Strategy & Design',
    image: executive3,
    longBio:
      'Victory drives the visual identity and brand story of Fortinova. With a keen eye for design and a deep understanding of our mission, she ensures that every message and graphic resonates with empathy and professionalism.',
    education: ['Graphic Design'],
    focus: ['Brand Strategy', 'Visual Design', 'Communications'],
  },
  {
    name: 'Prince Vincent',
    role: 'Lead Tech Innovator',
    title: 'Full-Stack Developer | UI/UX Designer',
    image: executive4,
    longBio:
      'Prince Vincent is a highly skilled Full-Stack Web/App Developer and UI/UX Designer with over 4 years of experience and 50+ successfully delivered projects. He combines technical excellence with meaningful design to drive innovations to underserved communities.',
    education: ['Full-Stack Development', 'UI/UX Design'],
    focus: ['Tech Innovation', 'Full-Stack Development', 'UI/UX'],
  },
  {
    name: 'Solomon',
    role: 'Backend Developer',
    title: 'Backend Developer',
    image: executive5,
    longBio:
      'Solomon is the architectural backbone of Fortinova’s digital initiatives. Specializing in backend development, he builds secure, scalable, and robust systems that power our mental health and community outreach platforms.',
    education: ['Software Engineering'],
    focus: ['Backend Development', 'System Architecture'],
  },
];

const programmes = [
  {
    tag: 'Caregiver Training',
    title: 'Amplify',
    subtitle: 'Empowering caregivers to safeguard children’s mental health',
    desc: 'Children are shaped more by what we leave in them than by what we give them. Amplify is a comprehensive training programme designed for parents and caregivers. We equip them with trauma-informed skills to recognize early signs of mental health needs, mitigate the impact of trauma, and foster emotionally healthy environments that allow children to thrive.',
    impact: '100+ Caregivers Reached',
    link: 'https://youtu.be/psMoWDdcpSA',
    accent: 'bg-fgif-purple',
  },
  {
    tag: 'Youth Resilience',
    title: 'Modify',
    subtitle: 'Building resilient young minds',
    desc: 'Early intervention is critical for long-term well-being. Modify is a school-based initiative that provides children and youth with essential emotional tools, practical life skills, and unwavering confidence. We empower young people to navigate life’s challenges constructively, reducing the reliance on harmful coping mechanisms and building a foundation for lifelong resilience.',
    impact: '1,000+ Children Reached',
    link: 'https://youtube.com/shorts/DCTGabuCurs?feature=share',
    accent: 'bg-fgif-green',
  },
  {
    tag: 'Specialised Support',
    title: 'Specify',
    subtitle: 'Restoring hope for those often left behind.',
    desc: 'For individuals with disabilities, those experiencing incarceration, and other specialized groups, society often places limits on what is possible. Specify challenges these boundaries. We provide targeted, dignity-first support and advocacy, affirming that every person possesses the inherent right to dream, grow, and fulfill their unique purpose.',
    impact: 'Inception: Launching Soon',
    link: '#contact',
    accent: 'bg-fgif-amber',
    status: 'Coming Soon',
  },
    {
    tag: 'Youth Skills & Empowerment',
    title: 'Crafty',
    subtitle: 'Turning creativity into skills, and skills into opportunities.',
    desc: 'CRAFTY equips teenagers with free, practical training in graphic design, branding, and visual communication. We nurture creative talent, build digital skills, and empower young people to turn their ideas into valuable opportunities. Participants who successfully complete the programme receive certificates of completion.',
    impact: 'Free Training | Certification',
    link: '#contact',
    accent: 'bg-fgif-amber',
    status: 'New',
  },
  {
    tag: 'Self-Development Podcast',
    title: 'The Self-Development Podcast',
    subtitle: 'Reshaping perspectives. Reprogramming minds. Transforming lives.',
    desc: 'Taking transformation beyond physical boundaries, our podcast delivers thought-provoking conversations, psychological insights, and practical lessons to inspire self-awareness, challenge limiting beliefs, and encourage positive behavioural change. Making personal growth and psychological education accessible to everyone, everywhere.',
    impact: 'Available Everywhere',
    link: '#contact',
    accent: 'bg-fgif-green',
  },
 {
    tag: '24/7 Crisis Support',
    title: 'Free Counselling',
    subtitle: 'Accessible support in moments of crisis',
    desc: 'With over 720,000 lives lost to suicide globally each year, accessible mental health care is not a luxury; it is a necessity. Our Free Counselling service offers confidential, stigma-free emotional support at no cost. We ensure that timely, compassionate care is available 24/7, providing a critical lifeline between despair and survival.',
    impact: 'Free & Confidential',
    link: '#contact',
    accent: 'bg-fgif-crimson',
  },
  
];

const navLinks = [
  { label: 'Home', href: '#' },
  { 
    label: 'Who We Are', 
    href: '#about',
    dropdown: [
      { label: 'About Us', href: '#about' },
      { label: 'Board of Trustees', href: '#trustees' },
      { label: 'Executive Leadership', href: '#executives' },
      { label: 'Leadership Voices', href: '#leadership-voices' },
      { label: 'Who We Serve', href: '#who-we-serve' },
      { label: 'Objectives', href: '#objectives' },
      { label: 'Values', href: '#values' },
    ]
  },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Journey', href: '#journey' },
  { label: 'Blog', href: '#blog' },
  { label: 'Contact', href: '#contact' },
];

// ---------- ANIMATION VARIANTS ----------
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: 'easeOut' as const },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

// ---------- ECONEST-STYLE HEADER (Blended Deep Green & Purple) ----------
function Navbar({
  forceHidden = false,
  onScrollUp,
  onOpenDonate,
}: {
  forceHidden?: boolean;
  onScrollUp?: () => void;
  onOpenDonate?: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);

      // Any scroll-up → show immediately (and clear any force-hide)
      if (y < lastY[0] - 4) {
        setHidden(false);
        if (typeof onScrollUp === 'function') onScrollUp();
      }
      // Scroll-down past threshold → hide
      if (y > 120 && y > lastY[0] + 4) {
        setHidden(true);
      }
      // At the very top → always show
      if (y < 20) {
        setHidden(false);
        if (typeof onScrollUp === 'function') onScrollUp();
      }

      lastY[0] = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Combine: hide if user clicked slider OR scrolled down
  const isHidden = forceHidden || hidden;

  return (
    <header
      className="fixed top-0 inset-x-0 z-50"
      onMouseEnter={() => setHidden(false)}
    >
      {/* Announcement Bar — ALWAYS visible */}
      <div className="bg-gradient-to-r from-fgif-green-dark via-[#1b3a3a] to-fgif-purple-dark text-white text-xs border-b border-white/10 py-1.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-white/90">
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={13} className="text-fgif-amber" />
              <span>Established 30 May 2025 • Advancing Human Well-Being</span>
            </span>

            {/* Social icons */}
            <div className="flex items-center gap-2">
              <a
                href="https://www.facebook.com/share/16SvuYfELzq/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="inline-flex items-center justify-center transition-transform hover:scale-110 drop-shadow-sm"
              >
                <FacebookIcon size={16} />
              </a>
              <a
                href="https://www.instagram.com/thepreacherpsychologist?fqnt=MTJvcDkzd3Y5cjAyeg=="
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center justify-center transition-transform hover:scale-110 drop-shadow-sm"
              >
                <InstagramIcon size={16} />
              </a>
            </div>

            <span className="hidden md:inline text-white/40">|</span>
            <a
              href="mailto:Fortinovafoundation@gmail.com"
              className="hidden md:inline-flex items-center gap-1.5 hover:text-fgif-amber transition-colors"
            >
              <Mail size={13} className="text-fgif-green-light" />
              Fortinovafoundation@gmail.com
            </a>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded bg-fgif-amber text-slate-950 font-heading font-semibold text-[11px] hover:brightness-105 transition"
          >
            Free Counselling & Support
          </a>
        </div>
      </div>

      {/* Main Nav — slides up/hides */}
      <motion.div
        initial={false}
        animate={{
          y: isHidden ? '-140%' : '0%',
          opacity: isHidden ? 0 : 1,
        }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        onMouseEnter={() => {
          setHidden(false);
        }}
        style={{ pointerEvents: isHidden ? 'none' : 'auto' }}
className={`relative z-40 transition-colors duration-300 ${
  scrolled
    ? 'bg-white/95 backdrop-blur-lg shadow-md py-2 border-b border-slate-100'
    : 'bg-fgif-green-dark/45 backdrop-blur-md py-3 border-b border-white/15'
}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          <a href="#" aria-label="Fortinova Home">
            <FortinovaLogo light={!scrolled} />
          </a>

          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {navLinks.map((l) => (
              <div key={l.label} className="relative group">
                {/* Main Link */}
                <a
                  href={l.href}
                  className={`inline-flex items-center gap-1 text-[13px] xl:text-sm font-medium transition-colors whitespace-nowrap py-1.5 px-2 rounded-lg ${
                    scrolled
                      ? 'text-slate-700 hover:text-fgif-green hover:bg-slate-50'
                      : 'text-white/95 hover:text-fgif-amber hover:bg-white/10'
                  }`}
                >
                  {l.label}
                  {l.dropdown && (
                    <svg className="w-3.5 h-3.5 opacity-70 group-hover:rotate-180 transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </a>

                {/* Dropdown Menu */}
                {l.dropdown && (
                  <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-50">
                    <div className="w-56 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden py-1.5">
                      {l.dropdown.map((sub) => (
                        <a
                          key={sub.label}
                          href={sub.href}
                          className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-fgif-purple/5 hover:text-fgif-purple font-medium transition-colors"
                        >
                          {sub.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden sm:flex items-center gap-3">
            <a
              href="tel:+2349078957337"
              className="hidden 2xl:flex items-center gap-2.5 text-left group"
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors ${
                  scrolled
                    ? 'border-fgif-green/30 bg-fgif-green/10 text-fgif-green'
                    : 'border-white/25 bg-fgif-green/25 text-fgif-amber'
                }`}
              >
                <Phone size={15} />
              </div>
              <div>
                <p
                  className={`text-[11px] leading-none ${
                    scrolled ? 'text-slate-500' : 'text-white/75'
                  }`}
                >
                  Contact Us:
                </p>
                <p
                  className={`text-xs font-semibold mt-0.5 ${
                    scrolled ? 'text-slate-900' : 'text-white'
                  }`}
                >
                  (+234) 90-789-57337
                </p>
              </div>
            </a>

            <motion.button
              type="button"
              onClick={onOpenDonate}
              animate={{
                scale: [1, 1.05, 1, 1.05, 1, 1],
                boxShadow: [
                  "0px 0px 0px 0px rgba(163, 59, 73, 0)", 
                  "0px 0px 15px 4px rgba(163, 59, 73, 0.6)", 
                  "0px 0px 0px 0px rgba(163, 59, 73, 0)"
                ]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1,
                ease: "easeInOut"
              }}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-fgif-crimson text-white font-heading font-semibold text-sm relative overflow-hidden"
              aria-label="Donate to Fortinova"
            >
              {/* Subtle Shimmer Sweep */}
              <motion.span
                className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full"
                animate={{ x: ['-100%', '200%'] }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
              />

              <Heart size={14} fill="currentColor" className="relative z-10" />
              <span className="relative z-10">Donate</span>
            </motion.button>

            <a
              href="#about"
              className="hidden xl:inline-flex group items-center gap-2.5 pl-5 pr-2 py-1.5 rounded-full bg-fgif-amber text-slate-950 font-heading font-semibold text-sm shadow-lg hover:brightness-105 transition-all"
            >
              <span>Explore More</span>
              <span className="w-8 h-8 rounded-full bg-fgif-green-dark text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight size={15} />
              </span>
            </a>
          </div>

          <button
            className={`lg:hidden p-2 rounded-lg ${scrolled ? 'text-slate-800' : 'text-white'}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-white border-t border-slate-100 overflow-hidden mt-3"
            >
              <div className="px-5 py-3 flex flex-col gap-1.5 max-h-[75vh] overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {navLinks.map((l) => (
                  <div key={l.label} className="flex flex-col">
                    <a
                      href={l.href}
                      onClick={(e) => {
                        e.preventDefault();
                        setOpen(false);
                        const id = l.href.replace('#', '');
                        const scrollTo = () => {
                          if (!id) return window.scrollTo({ top: 0, behavior: 'smooth' });
                          const el = document.getElementById(id);
                          if (!el) return;
                          const y = el.getBoundingClientRect().top + window.scrollY - 100;
                          window.scrollTo({ top: y, behavior: 'smooth' });
                        };
                        setTimeout(scrollTo, 300);
                      }}
                      className="text-slate-800 font-semibold hover:text-fgif-green transition-colors py-1.5 text-[15px]"
                    >
                      {l.label}
                    </a>
                    
                    {/* Mobile Sub-menu */}
                    {l.dropdown && (
                      <div className="flex flex-col pl-4 border-l-2 border-slate-100 gap-0.5 mb-1 mt-1">
                        {l.dropdown.map((sub) => (
                          <a
                            key={sub.label}
                            href={sub.href}
                            onClick={(e) => {
                              e.preventDefault();
                              setOpen(false);
                              const id = sub.href.replace('#', '');
                              const scrollTo = () => {
                                const el = document.getElementById(id);
                                if (!el) return;
                                const y = el.getBoundingClientRect().top + window.scrollY - 100;
                                window.scrollTo({ top: y, behavior: 'smooth' });
                              };
                              setTimeout(scrollTo, 300);
                            }}
                            className="text-slate-500 text-[13px] font-medium hover:text-fgif-purple transition-colors py-1"
                          >
                            {sub.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                
{/* Phone Button */}
                  <a 
                    href="tel:+2349078957337" 
                    className="inline-flex justify-center items-center gap-2 px-5 py-2.5 rounded-full bg-slate-100 text-slate-800 font-heading font-semibold text-sm border border-slate-200 hover:bg-slate-200 transition"
                  >
                    <Phone size={15} className="text-fgif-green" />
                    (+234) 90-789-57337
                  </a>

                  {/* Explore & Donate Row (Side-by-Side) */}
                  <div className="flex flex-row items-center gap-2 w-full">
                    <a
                      href="#about"
                      onClick={(e) => {
                        e.preventDefault();
                        setOpen(false);
                        setTimeout(() => {
                          const el = document.getElementById('about');
                          if (!el) return;
                          const y = el.getBoundingClientRect().top + window.scrollY - 100;
                          window.scrollTo({ top: y, behavior: 'smooth' });
                        }, 300);
                      }}
                      className="flex-1 w-1/2 inline-flex justify-center items-center gap-1.5 px-2 py-2.5 rounded-full bg-gradient-to-r from-fgif-purple to-fgif-green text-white font-heading font-semibold text-[12px] whitespace-nowrap"
                    >
                      Explore More <ArrowRight size={14} />
                    </a>

                    {/* Animated Donate Button */}
                    <motion.button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        onOpenDonate?.();
                      }}
                      animate={{
                        scale: [1, 1.03, 1, 1.03, 1, 1],
                        boxShadow: [
                          "0px 0px 0px 0px rgba(163, 59, 73, 0)", 
                          "0px 0px 15px 4px rgba(163, 59, 73, 0.6)", 
                          "0px 0px 0px 0px rgba(163, 59, 73, 0)"
                        ]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 1,
                        ease: "easeInOut"
                      }}
                      className="flex-1 w-1/2 inline-flex justify-center items-center gap-1.5 px-2 py-2.5 rounded-full bg-fgif-crimson text-white font-heading font-semibold text-[12px] whitespace-nowrap relative overflow-hidden"
                    >
                      {/* Subtle Shimmer Sweep */}
                      <motion.span
                        className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full"
                        animate={{ x: ['-100%', '200%'] }}
                        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
                      />
                      
                      <Heart size={14} fill="currentColor" className="relative z-10" />
                      <span className="relative z-10">Donate</span>
                    </motion.button>
                  </div>
                </div>
                </motion.nav>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}

// ---------- ECONEST-STYLE SLIDING HERO (Image & Text Sync) ----------
function Hero({
  onInteract,
  onOpenAnniversary,
  onOpenDonate,
}: {
  onInteract: () => void;
  onOpenAnniversary: () => void;
  onOpenDonate: () => void;
}) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroSlides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [paused]);

  const slide = heroSlides[current];

    const prevSlide = () => {
    onInteract();
    setCurrent((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };
  const nextSlide = () => {
    onInteract();
    setCurrent((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative min-h-[92vh] lg:min-h-screen flex items-center overflow-hidden bg-[#06361f] text-white"
    >
      {/* --- Anniversary ribbon (opens modal, no slide animation) --- */}
      <motion.button
        onClick={onOpenAnniversary}
        aria-label="Watch our 1st anniversary film"
        initial={{ x: 100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.97 }}
        className="group flex items-center gap-2 md:gap-2 fixed top-35 md:top-30 right-0 z-40 pl-2 md:pl-3 pr-3 md:pr-5 py-1 md:py-1.5 rounded-l-full bg-gradient-to-r from-fgif-amber via-[#ffd06b] to-fgif-amber text-slate-950 ring-1 ring-white/40 cursor-pointer overflow-hidden"
        style={{
          boxShadow:
            '0 10px 30px -8px rgba(248,182,54,0.55), 0 0 0 1px rgba(255,255,255,0.15)',
        }}
      >
        {/* Animated glow behind the whole pill */}
        <motion.span
          className="absolute inset-0 rounded-l-full bg-gradient-to-r from-fgif-amber/60 via-white/30 to-fgif-amber/60 pointer-events-none"
          animate={{ opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Shimmer sweep */}
        <motion.span
          className="absolute inset-0 rounded-l-full pointer-events-none overflow-hidden"
          aria-hidden="true"
        >
          <motion.span
            className="absolute top-0 bottom-0 w-16 bg-gradient-to-r from-transparent via-white/70 to-transparent skew-x-[-20deg]"
            animate={{ x: ['-100%', '500%'] }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              repeatDelay: 1.4,
              ease: 'easeInOut',
            }}
          />
        </motion.span>

        {/* Play icon with ring pulse */}
        <motion.span
          className="relative flex items-center justify-center w-7 h-7 md:w-9 md:h-9 rounded-full bg-slate-950 text-fgif-amber shrink-0"
          animate={{
            boxShadow: [
              '0 0 0 0 rgba(248,182,54,0.7)',
              '0 0 0 10px rgba(248,182,54,0)',
            ],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        >
          <motion.span
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="relative flex items-center justify-center"
          >
            <Play size={13} fill="currentColor" className="relative translate-x-[1px] md:w-[15px] md:h-[15px]" />
          </motion.span>
        </motion.span>

        {/* Text */}
        <span className="relative flex flex-col items-start leading-tight">
          <span className="text-[9px] md:text-[10px] uppercase tracking-widest font-semibold opacity-70">
            1st Anniversary
          </span>
          <span className="font-heading font-bold text-xs md:text-sm flex items-center gap-1 md:gap-1.5">
            Watch the film
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-block"
            >
              <ArrowRight size={11} strokeWidth={2.5} className="md:w-[13px] md:h-[13px]" />
            </motion.span>
          </span>
        </span>
      </motion.button>

        {/* Background — two portrait panels sliding in from each side */}
                  <AnimatePresence mode="sync">
        <motion.div
          key={slide.id}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          {/* Left panel — slides in from the left */}
          <motion.div
            initial={{ x: '-100%', opacity: 0.4 }}
            animate={{ x: '0%', opacity: 1 }}
            exit={{ x: '-4%', opacity: 0.6 }}
            transition={{
              x: { type: 'spring', stiffness: 55, damping: 18, mass: 0.9 },
              opacity: { duration: 0.6, ease: 'easeOut' },
            }}
            className="absolute top-0 left-0 w-1/2 h-full overflow-hidden will-change-transform"
          >
            <motion.img
              src={slide.leftImage}
              alt=""
              initial={{ scale: 1.15, y: slide.imageOffsetY ?? 0 }}
              animate={{ scale: 1, y: slide.imageOffsetY ?? 0 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ height: 'calc(100% + 160px)', marginTop: '0px' }}
              className={`w-full object-cover ${slide.imagePosition ?? 'object-center'}`}
            />
          </motion.div>

          {/* Right panel — slides in from the right */}
          <motion.div
            initial={{ x: '100%', opacity: 0.4 }}
            animate={{ x: '0%', opacity: 1 }}
            exit={{ x: '4%', opacity: 0.6 }}
            transition={{
              x: { type: 'spring', stiffness: 55, damping: 18, mass: 0.9 },
              opacity: { duration: 0.6, ease: 'easeOut' },
            }}
            className="absolute top-0 right-0 w-1/2 h-full overflow-hidden will-change-transform"
          >
            <motion.img
              src={slide.rightImage}
              alt=""
              initial={{ scale: 1.15, y: slide.imageOffsetY ?? 0 }}
              animate={{ scale: 1, y: slide.imageOffsetY ?? 0 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              style={{ height: 'calc(100% + 160px)', marginTop: '0px' }}
              className={`w-full object-cover ${slide.imagePosition ?? 'object-center'}`}
            />
          </motion.div>

          {/* Centre seam glow — makes the split feel intentional */}
          <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-40 bg-gradient-to-r from-transparent via-fgif-amber/20 to-transparent blur-2xl pointer-events-none" />

          {/* Colour overlays (kept — they unify the two panels) */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#06361f]/90 via-[#251f47]/85 to-[#431d59]/75 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06361f]/80 via-transparent to-black/30 pointer-events-none" />
        </motion.div>
      </AnimatePresence>

            {/* Hero Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full pt-44 sm:pt-48 pb-24">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            >
              <div className="animate-hero-text delay-1 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-fgif-green/20 backdrop-blur-md border border-fgif-green-light/35 text-white text-xs sm:text-sm font-medium mb-6">
                <Sparkles size={14} className="text-fgif-amber" />
                <span>{slide.badge}</span>
              </div>

              <h1 className="font-heading text-4xl sm:text-6xl lg:text-[64px] font-bold tracking-tight leading-[1.08] text-white">
                <span className="animate-hero-clip delay-2 inline-block">
                  {slide.headlineTop}
                </span>
                <span className="animate-hero-clip delay-3 block text-fgif-amber mt-1">
                  {slide.headlineHighlight}
                </span>
              </h1>

              <p className="animate-hero-text delay-4 mt-6 text-base sm:text-lg text-white/85 max-w-xl leading-relaxed">
                {slide.description}
              </p>

              <div className="mt-9 flex flex-col gap-6">
                
                {/* Row 1: Buttons (Side by Side) */}
                <div className="flex flex-row items-center gap-3 w-full">
                  {/* Main CTA */}
                  <a
                    href={slide.ctaHref}
                    className="animate-hero-scale delay-5 group flex-1 sm:flex-none inline-flex justify-center sm:justify-start items-center gap-2 sm:gap-3 pl-4 sm:pl-6 pr-2 py-2.5 rounded-full bg-gradient-to-r from-fgif-green to-fgif-purple hover:brightness-110 border border-white/25 text-white font-heading font-semibold text-xs sm:text-sm shadow-xl transition-all whitespace-nowrap"
                  >
                    <span>{slide.ctaPrimary}</span>
                    <span className="animate-cta-pulse w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-fgif-amber text-slate-950 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                      <ArrowRight size={14} className="sm:w-4 sm:h-4" />
                    </span>
                  </a>

                  {/* Animated Donate Button - Mobile Only */}
                  <motion.button
                    type="button"
                    onClick={onOpenDonate}
                    animate={{
                      scale: [1, 1.03, 1, 1.03, 1, 1],
                      boxShadow: [
                        "0px 0px 0px 0px rgba(163, 59, 73, 0)", 
                        "0px 0px 15px 4px rgba(163, 59, 73, 0.6)", 
                        "0px 0px 0px 0px rgba(163, 59, 73, 0)"
                      ]
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 1,
                      ease: "easeInOut"
                    }}
                    className="sm:hidden flex-1 inline-flex justify-center items-center gap-1.5 px-4 py-2.5 rounded-full bg-fgif-crimson text-white font-heading font-semibold text-xs shadow-lg shadow-fgif-crimson/25 relative overflow-hidden whitespace-nowrap"
                  >
                    {/* Subtle Shimmer Sweep */}
                    <motion.span
                      className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full"
                      animate={{ x: ['-100%', '200%'] }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2, ease: "easeInOut" }}
                    />
                    
                    <Heart size={14} fill="currentColor" className="relative z-10" />
                    <span className="relative z-10">Donate</span>
                  </motion.button>
                </div>

                {/* Row 2: Stats */}
                <div className="animate-hero-blur delay-6 flex items-center gap-3.5">
                  <div>
                    <p className="font-heading font-bold text-lg leading-none text-white">
                      {slide.statNumber}
                    </p>
                    <p className="text-xs text-white/75 mt-1">{slide.statLabel}</p>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Right-Edge Vertical Social Strip */}
      <div className="hidden lg:flex flex-col items-center gap-3 absolute right-6 top-1/2 -translate-y-1/2 z-20">
        {/* Facebook */}
        <motion.a
          href="https://www.facebook.com/profile.php?id=61576888190730"
          target="_blank"
          rel="noreferrer"
          aria-label="Facebook"
          whileHover={{ scale: 1.15, rotate: 6 }}
          whileTap={{ scale: 0.95 }}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#1877F2] text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-colors duration-300 shadow-lg"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
        </motion.a>

        {/* Instagram */}
        <motion.a
          href="https://www.instagram.com/fortinovafoundation"
          target="_blank"
          rel="noreferrer"
          aria-label="Instagram"
          whileHover={{ scale: 1.15, rotate: -6 }}
          whileTap={{ scale: 0.95 }}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all duration-300 shadow-lg"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
        </motion.a>

        {/* X (Twitter) */}
        <motion.a
          href="https://x.com/360TPP"
          target="_blank"
          rel="noreferrer"
          aria-label="X (Twitter)"
          whileHover={{ scale: 1.15, rotate: -6 }}
          whileTap={{ scale: 0.95 }}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-black text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-colors duration-300 shadow-lg"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
          </svg>
        </motion.a>

        <motion.div 
          initial={{ height: 0 }}
          animate={{ height: 40 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="w-[1px] bg-white/30 my-1" 
        />
        
        <span className="[writing-mode:vertical-rl] text-[11px] tracking-widest uppercase text-white/75 font-semibold">
          Join Social
        </span>
      </div>

      {/* Bottom-Right Slider Dots & Arrows */}
      <div className="absolute bottom-8 right-6 sm:right-12 z-20 flex items-center gap-4">
        <div className="flex items-center gap-2">
          {heroSlides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => {
                onInteract();
                setCurrent(idx);
              }}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                current === idx ? 'w-8 bg-fgif-amber' : 'w-2.5 bg-white/45 hover:bg-white/80'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2 ml-2">
          <button
            onClick={prevSlide}
            aria-label="Previous slide"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-fgif-amber hover:text-slate-950 backdrop-blur border border-white/25 flex items-center justify-center transition"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={nextSlide}
            aria-label="Next slide"
            className="w-9 h-9 rounded-full bg-white/15 hover:bg-fgif-amber hover:text-slate-950 backdrop-blur border border-white/25 flex items-center justify-center transition"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Decorative Wave Divider */}
      <div className="absolute bottom-0 inset-x-0 z-10 pointer-events-none">
        <svg viewBox="0 0 1440 48" fill="none" className="w-full h-7 sm:h-11">
          <path
            d="M0 48H1440V18C1320 42 1180 4 1040 24C900 44 760 8 620 26C480 44 320 6 160 26C80 36 30 30 0 22V48Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}

// ---------- COUNT UP ----------
function CountUp({
  to,
  suffix = '',
  duration = 1500,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now();

            const tick = (now: number) => {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              // ease-out cubic
              const eased = 1 - Math.pow(1 - progress, 3);
              setValue(Math.round(eased * to));
              if (progress < 1) requestAnimationFrame(tick);
            };

            requestAnimationFrame(tick);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [to, duration]);

  const formatted = value >= 1000 ? value.toLocaleString() : String(value);

  return (
    <span ref={ref}>
      {formatted}
      {suffix}
    </span>
  );
}

// ---------- TRUSTEE PROFILE MODAL ----------

function TrusteeModal({
  person,
  category = 'trustee',
  onClose,
}: {
  person: Person | null;
  category?: 'trustee' | 'executive';
  onClose: () => void;
}) {
  useEffect(() => {
    if (!person) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [person, onClose]);

  return (
    <AnimatePresence>
      {person && (
        <>
          <motion.div
            key="tp-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm"
          />

          <motion.div
            key="tp-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={`${person.name} profile`}
            className="fixed inset-0 z-[101] flex items-center justify-center p-3 sm:p-6"
          >
            <div className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-white shadow-2xl [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-3 right-3 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 backdrop-blur-md ring-1 ring-slate-900/10 flex items-center justify-center shadow-md transition"
              >
                <X size={18} />
              </button>

              <div className="grid md:grid-cols-[2fr_3fr]">
                {/* Portrait column */}
                <div className="relative aspect-[4/5] md:aspect-auto md:h-full bg-slate-100">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent md:bg-gradient-to-t md:from-black/30 md:via-transparent" />
                  <div className="absolute bottom-5 left-5 right-5 hidden md:block">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-heading font-bold tracking-wide uppercase shadow-lg ${
                        category === 'executive'
                          ? 'bg-fgif-green text-white'
                          : 'bg-fgif-amber text-slate-950'
                      }`}
                    >
                      <Sparkles size={11} />
                      {category === 'executive' ? 'Executive Leadership' : 'Board of Trustees'}
                    </span>
                  </div>
                </div>

                {/* Content column */}
                <div className="p-6 sm:p-8 md:p-10">
                  <p className="inline-flex items-center gap-2 text-fgif-purple font-semibold text-xs tracking-wider uppercase mb-3">
                    <span className="w-2 h-2 rounded-full bg-fgif-green" />
                    {person.role}
                  </p>

                  <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
                    {person.name}
                  </h2>
                  <p className="mt-2 text-sm text-slate-500 font-medium">{person.title}</p>

                  <div className="mt-7">
                    <h3 className="text-xs font-heading font-bold tracking-widest uppercase text-slate-400 mb-2">
                      About
                    </h3>
                    <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                      {person.longBio}
                    </p>
                  </div>

                  {person.education.length > 0 && (
                    <div className="mt-6">
                      <h3 className="text-xs font-heading font-bold tracking-widest uppercase text-slate-400 mb-3">
                        Education & Credentials
                      </h3>
                      <ul className="space-y-2">
                        {person.education.map((e) => (
                          <li key={e} className="flex items-start gap-2.5 text-sm text-slate-700">
                            <GraduationCap size={16} className="text-fgif-green shrink-0 mt-0.5" />
                            <span className="leading-snug">{e}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {person.focus.length > 0 && (
                    <div className="mt-6">
                      <h3 className="text-xs font-heading font-bold tracking-widest uppercase text-slate-400 mb-3">
                        Focus Areas
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {person.focus.map((f) => (
                          <span
                            key={f}
                            className="px-3.5 py-1.5 rounded-full bg-fgif-purple/8 border border-fgif-purple/20 text-fgif-purple text-xs font-heading font-semibold"
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Publications — only if the person has them */}
                  {person.publications && person.publications.length > 0 && (
                    <div className="mt-6">
                      <h3 className="text-xs font-heading font-bold tracking-widest uppercase text-slate-400 mb-3">
                        Selected Publications
                      </h3>
                      <ul className="space-y-2.5">
                        {person.publications.map((p, i) => (
                          <li key={p.url}>
                            <a
                              href={p.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group flex items-center gap-3 p-3.5 rounded-xl bg-fgif-purple/[0.05] hover:bg-fgif-purple/[0.12] border border-fgif-purple/15 hover:border-fgif-purple/40 transition-all"
                            >
                              <span className="w-8 h-8 rounded-lg bg-fgif-purple text-white flex items-center justify-center shrink-0 font-heading font-bold text-xs">
                                0{i + 1}
                              </span>
                              <span className="flex-1 text-sm text-slate-800 group-hover:text-fgif-purple leading-snug font-medium transition-colors">
                                {p.title}
                              </span>
                              <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-fgif-purple shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                              >
                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                                <polyline points="15 3 21 3 21 9" />
                                <line x1="10" y1="14" x2="21" y2="3" />
                              </svg>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* LinkedIn — only if the person has one */}
                  {person.linkedin && (
                    <div className="mt-2">
                      <a
                        href={person.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A66C2]/10 hover:bg-[#0A66C2] border border-[#0A66C2]/30 hover:border-[#0A66C2] text-[#0A66C2] hover:text-white font-heading font-semibold text-xs transition-all"
                      >
                        <span className="w-5 h-5 rounded-full bg-[#0A66C2] group-hover:bg-white text-white group-hover:text-[#0A66C2] flex items-center justify-center transition-colors">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                          </svg>
                        </span>
                        Connect on LinkedIn
                        <svg
                          width="10"
                          height="10"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        >
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                          <polyline points="15 3 21 3 21 9" />
                          <line x1="10" y1="14" x2="21" y2="3" />
                        </svg>
                      </a>
                    </div>
                  )}

                  <div className="mt-2 flex flex-wrap items-center gap-3">
                    <a
                      href="#contact"
                      onClick={onClose}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-fgif-purple text-white font-heading font-semibold text-sm shadow-lg shadow-fgif-purple/25 hover:bg-fgif-purple-dark transition"
                    >
                      Get in Touch
                      <ArrowRight size={15} />
                    </a>
                    <button
                      onClick={onClose}
                      className="px-5 py-3 rounded-full text-sm font-heading font-semibold text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ---------- ABOUT ----------
function About() {
  const [activeTab, setActiveTab] = useState<'mission' | 'vision'>('mission');
  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<'trustee' | 'executive'>('trustee');
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Start muted — the only way browsers allow autoplay
    video.muted = !audioUnlocked;

    const tryPlay = () => {
      video.play().catch(() => {
        /* Autoplay blocked — the poster/controls remain usable */
      });
    };

    tryPlay();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tryPlay();
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(video);

    return () => observer.disconnect();
  }, [audioUnlocked]); // re-run when the user unlocks audio

  return (
    <>
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Logo watermark */}
      <img
        src={logo}
        alt=""
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[28rem] h-[28rem] md:w-[40rem] md:h-[40rem] object-contain opacity-[0.025] pointer-events-none select-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* --- Video + copy --- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="grid lg:grid-cols-2 gap-14 items-center"
        >
                      <motion.div variants={fadeUp}>
            <div className="relative rounded-3xl overflow-hidden shadow-xl">
              <video
                ref={videoRef}
                src={aboutVideo}
                muted={!audioUnlocked}
                controls={audioUnlocked}
                loop
                playsInline
                preload="metadata"
                className="w-full h-80 sm:h-96 object-cover"
              />

              {!audioUnlocked && (
                <button
                  onClick={() => setAudioUnlocked(true)}
                  className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-slate-900 text-xs font-semibold shadow-md hover:bg-white transition"
                >
                  <span className="w-4 h-4 rounded-full bg-fgif-green flex items-center justify-center">
                    <svg width="8" height="8" viewBox="0 0 24 24" fill="white">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                  Tap to unmute
                </button>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
            </div>
            <div className="mt-4 inline-flex items-center gap-4 p-4 rounded-2xl bg-fgif-amber text-slate-950 shadow-lg">
              <p className="font-heading text-3xl font-extrabold leading-none">2025</p>
              <div className="h-8 w-[1.5px] bg-slate-950/20" />
              <p className="text-xs font-semibold uppercase tracking-wide leading-tight">
                Founded<br />30 May
              </p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} custom={1} className="pt-4 lg:pt-0">
            <div className="inline-flex items-center gap-2 text-fgif-green font-semibold text-sm uppercase tracking-wider mb-3">
              <span className="w-2 h-2 rounded-full bg-fgif-green" />
              About Us
            </div>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold text-slate-900 leading-tight">
              Inspiring Minds, Advancing Human Well-Being.
            </h2>

            <div className="flex gap-3 mt-7">
              <button
                onClick={() => setActiveTab('mission')}
                className={`px-5 py-2.5 rounded-full text-sm font-heading font-semibold transition-all ${
                  activeTab === 'mission'
                    ? 'bg-fgif-purple text-white shadow-md shadow-fgif-purple/25'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Our Mission
              </button>
              <button
                onClick={() => setActiveTab('vision')}
                className={`px-5 py-2.5 rounded-full text-sm font-heading font-semibold transition-all ${
                  activeTab === 'vision'
                    ? 'bg-fgif-green text-white shadow-md shadow-fgif-green/25'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Our Vision
              </button>
            </div>

            <div className="mt-6 p-6 rounded-2xl bg-slate-50 border border-slate-100">
              {activeTab === 'mission' ? (
                <p className="text-slate-600 leading-relaxed text-base">
                  We improve lives by providing mental and physical health support, education,
                  technology skills, and economic empowerment. We work with partners to protect
                  rights, reduce stigma, and help vulnerable communities thrive.
                </p>
              ) : (
                <p className="text-slate-600 leading-relaxed text-base">
                  A world where every person can achieve full mental, physical, social and
                  economic well-being, and fulfil their potential.
                </p>
              )}

              <ul className="mt-5 space-y-2.5 text-sm text-slate-700 font-medium">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={17} className="text-fgif-green shrink-0" />
                  Confidential, stigma-free mental health & crisis support
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={17} className="text-fgif-green shrink-0" />
                  AI literacy, digital inclusion & sustainable skills acquisition
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 size={17} className="text-fgif-green shrink-0" />
                  Inclusive advocacy aligned with UN Sustainable Development Goals
                </li>
              </ul>
            </div>
          </motion.div>
        </motion.div>

        {/* --- Board of Trustees --- */}
        <motion.div
          id="trustees"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
          className="mt-24 scroll-mt-28"
        >
          <motion.div variants={fadeUp} className="max-w-2xl">
            <p className="text-fgif-purple font-semibold text-sm tracking-wider uppercase mb-2">
              Board of Trustees
            </p>
            <h3 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              Leadership with Purpose. Governance with Integrity.
            </h3>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Our Board of Trustees provides strategic direction, governance and institutional
              oversight - ensuring our commitment to mental health equity and human well-being.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
            {trustees.slice(0, 4).map((p, i) => (
              <motion.button
                key={p.name}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -6 }}
                onClick={() => {
                  setSelectedCategory('trustee');
                  setSelectedPerson(p);
                }}
                className="group text-left w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-fgif-purple focus-visible:ring-offset-2 rounded-2xl"
                aria-label={`View profile of ${p.name}`}
              >
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-100 shadow-sm group-hover:shadow-2xl transition-all duration-300">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.06] transition-transform duration-700"
                  />

                  {/* --- NEW PURPLE BADGE --- */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-fgif-purple text-white text-[9px] font-heading font-bold tracking-widest uppercase shadow-md">
                      Trustee
                    </span>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Hover "View profile" CTA */}
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-slate-900 text-[11px] font-heading font-bold tracking-wide uppercase shadow-md">
                      View Profile
                      <ArrowRight size={12} />
                    </span>
                  </div>
                </div>

                <div className="mt-3.5">
                  <p className="font-heading font-semibold text-slate-900 text-sm leading-tight group-hover:text-fgif-purple transition-colors">
                    {p.name}
                  </p>
                  <p className="text-xs text-fgif-purple font-medium mt-1 leading-snug">
                    {p.role}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">{p.title}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* --- Executive Leadership --- */}
        <motion.div
          id="executives"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
          className="mt-24 scroll-mt-28"
        >
          <motion.div variants={fadeUp} className="max-w-2xl">
            <p className="text-fgif-green font-semibold text-sm tracking-wider uppercase mb-2">
              Executive Leadership
            </p>
            <h3 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              Turning Strategy Into Daily Action
            </h3>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Our Executive Team manages day-to-day operations, leads programme delivery, and
              implements the strategic vision set by the Board of Trustees.
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6">
            {trustees.slice(4).map((p, i) => (
              <motion.button
                key={p.name}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -6 }}
                onClick={() => {
                  setSelectedCategory('executive');
                  setSelectedPerson(p);
                }}
                className="group text-left w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-fgif-green focus-visible:ring-offset-2 rounded-2xl"
                aria-label={`View profile of ${p.name}`}
              >
                <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-100 shadow-sm group-hover:shadow-2xl transition-all duration-300">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.06] transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute inset-x-0 bottom-0 p-4 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 text-slate-900 text-[11px] font-heading font-bold tracking-wide uppercase shadow-md">
                      View Profile
                      <ArrowRight size={12} />
                    </span>
                  </div>
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-fgif-green text-white text-[9px] font-heading font-bold tracking-widest uppercase shadow-md">
                      Executive
                    </span>
                  </div>
                </div>
                <div className="mt-3.5">
                  <p className="font-heading font-semibold text-slate-900 text-sm leading-tight group-hover:text-fgif-green transition-colors">
                    {p.name}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-1 leading-snug">{p.title}</p>
                </div>
              </motion.button>
            ))}

            {/* --- "Join the Board" CTA card --- */}
            <motion.a
              variants={fadeUp}
              custom={trustees.slice(4).length}
              href="#contact"
              whileHover={{ y: -6 }}
              className="group text-left w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-fgif-green focus-visible:ring-offset-2 rounded-2xl"
              aria-label="Join the Executive Board"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('contact');
                if (!el) return;
                const y = el.getBoundingClientRect().top + window.scrollY - 100;
                window.scrollTo({ top: y, behavior: 'smooth' });
              }}
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] shadow-sm group-hover:shadow-2xl transition-all duration-300 bg-gradient-to-br from-fgif-green via-[#0b1a2e] to-fgif-purple">
                {/* Decorative dot grid */}
                <div
                  className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{
                    backgroundImage:
                      'radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)',
                    backgroundSize: '20px 20px',
                  }}
                />
                {/* Glow blobs */}
                <div className="absolute -top-10 -right-10 sm:-top-12 sm:-right-12 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-fgif-amber/40 blur-2xl pointer-events-none" />
                <div className="absolute -bottom-10 -left-10 sm:-bottom-12 sm:-left-12 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-fgif-green/40 blur-2xl pointer-events-none" />

                {/* Top badge */}
                <div className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10">
                  <span className="inline-flex items-center gap-0.5 sm:gap-1 px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-fgif-amber text-slate-950 text-[8px] sm:text-[9px] font-heading font-bold tracking-wider uppercase shadow-md">
                    <Sparkles size={8} className="sm:w-[10px] sm:h-[10px]" />
                    Open
                  </span>
                </div>

                {/* Center content — moderate sizing */}
                <div className="relative z-10 h-full flex flex-col items-center justify-center px-2.5 sm:px-4 text-center text-white">
                  <motion.div
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-10 h-10 sm:w-14 sm:h-14 rounded-full bg-white/15 border border-white/30 backdrop-blur-sm flex items-center justify-center mb-2 sm:mb-4 group-hover:bg-fgif-amber group-hover:text-slate-950 group-hover:border-fgif-amber transition-all duration-300"
                  >
                    <Users size={15} className="sm:w-6 sm:h-6" />
                  </motion.div>
                  <h4 className="font-heading font-bold text-[11px] sm:text-base leading-tight sm:leading-snug">
                    Join the
                    <br />
                    Executive Board
                  </h4>
                  <p className="mt-1 sm:mt-2 text-[9px] sm:text-[11px] text-white/75 leading-snug max-w-[105px] sm:max-w-[140px]">
                    We are always looking for passionate leaders.
                  </p>
                  <span className="mt-2.5 sm:mt-4 inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/15 group-hover:bg-white text-white group-hover:text-slate-900 border border-white/30 group-hover:border-white text-[8px] sm:text-[10px] font-heading font-bold tracking-wide sm:tracking-wider uppercase transition-all duration-300">
                    Apply Now
                    <ArrowRight
                      size={9}
                      className="sm:w-[11px] sm:h-[11px] group-hover:translate-x-1 transition-transform"
                    />
                  </span>
                </div>
              </div>

              <div className="mt-2 sm:mt-3.5">
                <p className="font-heading font-semibold text-fgif-green text-xs sm:text-sm leading-tight">
                  Join Our Team
                </p>
                <p className="text-[9px] sm:text-[11px] text-slate-500 mt-0.5 sm:mt-1 leading-snug">
                  Make an impact — volunteer with us
                </p>
              </div>
            </motion.a>
          </div>
        </motion.div>



        {/* --- Quick stats --- */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: 1100, suffix: '+', label: 'Children & caregivers reached', plain: false },
            { value: 100,  suffix: '+', label: 'Caregivers trained',            plain: false },
            { value: 8,    suffix: '',  label: 'Constitutional pillars',        plain: false },
            { value: 2025, suffix: '',  label: 'Founded 30 May',                plain: true  },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              variants={fadeUp}
              custom={i}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-white border border-slate-100"
            >
              <p className="font-heading text-3xl sm:text-4xl font-bold text-fgif-purple">
                {s.plain ? s.value.toString() : <CountUp to={s.value} suffix={s.suffix} />}
              </p>
              <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-snug">
                {s.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* --- Who We Serve --- */}
        <motion.div
          id="who-we-serve"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          variants={stagger}
          className="mt-24 scroll-mt-28"
        >
          <motion.div variants={fadeUp} className="max-w-2xl mb-10">
            <p className="text-fgif-green font-semibold text-sm tracking-wider uppercase mb-2">
              Who We Serve
            </p>
            <h3 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 leading-tight">
              Reaching the communities that need it most.
            </h3>
            <p className="mt-3 text-slate-600 leading-relaxed">
              Our work is intentionally focused on populations facing the highest barriers to
              mental health, education, technology and economic opportunity.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              'Vulnerable & underserved communities',
              'Children and adolescents',
              'Young people and families',
              'Men and boys',
              'Women and girls',
              'Persons with disabilities',
              'Incarcerated & transitioning individuals',
              'Stigmatized & marginalized populations',
              'Individuals facing socioeconomic hardship',
            ].map((community, i) => (
              <motion.div
                key={community}
                variants={fadeUp}
                custom={i}
                className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-fgif-green/40 hover:bg-white transition-colors"
              >
                <CheckCircle2 size={18} className="text-fgif-green shrink-0 mt-0.5" />
                <p className="text-sm font-medium text-slate-700 leading-snug">{community}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>

    <TrusteeModal
      person={selectedPerson}
      category={selectedCategory}
      onClose={() => setSelectedPerson(null)}
    />
    </>
  );
}

// ---------- DONATION MODAL ----------
// Paystack public key — replace with your real public key from dashboard.paystack.com
const PAYSTACK_PUBLIC_KEY = 'pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx';

function DonationModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const accountNumber = '0123456789'; // ← replace with real number
  const bankName = 'Your Bank Name'; // ← replace with real bank
  const accountName = 'Fortinova Global Impact Foundation';

  // Load Paystack script once
  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (document.getElementById('paystack-inline-js')) return;

    const script = document.createElement('script');
    script.id = 'paystack-inline-js';
    script.src = 'https://js.paystack.co/v1/inline.js';
    script.async = true;
    document.body.appendChild(script);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  // Reset "copied" state when modal closes
  useEffect(() => {
    if (!open) {
      const t = setTimeout(() => setCopied(false), 300);
      return () => clearTimeout(t);
    }
  }, [open]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(accountNumber);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* Clipboard unavailable — user can select manually */
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="don-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[160] bg-slate-950/80 backdrop-blur-md"
          />

          <motion.div
            key="don-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label="Donate to Fortinova"
            className="fixed inset-0 z-[161] flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-md max-h-[85vh] sm:max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10 flex flex-col"
            >
              {/* Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#06361f] via-[#0b1a2e] to-[#2a1245]" />
              <div
                className="absolute inset-0 opacity-[0.08] pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-fgif-amber/25 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-fgif-green/25 blur-3xl pointer-events-none" />

              {/* Logo watermark */}
              <img
                src={logo}
                alt=""
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 object-contain opacity-[0.05] pointer-events-none select-none"
              />

              {/* Close */}
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md ring-1 ring-white/20 flex items-center justify-center transition"
              >
                <X size={18} />
              </button>

              <div className="relative flex-1 overflow-y-auto px-6 sm:px-8 py-8 sm:py-10 text-white [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.2)_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-white/20 [&::-webkit-scrollbar-thumb]:rounded-full">
                {/* Heading */}
                <div className="text-center mb-8">
                  <motion.div
                    animate={{ scale: [1, 1.06, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="mx-auto w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-4 overflow-hidden"
                  >
                    <img
                      src={logo}
                      alt="Fortinova"
                      className="w-12 h-12 object-contain"
                    />
                  </motion.div>

                  <h2 className="font-heading text-2xl sm:text-3xl font-bold leading-tight">
                    Make an Impact by Supporting us 
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed max-w-sm mx-auto">
                    Every donation goes directly toward counselling, caregiver training, and community outreach.
                  </p>
                </div>

                {/* Account details */}
                <div className="space-y-3">
                  <div className="rounded-2xl bg-white/[0.06] backdrop-blur-sm border border-white/10 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-white/50 font-bold mb-1">
                      Bank
                    </p>
                    <p className="font-heading font-semibold text-white text-base sm:text-lg">
                      {bankName}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/[0.06] backdrop-blur-sm border border-white/10 p-4">
                    <p className="text-[10px] uppercase tracking-widest text-white/50 font-bold mb-1">
                      Account Name
                    </p>
                    <p className="font-heading font-semibold text-white text-sm sm:text-base leading-snug">
                      {accountName}
                    </p>
                  </div>

                  {/* Account number — the star of the show */}
                  <div className="rounded-2xl bg-fgif-amber text-slate-950 p-4 shadow-lg shadow-fgif-amber/20">
                    <p className="text-[10px] uppercase tracking-widest opacity-70 font-bold mb-1">
                      Account Number
                    </p>
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-heading font-bold text-xl sm:text-2xl tracking-wider tabular-nums leading-none">
                        {accountNumber}
                      </p>
                      <button
                        type="button"
                        onClick={handleCopy}
                        aria-label={copied ? 'Copied' : 'Copy account number'}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-slate-950 text-fgif-amber font-heading font-semibold text-xs shrink-0 hover:brightness-110 transition"
                      >
                        {copied ? (
                          <>
                            <CheckCircle2 size={13} />
                            Copied
                          </>
                        ) : (
                          <>
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                              <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                            </svg>
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Paystack — pay by card */}
                <div className="mt-4">
                  <p className="text-center text-[10px] uppercase tracking-widest text-white/40 font-bold mb-2">
                    Or pay securely by card
                  </p>
                  <motion.button
                    type="button"
                    onClick={() => {
                      // @ts-ignore — Paystack injects window.PaystackPop
                      const handler = window.PaystackPop?.setup({
                        key: PAYSTACK_PUBLIC_KEY,
                        email: 'donor@fortinova.org',
                        amount: 100000, // ₦1,000 — adjust as needed
                        currency: 'NGN',
                        metadata: {
                          custom_fields: [
                            {
                              display_name: 'Purpose',
                              variable_name: 'purpose',
                              value: 'Donation to Fortinova Global Impact Foundation',
                            },
                          ],
                        },
                      });
                      handler?.openIframe();
                    }}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group w-full flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-[#00C3F7] text-slate-950 font-heading font-bold text-sm shadow-lg shadow-[#00C3F7]/30 hover:brightness-105 transition-all"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="shrink-0">
                      <path d="M1.5 4.5A1.5 1.5 0 0 1 3 3h18a1.5 1.5 0 0 1 1.5 1.5v2A1.5 1.5 0 0 1 21 8H3a1.5 1.5 0 0 1-1.5-1.5v-2zm0 7A1.5 1.5 0 0 1 3 10h18a1.5 1.5 0 0 1 1.5 1.5v7A1.5 1.5 0 0 1 21 20H3a1.5 1.5 0 0 1-1.5-1.5v-7zm15 3.25a1.25 1.25 0 1 0 0 2.5 1.25 1.25 0 0 0 0-2.5z" />
                    </svg>
                    Pay with Card
                    <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                  </motion.button>
                  <p className="mt-2 text-center text-[10px] text-white/40">
                    Secured by Paystack · You'll choose your amount on the next screen
                  </p>
                </div>

                {/* Confirmation note */}
                <div className="mt-6 rounded-xl bg-white/[0.04] border border-white/10 p-4 text-center">
                  <p className="text-[11px] sm:text-xs text-white/65 leading-relaxed">
                    After donating, please send a screenshot of your receipt to{' '}
                    <a
                      href="mailto:Fortinovafoundation@gmail.com"
                      className="text-fgif-amber font-semibold hover:underline break-all"
                    >
                      Fortinovafoundation@gmail.com
                    </a>{' '}
                    so we can send you a personalised thank-you and impact update.
                  </p>
                </div>

                {/* Thank you line */}
                <p className="mt-5 text-center text-[11px] uppercase tracking-[0.3em] text-fgif-green font-bold">
                  Thank you for choosing hope
                </p>
              </div>

              {/* Bottom fade — hints there's more to scroll */}
              <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#0b1a2e] to-transparent rounded-b-3xl" />
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ---------- HELP / CRISIS MODAL ----------
function HelpModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="help-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[150] bg-slate-950/80 backdrop-blur-md"
          />

          <motion.div
            key="help-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-modal="true"
            aria-label="Free confidential counselling"
            className="fixed inset-0 z-[151] flex items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10"
            >
              {/* Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#06361f] via-[#0b1a2e] to-[#2a1245]" />
              <div
                className="absolute inset-0 opacity-[0.1] pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />
              <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-fgif-purple/30 blur-3xl pointer-events-none" />
              <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-fgif-green/25 blur-3xl pointer-events-none" />

              {/* Logo watermark */}
              <img
                src={logo}
                alt=""
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[18rem] h-[18rem] sm:w-[22rem] sm:h-[22rem] object-contain opacity-[0.05] pointer-events-none select-none"
              />

              {/* Close */}
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md ring-1 ring-white/20 flex items-center justify-center transition"
              >
                <X size={18} />
              </button>

              <div className="relative px-6 sm:px-8 py-10 sm:py-12 text-white">
                {/* Icon + heading */}
                <div className="text-center mb-8">
                  <motion.div
                    animate={{ scale: [1, 1.06, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                    className="mx-auto w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center mb-3 overflow-hidden"
                  >
                    <img
                      src={logo}
                      alt="Fortinova"
                      className="w-8 h-8 object-contain"
                    />
                  </motion.div>

                  <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white leading-tight">
                    You don't have to face this alone.
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed max-w-sm mx-auto">
                    Free, confidential support. No judgement. No cost. Reach us right now through any channel below.
                  </p>
                </div>

                {/* Contact channels */}
                <div className="space-y-2.5 sm:space-y-3">
                  <motion.a
                    href="tel:+2349078957337"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group flex items-center gap-2.5 sm:gap-4 p-3 sm:p-4 rounded-2xl bg-fgif-green text-white font-heading font-semibold shadow-lg shadow-fgif-green/20 hover:brightness-110 transition-all"
                  >
                    <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white text-fgif-green flex items-center justify-center shrink-0 group-hover:rotate-6 transition-transform">
                      <Phone size={16} className="sm:w-5 sm:h-5" />
                    </span>
                    <div className="flex-1 text-left min-w-0">
                      <span className="block text-[9px] sm:text-[10px] uppercase tracking-widest opacity-80 font-bold">
                        Call us now
                      </span>
                      <span className="block text-sm sm:text-lg leading-tight truncate">
                        (+234) 90-789-57337
                      </span>
                    </div>
                    <ArrowRight size={14} className="sm:w-[18px] sm:h-[18px] opacity-70 group-hover:translate-x-1 transition-transform shrink-0" />
                  </motion.a>

                  <motion.a
                    href={`https://wa.me/2349078957337?text=${encodeURIComponent(
                      "Hello Fortinova, I would like to speak to someone confidentially. I came through your website."
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group flex items-center gap-2.5 sm:gap-4 p-3 sm:p-4 rounded-2xl bg-[#25D366] text-white font-heading font-semibold shadow-lg shadow-[#25D366]/20 hover:brightness-105 transition-all"
                  >
                    <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white text-[#25D366] flex items-center justify-center shrink-0 group-hover:rotate-6 transition-transform">
                      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16" className="sm:w-5 sm:h-5">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.297-.497.1-.198.05-.371-.025-.52-.075-.148-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                    </span>
                    <div className="flex-1 text-left min-w-0">
                      <span className="block text-[9px] sm:text-[10px] uppercase tracking-widest opacity-80 font-bold">
                        Chat on WhatsApp
                      </span>
                      <span className="block text-sm sm:text-lg leading-tight truncate">
                        Message us privately
                      </span>
                    </div>
                    <ArrowRight size={14} className="sm:w-[18px] sm:h-[18px] opacity-70 group-hover:translate-x-1 transition-transform shrink-0" />
                  </motion.a>

                  <motion.a
                    href={`mailto:Fortinovafoundation@gmail.com?subject=${encodeURIComponent(
                      "Confidential Support Request"
                    )}&body=${encodeURIComponent(
                      "Hello Fortinova,\n\nI would like to speak to someone confidentially. Please let me know how to proceed.\n\nThank you."
                    )}`}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="group flex items-center gap-2.5 sm:gap-4 p-3 sm:p-4 rounded-2xl bg-fgif-amber text-slate-950 font-heading font-semibold shadow-lg shadow-fgif-amber/20 hover:brightness-105 transition-all"
                  >
                    <span className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-slate-950 text-fgif-amber flex items-center justify-center shrink-0 group-hover:rotate-6 transition-transform">
                      <Mail size={16} className="sm:w-5 sm:h-5" />
                    </span>
                    <div className="flex-1 text-left min-w-0">
                      <span className="block text-[9px] sm:text-[10px] uppercase tracking-widest opacity-70 font-bold">
                        Email us
                      </span>
                      <span className="block text-[11px] sm:text-base leading-tight truncate">
                        Fortinovafoundation@gmail.com
                      </span>
                    </div>
                    <ArrowRight size={14} className="sm:w-[18px] sm:h-[18px] opacity-70 group-hover:translate-x-1 transition-transform shrink-0" />
                  </motion.a>
                </div>

                {/* Reassurance */}
                <div className="mt-7 pt-5 border-t border-white/10 text-center">
                  <p className="text-[11px] text-white/55 leading-relaxed">
                    <Shield size={11} className="inline mr-1.5 -mt-0.5" />
                    Everything you share is completely confidential.
                    We do not record, share, or store your conversation beyond what you choose.
                  </p>

                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ---------- OBJECTIVES MODAL ----------
type Objective = (typeof objectives)[number];

function ObjectivesModal({
  objective,
  index,
  onClose,
}: {
  objective: Objective | null;
  index: number;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!objective) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [objective, onClose]);

  return (
    <AnimatePresence>
      {objective && (
        <>
          <motion.div
            key="obj-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-slate-950/70 backdrop-blur-md"
          />

          <motion.div
            key="obj-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={objective.title}
            className="fixed inset-0 z-[101] flex items-center justify-center p-3 sm:p-6"
          >
            <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl sm:rounded-3xl bg-[#0f172a] shadow-2xl ring-1 ring-white/10 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              {/* Ambient glows */}
              <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-fgif-purple/30 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-fgif-green/20 blur-3xl" />

              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-3 right-3 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md ring-1 ring-white/20 flex items-center justify-center transition"
              >
                <X size={18} />
              </button>

              <div className="relative p-6 sm:p-10">
                {/* Number + icon */}
                <div className="flex items-start justify-between mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-fgif-purple to-fgif-purple-light flex items-center justify-center text-white shadow-xl shadow-fgif-purple/30">
                    <objective.icon size={30} />
                  </div>
                  <span className="font-heading text-5xl sm:text-6xl font-bold text-white/10 leading-none">
                    0{index + 1}
                  </span>
                </div>

                <p className="inline-flex items-center gap-2 text-fgif-amber font-semibold text-xs tracking-[0.2em] uppercase mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-fgif-green animate-pulse" />
                  Area of Impact · 0{index + 1}
                </p>

                <h2 className="font-heading text-2xl sm:text-4xl font-bold text-white leading-tight">
                  {objective.title}
                </h2>

                <p className="mt-5 text-white/75 leading-relaxed text-sm sm:text-base">
                  {objective.longDesc}
                </p>

                {objective.focus.length > 0 && (
                  <div className="mt-7">
                    <h3 className="text-[11px] font-heading font-bold tracking-widest uppercase text-white/40 mb-3">
                      What this looks like in practice
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {objective.focus.map((f) => (
                        <span
                          key={f}
                          className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-white/80 text-xs font-heading font-semibold"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-3">
                  <a
                    href="#contact"
                    onClick={onClose}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-fgif-purple to-fgif-purple-dark text-white font-heading font-semibold text-sm shadow-lg shadow-fgif-purple/40 hover:brightness-110 transition"
                  >
                    Support This Work
                    <ArrowRight size={15} />
                  </a>
                  <button
                    onClick={onClose}
                    className="px-5 py-3 rounded-full text-sm font-heading font-semibold text-white/60 hover:text-white hover:bg-white/10 transition"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ---------- OBJECTIVES (Blended Deep Green + Purple) ----------
function Objectives() {
  const [selected, setSelected] = useState<{ obj: Objective; idx: number } | null>(null);

  return (
    <>
    <section
      id="objectives"
      className="py-24 bg-gradient-to-br from-[#06361f] via-[#0b1a2e] to-[#2a1245] text-white relative overflow-hidden"
    >
      {/* Dot-grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.15] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Ambient glows */}
      <div className="absolute -top-40 -right-32 w-[32rem] h-[32rem] rounded-full bg-fgif-purple/25 blur-3xl animate-float-blob pointer-events-none" />
      <div className="absolute -bottom-40 -left-32 w-[32rem] h-[32rem] rounded-full bg-fgif-green/20 blur-3xl animate-float-blob pointer-events-none" />

      {/* Logo watermark */}
      <img
        src={logo}
        alt=""
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[26rem] h-[26rem] md:w-[38rem] md:h-[38rem] object-contain opacity-[0.04] pointer-events-none select-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
          className="max-w-3xl mb-16"
        >
          <motion.p
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-fgif-amber font-semibold text-[11px] tracking-[0.2em] uppercase mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-fgif-green animate-pulse" />
            Constitutional Objectives
          </motion.p>

          <motion.h2
            variants={fadeUp}
            custom={1}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight"
          >
            Eight{' '}
            <span className="text-fgif-amber">
              illustrated
            </span>{' '}
            areas of impact
          </motion.h2>

          <motion.p
            variants={fadeUp}
            custom={2}
            className="mt-5 text-white/70 text-base sm:text-lg leading-relaxed max-w-2xl"
          >
            We focus our energy where it creates the deepest, most lasting change — restoring
            dignity, unlocking potential, and building stronger communities.
          </motion.p>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {objectives.map((o, i) => {
            const Icon = o.icon;
            return (
              <motion.button
                key={o.title}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -6 }}
                onClick={() => setSelected({ obj: o, idx: i })}
                className="group relative text-left rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/10 hover:border-fgif-amber/40 hover:bg-white/[0.07] transition-all duration-300 p-5 sm:p-6 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-fgif-amber focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                {/* Corner HUD brackets */}
                <span className="absolute top-2 left-2 w-3 h-3 border-t border-l border-white/20 group-hover:border-fgif-amber/70 transition-colors pointer-events-none" />
                <span className="absolute top-2 right-2 w-3 h-3 border-t border-r border-white/20 group-hover:border-fgif-amber/70 transition-colors pointer-events-none" />
                <span className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-white/20 group-hover:border-fgif-amber/70 transition-colors pointer-events-none" />
                <span className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-white/20 group-hover:border-fgif-amber/70 transition-colors pointer-events-none" />

                {/* Hover gradient sweep at bottom */}
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-fgif-amber to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Big number, top-right */}
                <span className="absolute top-3 right-3 font-heading text-4xl sm:text-5xl font-bold text-white/[0.07] group-hover:text-fgif-amber/25 transition-colors leading-none">
                  0{i + 1}
                </span>

                {/* Icon */}
                <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-fgif-purple to-fgif-purple-light flex items-center justify-center text-white shadow-lg shadow-fgif-purple/20 group-hover:scale-110 group-hover:shadow-fgif-amber/30 transition-all duration-300">
                  <Icon size={22} />
                </div>

                <h3 className="relative mt-5 font-heading font-semibold text-base leading-snug pr-10">
                  {o.title}
                </h3>
                <p className="relative mt-2 text-sm text-white/60 group-hover:text-white/75 leading-relaxed transition-colors line-clamp-3">
                  {o.desc}
                </p>

                {/* Explore hint */}
                <div className="relative mt-4 flex items-center gap-1.5 text-[11px] font-heading font-bold tracking-widest uppercase text-fgif-amber/0 group-hover:text-fgif-amber/90 transition-colors">
                  Explore
                  <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>

    <ObjectivesModal
      objective={selected?.obj ?? null}
      index={selected?.idx ?? 0}
      onClose={() => setSelected(null)}
    />
    </>
  );
}

// ---------- PROGRAMMES ----------
function Programmes() {
  const [helpOpen, setHelpOpen] = useState(false);

  return (
    <section id="programmes" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Logo watermark */}
      <img
        src={logo}
        alt=""
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[24rem] h-[24rem] md:w-[34rem] md:h-[34rem] object-contain opacity-[0.03] pointer-events-none select-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-fgif-purple font-semibold text-sm tracking-wider uppercase mb-2">
            Our Programmes & Initiatives
          </p>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-slate-900">
            Turning Belief Into Action.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {programmes.map((p) => {
            // Custom logic for button text and icon
            let btnText = 'Apply Now';
            let BtnIcon = ArrowRight;

            if (p.link.startsWith('http')) {
              btnText = 'Watch Video';
              BtnIcon = Play;
            } else if (p.title === 'Specify') {
              btnText = 'Contact Us';
            } else if (p.title === 'Crafty') {
              btnText = 'Apply Now';
            } else if (p.title === 'The Self-Development Podcast') {
              btnText = 'Listen Now';
              BtnIcon = Headphones; // Or use Play
            }

            return (
              <div
                key={p.title}
                className="rounded-3xl bg-white border border-slate-100 p-7 shadow-sm hover:shadow-xl transition-all flex flex-col h-full"
              >
                <div className="flex-1 flex flex-col">
                  <span
                    className={`inline-block px-3.5 py-1 rounded-full text-xs font-semibold text-white ${p.accent} self-start`}
                  >
                    {p.tag}
                  </span>
                  <h3 className="font-heading text-2xl font-bold text-slate-900 mt-4">{p.title}</h3>
                  <p className="text-sm font-semibold text-fgif-purple mt-1">{p.subtitle}</p>
                  <p className="text-sm text-slate-600 leading-relaxed mt-4">{p.desc}</p>
                </div>

                <div className="mt-8 pt-5 border-t border-slate-100 flex items-center justify-between mt-auto">
                  <span className="text-xs font-bold text-slate-800 bg-slate-100 px-3 py-1.5 rounded-full">
                    {p.impact}
                  </span>
                  {p.title === 'Free Counselling' ? (
                    <button
                      type="button"
                      onClick={() => setHelpOpen(true)}
                      className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-fgif-purple hover:text-fgif-green transition-colors"
                    >
                      <Heart size={15} fill="currentColor" />
                      Get Help Now
                    </button>
                  ) : (
                    <a
                      href={p.link}
                      target={p.link.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-heading font-semibold text-fgif-purple hover:text-fgif-green transition-colors"
                    >
                      <BtnIcon size={15} />
                      {btnText}
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <HelpModal open={helpOpen} onClose={() => setHelpOpen(false)} />
    </section>
  );
}


// ---------- SINGLE VALUE BLOCK ----------
function ValueBlock({
  value,
  index,
}: {
  value: (typeof values)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: false, amount: 0.2 });
  const [expanded, setExpanded] = useState(false);
  const Icon = value.icon;
  const isEven = index % 2 === 0;

  // Parse stat number for count-up (e.g. "1,100+" → 1100, "24/7" → null)
  const statNumber = value.stat.value.includes('/')
    ? null
    : (() => {
        const m = value.stat.value.replace(/,/g, '').match(/\d+/);
        return m ? parseInt(m[0], 10) : null;
      })();
  const statSuffix = value.stat.value.replace(/[\d,]/g, '');

  return (
    <div
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden py-24"
      style={{ backgroundColor: index % 2 === 0 ? '#faf8f4' : '#ffffff' }}
    >
      {/* Decorative background image — fades + scales in */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className={`absolute top-1/2 -translate-y-1/2 w-[55vw] max-w-[700px] h-[75%] pointer-events-none select-none ${
          isEven ? 'right-0' : 'left-0'
        }`}
        style={{
          maskImage:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 45%, transparent 75%)',
          WebkitMaskImage:
            'radial-gradient(ellipse at center, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 45%, transparent 75%)',
          opacity: 0.35,
        }}
      >
        <img
          src={value.image}
          alt=""
          aria-hidden="true"
          className={`w-full h-full object-cover ${
            isEven ? 'object-right' : 'object-left'
          }`}
        />
      </motion.div>

      {/* Soft accent glow — breathes continuously */}
      <motion.div
        animate={
          isInView
            ? { opacity: [0.3, 0.5, 0.3], scale: [1, 1.06, 1] }
            : { opacity: 0.4 }
        }
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className={`absolute w-[40rem] h-[40rem] rounded-full blur-3xl pointer-events-none ${
          isEven ? '-left-40 top-1/4' : '-right-40 bottom-1/4'
        }`}
        style={{ background: value.accentSoft }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div
          className={`grid lg:grid-cols-2 gap-10 lg:gap-20 items-center ${
            isEven ? '' : 'lg:[&>*:first-child]:order-2'
          }`}
        >
          {/* --- Visual side: icon + stat --- */}
          <motion.div
            initial={{ opacity: 0, x: isEven ? -60 : 60 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -60 : 60 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:justify-start"
          >
            <div className="relative">
              {/* Layer 1 — slowly rotating dashed ring (previous animation) */}
              <motion.svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 200 200"
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
              >
                <circle
                  cx="100"
                  cy="100"
                  r="96"
                  fill="none"
                  stroke={value.accent}
                  strokeOpacity="0.25"
                  strokeWidth="1"
                  strokeDasharray="3 9"
                />
              </motion.svg>

              {/* Layer 2 — outer halo ring that pulses (new) */}
              <motion.div
                className="absolute inset-0 rounded-full pointer-events-none"
                style={{ border: `1px solid ${value.accent}22` }}
                animate={
                  isInView
                    ? { scale: [1, 1.08, 1], opacity: [0.4, 0.7, 0.4] }
                    : {}
                }
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              />

              {/* Layer 3 — inner static ring (previous) */}
              <div
                className="absolute inset-6 rounded-full border"
                style={{ borderColor: `${value.accent}22` }}
              />

              {/* Layer 4 — icon card with hover spring (previous) */}
              <motion.div
                whileHover={{ scale: 1.05, rotate: 3 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="relative w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-full flex items-center justify-center shadow-2xl"
                style={{
                  background: `linear-gradient(135deg, ${value.accent}15, ${value.accent}05)`,
                  border: `1px solid ${value.accent}30`,
                }}
              >
                {/* Icon inside — combines previous pulse + new sway */}
                <motion.div
                  animate={
                    isInView
                      ? {
                          scale: [1, 1.08, 1, 1, 1],
                          rotate: [0, 0, 3, 0, -3, 0],
                        }
                      : {}
                  }
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <Icon
                    size={90}
                    strokeWidth={1.2}
                    style={{ color: value.accent }}
                    className="sm:w-[110px] sm:h-[110px]"
                  />
                </motion.div>
              </motion.div>

              {/* Floating stat chip — springs in + counts up + lifts on hover */}
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={
                  isInView
                    ? { opacity: 1, y: 0, scale: 1 }
                    : { opacity: 0, y: 30, scale: 0.9 }
                }
                transition={{
                  type: 'spring',
                  stiffness: 200,
                  damping: 20,
                  delay: 0.5,
                }}
                whileHover={{ y: -4, scale: 1.03 }}
                className={`absolute -bottom-2 ${
                  isEven ? '-right-4' : '-left-4'
                } bg-white rounded-2xl shadow-xl px-5 py-3 border border-slate-100`}
              >
                <p className="font-heading font-black text-2xl" style={{ color: value.accent }}>
                  {isInView && statNumber !== null && !(value.stat as any).plain ? (
                    <CountUp to={statNumber} suffix={statSuffix} duration={1600} />
                  ) : (
                    value.stat.value
                  )}
                </p>
                <p className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                  {value.stat.label}
                </p>
              </motion.div>
            </div>
          </motion.div>

          {/* --- Text side --- */}
          <motion.div
            initial={{ opacity: 0, x: isEven ? 60 : -60 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? 60 : -60 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          >
            {/* Number + label — each element enters with its own timing */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="flex items-center gap-3 mb-5"
            >
              <motion.span
                className="font-heading font-black text-sm tabular-nums"
                style={{ color: value.accent }}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={isInView ? { scale: 1, opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.3, type: 'spring', stiffness: 300 }}
              >
                0{index + 1}
              </motion.span>
              <motion.span
                className="h-px w-8 origin-left"
                style={{ background: value.accent }}
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.35 }}
              />
              <motion.span
                className="text-[11px] font-heading font-bold tracking-[0.2em] uppercase"
                style={{ color: value.accent }}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Core Value
              </motion.span>
            </motion.div>

            {/* Value name — blur → clear */}
            <motion.h3
              initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
              animate={
                isInView
                  ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                  : { opacity: 0, y: 20, filter: 'blur(6px)' }
              }
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.05] tracking-tight"
            >
              {value.name}
            </motion.h3>

            {/* Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="mt-4 font-heading text-lg sm:text-xl font-semibold italic"
              style={{ color: value.accent }}
            >
              "{value.tagline}"
            </motion.p>

            {/* Long description */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.65 }}
              className="mt-6 text-slate-600 leading-relaxed text-base sm:text-lg"
            >
              {value.longDesc}
            </motion.p>

            {/* Expandable highlights */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="mt-6"
            >
              <button
                onClick={() => setExpanded((v) => !v)}
                className="inline-flex items-center gap-2 text-sm font-heading font-bold tracking-wide uppercase transition-colors group"
                style={{ color: value.accent }}
              >
                {expanded ? 'Hide' : 'How we live it'}
                <motion.span
                  animate={{ rotate: expanded ? 180 : 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  <ArrowRight size={16} className="rotate-90" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden mt-4 space-y-2.5"
                  >
                    {value.highlights.map((h, i) => (
                      <motion.li
                        key={h}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{
                          delay: 0.15 + i * 0.1,
                          duration: 0.5,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="flex items-start gap-3 text-sm text-slate-700"
                      >
                        <motion.span
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            delay: 0.2 + i * 0.1,
                            duration: 0.4,
                            type: 'spring',
                            stiffness: 300,
                          }}
                        >
                          <CheckCircle2
                            size={18}
                            className="shrink-0 mt-0.5"
                            style={{ color: value.accent }}
                          />
                        </motion.span>
                        <span className="leading-snug">{h}</span>
                      </motion.li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Nav to next value — arrow nudges continuously */}
            {index < values.length - 1 && (
              <motion.a
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 1.0 }}
                href={`#value-${index + 2}`}
                className="group mt-8 inline-flex items-center gap-2 text-sm font-heading font-semibold text-slate-500 hover:text-slate-900 transition-colors"
              >
                Next: {values[index + 1].name}
                <motion.span
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-block"
                >
                  <ArrowRight size={14} />
                </motion.span>
              </motion.a>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// ---------- VALUES (Full section with 8 blocks) ----------
function Values() {
  return (
    <section id="values" className="relative bg-white">
      {/* Intro panel — same design language as Objectives */}
      <div className="relative py-24 bg-gradient-to-br from-[#06361f] via-[#0b1a2e] to-[#2a1245] text-white overflow-hidden">
        {/* Dot-grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.15] pointer-events-none"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />

        {/* Ambient glows */}
        <div className="absolute -top-40 -right-32 w-[32rem] h-[32rem] rounded-full bg-fgif-purple/25 blur-3xl animate-float-blob pointer-events-none" />
        <div className="absolute -bottom-40 -left-32 w-[32rem] h-[32rem] rounded-full bg-fgif-green/20 blur-3xl animate-float-blob pointer-events-none" />

        {/* Logo watermark */}
        <img
          src={logo}
          alt=""
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[22rem] h-[22rem] md:w-[32rem] md:h-[32rem] object-contain opacity-[0.04] pointer-events-none select-none"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-20 sm:pt-28">
          {/* Header */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={stagger}
            className="max-w-3xl mb-16"
          >
            <motion.p
              variants={fadeUp}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-fgif-amber font-semibold text-[11px] tracking-[0.2em] uppercase mb-5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-fgif-green animate-pulse" />
              Our Core Values
            </motion.p>

            <motion.h2
              variants={fadeUp}
              custom={1}
              className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight"
            >
              Eight values.{' '}
              <span className="text-fgif-amber">
                One operating system
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              custom={2}
              className="mt-5 text-white/70 text-base sm:text-lg leading-relaxed max-w-2xl"
            >
              These are the principles that shape every decision, partnership and programme. 
              They form the invisible architecture behind everything Fortinova does. Scroll to meet each one.
            </motion.p>
          </motion.div>

          {/* 8 value cards — HUD style, same as Objectives grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.a
                  key={v.name}
                  href={`#value-${i + 1}`}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  variants={fadeUp}
                  custom={i}
                  whileHover={{ y: -6 }}
                  className="group relative text-left rounded-2xl bg-white/[0.04] backdrop-blur-sm border border-white/10 hover:border-fgif-amber/40 hover:bg-white/[0.07] transition-all duration-300 p-5 sm:p-6 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-fgif-amber focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  {/* Corner HUD brackets */}
                  <span className="absolute top-2 left-2 w-3 h-3 border-t border-l border-white/20 group-hover:border-fgif-amber/70 transition-colors pointer-events-none" />
                  <span className="absolute top-2 right-2 w-3 h-3 border-t border-r border-white/20 group-hover:border-fgif-amber/70 transition-colors pointer-events-none" />
                  <span className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-white/20 group-hover:border-fgif-amber/70 transition-colors pointer-events-none" />
                  <span className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-white/20 group-hover:border-fgif-amber/70 transition-colors pointer-events-none" />

                  {/* Hover gradient sweep at bottom */}
                  <span className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-fgif-amber to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Big number, top-right */}
                  <span className="absolute top-3 right-3 font-heading text-4xl sm:text-5xl font-bold text-white/[0.07] group-hover:text-fgif-amber/25 transition-colors leading-none">
                    0{i + 1}
                  </span>

                  {/* Icon */}
                  <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-fgif-purple to-fgif-purple-light flex items-center justify-center text-white shadow-lg shadow-fgif-purple/20 group-hover:scale-110 group-hover:shadow-fgif-amber/30 transition-all duration-300">
                    <Icon size={22} />
                  </div>

                  <h3 className="relative mt-5 font-heading font-semibold text-base leading-snug pr-10">
                    {v.name}
                  </h3>
                  <p className="relative mt-2 text-sm text-white/60 group-hover:text-white/75 leading-relaxed transition-colors line-clamp-2">
                    {v.desc}
                  </p>

                  {/* Explore hint */}
                  <div className="relative mt-4 flex items-center gap-1.5 text-[11px] font-heading font-bold tracking-widest uppercase text-fgif-amber/0 group-hover:text-fgif-amber/90 transition-colors">
                    Explore
                    <ArrowRight size={11} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>

      {/* 8 value blocks */}
      {values.map((v, i) => (
        <div key={v.name} id={`value-${i + 1}`}>
          <ValueBlock value={v} index={i} />
        </div>
      ))}

      {/* Closing CTA — white background */}
      <div className="relative py-24 bg-white overflow-hidden">
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-3xl sm:text-5xl font-bold leading-tight text-slate-900"
          >
            These are the values we build on.
            <br />
            <span className="text-fgif-purple">Help us live them.</span>
          </motion.h3>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-5 text-slate-600 text-base sm:text-lg max-w-xl mx-auto leading-relaxed"
          >
            Whether you volunteer, partner, donate, or simply share our work — you become part
            of the story these values tell.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-8 flex flex-wrap justify-center gap-4"
          >
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-fgif-purple text-white font-heading font-semibold text-sm shadow-lg shadow-fgif-purple/25 hover:brightness-110 transition"
            >
              Volunteer With Us <ArrowRight size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white border border-slate-300 text-slate-900 font-heading font-semibold text-sm hover:border-fgif-purple hover:text-fgif-purple transition"
            >
              Partner With Us <Handshake size={16} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
// ---------- LEADERSHIP VOICES (Quotes Carousel) ----------
const leaderQuotes = [
  {
    name: 'Tunani Jude Bulus',
    role: 'National Director',
    image: personTunani,
    quote:
      'I envision a world where minds are healthy, people are empowered, knowledge drives enlightenment, and innovation and technology unlock human potential—building an inclusive, progressive society where no one is left behind.',
  },
  {
    name: 'Laraba Baba Samuel',
    role: 'Acting Chairman, Board of Trustees',
    image: personLaraba,
    quote:
      'Every programme we run must stand on evidence, ethics and measurable impact. Governance is not bureaucracy — it is the promise we make to every community that our work will be done with integrity, and that their trust will never be taken for granted.',
  },
  {
    name: 'Marvellous Chimzurum Ojinkeya',
    role: 'Founder & Board Member',
    image: personMarvellous,
    quote:
      'Mental health is not a luxury for a few — it is a right for everyone. By combining neuroscience, psychology and technology, we are building pathways to healing that reach the people who have been told, for too long, that help was not meant for them.',
  },
  {
    name: 'Favour Chioma Anaebo',
    role: 'Lead, Development & Innovation',
    image: personFavour,
    quote:
      'Real change begins when ideas meet action. Through innovation, strategic partnerships and community-led design, we are turning bold visions into programmes that change lives — one family, one caregiver, one young mind at a time.',
  },
  {
    name: 'Emmanuel Osita',
    role: 'Director, UN SDG Youth Awareness Campaign, NG',
    image: personEmmanuel,
    quote:
      'I’ve had the opportunity of volunteering with the organization as a trainer, to empower young people with 21st century digital skills, and I must commend their work at impacting the lives of people.',
  },
];

function DirectorQuote() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIdx((p) => (p + 1) % leaderQuotes.length), 8000);
    return () => clearInterval(t);
  }, [paused]);

  const prev = () => setIdx((p) => (p - 1 + leaderQuotes.length) % leaderQuotes.length);
  const next = () => setIdx((p) => (p + 1) % leaderQuotes.length);
  const current = leaderQuotes[idx];

  return (
    <motion.section
      id="leadership-voices"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="scroll-mt-28 py-24 sm:py-32 bg-gradient-to-br from-[#06361f] via-[#0b1a2e] to-[#2a1245] relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Dot-grid pattern — matches Objectives & Values */}
      <div
        className="absolute inset-0 opacity-[0.12] pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Ambient glows */}
      <div className="absolute -top-40 -right-32 w-[32rem] h-[32rem] rounded-full bg-fgif-purple/25 blur-3xl animate-float-blob pointer-events-none" />
      <div className="absolute -bottom-40 -left-32 w-[32rem] h-[32rem] rounded-full bg-fgif-green/20 blur-3xl animate-float-blob pointer-events-none" />

      {/* Logo watermark */}
      <img
        src={logo}
        alt=""
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[24rem] h-[24rem] md:w-[34rem] md:h-[34rem] object-contain opacity-[0.04] pointer-events-none select-none"
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-fgif-amber font-semibold text-[11px] tracking-[0.2em] uppercase mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-fgif-green animate-pulse" />
            Leadership Voices
          </p>
          <h2 className="font-heading text-3xl sm:text-5xl font-bold text-white leading-tight">
            In their <span className="text-fgif-amber">own words</span>
          </h2>
        </motion.div>

        {/* Card */}
        <div className="relative grid lg:grid-cols-[280px_1fr] gap-8 lg:gap-12 items-center bg-white/[0.04] backdrop-blur-sm border border-white/10 rounded-3xl p-6 sm:p-10 overflow-hidden">
          {/* Profile image */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current.name}
              initial={{ opacity: 0, scale: 0.9, rotate: -3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.9, rotate: 3 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-48 h-48 sm:w-56 sm:h-56 lg:w-full lg:h-72 rounded-3xl overflow-hidden ring-4 ring-fgif-amber/30 shadow-2xl shadow-black/40"
            >
              <img
                src={current.image}
                alt={current.name}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </motion.div>
          </AnimatePresence>

          {/* Quote + attribution */}
          <div className="relative">
            <QuoteIcon className="text-fgif-amber/30 mb-3" size={40} />

            <AnimatePresence mode="wait">
              <motion.blockquote
                key={current.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="text-lg sm:text-2xl text-white leading-relaxed font-medium min-h-[8rem]"
              >
                "{current.quote}"
              </motion.blockquote>
            </AnimatePresence>

            <motion.div
              key={`${current.name}-attr`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="mt-6 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-fgif-amber" />
              <div>
                <p className="text-white font-heading font-bold text-base sm:text-lg">
                  {current.name}
                </p>
                <p className="text-xs sm:text-sm text-fgif-amber mt-0.5 font-medium">
                  {current.role} · Fortinova Global Impact Foundation
                </p>
              </div>
            </motion.div>

            {/* Controls */}
            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {leaderQuotes.map((l, i) => (
                  <button
                    key={l.name}
                    onClick={() => setIdx(i)}
                    aria-label={`Show quote from ${l.name}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === i ? 'w-8 bg-fgif-amber' : 'w-2 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  aria-label="Previous quote"
                  className="w-9 h-9 rounded-full bg-white/20 hover:bg-fgif-amber hover:text-slate-950 border border-white/40 text-white flex items-center justify-center transition"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={next}
                  aria-label="Next quote"
                  className="w-9 h-9 rounded-full bg-white/20 hover:bg-fgif-amber hover:text-slate-950 border border-white/40 text-white flex items-center justify-center transition"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

// ---------- JOURNEY OF IMPACT (TIMELINE) ----------
const journeyMilestones = [
  {
    id: '01',
    year: '19 May 2025',
    title: 'AI Education Initiative',
    desc: 'Pre-establishment AI literacy pilot delivered by the founding team — introducing youth and women to artificial intelligence fundamentals ahead of Fortinova\'s formal establishment.',
    bullets: [
      'Pre-establishment initiative',
      'Founding-team-led pilot',
      'AI literacy for youth & women',
    ],
    image: journey01,
    color: '#673187', // Brand Purple (40%)
    navy: '#0A1F3D',
    icon: Cpu,
  },
  {
    id: '02',
    year: '30 May 2025',
    title: 'The Foundation',
    desc: 'Fortinova Initiative formally established with a bold vision to break the silence around mental health and reach vulnerable communities with compassion and purpose.',
    bullets: [
      'Formal establishment',
      'Vision & mission defined',
      'Governance structure set',
    ],
    image: journey02,
    color: '#00B83E', // Brand Green (30%)
    navy: '#0A1F3D',
    icon: Building2,
  },
  {
    id: '03',
    year: '2025',
    title: 'Amplify — Caregiver Training',
    desc: 'Launched the Amplify programme, equipping over 100 parents and caregivers with trauma-informed skills to safeguard children\'s mental health and reduce early trauma.',
    bullets: [
      '100+ caregivers reached',
      'Trauma-informed curriculum',
      'Family-level impact',
    ],
    image: journey03,
    color: '#673187', // Brand Purple (40%)
    navy: '#0A1F3D',
    icon: Users,
  },
  {
    id: '04',
    year: '2025',
    title: 'Modify — School Programme',
    desc: 'Implemented the Modify initiative across schools, delivering over 1,000 student/child engagements in emotional tools, life skills, and resilience training to prevent harmful coping mechanisms.',
    bullets: [
      '1,000+ student engagements',
      'School-based resilience',
      'Early intervention model',
    ],
    image: journey04,
    color: '#F8B636', // Brand Amber (20%)
    navy: '#0A1F3D',
    icon: GraduationCap,
  },
  {
    id: '05',
    year: '2025–2026',
    title: 'Specify — Inclusion Programme',
    desc: 'Currently in inception — launching soon. Specify restores hope for persons with disabilities, incarcerated individuals, and other specialised groups, affirming that every person can still dream, grow and fulfil purpose.',
    bullets: [
      'Inception — launching soon',
      'Disability & prison outreach',
      'Dignity-first model',
    ],
    image: journey05,
    color: '#A63B49', // Brand Crimson (10%)
    navy: '#0A1F3D',
    icon: Heart,
  },
  {
    id: '06',
    year: '2026',
    title: 'Free Counselling & Untameable',
    desc: 'Free confidential counselling available 24/7 — because with more than 720,000 people dying by suicide worldwide every year, timely emotional support can be the difference between despair and survival. Weekly podcast Untameable launching soon.',
    bullets: [
      '24/7 free counselling',
      'Untameable podcast — soon',
      'Crisis support access',
    ],
    image: journey06,
    color: '#673187', // Brand Purple (40%)
    navy: '#0A1F3D',
    icon: Shield,
  },
  {
    id: '07',
    year: '2026+',
    title: 'Advocacy, Digital & Economic Growth',
    desc: 'Expanding advocacy for human rights and inclusion, while scaling AI education, digital literacy, and economic empowerment programmes to prepare youth and women for the modern digital economy.',
    bullets: [
      'Human rights advocacy',
      'Digital & economic growth',
      'Institutional partnerships',
    ],
    image: journey07,
    color: '#00B83E', // Brand Green (30%)
    navy: '#0A1F3D',
    icon: Handshake,
  },
];

function JourneyTimeline() {
  const [revealed, setRevealed] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Drag to scroll handlers
  const onMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const onMouseLeave = () => {
    setIsDragging(false);
  };

  const onMouseUp = () => {
    setIsDragging(false);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 2; // Multiplier for scroll speed
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const ribbonColors = journeyMilestones.map((m) => m.color);

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="relative pt-28 sm:pt-32 pb-24 sm:pb-28 overflow-hidden"
      style={{ backgroundColor: '#FAF8F3' }} // light off-white
    >
      {/* ---------- CLASSICAL COLONNADE WATERMARK ---------- */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full pointer-events-none select-none"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        style={{ opacity: 0.035 }}
      >
        <defs>
          <pattern id="colonnade" x="0" y="0" width="200" height="900" patternUnits="userSpaceOnUse">
            {/* Column shaft */}
            <rect x="86" y="120" width="28" height="660" fill="#0A1F3D" />
            {/* Capital */}
            <rect x="70" y="90" width="60" height="30" fill="#0A1F3D" />
            <rect x="64" y="108" width="72" height="12" fill="#0A1F3D" />
            {/* Base */}
            <rect x="70" y="780" width="60" height="20" fill="#0A1F3D" />
            <rect x="62" y="800" width="76" height="14" fill="#0A1F3D" />
            {/* Fluting lines */}
            <line x1="94" y1="130" x2="94" y2="770" stroke="#FAF8F3" strokeWidth="1" />
            <line x1="100" y1="130" x2="100" y2="770" stroke="#FAF8F3" strokeWidth="1" />
            <line x1="106" y1="130" x2="106" y2="770" stroke="#FAF8F3" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="1600" height="900" fill="url(#colonnade)" />
      </svg>

      {/* Soft radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 40%, rgba(250,248,243,0.6) 100%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* ---------- HEADER (top-left aligned) ---------- */}
        <div className="max-w-3xl mb-14 sm:mb-20">
          {/* Badge slides in from left */}
          <motion.p
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: revealed ? 1 : 0, x: revealed ? 0 : -30 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: revealed ? 0.1 : 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-fgif-purple font-semibold text-[10px] tracking-[0.25em] uppercase mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-fgif-green animate-pulse" />
            Our Journey of Impact
          </motion.p>

          {/* Title slides up with blur-to-clear */}
          <motion.h2
            initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
            animate={{
              opacity: revealed ? 1 : 0,
              y: revealed ? 0 : 30,
              filter: revealed ? 'blur(0px)' : 'blur(8px)',
            }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: revealed ? 0.25 : 0 }}
            className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.05] tracking-tight"
          >
            From Vision to Impact:{' '}
            <span className="text-fgif-purple">
              Our Journey of Transformation
            </span>
          </motion.h2>

          {/* Description fades up last */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 20 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: revealed ? 0.4 : 0 }}
            className="mt-5 text-slate-600 leading-relaxed text-base sm:text-lg max-w-2xl"
          >
            A chronological timeline of Fortinova's growth — from our earliest pre-establishment
            initiatives to the programmes and partnerships shaping communities today.
          </motion.p>
        </div>

        {/* ---------- SCROLL CONTROLS (always visible) ---------- */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <p className="text-[10px] sm:text-xs font-heading font-bold tracking-[0.2em] uppercase text-slate-400">
            Drag or scroll the timeline
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('journey-scroll');
                if (!el) return;
                const card = el.querySelector<HTMLElement>('[data-journey-node]');
                const step = card ? card.offsetWidth : 240;
                el.scrollBy({ left: -step, behavior: 'smooth' });
              }}
              aria-label="Scroll timeline left"
              className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm text-slate-700 hover:bg-fgif-purple hover:text-white hover:border-fgif-purple transition-all flex items-center justify-center"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('journey-scroll');
                if (!el) return;
                const card = el.querySelector<HTMLElement>('[data-journey-node]');
                const step = card ? card.offsetWidth : 240;
                el.scrollBy({ left: step, behavior: 'smooth' });
              }}
              aria-label="Scroll timeline right"
              className="w-10 h-10 rounded-full bg-white border border-slate-200 shadow-sm text-slate-700 hover:bg-fgif-purple hover:text-white hover:border-fgif-purple transition-all flex items-center justify-center"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
        
        {/* ---------- HORIZONTAL SCROLLABLE ROADMAP ---------- */}
        <div
          id="journey-scroll"
          ref={scrollRef}
          onMouseDown={onMouseDown}
          onMouseLeave={onMouseLeave}
          onMouseUp={onMouseUp}
          onMouseMove={onMouseMove}
          className={`relative overflow-x-auto overflow-y-visible pb-4 [scrollbar-width:thin] [&::-webkit-scrollbar]:h-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-300 [&::-webkit-scrollbar-thumb]:rounded-full ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <div className="min-w-[1600px] relative pt-6 pb-2 select-none">

            {/* ============ TOP CALLOUTS (odd-numbered milestones) ============ */}
            <div
              className="grid gap-0"
              style={{ gridTemplateColumns: `repeat(${journeyMilestones.length}, minmax(0, 1fr))` }}
            >
              {journeyMilestones.map((item, index) => {
                const isTop = index % 2 === 0;
                if (!isTop) return <div key={item.id} />;
                return (
                  <motion.div
                    key={item.id}
                    data-journey-node
                    initial={{ opacity: 0, y: -40 }}
                    animate={{
                      opacity: revealed ? 1 : 0,
                      y: revealed ? (hovered === index ? -6 : 0) : -40,
                    }}
                    transition={{
                      opacity: {
                        delay: revealed ? 1.5 + index * 0.1 : 0,
                        duration: 0.5,
                      },
                      y: {
                        delay: revealed && hovered !== index ? 1.5 + index * 0.1 : 0,
                        duration: 0.7,
                        ease: [0.22, 1, 0.36, 1],
                        type: hovered === index ? 'spring' : 'tween',
                        stiffness: 300,
                        damping: 24,
                      },
                    }}
                    onMouseEnter={() => setHovered(index)}
                    onMouseLeave={() => setHovered(null)}
                    className="px-3 flex flex-col items-center"
                  >
                    {/* Index number */}
                    <span
                      className="font-heading font-extrabold text-3xl sm:text-4xl leading-none tracking-tight"
                      style={{ color: item.navy }}
                    >
                      {item.id}
                    </span>
                    <motion.span
                      animate={{
                        scale: hovered === index ? 1.05 : 1,
                        opacity: hovered === index ? 1 : 0.85,
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                      className="text-[10px] font-heading font-bold tracking-[0.2em] uppercase mt-1 px-2 py-0.5 rounded-full"
                      style={{
                        color: item.color,
                        backgroundColor: hovered === index ? `${item.color}18` : 'transparent',
                      }}
                    >
                      {item.year}
                    </motion.span>

                    {/* Title */}
                    <h3 className="font-heading font-bold text-base sm:text-lg text-slate-900 mt-3 text-center leading-snug">
                      {item.title}
                    </h3>

                    {/* Photo */}
                    <motion.div
                      className="mt-3 w-full rounded-lg overflow-hidden shadow-md border-2 border-white ring-1 ring-slate-200"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{
                        opacity: revealed ? 1 : 0,
                        scale: hovered === index ? 1.03 : revealed ? 1 : 0.85,
                        boxShadow:
                          hovered === index
                            ? `0 14px 36px -10px ${item.color}88`
                            : '0 4px 14px -4px rgba(10,31,61,0.15)',
                      }}
                      transition={{
                        opacity: { duration: 0.5, delay: revealed ? 1.9 + index * 0.1 : 0 },
                        scale: {
                          delay: revealed && hovered !== index ? 1.9 + index * 0.1 : 0,
                          type: 'spring',
                          stiffness: 220,
                          damping: 20,
                        },
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-48 sm:h-56 object-cover transition-transform duration-700"
                        style={{
                          transform: hovered === index ? 'scale(1.08)' : 'scale(1)',
                        }}
                      />
                    </motion.div>

                    {/* Bullets */}
                    <ul className="mt-3 space-y-1.5 text-left">
                      {item.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-1.5 text-[11px] sm:text-xs text-slate-600 leading-snug"
                        >
                          <span
                            className="w-1 h-1 rounded-full mt-1.5 shrink-0"
                            style={{ backgroundColor: item.color }}
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Vertical connector */}
                    <div
                      className="w-[2px] flex-1 mt-3 rounded-full"
                      style={{
                        backgroundColor: item.color,
                        minHeight: '48px',
                      }}
                    />
                  </motion.div>
                );
              })}
            </div>

            {/* ============ CONTINUOUS RIBBON TRACK ============ */}
            <div className="relative my-2">
              {/* Ribbon body — dynamically generated multi-part gradient with concave notch on right */}
              {/* Ambient glow behind the ribbon — pulses after reveal */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: revealed ? [0.35, 0.7, 0.35] : 0,
                  scaleX: revealed ? 1 : 0,
                }}
                transition={{
                  scaleX: { duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: revealed ? 0.3 : 0 },
                  opacity: { duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 1.8 },
                }}
                style={{
                  background:
                    'linear-gradient(90deg, rgba(230,179,37,0.35), rgba(184,51,47,0.35), rgba(212,138,32,0.35), rgba(30,125,79,0.35), rgba(27,111,168,0.35), rgba(103,49,135,0.35), rgba(139,92,246,0.35))',
                  filter: 'blur(16px)',
                  transformOrigin: 'left center',
                }}
              />

              {/* Ribbon body */}
              <motion.div
                initial={{ scaleX: 0, opacity: 0, filter: 'blur(4px)' }}
                animate={{
                  scaleX: revealed ? 1 : 0,
                  opacity: revealed ? 1 : 0,
                  filter: revealed ? 'blur(0px)' : 'blur(4px)',
                }}
                transition={{
                  scaleX: { duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: revealed ? 0.7 : 0 },
                  opacity: { duration: 0.6, delay: revealed ? 0.7 : 0 },
                  filter: { duration: 0.8, delay: revealed ? 0.7 : 0 },
                }}
                style={{
                  transformOrigin: 'left center',
                  background: `linear-gradient(90deg, ${ribbonColors
                    .map((c, i) => {
                      const seg = 100 / ribbonColors.length;
                      return `${c} ${i * seg}%, ${c} ${(i + 1) * seg}%`;
                    })
                    .join(', ')})`,
                  clipPath:
                    'polygon(0 0, 100% 0, 100% 50%, calc(100% - 28px) 50%, 100% 100%, 0 100%)',
                }}
                className="relative h-14 sm:h-16 shadow-[0_10px_30px_-10px_rgba(10,31,61,0.25)]"
              >
                {/* Shimmer sweep across the ribbon — one-time after reveal */}
                {revealed && (
                  <motion.div
                    className="absolute inset-y-0 w-32 pointer-events-none"
                    initial={{ x: '-160px' }}
                    animate={{ x: '1600px' }}
                    transition={{ duration: 2.2, ease: 'easeInOut', delay: 1.6 }}
                    style={{
                      background:
                        'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)',
                      skewX: -20,
                    }}
                  />
                )}
                {/* Subtle top highlight */}
                <div className="absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />
              </motion.div>

              {/* Circular badges — absolutely centered over the ribbon */}
              <div
                className="absolute inset-0 grid pointer-events-none"
                style={{ gridTemplateColumns: `repeat(${journeyMilestones.length}, minmax(0, 1fr))` }}
              >
                {journeyMilestones.map((item, index) => {
                  const Icon = item.icon;
                  const isHovered = hovered === index;
                  return (
                    <motion.div
                      key={`node-${item.id}`}
                      initial={{ scale: 0, opacity: 0, y: -20 }}
                      animate={{
                        scale: revealed ? 1 : 0,
                        opacity: revealed ? 1 : 0,
                        y: revealed ? 0 : -20,
                      }}
                      transition={{
                        scale: {
                          delay: revealed ? 1.15 + index * 0.09 : 0,
                          type: 'spring',
                          stiffness: 240,
                          damping: 12,
                        },
                        opacity: { duration: 0.4, delay: revealed ? 1.15 + index * 0.09 : 0 },
                        y: {
                          delay: revealed ? 1.15 + index * 0.09 : 0,
                          type: 'spring',
                          stiffness: 260,
                          damping: 18,
                        },
                      }}
                      className="flex items-center justify-center"
                    >
                      {/* Pulsing halo behind the node — infinite gentle pulse after reveal */}
                      {revealed && (
                        <motion.span
                          className="absolute w-14 h-14 sm:w-16 sm:h-16 rounded-full pointer-events-none"
                          style={{ backgroundColor: `${item.color}33` }}
                          animate={{
                            scale: isHovered ? [1.4, 1.6, 1.4] : [1.2, 1.5, 1.2],
                            opacity: isHovered ? [0.7, 0.9, 0.7] : [0.4, 0.6, 0.4],
                          }}
                          transition={{
                            duration: 2.4,
                            repeat: Infinity,
                            ease: 'easeInOut',
                            delay: index * 0.2,
                          }}
                        />
                      )}

                      <motion.div
                        animate={{
                          scale: isHovered ? 1.15 : 1,
                          y: isHovered ? -3 : 0,
                        }}
                        transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                        className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white flex items-center justify-center cursor-pointer"
                        style={{
                          boxShadow: isHovered
                            ? `0 12px 32px -8px rgba(10,31,61,0.5), 0 0 0 6px ${item.color}44`
                            : `0 8px 24px -8px rgba(10,31,61,0.35), 0 0 0 4px ${item.color}22`,
                        }}
                        onMouseEnter={() => setHovered(index)}
                        onMouseLeave={() => setHovered(null)}
                      >
                        <motion.div
                          animate={{ rotate: isHovered ? [0, -8, 8, 0] : 0 }}
                          transition={{ duration: 0.6 }}
                        >
                          <Icon size={26} style={{ color: item.navy }} strokeWidth={1.8} />
                        </motion.div>
                        {/* Small color accent dot */}
                        <span
                          className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
                          style={{ backgroundColor: item.color }}
                        />
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* ============ BOTTOM CALLOUTS (even-numbered milestones) ============ */}
            <div
              className="grid gap-0"
              style={{ gridTemplateColumns: `repeat(${journeyMilestones.length}, minmax(0, 1fr))` }}
            >
              {journeyMilestones.map((item, index) => {
                const isTop = index % 2 === 0;
                if (isTop) return <div key={item.id} />;
                return (
                  <motion.div
                    key={item.id}
                    data-journey-node
                    initial={{ opacity: 0, y: 40 }}
                    animate={{
                      opacity: revealed ? 1 : 0,
                      y: revealed ? (hovered === index ? 6 : 0) : 40,
                    }}
                    transition={{
                      opacity: {
                        delay: revealed ? 1.5 + index * 0.1 : 0,
                        duration: 0.5,
                      },
                      y: {
                        delay: revealed && hovered !== index ? 1.5 + index * 0.1 : 0,
                        duration: 0.7,
                        ease: [0.22, 1, 0.36, 1],
                        type: hovered === index ? 'spring' : 'tween',
                        stiffness: 300,
                        damping: 24,
                      },
                    }}
                    onMouseEnter={() => setHovered(index)}
                    onMouseLeave={() => setHovered(null)}
                    className="px-3 flex flex-col items-center"
                  >
                    {/* Vertical connector */}
                    <div
                      className="w-[2px] rounded-full"
                      style={{
                        backgroundColor: item.color,
                        minHeight: '48px',
                      }}
                    />

                    {/* Bullets */}
                    <ul className="mt-3 space-y-1.5 text-left">
                      {item.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-1.5 text-[11px] sm:text-xs text-slate-600 leading-snug"
                        >
                          <span
                            className="w-1 h-1 rounded-full mt-1.5 shrink-0"
                            style={{ backgroundColor: item.color }}
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Photo */}
                    <motion.div
                      className="mt-3 w-full rounded-lg overflow-hidden shadow-md border-2 border-white ring-1 ring-slate-200"
                      initial={{ opacity: 0, scale: 0.85 }}
                      animate={{
                        opacity: revealed ? 1 : 0,
                        scale: hovered === index ? 1.03 : revealed ? 1 : 0.85,
                        boxShadow:
                          hovered === index
                            ? `0 14px 36px -10px ${item.color}88`
                            : '0 4px 14px -4px rgba(10,31,61,0.15)',
                      }}
                      transition={{
                        opacity: { duration: 0.5, delay: revealed ? 1.9 + index * 0.1 : 0 },
                        scale: {
                          delay: revealed && hovered !== index ? 1.9 + index * 0.1 : 0,
                          type: 'spring',
                          stiffness: 220,
                          damping: 20,
                        },
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-48 sm:h-56 object-cover transition-transform duration-700"
                        style={{
                          transform: hovered === index ? 'scale(1.08)' : 'scale(1)',
                        }}
                      />
                    </motion.div>

                    {/* Title */}
                    <h3 className="font-heading font-bold text-base sm:text-lg text-slate-900 mt-3 text-center leading-snug">
                      {item.title}
                    </h3>

                    {/* Year + index anchored at bottom */}
                    <motion.span
                      animate={{
                        scale: hovered === index ? 1.05 : 1,
                        opacity: hovered === index ? 1 : 0.85,
                      }}
                      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                      className="text-[10px] font-heading font-bold tracking-[0.2em] uppercase mt-1 px-2 py-0.5 rounded-full"
                      style={{
                        color: item.color,
                        backgroundColor: hovered === index ? `${item.color}18` : 'transparent',
                      }}
                    >
                      {item.year}
                    </motion.span>
                    <span
                      className="font-heading font-extrabold text-3xl sm:text-4xl leading-none tracking-tight mt-1"
                      style={{ color: item.navy }}
                    >
                      {item.id}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* (removed — the scroll controls above already communicate this) */}
      </div>
    </section>
  );
}

// ---------- CONTACT ----------
function Contact({
  donateOpen,
  onOpenDonate,
  onCloseDonate,
}: {
  donateOpen: boolean;
  onOpenDonate: () => void;
  onCloseDonate: () => void;
}) {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      className="pt-24 pb-40 sm:pt-32 sm:pb-56 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative rounded-[2rem] sm:rounded-[2.5rem] bg-gradient-to-br from-[#06361f] via-[#2a1245] to-[#1a0f2e] text-white shadow-[0_30px_80px_-20px_rgba(103,49,135,0.4)] overflow-hidden">
          {/* Background ambience */}
          <div className="absolute -top-40 -right-40 w-[32rem] h-[32rem] rounded-full bg-fgif-purple/30 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-40 -left-40 w-[32rem] h-[32rem] rounded-full bg-fgif-green/25 blur-3xl pointer-events-none" />

          {/* Logo watermark */}
          <img
            src={logo}
            alt=""
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[22rem] h-[22rem] md:w-[30rem] md:h-[30rem] object-contain opacity-[0.04] pointer-events-none select-none"
          />
          <div
            className="absolute inset-0 opacity-[0.08] pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(255,255,255,0.9) 1px, transparent 1px)',
              backgroundSize: '32px 32px',
            }}
          />

          <div className="relative p-6 sm:p-10 md:p-14 lg:p-16">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto mb-12">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-fgif-amber font-semibold text-[11px] tracking-[0.2em] uppercase mb-5"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-fgif-green animate-pulse" />
                Get Involved
              </motion.p>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 }}
                className="font-heading text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight"
              >
                Join Us in{' '}
                <span className="text-fgif-amber">
                  Transforming Lives
                </span>
                
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="mt-5 text-white/80 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto"
              >
                Whether you are a partner, donor, volunteer, or someone seeking free confidential
                counselling — we are here for you.
              </motion.p>
            </div>

            {/* Ways to engage — cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {[
                {
                  icon: Handshake,
                  title: 'Partner With Us',
                  desc: 'Institutional, government & NGO partnerships.',
                  href: 'mailto:Fortinovafoundation@gmail.com?subject=Partnership%20Enquiry&body=Hello%20Fortinova%20Team%2C%0A%0AI%20am%20interested%20in%20partnering%20with%20your%20organization.%20Here%20are%20my%20details%3A%0A%0AName%3A%20%0AAge%3A%20%0ASex%3A%20%0AContact%20Number%3A%20%0AOrganization%2FInstitution%3A%20%0ALocation%3A%20%0A%0AHow%20I%20would%20like%20to%20partner%3A%20%0A%0AThank%20you.',
                  accent: 'from-fgif-amber to-[#ffcf70]',
                  hoverBorder: 'hover:border-fgif-amber/60',
                  hoverGlow: 'group-hover:shadow-fgif-amber/40',
                  meta: 'Reply within 48 hrs',
                },
                {
                  icon: Heart,
                  title: 'Donate',
                  desc: 'Fund counselling, training & community outreach.',
                  href: '#donate',
                  accent: 'from-fgif-crimson to-[#ff6b8a]',
                  hoverBorder: 'hover:border-fgif-crimson/60',
                  hoverGlow: 'group-hover:shadow-fgif-crimson/40',
                  meta: '100% goes to programmes',
                  onClick: () => onOpenDonate(),
                },
                {
                  icon: Users,
                  title: 'Volunteer',
                  desc: 'Give your time, skills or expertise to our work.',
                  href: 'mailto:Fortinovafoundation@gmail.com?subject=Volunteer%20Application&body=Hello%20Fortinova%20Team%2C%0A%0AI%20would%20love%20to%20volunteer%20with%20your%20organization.%20Here%20are%20my%20details%3A%0A%0AName%3A%20%0AAge%3A%20%0ASex%3A%20%0AContact%20Number%3A%20%0AEmail%20Address%3A%20%0AOccupation%2FSkills%3A%20%0ALocation%3A%20%0A%0AWhy%20I%20want%20to%20volunteer%3A%20%0A%0AThank%20you.',
                  accent: 'from-fgif-green to-[#34d36a]',
                  hoverBorder: 'hover:border-fgif-green/60',
                  hoverGlow: 'group-hover:shadow-fgif-green/40',
                  meta: 'Remote & on-site roles',
                },
                {
                  icon: Sparkles,
                  title: 'Free Counselling',
                  desc: 'Confidential support, available at no cost.',
                  href: 'tel:+2349078957337',
                  accent: 'from-fgif-purple to-[#9d5dc7]',
                  hoverBorder: 'hover:border-fgif-purple/60',
                  hoverGlow: 'group-hover:shadow-fgif-purple/40',
                  meta: '24/7 · Confidential',
                },
              ].map((c, i) => {
                const Icon = c.icon;
                return (
                  <motion.a
                    key={c.title}
                    href={c.href}
                    id={c.title === 'Donate' ? 'donate-card' : undefined}
                    onClick={(e) => {
                      if (c.onClick) {
                        e.preventDefault();
                        c.onClick();
                      }
                    }}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -6 }}
                    className={`group relative rounded-2xl bg-white/[0.06] backdrop-blur-sm border border-white/10 ${c.hoverBorder} hover:bg-white/[0.1] transition-all duration-300 p-5 sm:p-6 overflow-hidden text-left`}
                  >
                    {/* Corner HUD brackets */}
                    <span className="absolute top-2 left-2 w-3 h-3 border-t border-l border-white/20 group-hover:border-white/60 transition-colors pointer-events-none" />
                    <span className="absolute top-2 right-2 w-3 h-3 border-t border-r border-white/20 group-hover:border-white/60 transition-colors pointer-events-none" />
                    <span className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-white/20 group-hover:border-white/60 transition-colors pointer-events-none" />
                    <span className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-white/20 group-hover:border-white/60 transition-colors pointer-events-none" />

                    {/* Icon */}
                    <div
                      className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${c.accent} flex items-center justify-center text-white shadow-lg ${c.hoverGlow} group-hover:scale-110 transition-all duration-300`}
                    >
                      <Icon size={22} />
                    </div>

                    <h3 className="relative mt-5 font-heading font-semibold text-base sm:text-lg text-white leading-snug">
                      {c.title}
                    </h3>
                    <p className="relative mt-1.5 text-sm text-white/65 group-hover:text-white/80 leading-relaxed transition-colors">
                      {c.desc}
                    </p>

                    <div className="relative mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                      <span className="text-[10px] font-heading font-bold tracking-widest uppercase text-white/40">
                        {c.meta}
                      </span>
                      <ArrowRight
                        size={14}
                        className="text-white/40 group-hover:text-white group-hover:translate-x-1 transition-all"
                      />
                    </div>
                  </motion.a>
                );
              })}
            </div>

            {/* Divider */}
            <div className="relative my-10 sm:my-12 flex items-center gap-4">
              <span className="flex-1 h-px bg-gradient-to-r from-transparent via-white/20 to-white/20" />
              <span className="text-[10px] font-heading font-bold tracking-[0.3em] uppercase text-white/40">
                Or reach us directly
              </span>
              <span className="flex-1 h-px bg-gradient-to-l from-transparent via-white/20 to-white/20" />
            </div>

            {/* Direct contact — 2 buttons */}
            <div className="relative flex flex-col sm:flex-row flex-wrap justify-center items-stretch sm:items-center gap-3 sm:gap-4">
              <motion.a
                href="mailto:Fortinovafoundation@gmail.com"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -2 }}
                className="group w-full sm:w-auto inline-flex items-center gap-3 px-5 sm:px-8 py-3.5 sm:py-4 rounded-2xl sm:rounded-full bg-fgif-amber text-slate-950 font-heading font-semibold shadow-xl shadow-fgif-amber/20 hover:brightness-105 transition-all text-sm sm:text-base"
              >
                <span className="w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-slate-950 text-fgif-amber flex items-center justify-center shrink-0 group-hover:rotate-6 transition-transform">
                  <Mail size={18} className="sm:w-4 sm:h-4" />
                </span>
                <span className="text-left flex-1 min-w-0">
                  <span className="block text-[10px] uppercase tracking-widest opacity-70 font-bold mb-0.5">
                    Email
                  </span>
                  <span className="block leading-tight break-all text-[13px] sm:text-base">
                    Fortinovafoundation@gmail.com
                  </span>
                </span>
              </motion.a>

              <motion.a
                href="tel:+2349078957337"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 }}
                whileHover={{ y: -2 }}
                className="group w-full sm:w-auto inline-flex items-center gap-3 px-5 sm:px-8 py-3.5 sm:py-4 rounded-2xl sm:rounded-full bg-fgif-green text-white font-heading font-semibold shadow-xl shadow-fgif-green/20 hover:brightness-110 transition-all text-sm sm:text-base"
              >
                <span className="w-10 h-10 sm:w-8 sm:h-8 rounded-full bg-white text-fgif-green flex items-center justify-center shrink-0 group-hover:rotate-6 transition-transform">
                  <Phone size={18} className="sm:w-4 sm:h-4" />
                </span>
                <span className="text-left flex-1 min-w-0">
                  <span className="block text-[10px] uppercase tracking-widest opacity-70 font-bold mb-0.5">
                    Call / WhatsApp
                  </span>
                  <span className="block leading-tight text-[13px] sm:text-base">
                    (+234) 90-789-57337
                  </span>
                </span>
              </motion.a>
            </div>

            {/* Reassurance line */}
            <p className="relative mt-8 text-center text-[11px] sm:text-xs text-white/50 tracking-wide">
              <Shield size={12} className="inline mr-1.5 -mt-0.5" />
              All enquiries are confidential. Counselling is free and available 24/7.
            </p>
          </div>
        </div>
      </div>

      <DonationModal open={donateOpen} onClose={onCloseDonate} />
    </motion.section>
  );
}

// ---------- FOOTER ----------
function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-14 relative overflow-hidden">
      {/* Logo watermark */}
      <img
        src={logo}
        alt=""
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[20rem] h-[20rem] md:w-[28rem] md:h-[28rem] object-contain opacity-[0.03] pointer-events-none select-none"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-3 gap-10">
        <div>
          <FortinovaLogo light />
          <p className="text-sm leading-relaxed mt-4">
            Inspire minds. Advance Human Well-being. Transform the Future.
          </p>
        </div>

        <div className="text-sm space-y-2.5">
          <p className="text-white font-heading font-semibold mb-3">Contact Details</p>
          <a
            href="mailto:Fortinovafoundation@gmail.com"
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <Mail size={15} className="text-fgif-amber" /> Fortinovafoundation@gmail.com
          </a>
          <a
            href="tel:+2349078957337"
            className="flex items-center gap-2 hover:text-white transition-colors"
          >
            <Phone size={15} className="text-fgif-green" /> (+234) 90-789-57337
          </a>
          <p className="flex items-center gap-2">
            <MapPin size={15} className="text-fgif-crimson" /> Nigeria
          </p>
        </div>

        <div className="text-sm md:text-right flex flex-col justify-between">
          <div>
            <p className="text-white font-heading font-semibold mb-2">Quick Links</p>
            <div className="flex md:justify-end gap-4 text-xs">
              {[
                { label: 'About', href: '#about' },
                { label: 'Objectives', href: '#objectives' },
                { label: 'Programmes', href: '#programmes' },
                { label: 'Values', href: '#values' },
                { label: 'Blog', href: '#blog' },
                { label: 'Contact', href: '#contact' },
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={(e) => {
                    e.preventDefault();
                    const id = l.href.replace('#', '');
                    const el = document.getElementById(id);
                    if (!el) return;
                    const y =
                      el.getBoundingClientRect().top + window.scrollY - 100;
                    window.scrollTo({ top: y, behavior: 'smooth' });
                  }}
                  className="hover:text-white"
                >
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <p className="text-slate-500 mt-6">
            © {new Date().getFullYear()} Fortinova Global Impact Foundation. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// ---------- ANNIVERSARY MODAL ----------
function AnniversaryModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Close on Escape, lock body scroll while open
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  // Play the video when the modal opens, pause + reset when it closes
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (open) {
      // play() may be blocked until the user gesture from opening the modal resolves
      video.play().catch(() => {
        /* Autoplay blocked — the native controls remain available */
      });
    } else {
      video.pause();
      video.currentTime = 0;
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-[#0b1320]/85 backdrop-blur-md"
          />

          {/* Modal shell */}
          <motion.div
            key="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Fortinova 1st Anniversary"
            className="fixed inset-0 z-[101] flex items-center justify-center p-3 sm:p-6"
          >
            <div className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-2xl sm:rounded-[28px] bg-[#0f172a] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] ring-1 ring-white/10 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              {/* Close button */}
              <button
                onClick={onClose}
                aria-label="Close"
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md ring-1 ring-white/20 flex items-center justify-center transition"
              >
                <X size={18} />
              </button>

              {/* Header */}
              <div className="relative px-5 sm:px-10 pt-10 sm:pt-12 pb-4 sm:pb-6 text-center">
                <p className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-fgif-amber/15 border border-fgif-amber/40 text-fgif-amber font-heading font-semibold text-[10px] sm:text-[11px] tracking-[0.2em] uppercase mb-4">
                  <Sparkles size={12} /> Fortinova • One Year
                </p>

                <h2 className="font-heading text-2xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.1] tracking-tight">
                  One year of{' '}
                  <span className="bg-gradient-to-r from-fgif-amber via-fgif-amber to-fgif-green bg-clip-text text-transparent">
                    inspiring minds
                  </span>
                  .
                </h2>

                <p className="mt-3 sm:mt-4 text-sm sm:text-base text-white/70 leading-relaxed max-w-2xl mx-auto">
                  Since 30 May 2025, Fortinova has walked alongside caregivers, children and
                  communities — breaking stigma, building skills and restoring hope. This film
                  captures just a fragment of what we've built together. Thank you for being part
                  of the journey.
                </p>
              </div>

              {/* Video — manual playback, no autoplay, no loop */}
              <div className="relative px-3 sm:px-8 pb-2">
                <div className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-black shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] ring-1 ring-white/10">
                  <video
                    ref={videoRef}
                    src={anniversaryVideo}
                    controls
                    autoPlay
                    muted
                    playsInline
                    preload="metadata"
                    className="w-full aspect-video object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-xl sm:rounded-2xl ring-1 ring-inset ring-fgif-amber/20" />
                </div>
              </div>

              {/* Footer */}
              <div className="relative px-5 sm:px-10 pt-4 pb-6 sm:pb-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
                <p className="text-[10px] sm:text-[11px] uppercase tracking-widest text-white/40 font-semibold text-center sm:text-left">
                  Fortinova Global Impact Foundation
                  <span className="mx-2 text-white/20">·</span>
                  Est. 30 May 2025
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                  <button
                    onClick={onClose}
                    className="px-4 sm:px-5 py-2.5 rounded-full text-xs font-heading font-semibold text-white/70 hover:text-white hover:bg-white/10 transition"
                  >
                    Close
                  </button>
                  <a
                    href="#contact"
                    onClick={onClose}
                    className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-gradient-to-r from-fgif-purple to-fgif-purple-dark text-white font-heading font-semibold text-xs sm:text-sm shadow-lg shadow-fgif-purple/40 hover:brightness-110 transition"
                  >
                    Partner With Us
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ---------- BLOG MODAL ----------
function BlogModal({ post, onClose }: { post: any | null; onClose: () => void }) {
  useEffect(() => {
    if (!post) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [post, onClose]);

  return (
    <AnimatePresence>
      {post && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[150] bg-slate-900/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[151] flex items-center justify-center p-3 sm:p-6 pointer-events-none"
          >
            <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl pointer-events-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 flex items-center justify-center transition"
              >
                <X size={18} />
              </button>
              
              <div className="w-full h-64 sm:h-80 relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-fgif-amber text-slate-950 text-[10px] font-heading font-bold uppercase tracking-wider mb-3">
                    {post.category}
                  </span>
                  <h2 className="font-heading text-2xl sm:text-4xl font-bold text-white leading-tight">
                    {post.title}
                  </h2>
                </div>
              </div>
              
              <div className="p-6 sm:p-10">
                <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-6 pb-6 border-b border-slate-100">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.author}</span>
                </div>
                <div className="prose prose-slate max-w-none prose-p:leading-relaxed prose-a:text-fgif-purple">
                  {post.content.split('\n\n').map((paragraph: string, idx: number) => (
                    <p key={idx} className="mb-4 text-slate-600 leading-relaxed text-sm sm:text-base">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ---------- BLOG SECTION ----------
const blogPosts = [
  {
    id: 'b1',
    title: 'Understanding Caregiver Trauma and Burnout',
    category: 'Mental Health',
    date: 'May 15, 2026',
    author: 'Marvellous Ojinkeya',
    image: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?q=80&w=1000&auto=format&fit=crop', // Replace with your image
    excerpt: 'Caregivers give so much of themselves that they often forget to care for their own minds. Here is how we can support them.',
    content: 'Caregivers are the backbone of our communities, but they carry heavy emotional loads. When we talk about mental health, we often focus on the children or the vulnerable populations, but rarely on the parents and caregivers who support them.\n\nThe truth is, trauma is contagious. When you care for someone who has experienced trauma, you absorb some of that pain. This is why our Amplify programme doesn\'t just teach caregivers how to help their children; it creates a safe space for them to process their own emotions.\n\nIf you are a caregiver, remember that you cannot pour from an empty cup. Taking time for your own mental well-being isn\'t selfish—it is a necessary part of being able to care for others.',
  },
  {
    id: 'b2',
    title: 'The Future of AI for Underserved Communities',
    category: 'Technology',
    date: 'April 28, 2026',
    author: 'Favour Anaebo',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop', // Replace with your image
    excerpt: 'We are introducing AI literacy to students who have never used a computer. Here is why it matters for the future.',
    content: 'Artificial Intelligence is not just for tech hubs in Silicon Valley. It is the future of work, education, and healthcare worldwide. But if we are not careful, the digital divide will widen, leaving vulnerable communities further behind.\n\nOur AI Education Initiative was born out of a simple question: How do we prepare youth who don\'t have access to computers for a world where AI is everywhere?\n\nThe answer is early exposure, intentional mentorship, and practical, hands-on learning. We are breaking down the barriers to entry so that young people in underserved communities understand that they have a place in the digital economy.',
  },
  {
    id: 'b3',
    title: 'Breaking the Stigma: Why We Talk About Suicide',
    category: 'Advocacy',
    date: 'March 10, 2026',
    author: 'Tunani Jude Bulus',
    image: 'https://images.unsplash.com/photo-1473186578172-c141e6798cf4?q=80&w=1000&auto=format&fit=crop', // Replace with your image
    excerpt: 'With over 720,000 lives lost to suicide worldwide each year, silence is no longer an option. Here is how we approach prevention.',
    content: 'Silence is dangerous. For too long, mental health has been treated as a taboo subject, something to be hidden away. But when we refuse to talk about suicide, we create a barrier for those who are struggling to reach out for help.\n\nFortinova\'s 24/7 free counselling initiative was created precisely because we believe that timely, confidential support can be the difference between despair and survival.\n\nEvery conversation we start, every stigma we break, is a step toward a world where mental health is treated with the same urgency and compassion as physical health. We cannot afford to stay silent.',
  }
];

function BlogSection({ onReadPost }: { onReadPost: (post: any) => void }) {
  return (
    <section id="blog" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <p className="text-fgif-purple font-semibold text-sm tracking-wider uppercase mb-2">
              Latest Insights
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold text-slate-900">
              Stories of Impact
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              Read the latest news, mental health insights, and community stories straight from the Fortinova team.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col"
              onClick={() => onReadPost(post)}
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-white/90 backdrop-blur text-slate-900 text-[10px] font-heading font-bold uppercase tracking-wider shadow-sm">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-3">
                  <span>{post.date}</span>
                </div>
                <h3 className="font-heading text-xl font-bold text-slate-900 leading-snug group-hover:text-fgif-purple transition-colors mb-3">
                  {post.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center gap-2 text-sm font-heading font-semibold text-fgif-purple mt-auto">
                  Read Article
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

// ---------- APP ----------
export default function App() {
  const [navForceHidden, setNavForceHidden] = useState(false);
  const [anniversaryOpen, setAnniversaryOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [evolutionOpen, setEvolutionOpen] = useState(false);
  const [donateOpen, setDonateOpen] = useState(false);
  const [selectedBlogPost, setSelectedBlogPost] = useState<any | null>(null);

  useEffect(() => {
    const MIN_DISPLAY_MS = 1000; // loader stays up at least 1 second
    const MAX_DISPLAY_MS = 3500; // never longer than 3.5 seconds
    const startTime = Date.now();
    let done = false;

    const hideLoader = () => {
      if (done) return;
      done = true;
      const elapsed = Date.now() - startTime;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
      setTimeout(() => {
        setLoading(false);
        // Trigger the evolution popup right after the loader fades
        setTimeout(() => setEvolutionOpen(true), 400);
      }, remaining);
    };

    const handleLoad = () => hideLoader();

    if (document.readyState === 'complete') {
      hideLoader();
    } else {
      window.addEventListener('load', handleLoad);
    }

    const failsafe = setTimeout(hideLoader, MAX_DISPLAY_MS);

    return () => {
      window.removeEventListener('load', handleLoad);
      clearTimeout(failsafe);
    };
  }, []);

  // Lock scroll while loading
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [loading]);

  return (
    <div className="min-h-screen bg-white">
      <SiteLoader visible={loading} />

      <Navbar
        forceHidden={navForceHidden}
        onScrollUp={() => setNavForceHidden(false)}
        onOpenDonate={() => setDonateOpen(true)}
      />
      <main>
        <Hero
          onInteract={() => setNavForceHidden(true)}
          onOpenAnniversary={() => setAnniversaryOpen(true)}
          onOpenDonate={() => setDonateOpen(true)}
        />
        <About />
        <Objectives />
        <Programmes />
        <JourneyTimeline />
        <Values />
        <DirectorQuote />
        <BlogSection onReadPost={setSelectedBlogPost} />
        <Contact
          donateOpen={donateOpen}
          onOpenDonate={() => setDonateOpen(true)}
          onCloseDonate={() => setDonateOpen(false)}
        />
      </main>
      <Footer />

      <AnniversaryModal
        open={anniversaryOpen}
        onClose={() => setAnniversaryOpen(false)}
      />

      <BrandEvolutionModal
        open={evolutionOpen}
        onClose={() => setEvolutionOpen(false)}
      />

      <DonationModal
        open={donateOpen}
        onClose={() => setDonateOpen(false)}
      />

      <BlogModal
        post={selectedBlogPost}
        onClose={() => setSelectedBlogPost(null)}
      />
    </div>
  );
}