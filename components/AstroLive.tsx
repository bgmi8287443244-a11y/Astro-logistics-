
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleGenAI, Modality, LiveServerMessage } from "@google/genai";
import { decode, encode, decodeAudioData } from '../services/geminiService';

const AstroLive: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [transcriptions, setTranscriptions] = useState<string[]>([]);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const streamRef = useRef<MediaStream | null>(null);
  const sessionRef = useRef<any>(null);

  const startLiveSession = async () => {
    try {
      setIsConnecting(true);
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

      // Setup audio contexts
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      const outputCtx = audioContextRef.current;
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      
      streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
          },
          systemInstruction: 'You are Acharya Gemini, a wise and warm astrologer. You are having a live voice conversation with a seeker. Be helpful, concise, and mystical. Start by welcoming them to their destiny.',
          outputAudioTranscription: {},
        },
        callbacks: {
          onopen: () => {
            setIsConnected(true);
            setIsConnecting(false);
            
            // Stream microphone to Gemini
            const source = inputCtx.createMediaStreamSource(streamRef.current!);
            const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
            
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const int16 = new Int16Array(inputData.length);
              for (let i = 0; i < inputData.length; i++) {
                int16[i] = inputData[i] * 32768;
              }
              const pcmBlob = {
                data: encode(new Uint8Array(int16.buffer)),
                mimeType: 'audio/pcm;rate=16000',
              };
              
              sessionPromise.then(session => {
                session.sendRealtimeInput({ media: pcmBlob });
              });
            };
            
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
          },
          onmessage: async (message: LiveServerMessage) => {
            if (message.serverContent?.outputTranscription) {
                setTranscriptions(prev => [...prev, `AI: ${message.serverContent?.outputTranscription?.text}`]);
            }

            const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio) {
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputCtx.currentTime);
              const audioBuffer = await decodeAudioData(decode(base64Audio), outputCtx, 24000, 1);
              const source = outputCtx.createBufferSource();
              source.buffer = audioBuffer;
              source.connect(outputCtx.destination);
              source.addEventListener('ended', () => sourcesRef.current.delete(source));
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += audioBuffer.duration;
              sourcesRef.current.add(source);
            }

            if (message.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => s.stop());
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onerror: (e) => {
            console.error('Live Error:', e);
            stopLiveSession();
          },
          onclose: () => {
            setIsConnected(false);
          }
        }
      });

      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error('Failed to start session', err);
      setIsConnecting(false);
    }
  };

  const stopLiveSession = useCallback(() => {
    if (streamRef.current) {
        streamRef.current.getTracks().forEach(t => t.stop());
    }
    if (sessionRef.current) {
        // Assume session cleanup
    }
    setIsConnected(false);
    setIsConnecting(false);
  }, []);

  useEffect(() => {
    return () => stopLiveSession();
  }, [stopLiveSession]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] p-6 bg-indigo-950/20 rounded-3xl border border-indigo-500/30">
      {!isConnected ? (
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-6 bg-yellow-500 rounded-full flex items-center justify-center animate-pulse">
            <span className="text-5xl">🎙️</span>
          </div>
          <h2 className="text-2xl font-serif font-bold text-yellow-100 mb-2">Voice Consultation</h2>
          <p className="text-indigo-300 mb-8 max-w-md">Connect with our AI Astrologer instantly via real-time voice for deep spiritual guidance.</p>
          <button
            onClick={startLiveSession}
            disabled={isConnecting}
            className="bg-yellow-500 hover:bg-yellow-400 text-indigo-950 px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-yellow-500/20 transition-all active:scale-95 disabled:opacity-50"
          >
            {isConnecting ? 'Aligning Stars...' : 'Start Live Session'}
          </button>
        </div>
      ) : (
        <div className="w-full flex flex-col items-center">
          <div className="relative mb-8">
            <div className="w-32 h-32 rounded-full border-4 border-yellow-500 flex items-center justify-center bg-indigo-900 overflow-hidden">
                <div className="absolute inset-0 bg-yellow-500/10 animate-ping rounded-full"></div>
                <img src="https://picsum.photos/seed/acharya/200/200" alt="Acharya" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-indigo-950"></div>
          </div>
          <h3 className="text-xl font-bold text-yellow-100 mb-1">Consultation in Progress</h3>
          <p className="text-indigo-400 text-sm mb-6 flex items-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span> REC | SPEAK NOW
          </p>

          <div className="w-full max-w-lg h-40 overflow-y-auto mb-8 space-y-2 p-4 bg-indigo-950/50 rounded-xl text-sm border border-indigo-800/50">
            {transcriptions.length === 0 && <p className="text-indigo-500 italic">Say hello to begin...</p>}
            {transcriptions.map((t, i) => (
                <div key={i} className="text-indigo-100">{t}</div>
            ))}
          </div>

          <button
            onClick={stopLiveSession}
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full font-bold shadow-lg transition-all active:scale-95"
          >
            End Consultation
          </button>
        </div>
      )}
    </div>
  );
};

export default AstroLive;
