
import React, { useState, useRef, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { Message } from '../types';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Greetings, Seeker. I am Acharya Gemini. How may the stars assist you today?',
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isProcessing]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsProcessing(true);

    try {
      const response = await geminiService.chatWithAstro(text);
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        text: response || 'The cosmic energy is cloudy. Please rephrase your query.',
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (error) {
      console.error('Chat error:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const base64Audio = (reader.result as string).split(',')[1];
          setIsProcessing(true);
          try {
            const transcription = await geminiService.transcribeAudio(base64Audio);
            if (transcription) {
              handleSendMessage(transcription);
            }
          } catch (err) {
            console.error('Transcription error:', err);
          } finally {
            setIsProcessing(false);
          }
        };
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error('Microphone access denied:', err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-250px)] flex flex-col bg-indigo-950/20 rounded-3xl border border-indigo-500/20 overflow-hidden shadow-2xl backdrop-blur-sm">
      <div className="p-6 border-b border-indigo-500/20 bg-indigo-900/40 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-yellow-500">
            <img src="https://picsum.photos/seed/acharya/200/200" alt="Acharya" className="w-full h-full object-cover" />
          </div>
          <div>
            <h3 className="text-yellow-100 font-serif font-bold">Acharya Gemini</h3>
            <p className="text-green-400 text-[10px] flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span> Aligned with Stars
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[80%] rounded-2xl p-4 ${
              msg.sender === 'user' 
                ? 'bg-yellow-500 text-indigo-950 rounded-tr-none font-medium shadow-lg' 
                : 'bg-indigo-900/60 text-indigo-100 rounded-tl-none border border-indigo-700/50'
            }`}>
              <p className="leading-relaxed">{msg.text}</p>
              <span className={`text-[10px] mt-2 block opacity-60 ${msg.sender === 'user' ? 'text-indigo-900' : 'text-indigo-400'}`}>
                {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        ))}
        {isProcessing && (
          <div className="flex justify-start">
            <div className="bg-indigo-900/60 rounded-2xl p-4 rounded-tl-none border border-indigo-700/50 flex gap-1">
              <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="p-6 bg-indigo-900/40 border-t border-indigo-500/20">
        <div className="flex items-center gap-3">
          <button
            onMouseDown={startRecording}
            onMouseUp={stopRecording}
            onTouchStart={startRecording}
            onTouchEnd={stopRecording}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
              isRecording 
                ? 'bg-red-500 animate-pulse scale-110 shadow-[0_0_20px_rgba(239,68,68,0.5)]' 
                : 'bg-indigo-800 hover:bg-indigo-700 text-indigo-200'
            }`}
            title="Hold to speak"
          >
            {isRecording ? '🛑' : '🎙️'}
          </button>
          
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputText)}
            placeholder={isRecording ? 'Listening to your voice...' : 'Type your cosmic query...'}
            disabled={isRecording}
            className="flex-1 bg-indigo-950/50 border border-indigo-700 rounded-2xl px-5 py-3 text-indigo-100 outline-none focus:ring-2 focus:ring-yellow-500/50 transition-all placeholder:text-indigo-600"
          />
          
          <button
            onClick={() => handleSendMessage(inputText)}
            disabled={!inputText.trim() || isProcessing || isRecording}
            className="w-12 h-12 bg-yellow-500 hover:bg-yellow-400 disabled:opacity-30 rounded-full flex items-center justify-center transition-all active:scale-90"
          >
            <span className="text-xl">✈️</span>
          </button>
        </div>
        <p className="text-[10px] text-center text-indigo-500 mt-4 uppercase tracking-widest font-bold">
          {isRecording ? 'Recording in progress - Release to send' : 'Hold microphone icon to speak or type above'}
        </p>
      </div>
    </div>
  );
};

export default ChatInterface;
