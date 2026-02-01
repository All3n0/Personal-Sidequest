'use client';
import { useState, useRef, useEffect } from "react";
import { Heart, Moon, Sun } from "lucide-react";
import { Button } from "./components/button";
import '../public/IMG_2822.jpg'
const noButtonTexts = [
  "No",
  "Walai?",
  "Walai Walai?",
  "Haujokeee ????!",
  "Ntaenda mimi!",
  "Mbonaaa?",
  "Numberr 2 sindio!",
  "No Im saying yes for you!",
  "Your no is my yes",
  "See you after exams",
  "Vaa",
];

const Index = () => {
  const [yesPressed, setYesPressed] = useState(false);
  const [noCount, setNoCount] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Handle Mobile Check
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Handle Dark Mode Toggle
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const yesButtonSize = Math.min(noCount * 20 + 16, 64);

  const handleNoHover = () => {
    if (isMobile) return;
    
    const container = containerRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const maxX = Math.min(containerRect.width * 0.3, 200);
    const maxY = Math.min(containerRect.height * 0.2, 100);

    const newX = (Math.random() - 0.5) * 2 * maxX;
    const newY = (Math.random() - 0.5) * 2 * maxY;

    setNoPosition({ x: newX, y: newY });
  };

  const handleNoClick = () => {
    if (!isMobile) {
      handleNoHover();
      return;
    }
    setNoCount((prev) => Math.min(prev + 1, noButtonTexts.length - 1));
  };

  const getNoButtonText = () => noButtonTexts[noCount];

  if (yesPressed) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-background p-8 relative overflow-hidden transition-colors duration-500">
        <FloatingHearts />
        <div className="text-center z-10 animate-scale-in">
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6 font-display">
            Contract signed,no take backs💕
        
          </h1>
          <p className="text-xl md:text-2xl text-foreground/80 mb-8">
            Lessgoooooo💝
          </p>
          <div className="text-8xl animate-bounce">
            💖
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="min-h-screen flex flex-col items-center justify-center bg-background p-8 relative overflow-hidden transition-colors duration-500"
    >
      {/* Theme Toggle Button */}
      <button
        onClick={() => setIsDarkMode(!isDarkMode)}
        className="absolute top-6 right-6 p-3 rounded-full bg-secondary/50 text-primary hover:bg-secondary transition-all z-50 shadow-sm"
        aria-label="Toggle theme"
      >
        {isDarkMode ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
      </button>

      <FloatingHearts />
      
      <div className="text-center z-10">
        <div className="w-32 h-32 md:w-40 md:h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-primary shadow-xl animate-scale-in">
          <img 
            src="/IMG_2822.jpg" 
            alt="Ashley Serianae"
            className="w-full h-full object-cover"
          />
        </div>

        <h2 className="text-2xl md:text-3xl font-display text-primary mb-2">
          Ashley Serianae
        </h2>
        
        {/* Swapped animate-pulse for the custom beat from our CSS */}
        <Heart className="w-12 h-12 md:w-16 md:h-16 text-primary mx-auto mb-4 animate-heart-beat" fill="currentColor" />
        
        <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4 font-display">
          Will you be my Valentine?
        </h1>
        
        <p className="text-lg text-muted-foreground mb-12">
          Please say yes... 💕
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 relative min-h-[120px]">
          <Button
            variant="valentine"
            size="lg"
            onClick={() => setYesPressed(true)}
            className="transition-all duration-300 z-10 shadow-lg hover:shadow-primary/50"
            style={{
              fontSize: `${yesButtonSize}px`,
              padding: `${8 + noCount * 4}px ${24 + noCount * 8}px`,
            }}
          >
            Yes! 💖
          </Button>

          <Button
            variant="valentineOutline"
            size="lg"
            onMouseEnter={handleNoHover}
            onClick={handleNoClick}
            className="transition-all duration-300 bg-background/50 backdrop-blur-sm"
            style={{
              transform: isMobile 
                ? `scale(${Math.max(1 - noCount * 0.1, 0.4)})`
                : `translate(${noPosition.x}px, ${noPosition.y}px)`,
            }}
          >
            {getNoButtonText()}
          </Button>
        </div>
      </div>
    </div>
  );
};

const FloatingHearts = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="absolute text-primary/30 animate-float"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: `-10%`, // Start below the screen
            animationDelay: `${Math.random() * 8}s`,
            animationDuration: `${6 + Math.random() * 10}s`,
            fontSize: `${16 + Math.random() * 32}px`,
          }}
        >
          {Math.random() > 0.5 ? '❤️' : '💖'}
        </div>
      ))}
    </div>
  );
};

export default Index;