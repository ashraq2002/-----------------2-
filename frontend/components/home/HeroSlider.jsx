import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  ArrowLeft
} from "lucide-react";
const HERO_SLIDES = [
  {
    id: "prop-1",
    title: "\u0648\u06CC\u0644\u0627\u06CC \u0641\u0648\u0642\u200C\u0627\u0644\u0639\u0627\u062F\u0647 \u0645\u062F\u0631\u0646 \u062F\u0631 \u0634\u0647\u0631 \u0646\u0648 \u0647\u0631\u0627\u062A",
    typeId: "house",
    typeLabel: "\u062E\u0627\u0646\u0647 (\u0648\u06CC\u0644\u0627\u06CC\u06CC)",
    priceUSD: 22e4,
    priceAFN: 154e5,
    areaSqm: 450,
    areaText: "\u06F4\u06F5\u06F0 \u0645\u062A\u0631 \u0645\u0631\u0628\u0639 (\u06F4.\u06F5 \u0628\u0633\u0648\u0647)",
    district: "\u0634\u0647\u0631 \u0646\u0648 - \u062C\u0627\u062F\u0647 \u0648\u0644\u0627\u06CC\u062A",
    shortDesc: "\u0648\u06CC\u0644\u0627\u06CC \u06F4 \u0627\u062A\u0627\u0642 \u062E\u0648\u0627\u0628\u0647 \u0646\u0648\u0633\u0627\u0632 \u0628\u0627 \u062D\u06CC\u0627\u0637 \u0645\u0634\u062C\u0631 \u0648 \u0627\u0633\u062A\u062E\u0631 \u062F\u0631 \u0628\u0647\u062A\u0631\u06CC\u0646 \u0645\u0648\u0642\u0639\u06CC\u062A \u0647\u0631\u0627\u062A.",
    officeName: "\u062F\u0641\u062A\u0631 \u0645\u0639\u0627\u0645\u0644\u0627\u062A \u0622\u0631\u06CC\u0627 \u0647\u0631\u0627\u062A",
    officeIsApproved: true,
    imageUrl: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85",
    rooms: 4
  },
  {
    id: "prop-2",
    title: "\u0622\u067E\u0627\u0631\u062A\u0645\u0627\u0646 \u0646\u0648\u0633\u0627\u0632 \u0648 \u0622\u0641\u062A\u0627\u0628\u200C\u06AF\u06CC\u0631 \u0628\u0627 \u0646\u0645\u0627\u06CC \u0645\u0631\u0645\u0631",
    typeId: "apartment",
    typeLabel: "\u0622\u067E\u0627\u0631\u062A\u0645\u0627\u0646",
    priceUSD: 85e3,
    priceAFN: 595e4,
    areaSqm: 180,
    areaText: "\u06F1\u06F8\u06F0 \u0645\u062A\u0631 \u0645\u0631\u0628\u0639",
    district: "\u0646\u0627\u062D\u06CC\u0647 \u06F4 - \u0628\u06A9\u0631\u0622\u0628\u0627\u062F",
    shortDesc: "\u0622\u067E\u0627\u0631\u062A\u0645\u0627\u0646 \u06F3 \u0627\u062A\u0627\u0642 \u062E\u0648\u0627\u0628\u0647 \u0628\u0627 \u0622\u0633\u0627\u0646\u0633\u0648\u0631 \u0627\u06CC\u062A\u0627\u0644\u06CC\u0627\u06CC\u06CC \u0648 \u0686\u0634\u0645\u200C\u0627\u0646\u062F\u0627\u0632 \u0639\u0627\u0644\u06CC \u0634\u0647\u0631 \u0647\u0631\u0627\u062A.",
    officeName: "\u0631\u0647\u0646\u0645\u0627\u06CC \u0645\u0639\u0627\u0645\u0644\u0627\u062A \u0627\u0644\u0645\u0627\u0633",
    officeIsApproved: true,
    imageUrl: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2000&q=85",
    rooms: 3
  },
  {
    id: "prop-5",
    title: "\u0628\u0627\u063A \u0648 \u0648\u06CC\u0644\u0627\u06CC \u062A\u0641\u0631\u06CC\u062D\u06CC \u0633\u0631\u0633\u0628\u0632 \u062F\u0631 \u0648\u0644\u0627\u06CC\u062A \u0647\u0631\u0627\u062A",
    typeId: "garden",
    typeLabel: "\u0628\u0627\u063A \u0648 \u0648\u06CC\u0644\u0627",
    priceUSD: 14e4,
    priceAFN: 98e5,
    areaSqm: 1200,
    areaText: "\u06F1,\u06F2\u06F0\u06F0 \u0645\u062A\u0631 \u0645\u0631\u0628\u0639 (\u06F1.\u06F2 \u062C\u0631\u06CC\u0628)",
    district: "\u0648\u0644\u0633\u0648\u0627\u0644\u06CC \u06AF\u0630\u0631\u0647",
    shortDesc: "\u0628\u0627\u063A \u0633\u0631\u0633\u0628\u0632 \u0628\u0627 \u062F\u0631\u062E\u062A\u0627\u0646 \u0645\u06CC\u0648\u0647 \u0628\u0627\u0631\u0648\u0631\u060C \u0686\u0627\u0647 \u0622\u0628 \u0639\u0645\u06CC\u0642 \u0648 \u0648\u06CC\u0644\u0627\u06CC \u0645\u062F\u0631\u0646.",
    officeName: "\u0631\u0647\u0646\u0645\u0627\u06CC \u0647\u0631\u0627\u062A \u0628\u0627\u0633\u062A\u0627\u0646",
    officeIsApproved: true,
    imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=2000&q=85",
    rooms: 2
  },
  {
    id: "prop-3",
    title: "\u0632\u0645\u06CC\u0646 \u062A\u062C\u0627\u0631\u062A\u06CC \u0648 \u0645\u0633\u06A9\u0648\u0646\u06CC \u0633\u0646\u062F\u062F\u0627\u0631 \u0622\u0645\u0627\u062F\u0647 \u0633\u0627\u062E\u062A",
    typeId: "land",
    typeLabel: "\u0632\u0645\u06CC\u0646 \u0648 \u0646\u0645\u0631\u0647",
    priceUSD: 95e3,
    priceAFN: 665e4,
    areaSqm: 500,
    areaText: "\u06F5\u06F0\u06F0 \u0645\u062A\u0631 \u0645\u0631\u0628\u0639 (\u06F5 \u0628\u0633\u0648\u0647)",
    district: "\u0646\u0627\u062D\u06CC\u0647 \u06F2 - \u0686\u0648\u06A9 \u06AF\u0644\u200C\u0647\u0627",
    shortDesc: "\u0632\u0645\u06CC\u0646 \u0645\u0648\u0642\u0639\u06CC\u062A \u0639\u0627\u0644\u06CC \u0628\u0631 \u062C\u0627\u062F\u0647 \u0627\u0635\u0644\u06CC \u0628\u0627 \u0642\u0628\u0627\u0644\u0647 \u0634\u0631\u0639\u06CC \u0645\u0639\u062A\u0628\u0631.",
    officeName: "\u062F\u0641\u062A\u0631 \u0645\u0639\u0627\u0645\u0644\u0627\u062A \u06A9\u0627\u062E \u0647\u0631\u0627\u062A",
    officeIsApproved: true,
    imageUrl: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2000&q=85"
  },
  {
    id: "prop-4",
    title: "\u062F\u06A9\u0627\u0646 \u062F\u0648 \u062F\u0647\u0627\u0646\u0647 \u062A\u062C\u0627\u0631\u062A\u06CC \u062F\u0631 \u0645\u0648\u0642\u0639\u06CC\u062A \u0639\u0627\u0644\u06CC \u0628\u0627\u0632\u0627\u0631",
    typeId: "shop",
    typeLabel: "\u062F\u06A9\u0627\u0646 \u062A\u062C\u0627\u0631\u062A\u06CC",
    priceUSD: 11e4,
    priceAFN: 77e5,
    areaSqm: 65,
    areaText: "\u06F6\u06F5 \u0645\u062A\u0631 \u0645\u0631\u0628\u0639",
    district: "\u0634\u0647\u0631 \u0646\u0648 - \u0645\u0631\u06A9\u0632 \u062A\u062C\u0627\u0631\u062A\u06CC",
    shortDesc: "\u062F\u06A9\u0627\u0646 \u067E\u0627\u062E\u0648\u0631 \u0639\u0627\u0644\u06CC \u0628\u0627 \u0634\u06CC\u0634\u0647 \u0633\u06A9\u0648\u0631\u06CC\u062A \u0648 \u0633\u0646\u062F \u0645\u0627\u0644\u06A9\u06CC\u062A \u0645\u0639\u062A\u0628\u0631.",
    officeName: "\u0631\u0647\u0646\u0645\u0627\u06CC \u067E\u0627\u06CC\u062A\u062E\u062A \u0647\u0631\u0627\u062A",
    officeIsApproved: true,
    imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=2000&q=85"
  }
];
const WordByWordTitle = ({ text }) => {
  const words = text.split(" ");
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.5
        // Appears AFTER the image transition starts
      }
    }
  };
  const wordVariants = {
    hidden: { opacity: 0, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      transition: { duration: 0.4, ease: "easeOut" }
    }
  };
  return <motion.h1
    variants={containerVariants}
    initial="hidden"
    animate="visible"
    className="text-lg md:text-2xl lg:text-3xl font-extrabold text-white tracking-tight leading-snug max-w-xl text-right font-serif drop-shadow-md flex flex-wrap justify-start gap-x-2 gap-y-1"
  >
      {words.map((word, idx) => <motion.span key={idx} variants={wordVariants} className="inline-block">
          {word}
        </motion.span>)}
    </motion.h1>;
};
const HeroSlider = () => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedType, setSelectedType] = useState("all");
  const [selectedPurpose, setSelectedPurpose] = useState("all");
  const [selectedDistrict, setSelectedDistrict] = useState("\u0647\u0645\u0647 \u0646\u0627\u062D\u06CC\u0647\u200C\u0647\u0627");
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % HERO_SLIDES.length);
    }, 12e3);
    return () => clearInterval(timer);
  }, []);
  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };
  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };
  const handleSearchSubmit = (e) => {
    if (e) e.preventDefault();
    const params = new URLSearchParams();
    if (selectedDistrict !== "\u0647\u0645\u0647 \u0646\u0627\u062D\u06CC\u0647\u200C\u0647\u0627") params.append("district", selectedDistrict);
    if (selectedType !== "all") params.append("propertyType", selectedType);
    if (selectedPurpose !== "all") params.append("purpose", selectedPurpose);
    navigate(`/properties?${params.toString()}`);
  };
  const currentSlide = HERO_SLIDES[currentIndex];
  return <div className="relative w-full h-[100dvh] min-h-[580px] overflow-hidden bg-stone-950 font-sans select-none flex flex-col justify-between pt-16 sm:pt-20">
      
      {
    /* Background Image Carousel with Fade & Ken Burns effect */
  }
      <AnimatePresence initial={false} mode="popLayout">
        <motion.div
    key={currentSlide.id}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.7, ease: "easeInOut" }}
    className="absolute inset-0 w-full h-full"
  >
          <motion.div
    initial={{ scale: 1 }}
    animate={{ scale: 1.06 }}
    transition={{ duration: 12, ease: "linear" }}
    className="w-full h-full"
  >
            <img
    src={currentSlide.imageUrl}
    alt={currentSlide.title}
    className="w-full h-full object-cover object-center scale-105"
    loading="eager"
  />
          </motion.div>

          {
    /* Vignette & Contrast Overlay (Lighter top/middle for clearer image view) */
  }
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/20 to-stone-950/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-stone-950/60 via-transparent to-stone-950/30" />
        </motion.div>
      </AnimatePresence>

      {
    /* Main Clean Lowered Content (Aligned to the Right side in RTL) */
  }
      <div className="relative z-10 w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 mt-auto mb-4 sm:mb-14 lg:mb-18 text-right space-y-2.5 sm:space-y-3">
        <AnimatePresence mode="wait">
          <motion.div
    key={currentSlide.id + "-content"}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.4, ease: "easeOut" }}
    className="space-y-3 text-right flex flex-col items-start"
  >
            {
    /* Main Word-By-Word Animated Headline (Appears after image load) */
  }
            <WordByWordTitle text={currentSlide.title} />

            {
    /* Short Subtitle with Price (Fades in after headline starts) */
  }
            <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.8, duration: 0.5 }}
    className="flex items-center justify-start gap-2.5 text-stone-200 text-xs font-medium"
  >
              <span className="text-amber-300 font-extrabold text-sm sm:text-base" dir="ltr">
                ${(currentSlide.priceUSD || 0).toLocaleString()} USD
              </span>
              <span className="text-stone-400">•</span>
              <span>{currentSlide.areaText}</span>
              {currentSlide.rooms && <>
                  <span className="text-stone-400">•</span>
                  <span>{currentSlide.rooms} اتاق</span>
                </>}
            </motion.div>

            {
    /* Minimalist Action Pill Buttons (Aligned Right) */
  }
            <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 1, duration: 0.5 }}
    className="flex flex-wrap items-center justify-start gap-2.5 pt-1"
  >
              <button
    onClick={() => navigate(`/properties/${currentSlide.id}`)}
    className="px-5 py-2 bg-white text-stone-950 hover:bg-amber-300 rounded-full font-extrabold text-xs flex items-center gap-1.5 shadow-xl transition duration-300 hover:scale-105 active:scale-95 cursor-pointer"
  >
                <span>مشاهده جزئیات ملک</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>

              <button
    onClick={() => navigate("/properties")}
    className="px-5 py-2 bg-black/40 hover:bg-black/60 text-white border border-white/25 rounded-full font-bold text-xs flex items-center gap-1.5 backdrop-blur-md transition duration-300 hover:scale-105 active:scale-95 cursor-pointer"
  >
                <Search className="w-3.5 h-3.5 text-amber-300" />
                <span>همه املاک هرات</span>
              </button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {
    /* Bottom Slide Indicators (Aligned to Right) */
  }
      <div className="relative z-10 w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 pb-20 sm:pb-10">
        <div className="flex items-center justify-start px-1">
          {
    /* Dots */
  }
          <div className="flex items-center gap-2">
            {HERO_SLIDES.map((slide, idx) => <button
    key={slide.id}
    onClick={() => setCurrentIndex(idx)}
    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${idx === currentIndex ? "w-8 bg-amber-400" : "w-2 bg-white/40 hover:bg-white/60"}`}
  />)}
          </div>
        </div>
      </div>

    </div>;
};
export {
  HeroSlider
};
