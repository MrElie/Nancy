import { useState, useEffect } from "react";

export function PregnancyGame() {
  const [gameStarted, setGameStarted] = useState(false);
  const [balloons, setBalloons] = useState<Array<{ id: number; x: number; y: number; color: string }>>([]);
  const [revealed, setRevealed] = useState(false);
  const [popCount, setPopCount] = useState(0);
  const [confetti, setConfetti] = useState<Array<{ id: number; x: number; y: number; emoji: string }>>([]);
  const [audioPlayed, setAudioPlayed] = useState(false);

  const colors = ["#FFB6C1", "#FF69B4", "#DDA0DD", "#87CEEB", "#F0E68C", "#98FB98"];
  const emojis = ["🎉", "🎊", "💕", "👶", "🎈", "✨", "💫", "🌟"];

  useEffect(() => {
    if (gameStarted && balloons.length === 0) {
      const newBalloons = Array.from({ length: 12 }).map((_, i) => ({
        id: i,
        x: Math.random() * 80 + 10,
        y: Math.random() * 60 + 10,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
      setBalloons(newBalloons);
    }
  }, [gameStarted, balloons.length]);

  const popBalloon = (id: number) => {
    setBalloons((prev) => prev.filter((b) => b.id !== id));
    setPopCount((prev) => prev + 1);

    const newPopCount = popCount + 1;
    if (newPopCount >= 12) {
      setRevealed(true);
      playSound();
      createConfetti();
    } else if (newPopCount % 4 === 0) {
      playSound();
    }
  };

  const playSound = () => {
    if (!audioPlayed) {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const now = audioContext.currentTime;
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();

      osc.connect(gain);
      gain.connect(audioContext.destination);

      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.1);

      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

      osc.start(now);
      osc.stop(now + 0.1);
    }
  };

  const createConfetti = () => {
    const newConfetti = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -10,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
    }));
    setConfetti(newConfetti);

    setTimeout(() => {
      setConfetti([]);
    }, 3000);
  };

  if (!gameStarted) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center space-y-8 px-4">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent animate-pulse">
            🎉 Nancy's Big Surprise 🎉
          </h1>
          <p className="text-2xl text-gray-700 font-semibold">
            Get ready for an exciting announcement!
          </p>
          <div className="space-y-4">
            <p className="text-lg text-gray-600">
              Pop all the balloons to reveal the big news
            </p>
            <button
              onClick={() => setGameStarted(true)}
              className="px-12 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xl font-bold rounded-full hover:shadow-2xl transform hover:scale-105 transition-all duration-300 cursor-pointer"
            >
              Start the Game!
            </button>
          </div>
          <div className="text-5xl mt-8 animate-bounce">
            🎈 🎈 🎈
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full min-h-screen overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 animate-gradient"></div>
        
        {/* Floating Shapes */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-40 right-10 w-32 h-32 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-10 left-1/2 w-32 h-32 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
        <div className="absolute bottom-40 right-1/4 w-40 h-40 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-50 animate-blob animation-delay-1000"></div>
        
        {/* Subtle stars/particles */}
        <div className="absolute inset-0 overflow-hidden">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full opacity-30 animate-twinkle"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
              }}
            ></div>
          ))}
        </div>
      </div>

      {/* Header */}
      <div className="relative text-center py-8 z-10">
        <h1 className="text-4xl font-bold text-purple-600">
          Pop the Balloons! 🎈
        </h1>
        <p className="text-xl text-gray-600 mt-2">
          Popped: {popCount}/12
        </p>
      </div>

      {/* Game Area */}
      <div className="relative w-full h-96 bg-gradient-to-b from-blue-100 to-pink-100 rounded-2xl mx-4 mb-8 border-4 border-purple-300 overflow-hidden shadow-lg z-10">
        {/* Balloons */}
        {balloons.map((balloon) => (
          <div
            key={balloon.id}
            className="absolute cursor-pointer transform transition-transform hover:scale-110"
            style={{
              left: `${balloon.x}%`,
              top: `${balloon.y}%`,
            }}
            onClick={() => popBalloon(balloon.id)}
          >
            <div
              className="w-12 h-16 rounded-full shadow-lg animate-bounce hover:animate-pulse relative group"
              style={{
                backgroundColor: balloon.color,
                animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
              }}
            >
              <div className="absolute inset-0 rounded-full opacity-20 bg-white"></div>
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-gray-400"></div>
            </div>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
              POP!
            </div>
          </div>
        ))}

        {/* Confetti */}
        {confetti.map((item) => (
          <div
            key={item.id}
            className="absolute text-4xl animate-confetti"
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              animation: `confettiFall ${2 + Math.random()}s linear forwards`,
            }}
          >
            {item.emoji}
          </div>
        ))}
      </div>

      {/* Reveal Message */}
      {revealed && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
          <div className="bg-white rounded-3xl p-12 text-center space-y-8 max-w-2xl animate-zoomIn shadow-2xl">
            <div className="text-7xl animate-bounce">👶</div>
            <h2 className="text-5xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent">
              Nancy's Pregnant!
            </h2>
            <p className="text-3xl text-gray-700 font-semibold">🎉 Congratulations! 🎉</p>
            <div className="flex justify-center gap-4 text-5xl animate-pulse">
              <span>💕</span>
              <span>👶</span>
              <span>💕</span>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xl font-bold rounded-full hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Play Again!
            </button>
          </div>
        </div>
      )}

      {/* Animations */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(5deg);
          }
        }

        @keyframes confettiFall {
          0% {
            transform: translateY(0) rotateZ(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(500px) rotateZ(720deg);
            opacity: 0;
          }
        }

        @keyframes zoomIn {
          0% {
            transform: scale(0.3);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        @keyframes blob {
          0%, 100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes twinkle {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.8;
          }
        }

        .animate-confetti {
          animation: confettiFall 2s linear forwards;
        }

        .animate-zoomIn {
          animation: zoomIn 0.6s ease-out forwards;
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-1000 {
          animation-delay: 1s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 8s ease infinite;
        }

        .animate-twinkle {
          animation: twinkle 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
