import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, PartyPopper, Music2, Cake, Gift } from 'lucide-react';

const RUNAWAY_THRESHOLD = 150; // pixels

export function App() {
  const [isAccepted, setIsAccepted] = useState(false);
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });
  const [noButtonCount, setNoButtonCount] = useState(0);
  const noButtonRef = useRef<HTMLButtonElement>(null);

  const funnyMessages = [
    "No way!",
    "Come on!",
    "You sure?",
    "Really really??",
    "Think again!",
    "Say yes!",
    "Let's celebrate!",
    "Nope!",
    "Catch me if you can!",
    "Don't be shy!",
  ];

  const handleYes = () => {
    setIsAccepted(true);
    confetti({
      particleCount: 200,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#FFD700', '#FF69B4', '#FF1493', '#FFA500', '#FFFFFF', '#00CED1']
    });
  };

  const moveButton = () => {
    if (!noButtonRef.current) return;

    // Get viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    // Get button dimensions
    const buttonWidth = noButtonRef.current.offsetWidth;
    const buttonHeight = noButtonRef.current.offsetHeight;

    // Calculate safe boundaries
    const padding = 20;
    const maxX = viewportWidth - buttonWidth - padding;
    const maxY = viewportHeight - buttonHeight - padding;

    // Generate random position within boundaries
    let randomX = Math.random() * maxX;
    let randomY = Math.random() * maxY;
    
    // Ensure it moves a minimum distance
    if (Math.abs(randomX - noButtonPos.x) < 100) randomX = (randomX + 200) % maxX;
    if (Math.abs(randomY - noButtonPos.y) < 100) randomY = (randomY + 200) % maxY;

    setNoButtonPos({ x: randomX, y: randomY });
    setNoButtonCount(prev => prev + 1);
  };

  const handleMouseMove = (e: React.MouseEvent | MouseEvent) => {
    if (!noButtonRef.current || isAccepted) return;

    const rect = noButtonRef.current.getBoundingClientRect();
    const buttonCenterX = rect.left + rect.width / 2;
    const buttonCenterY = rect.top + rect.height / 2;

    const distance = Math.sqrt(
      Math.pow(e.clientX - buttonCenterX, 2) + Math.pow(e.clientY - buttonCenterY, 2)
    );

    if (distance < RUNAWAY_THRESHOLD) {
      moveButton();
    }
  };

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isAccepted]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-yellow-50 flex flex-col items-center justify-center p-4 overflow-hidden relative">
      <div className="absolute top-4 right-4 z-30">
        <button className="p-2 bg-white/50 backdrop-blur-sm rounded-full text-pink-500 hover:bg-white/80 transition-all">
          <Music2 className="w-6 h-6" />
        </button>
      </div>

      <AnimatePresence mode="wait">
        {!isAccepted ? (
          <motion.div
            key="question"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.2 }}
            className="text-center z-10 max-w-md w-full"
          >
            <motion.div 
              animate={{ 
                y: [0, -15, 0],
                rotateZ: [0, 5, -5, 0]
              }}
              transition={{ repeat: Infinity, duration: 2.5 }}
              className="mb-8"
            >
              <Cake className="w-28 h-28 text-yellow-500 mx-auto" />
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 mb-2 drop-shadow-sm leading-tight">
              Happy Birthday! 🎉
            </h1>
            <p className="text-2xl md:text-3xl font-bold text-gray-700 mb-6">
              Will you have a celebration with me? 🎊
            </p>
            
            <AnimatePresence>
              {noButtonCount > 0 && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-pink-500 font-medium mb-8 h-6"
                >
                  {funnyMessages[Math.min(noButtonCount - 1, funnyMessages.length - 1)]}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 min-h-[100px] mt-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                animate={{ scale: 1 + (noButtonCount * 0.05) }}
                onClick={handleYes}
                className="px-10 py-4 bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white font-bold rounded-full shadow-lg transition-all text-xl z-20 flex items-center gap-2"
              >
                <Gift className="w-5 h-5" />
                Yes!
              </motion.button>

              <motion.button
                ref={noButtonRef}
                style={{
                  position: noButtonPos.x === 0 ? 'relative' : 'fixed',
                  left: noButtonPos.x === 0 ? 'auto' : 0,
                  top: noButtonPos.y === 0 ? 'auto' : 0,
                }}
                animate={{ 
                  x: noButtonPos.x,
                  y: noButtonPos.y
                }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
                className="px-10 py-4 bg-gradient-to-r from-gray-300 to-gray-400 text-gray-800 font-bold rounded-full shadow-md text-xl cursor-default sm:cursor-pointer z-20 whitespace-nowrap hover:shadow-lg transition-shadow"
                onMouseEnter={moveButton}
                onClick={(e) => {
                    moveButton();
                    e.preventDefault();
                }}
              >
                {noButtonCount > 10 ? "COME OOON!" : noButtonCount > 5 ? "Stop! 😄" : "Maybe Not"}
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center z-10"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="mb-8"
            >
              <div className="relative inline-block">
                <Cake className="w-32 h-32 text-yellow-500 mx-auto" />
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                  className="absolute -top-4 -right-4"
                >
                  <Sparkles className="w-12 h-12 text-pink-500" />
                </motion.div>
              </div>
            </motion.div>
            
            <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-4">
              You're Amazing! 🌟
            </h1>
            <p className="text-2xl text-gray-700 mb-6">
              Let's make this your best birthday ever!
              <br />
              <span className="text-lg text-pink-500 mt-3 block font-semibold">You deserve all the happiness in the world! 💖</span>
            </p>
            
            <div className="space-y-4">
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <PartyPopper className="w-20 h-20 text-orange-400 mx-auto" />
              </motion.div>
              
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                onClick={() => setIsAccepted(false)}
                className="text-gray-400 hover:text-pink-500 text-sm underline mt-12 transition-colors"
              >
                Actually, let me ask again...
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isAccepted && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute bottom-8 text-center"
        >
          <p className="text-pink-600 text-sm font-bold tracking-wide uppercase mb-2">✨ Made with love just for you ✨</p>
          <p className="text-gray-500 text-xs">Click Yes to celebrate your special day! 🎂</p>
        </motion.div>
      )}

      {/* Background Decorations */}
      <div className="fixed inset-0 pointer-events-none opacity-15 overflow-hidden">
        {[...Array(20)].map((_, i) => {
          const icons = ['🎉', '🎊', '🎈', '🎂', '🎁', '⭐', '✨', '💫'];
          const randomIcon = icons[Math.floor(Math.random() * icons.length)];
          return (
            <motion.div
              key={i}
              initial={{ 
                top: `${Math.random() * 100}%`, 
                left: `${Math.random() * 100}%`,
                scale: Math.random() * 0.5 + 0.3,
                rotate: Math.random() * 360
              }}
              animate={{ 
                y: [0, -30, 0],
                x: [0, Math.random() * 20 - 10, 0],
                rotate: [0, 360],
                opacity: [0.3, 0.7, 0.3]
              }}
              transition={{ 
                duration: 4 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 2,
                ease: "easeInOut"
              }}
              className="absolute text-4xl"
            >
              {randomIcon}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
