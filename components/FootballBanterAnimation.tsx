/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useEffect, useRef } from 'react';

interface Character {
  name: string;
  team: string;
  jersey: string;
  x: number;
  y: number;
  expression: 'happy' | 'sad' | 'shocked' | 'smug' | 'laughing' | 'disappointed' | 'confused';
  visible: boolean;
}

interface Scene {
  id: number;
  title: string;
  duration: number;
  characters: Character[];
  text: string;
  action: string;
  audio?: string;
}

const FootballBanterAnimation: React.FC<FootballBanterAnimationProps> = ({ onNewVideo }) => {
  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);

  const scenes: Scene[] = [
    {
      id: 1,
      title: "Liverpool Fans Defeated at Home",
      duration: 10,
      characters: [
        { name: "David", team: "Liverpool", jersey: "red", x: 200, y: 300, expression: "sad", visible: true },
        { name: "John", team: "Liverpool", jersey: "red", x: 400, y: 300, expression: "sad", visible: true }
      ],
      text: "Liverpool 1-2 Man United at Anfield! 😭",
      action: "David and John slump on couch, heads in hands",
      audio: "sad-trombone"
    },
    {
      id: 2,
      title: "John's Betrayal - PSG Fan Now",
      duration: 10,
      characters: [
        { name: "David", team: "Liverpool", jersey: "red", x: 200, y: 300, expression: "shocked", visible: true },
        { name: "John", team: "PSG", jersey: "blue", x: 400, y: 300, expression: "smug", visible: true }
      ],
      text: "John: 'I'm done with Liverpool! PSG fan now! Mbappé is the GOAT!'",
      action: "John dramatically rips off Liverpool jersey, reveals PSG underneath",
      audio: "dramatic-gasp"
    },
    {
      id: 3,
      title: "Nosa's Revenge Time",
      duration: 12,
      characters: [
        { name: "David", team: "Liverpool", jersey: "red", x: 150, y: 300, expression: "sad", visible: true },
        { name: "John", team: "PSG", jersey: "blue", x: 300, y: 300, expression: "sad", visible: true },
        { name: "Nosa", team: "Arsenal", jersey: "red-white", x: 450, y: 300, expression: "laughing", visible: true }
      ],
      text: "Nosa: 'Remember when you bantered me after Liverpool beat Arsenal? PAYBACK TIME!'",
      action: "Nosa does victory dance, points and laughs at them",
      audio: "nosa-voice"
    },
    {
      id: 4,
      title: "Obi M's Reality Check",
      duration: 10,
      characters: [
        { name: "David", team: "Liverpool", jersey: "red", x: 100, y: 300, expression: "sad", visible: true },
        { name: "John", team: "PSG", jersey: "blue", x: 200, y: 300, expression: "sad", visible: true },
        { name: "Nosa", team: "Arsenal", jersey: "red-white", x: 300, y: 300, expression: "sad", visible: true },
        { name: "Obi M", team: "Neutral", jersey: "black", x: 400, y: 300, expression: "smug", visible: true }
      ],
      text: "Obi M: 'Hold up Nosa... Arsenal hasn't won a trophy this season! 😂'",
      action: "Nosa's smile fades, everyone looks at Obi M",
      audio: "reality-check"
    },
    {
      id: 5,
      title: "Ife's Man U Celebration",
      duration: 10,
      characters: [
        { name: "Ife", team: "Man U", jersey: "red", x: 200, y: 300, expression: "happy", visible: true },
        { name: "Terminator", team: "Man U", jersey: "red", x: 400, y: 300, expression: "happy", visible: true }
      ],
      text: "Ife: 'Man United at the top! We're back baby!'",
      action: "Ife and Terminator do the Man U celebration dance",
      audio: "cheering-crowd"
    },
    {
      id: 6,
      title: "Terminator's Wild Take",
      duration: 12,
      characters: [
        { name: "David", team: "Liverpool", jersey: "red", x: 100, y: 300, expression: "shocked", visible: true },
        { name: "John", team: "PSG", jersey: "blue", x: 200, y: 300, expression: "shocked", visible: true },
        { name: "Nosa", team: "Arsenal", jersey: "red-white", x: 300, y: 300, expression: "shocked", visible: true },
        { name: "Ife", team: "Man U", jersey: "red", x: 400, y: 300, expression: "shocked", visible: true },
        { name: "Terminator", team: "Man U", jersey: "red", x: 500, y: 300, expression: "happy", visible: true }
      ],
      text: "Terminator: 'Arda Güler is better than Yamal! Real Madrid > Barcelona!'",
      action: "Everyone stops and stares at Terminator in disbelief",
      audio: "wild-take"
    },
    {
      id: 7,
      title: "Everyone Shakes Their Heads",
      duration: 8,
      characters: [
        { name: "David", team: "Liverpool", jersey: "red", x: 100, y: 300, expression: "disappointed", visible: true },
        { name: "John", team: "PSG", jersey: "blue", x: 200, y: 300, expression: "disappointed", visible: true },
        { name: "Nosa", team: "Arsenal", jersey: "red-white", x: 300, y: 300, expression: "disappointed", visible: true },
        { name: "Ife", team: "Man U", jersey: "red", x: 400, y: 300, expression: "disappointed", visible: true },
        { name: "Terminator", team: "Man U", jersey: "red", x: 500, y: 300, expression: "confused", visible: true }
      ],
      text: "Everyone: *Shakes heads* 'Terminator, you're wild!'",
      action: "All characters shake their heads at Terminator",
      audio: "head-shake"
    },
    {
      id: 8,
      title: "Joseph's Patient Wait",
      duration: 10,
      characters: [
        { name: "David", team: "Liverpool", jersey: "red", x: 100, y: 300, expression: "sad", visible: true },
        { name: "John", team: "PSG", jersey: "blue", x: 200, y: 300, expression: "sad", visible: true },
        { name: "Nosa", team: "Arsenal", jersey: "red-white", x: 300, y: 300, expression: "sad", visible: true },
        { name: "Ife", team: "Man U", jersey: "red", x: 400, y: 300, expression: "happy", visible: true },
        { name: "Terminator", team: "Man U", jersey: "red", x: 500, y: 300, expression: "confused", visible: true },
        { name: "Joseph", team: "Barcelona", jersey: "blue-red", x: 600, y: 300, expression: "smug", visible: true }
      ],
      text: "Joseph: 'Barca fan here, just waiting patiently for Man U to lose... 😏'",
      action: "Joseph leans back with arms crossed, smirking",
      audio: "patient-wait"
    }
  ];

  const drawCharacter = (ctx: CanvasRenderingContext2D, character: Character, frame: number) => {
    if (!character.visible) return;

    const { x, y, team, jersey, expression } = character;
    
    // Character body (circle) - Black characters
    ctx.fillStyle = '#8B4513'; // Dark brown skin color
    ctx.beginPath();
    ctx.arc(x, y, 30, 0, 2 * Math.PI);
    ctx.fill();
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Jersey
    const jerseyColors = {
      'red': '#DC143C',
      'blue': '#0000FF',
      'red-white': '#DC143C',
      'blue-red': '#0000FF'
    };
    
    ctx.fillStyle = jerseyColors[jersey as keyof typeof jerseyColors] || '#000';
    ctx.fillRect(x - 25, y - 20, 50, 40);
    
    if (jersey === 'red-white') {
      ctx.fillStyle = '#FFF';
      ctx.fillRect(x - 25, y - 20, 50, 20);
    } else if (jersey === 'blue-red') {
      ctx.fillStyle = '#DC143C';
      ctx.fillRect(x - 25, y - 20, 25, 40);
    }

    // Eyes
    ctx.fillStyle = '#000';
    if (expression === 'sad') {
      ctx.beginPath();
      ctx.arc(x - 10, y - 10, 3, 0, Math.PI);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + 10, y - 10, 3, 0, Math.PI);
      ctx.stroke();
    } else if (expression === 'shocked') {
      ctx.beginPath();
      ctx.arc(x - 10, y - 10, 5, 0, 2 * Math.PI);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + 10, y - 10, 5, 0, 2 * Math.PI);
      ctx.fill();
    } else if (expression === 'laughing') {
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(x - 10, y - 10, 3, 0, 2 * Math.PI);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + 10, y - 10, 3, 0, 2 * Math.PI);
      ctx.fill();
    } else if (expression === 'disappointed') {
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(x - 10, y - 10, 2, 0, 2 * Math.PI);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + 10, y - 10, 2, 0, 2 * Math.PI);
      ctx.fill();
      // Disappointed eyebrows
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - 15, y - 15);
      ctx.lineTo(x - 5, y - 12);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 5, y - 12);
      ctx.lineTo(x + 15, y - 15);
      ctx.stroke();
    } else if (expression === 'confused') {
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(x - 10, y - 10, 3, 0, 2 * Math.PI);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + 10, y - 10, 3, 0, 2 * Math.PI);
      ctx.fill();
      // Confused eyebrows
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x - 15, y - 12);
      ctx.lineTo(x - 5, y - 15);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 5, y - 15);
      ctx.lineTo(x + 15, y - 12);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x - 10, y - 10, 3, 0, 2 * Math.PI);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + 10, y - 10, 3, 0, 2 * Math.PI);
      ctx.fill();
    }

    // Mouth
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 2;
    if (expression === 'sad') {
      ctx.beginPath();
      ctx.arc(x, y + 5, 8, 0, Math.PI);
      ctx.stroke();
    } else if (expression === 'laughing' || expression === 'happy') {
      ctx.beginPath();
      ctx.arc(x, y + 5, 8, Math.PI, 2 * Math.PI);
      ctx.stroke();
    } else if (expression === 'smug') {
      ctx.beginPath();
      ctx.moveTo(x - 8, y + 5);
      ctx.lineTo(x + 8, y + 5);
      ctx.stroke();
    } else if (expression === 'disappointed') {
      ctx.beginPath();
      ctx.arc(x, y + 5, 6, 0, Math.PI);
      ctx.stroke();
    } else if (expression === 'confused') {
      ctx.beginPath();
      ctx.arc(x, y + 5, 4, 0, 2 * Math.PI);
      ctx.stroke();
    }

    // Name label
    ctx.fillStyle = '#000';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(character.name, x, y + 60);
  };

  const drawScene = (ctx: CanvasRenderingContext2D, scene: Scene, frame: number) => {
    // Clear canvas
    ctx.fillStyle = '#87CEEB'; // Sky blue background
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    // Draw characters
    scene.characters.forEach(character => {
      drawCharacter(ctx, character, frame);
    });

    // Draw scene text
    ctx.fillStyle = '#000';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(scene.text, ctx.canvas.width / 2, 50);

    // Draw action text
    ctx.font = '14px Arial';
    ctx.fillStyle = '#333';
    ctx.fillText(scene.action, ctx.canvas.width / 2, 70);
  };

  const animate = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const scene = scenes[currentScene];
    const frame = Math.floor(progress * 60); // 60 FPS

    drawScene(ctx, scene, frame);

    if (isPlaying) {
      setProgress(prev => {
        const newProgress = prev + (1 / (scene.duration * 60)); // 60 FPS
        if (newProgress >= 1) {
          if (currentScene < scenes.length - 1) {
            const nextScene = currentScene + 1;
            setCurrentScene(nextScene);
            // Play audio for next scene
            setTimeout(() => {
              playAudio(scenes[nextScene].audio || '');
            }, 100);
            return 0;
          } else {
            setIsPlaying(false);
            return 1;
          }
        }
        return newProgress;
      });
    }

    animationRef.current = requestAnimationFrame(animate);
  };

  useEffect(() => {
    animate();
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [currentScene, isPlaying, progress]);

  const playAudio = (audioType: string) => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    
    const ctx = audioContextRef.current;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    // Different sounds for different audio types
    switch (audioType) {
      case 'sad-trombone':
        oscillator.frequency.setValueAtTime(200, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.5);
        gainNode.gain.setValueAtTime(0.3, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.5);
        break;
      case 'dramatic-gasp':
        oscillator.frequency.setValueAtTime(800, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.3);
        gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.3);
        break;
      case 'cheering-crowd':
        oscillator.frequency.setValueAtTime(400, ctx.currentTime);
        oscillator.frequency.setValueAtTime(600, ctx.currentTime + 0.1);
        oscillator.frequency.setValueAtTime(400, ctx.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
        gainNode.gain.setValueAtTime(0.2, ctx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.1, ctx.currentTime + 0.2);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.5);
        break;
      case 'meme-music':
        // Simple upbeat melody
        const notes = [523, 659, 784, 659, 523, 392, 440, 523];
        notes.forEach((freq, index) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.2);
          gain.gain.setValueAtTime(0.1, ctx.currentTime + index * 0.2);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + index * 0.2 + 0.15);
          osc.start();
          osc.stop(ctx.currentTime + index * 0.2 + 0.15);
        });
        break;
      case 'reality-check':
        // Deep "oh snap" sound
        oscillator.frequency.setValueAtTime(150, ctx.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.4);
        gainNode.gain.setValueAtTime(0.2, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.4);
        break;
      case 'wild-take':
        // High pitched "what?!" sound
        oscillator.frequency.setValueAtTime(800, ctx.currentTime);
        oscillator.frequency.setValueAtTime(1000, ctx.currentTime + 0.1);
        oscillator.frequency.setValueAtTime(600, ctx.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
        gainNode.gain.setValueAtTime(0.2, ctx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.1, ctx.currentTime + 0.2);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.5);
        break;
      case 'head-shake':
        // Disappointed "tsk tsk" sound
        oscillator.frequency.setValueAtTime(200, ctx.currentTime);
        oscillator.frequency.setValueAtTime(150, ctx.currentTime + 0.1);
        oscillator.frequency.setValueAtTime(200, ctx.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
        gainNode.gain.setValueAtTime(0.15, ctx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.1, ctx.currentTime + 0.2);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.4);
        break;
      case 'patient-wait':
        // Calm, confident sound
        oscillator.frequency.setValueAtTime(300, ctx.currentTime);
        oscillator.frequency.setValueAtTime(400, ctx.currentTime + 0.2);
        oscillator.frequency.setValueAtTime(350, ctx.currentTime + 0.4);
        gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
        gainNode.gain.setValueAtTime(0.15, ctx.currentTime + 0.2);
        gainNode.gain.setValueAtTime(0.1, ctx.currentTime + 0.4);
        oscillator.start();
        oscillator.stop(ctx.currentTime + 0.6);
        break;
    }
  };

  const play = () => {
    setIsPlaying(true);
    setProgress(0);
    setCurrentScene(0);
    
    // Play audio for first scene
    setTimeout(() => {
      playAudio(scenes[0].audio || '');
    }, 100);
  };

  const pause = () => {
    setIsPlaying(false);
  };

  const reset = () => {
    setIsPlaying(false);
    setProgress(0);
    setCurrentScene(0);
  };

  const startRecording = async () => {
    if (!canvasRef.current) return;

    try {
      const stream = canvasRef.current.captureStream(30); // 30 FPS
      const mediaRecorder = new MediaRecorder(stream, {
        mimeType: 'video/webm;codecs=vp9'
      });
      
      mediaRecorderRef.current = mediaRecorder;
      recordedChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          recordedChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'football-banter-animation.webm';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (error) {
      console.error('Error starting recording:', error);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-8 bg-gray-800 rounded-lg">
      <h2 className="text-3xl font-bold text-white mb-6 text-center">
        Football Banter Animated Video
      </h2>
      
      <div className="mb-6 text-center">
        <h3 className="text-xl text-gray-300 mb-2">
          Scene {currentScene + 1}: {scenes[currentScene]?.title}
        </h3>
        <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
          <div 
            className="bg-indigo-600 h-2 rounded-full transition-all duration-100"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <div className="flex justify-center gap-4">
          <button
            onClick={play}
            disabled={isPlaying}
            className="px-6 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 text-white rounded-lg transition-colors"
          >
            {isPlaying ? 'Playing...' : 'Play'}
          </button>
          <button
            onClick={pause}
            disabled={!isPlaying}
            className="px-6 py-2 bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-600 text-white rounded-lg transition-colors"
          >
            Pause
          </button>
          <button
            onClick={reset}
            className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors"
          >
            Reset
          </button>
          <button
            onClick={isRecording ? stopRecording : startRecording}
            className={`px-6 py-2 ${isRecording ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'} text-white rounded-lg transition-colors`}
          >
            {isRecording ? 'Stop Recording' : 'Record Video'}
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={800}
        height={400}
        className="w-full max-w-4xl mx-auto border-2 border-gray-600 rounded-lg bg-sky-200"
      />

      <div className="mt-6 text-center">
        <p className="text-gray-400 text-sm mb-4">
          Duration: ~{scenes.reduce((total, scene) => total + scene.duration, 0)} seconds
        </p>
        {onNewVideo && (
          <button
            onClick={onNewVideo}
            className="px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors"
          >
            New Video
          </button>
        )}
      </div>
    </div>
  );
};

export default FootballBanterAnimation;
