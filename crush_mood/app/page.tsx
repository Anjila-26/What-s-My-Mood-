'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';

interface Position {
  x: number;
  y: number;
}

interface Velocity {
  x: number;
  y: number;
}

export default function Game() {
  const requestRef = useRef<number | null>(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [showPredictButton, setShowPredictButton] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [buttonHit, setButtonHit] = useState(false);
  const [prediction, setPrediction] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hideCharacter, setHideCharacter] = useState(false);
  const [emotionAnimFrame, setEmotionAnimFrame] = useState(0);
  
  // Character state
  const [position, setPosition] = useState<Position>({ x: 100, y: 400 });
  const [velocity, setVelocity] = useState<Velocity>({ x: 0, y: 0 });
  const [isJumping, setIsJumping] = useState(false);
  const [isOnGround, setIsOnGround] = useState(false);
  const [animationFrame, setAnimationFrame] = useState(0);
  const [characterState, setCharacterState] = useState<'idle' | 'walk' | 'jumpStart' | 'jump' | 'jumpEnd'>('idle');
  const [facingRight, setFacingRight] = useState(true);
  
  // Key states
  const keysPressed = useRef<Set<string>>(new Set());
  
  // Game constants 
  const GRAVITY = 0.6;
  const JUMP_FORCE = -15;
  const MOVE_SPEED = 4;
  const CHARACTER_WIDTH = 76;
  const CHARACTER_HEIGHT = 76;
  const BOTTOM_PLATFORM_HEIGHT = 80; // Height of the bottom platform image
  
  // Calculate platform Y (character stands on top of the visible platform line)
  const PLATFORM_Y = (typeof window !== 'undefined' ? window.innerHeight : 800) - BOTTOM_PLATFORM_HEIGHT - CHARACTER_HEIGHT - 60;
  
  // Start button position - dynamically centered
  const START_BUTTON_WIDTH = 180;
  const START_BUTTON_HEIGHT = 70;
  const START_BUTTON_POS = { 
    x: (typeof window !== 'undefined' ? window.innerWidth : 1200) / 2 - START_BUTTON_WIDTH / 2,
    y: 400, 
    width: START_BUTTON_WIDTH, 
    height: START_BUTTON_HEIGHT 
  };

  // Character images - will use your actual PNGs once you add them
  const characterImages = {
    idle: '/character/front.png',
    walk1: '/character/walk011.png',
    walk2: '/character/walk2.png',
    jump: '/character/jump.png',
  };

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current.add(e.key.toLowerCase());
      
      if (e.key === ' ' && isOnGround && !isJumping) {
        setIsJumping(true);
        setVelocity(prev => ({ ...prev, y: JUMP_FORCE }));
        setCharacterState('jump');
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current.delete(e.key.toLowerCase());
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [isOnGround, isJumping]);

  // Game loop
  const gameLoop = useCallback(() => {
    setPosition(prevPos => {
      let newX = prevPos.x;
      let newY = prevPos.y;
      let newVelX = 0;
      let newVelY = velocity.y;

      // Horizontal movement
      if (keysPressed.current.has('arrowright') || keysPressed.current.has('d')) {
        newVelX = MOVE_SPEED;
        setFacingRight(true);
        if (isOnGround && !isJumping) {
          setCharacterState('walk');
        }
      } else if (keysPressed.current.has('arrowleft') || keysPressed.current.has('a')) {
        newVelX = -MOVE_SPEED;
        setFacingRight(false);
        if (isOnGround && !isJumping) {
          setCharacterState('walk');
        }
      } else {
        if (isOnGround && !isJumping) {
          setCharacterState('idle');
        }
      }

      newX += newVelX;

      // Apply gravity
      newVelY += GRAVITY;
      newY += newVelY;

      // Ground collision
      if (newY >= PLATFORM_Y) {
        newY = PLATFORM_Y;
        newVelY = 0;
        setIsOnGround(true);
        
        if (isJumping) {
          setIsJumping(false);
          setCharacterState('idle');
        }
      } else {
        setIsOnGround(false);
        if (isJumping) {
          setCharacterState('jump');
        }
      }

      // Keep character within bounds
      const maxX = (typeof window !== 'undefined' ? window.innerWidth : 1200) - CHARACTER_WIDTH;
      newX = Math.max(0, Math.min(newX, maxX));

      setVelocity({ x: newVelX, y: newVelY });

      // Check collision with start button (from below like Mario hitting a block)
      if (!gameStarted && !buttonHit) {
        const charRect = {
          x: newX,
          y: newY,
          width: CHARACTER_WIDTH,
          height: CHARACTER_HEIGHT
        };
        
        // Calculate centered button position
        const buttonX = (typeof window !== 'undefined' ? window.innerWidth : 1200) / 2 - START_BUTTON_POS.width / 2;
        const buttonRect = {
          x: buttonX,
          y: START_BUTTON_POS.y,
          width: START_BUTTON_POS.width,
          height: START_BUTTON_POS.height
        };
        
        // Check if character hits button from below (Mario style)
        const isHittingFromBelow = charRect.y < buttonRect.y + buttonRect.height &&
                                    charRect.y + charRect.height > buttonRect.y &&
                                    charRect.x < buttonRect.x + buttonRect.width &&
                                    charRect.x + charRect.width > buttonRect.x;
        
        if (isHittingFromBelow) {
          // Mario-style hit effect!
          setButtonHit(true);
          
          // Play sound
          const audio = new Audio('/sound/jump-up.mp3');
          audio.play().catch(e => console.log('Audio play failed:', e));
          
          setTimeout(() => {
            setGameStarted(true);
            setShowPredictButton(true);
            // Hide character after landing
            setTimeout(() => {
              setHideCharacter(true);
            }, 500);
          }, 200);
        }
      }

      return { x: newX, y: newY };
    });

    requestRef.current = requestAnimationFrame(gameLoop);
  }, [velocity.y, isOnGround, isJumping, gameStarted]);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(gameLoop);
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [gameLoop]);

  // Walking animation
  useEffect(() => {
    if (characterState === 'walk') {
      const interval = setInterval(() => {
        setAnimationFrame(prev => (prev + 1) % 2);
      }, 150);
      return () => clearInterval(interval);
    }
  }, [characterState]);

  // Map emotion to animation folder and get frame count
  const getEmotionFolder = (emotion: string) => {
    const emotionLower = emotion.toLowerCase();
    // Map backend emotions to animation folders
    if (emotionLower.includes('happy') || emotionLower.includes('joy')) return 'happy';
    if (emotionLower.includes('sad') || emotionLower.includes('upset') || emotionLower.includes('angry')) return 'upset';
    if (emotionLower.includes('flirt') || emotionLower.includes('love')) return 'flirty';
    return 'neutral'; // default
  };

  const getEmotionFrameCount = (folder: string) => {
    // Define frame counts for each emotion
    if ((folder === 'upset') || (folder === "happy")) return 10; // upset has 10 frames
    return 4; // happy, neutral, flirty have 4 frames
  };

  // Emotion animation - cycles through frames based on emotion type
  useEffect(() => {
    if (prediction) {
      const folder = getEmotionFolder(prediction.emotion);
      const frameCount = getEmotionFrameCount(folder);
      const interval = setInterval(() => {
        setEmotionAnimFrame(prev => (prev + 1) % frameCount);
      }, 200);
      return () => clearInterval(interval);
    }
  }, [prediction]);

  const getCurrentCharacterImage = () => {
    switch (characterState) {
      case 'walk':
        return animationFrame === 0 ? characterImages.walk1 : characterImages.walk2;
      case 'jump':
        return characterImages.jump;
      default:
        return characterImages.idle;
    }
  };

  const getEmotionCharacterImage = () => {
    if (!prediction) return null;
    const folder = getEmotionFolder(prediction.emotion);
    const frameNum = emotionAnimFrame + 1; // frames are 1-indexed
    return `/animations/${folder}/${folder}${frameNum}.png`;
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-blue-600 to-purple-600">
      {/* Background Environment - stays fixed */}
      <div 
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: "url('/env/background.png')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />

      {/* Bottom Platform - Full Width at Bottom */}
      <div className="absolute bottom-0 left-0 w-full z-10" style={{ height: `${BOTTOM_PLATFORM_HEIGHT}px` }}>
        <Image
          src="/env/buttom.svg"
          alt="Bottom Platform"
          fill
          className="object-cover object-bottom"
          priority
        />
      </div>

      {/* Game Canvas Container */}
      <div className="relative w-full h-full">
        {/* Original Character - hidden after hitting start button */}
        {!hideCharacter && (
          <div
            className="absolute"
            style={{
              left: `${position.x}px`,
              top: `${position.y}px`,
              width: `${CHARACTER_WIDTH}px`,
              height: `${CHARACTER_HEIGHT}px`,
              transform: facingRight ? 'scaleX(1)' : 'scaleX(-1)',
              transition: characterState === 'idle' ? 'transform 0.1s' : 'none',
              zIndex: 10
            }}
          >
            <Image
              src={getCurrentCharacterImage()}
              alt="Character"
              width={CHARACTER_WIDTH}
              height={CHARACTER_HEIGHT}
              className="pixelated"
              priority
            />
          </div>
        )}

        {/* Emotion Character - shows after prediction */}
        {prediction && getEmotionCharacterImage() && (
          <div
            className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
            style={{
              width: '200px',
              height: '200px',
              zIndex: 15
            }}
          >
            <Image
              src={getEmotionCharacterImage()!}
              alt={`${prediction.emotion} character`}
              width={200}
              height={200}
              className="pixelated"
            />
          </div>
        )}

        {/* Start Button (SVG) with Mario bounce effect */}
        {!gameStarted && (
          <div
            className="absolute transition-all duration-200"
            style={{
              left: '50%',
              top: buttonHit ? `${START_BUTTON_POS.y - 15}px` : `${START_BUTTON_POS.y}px`,
              zIndex: 5,
              transform: `translateX(-50%) ${buttonHit ? 'scale(0.95)' : 'scale(1)'}`
            }}
          >
            <Image
              src="/env/start-button.svg"
              alt="Start Button"
              width={START_BUTTON_POS.width}
              height={START_BUTTON_POS.height}
              className={buttonHit ? '' : 'animate-pulse'}
            />
          </div>
        )}

        {/* Text Input and Predict Button (appears after jumping on START) */}
        {showPredictButton && !prediction && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-4">
            {/* Text Input */}
            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Enter your text here..."
              className="w-96 px-6 py-4 text-lg text-gray-800 bg-white rounded-lg border-4 border-blue-500 shadow-2xl focus:outline-none focus:border-blue-600 transition-all"
            />
            {/* Predict Button */}
            <button 
              className="hover:scale-110 transition-transform cursor-pointer disabled:opacity-50"
              disabled={isLoading || !textInput.trim()}
              onClick={async () => {
                if (!textInput.trim()) return;
                
                setIsLoading(true);
                try {
                  // Try multiple URLs
                  const urls = [
                    'http://127.0.0.1:8000/predict',
                    'http://localhost:8000/predict'
                  ];
                  
                  let response;
                  let lastError;
                  
                  for (const url of urls) {
                    try {
                      response = await fetch(url, {
                        method: 'POST',
                        headers: {
                          'Content-Type': 'application/json',
                        },
                        body: JSON.stringify({ text: textInput }),
                      });
                      
                      if (response.ok) break;
                    } catch (e) {
                      lastError = e;
                      continue;
                    }
                  }
                  
                  if (!response || !response.ok) {
                    throw lastError || new Error('Failed to connect to backend');
                  }
                  
                  const data = await response.json();
                  setPrediction(data);
                  console.log('Prediction:', data);
                } catch (error) {
                  console.error('Error predicting:', error);
                  alert('Failed to predict emotion. Make sure the backend is running on port 8000!\n\nRun: uvicorn main:app --reload --port 8000');
                } finally {
                  setIsLoading(false);
                }
              }}
            >
              <Image
                src="/env/predict.svg"
                alt="Predict Button"
                width={180}
                height={70}
              />
            </button>
          </div>
        )}

        {/* Prediction Result - positioned below the animated character */}
        {prediction && (
          <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-4">
            <div className="p-6 bg-white rounded-lg shadow-2xl border-4 border-purple-500 pixel-font" style={{ textShadow: 'none' }}>
              <h3 className="text-xl font-bold text-purple-600 mb-3">
                Emotion: {prediction.emotion?.toUpperCase()}
              </h3>
              <p className="text-sm text-gray-600">
                Confidence: {(prediction.confidence * 100).toFixed(1)}%
              </p>
            </div>
            <button
              onClick={() => {
                setPrediction(null);
                setTextInput('');
              }}
              className="hover:scale-110 transition-transform cursor-pointer"
            >
              <Image
                src="/env/try-again.svg"
                alt="Try Again Button"
                width={180}
                height={70}
              />
            </button>
          </div>
        )}

        {/* Text that appears when game starts */}
        {gameStarted && (
          <div className="absolute top-70 left-1/2 transform -translate-x-1/2 text-center z-20">
            <h1 className="text-3xl font-bold text-white pixel-font ">
              WHAT IS HER MOOD?
            </h1>
          </div>
        )}

        {/* Instructions */}
        <div className="absolute top-4 left-4 bg-black bg-opacity-50 text-white p-4 rounded-lg z-20 text-sm pixel-font">
          <p className="mb-2">← → or A/D: Move</p>
          <p className="mb-2">SPACE: Jump</p>
          <p className="text-xs mt-3 text-yellow-300">
            {!gameStarted ? '🎮 Jump and hit the START button!' : '✨ Game Started!'}
          </p>
        </div>

        {/* Debug Info (development only) */}
        {process.env.NODE_ENV === 'development' && (
          <div className="absolute bottom-4 left-4 bg-black bg-opacity-70 text-white p-2 rounded text-xs font-mono z-20">
            <p>Char X: {Math.round(position.x)} Y: {Math.round(position.y)}</p>
            <p>Button X: {Math.round((typeof window !== 'undefined' ? window.innerWidth : 1200) / 2 - START_BUTTON_POS.width / 2)} Y: {START_BUTTON_POS.y}</p>
            <p>State: {characterState}</p>
            <p>Button Hit: {buttonHit ? 'Yes' : 'No'}</p>
          </div>
        )}
      </div>
    </div>
  );
}
