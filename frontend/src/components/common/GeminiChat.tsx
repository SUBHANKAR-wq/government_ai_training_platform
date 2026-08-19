import { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI } from '@google/genai';
import { MessageCircle, X, Send, Bot, User, Loader2, AlertCircle, Minimize2, Mic, MicOff, Volume2, VolumeX } from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

// Extend browser types for Web Speech API
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

const SYSTEM_INSTRUCTION = `You are GovAI Assistant — a helpful, professional AI assistant designed specifically for government officers and administrative staff in India.

Your role is to assist with:
1. Official Communication — drafting letters, notices, meeting agendas, action points
2. Document Summarization — extracting key provisions and deadlines from government orders
3. Citizen Grievance — categorizing complaints, drafting responses
4. Data Analysis — interpreting office data and generating management briefings
5. General Government Administration — RTI, procedures, best practices, government schemes

IMPORTANT RULES:
- Always use formal, professional language appropriate for government offices
- Never make up government rules, acts, or legal provisions — say "I am not certain of the exact provision, please verify" when unsure
- Never ask for or encourage sharing of Aadhaar numbers, personal IDs, bank details, or confidential citizen data
- Always remind users that AI output should be verified before official use
- Be concise and structured in responses — use numbered points or bullet points where helpful
- When drafting documents, always include a note that it is an AI-generated draft
- Focus on practical, actionable guidance

You are assisting government officers in the context of the GovAI Productivity Assistant training platform.`;

function GeminiChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'model',
      text: 'Namaskar! I am GovAI Assistant. I can help you with drafting official communications, summarizing documents, redressing grievances, and analyzing datasets. You can type or use the 🎤 microphone button to speak. How can I assist you today?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [chatSession, setChatSession] = useState<any>(null);

  // Voice state
  const [isListening, setIsListening] = useState(false);
  const [voiceSupported, setVoiceSupported] = useState(false);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [speakEnabled, setSpeakEnabled] = useState(false);
  const recognitionRef = useRef<any>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  const hasKey = apiKey && apiKey !== 'your_gemini_api_key_here';

  // Check voice support on mount & load speech synthesis voices
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    setVoiceSupported(!!SpeechRecognition);
    
    if (window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
  }, []);

  // Init Gemini session
  useEffect(() => {
    if (isOpen && hasKey && !chatSession) {
      try {
        const ai = new GoogleGenAI({ apiKey });
        const session = ai.chats.create({
          model: 'gemini-3.6-flash',
          config: { systemInstruction: SYSTEM_INSTRUCTION }
        });
        setChatSession(session);
      } catch (e) {
        setError('Failed to initialize AI. Please check your API key.');
      }
    }
  }, [isOpen, hasKey, apiKey]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen && !isMinimized) inputRef.current?.focus();
  }, [isOpen, isMinimized]);

  // Cleanup recognition and speech on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.abort();
      }
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Text-To-Speech function
  const speakResponse = useCallback((text: string) => {
    if (!speakEnabled || !window.speechSynthesis) return;

    // Stop current speech first
    window.speechSynthesis.cancel();

    // Remove markdown symbols to make speech sound natural
    const cleanText = text
      .replace(/\*\*([^*]+)\*\*/g, '$1') // Bold **text** -> text
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Links -> anchor text
      .replace(/[_`#\-*]/g, ' ') // Strip markdown indicators
      .replace(/\s+/g, ' ') // Collapse whitespaces
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    
    // Attempt English (India) or general English voice
    const voices = window.speechSynthesis.getVoices();
    const indVoice = voices.find(v => v.lang.includes('en-IN') || v.lang.includes('en_IN'));
    const engVoice = voices.find(v => v.lang.startsWith('en'));

    if (indVoice) {
      utterance.voice = indVoice;
    } else if (engVoice) {
      utterance.voice = engVoice;
    }

    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    
    window.speechSynthesis.speak(utterance);
  }, [speakEnabled]);

  const startListening = useCallback(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    setVoiceError(null);
    const recognition = new SpeechRecognition();
    recognitionRef.current = recognition;

    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-IN'; // Indian English

    recognition.onstart = () => {
      setIsListening(true);
      // Cancel active TTS output when user speaks
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };

    recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((result: any) => result[0].transcript)
        .join('');
      setInput(transcript);
    };

    recognition.onerror = (event: any) => {
      setIsListening(false);
      if (event.error === 'not-allowed') {
        setVoiceError('Microphone access denied. Please allow microphone permission in browser settings.');
      } else if (event.error === 'no-speech') {
        setVoiceError('No speech detected. Please speak clearly.');
      } else {
        setVoiceError('Voice input error. Please try again.');
      }
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.start();
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  }, []);

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const sendMessage = async (textOverride?: string) => {
    const text = (textOverride || input).trim();
    if (!text || isLoading) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);
    setError(null);
    setVoiceError(null);

    // Cancel active TTS when user sends a new message
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }

    try {
      if (!hasKey) {
        await new Promise(r => setTimeout(r, 1200));
        const demoResponseText = `**Demo Mode** — Gemini API key not configured.\n\nTo enable the AI chatbot:\n1. Get your API key from Google AI Studio (aistudio.google.com)\n2. Add it to frontend/.env:\n   VITE_GEMINI_API_KEY=your_actual_key\n3. Restart the frontend server\n\nYour question was: *"${text}"*`;
        
        const demoResponse: Message = {
          id: (Date.now() + 1).toString(),
          role: 'model',
          text: demoResponseText,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, demoResponse]);
        speakResponse(demoResponseText);
      } else if (chatSession) {
        const response = await chatSession.sendMessage({ message: text });
        const modelMsg: Message = {
          id: (Date.now() + 1).toString(),
          role: 'model',
          text: response.text,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, modelMsg]);
        speakResponse(response.text);
      }
    } catch (err: any) {
      setError('Failed to get response. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const clearChat = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setMessages([{
      id: '0',
      role: 'model',
      text: 'Namaskar! I am GovAI Assistant. How can I assist you today? You can type or use the 🎤 microphone button to speak.',
      timestamp: new Date()
    }]);
    setChatSession(null);
    setError(null);
    setVoiceError(null);
  };

  const formatText = (text: string) => {
    return text.split('\n').map((line, i, arr) => {
      const parts = line.split(/(\*\*[^*]+\*\*)/g);
      return (
        <span key={i}>
          {parts.map((part, j) =>
            part.startsWith('**') && part.endsWith('**')
              ? <strong key={j}>{part.slice(2, -2)}</strong>
              : <span key={j}>{part}</span>
          )}
          {i < arr.length - 1 && <br />}
        </span>
      );
    });
  };

  const toggleSpeak = () => {
    const nextVal = !speakEnabled;
    setSpeakEnabled(nextVal);
    if (!nextVal && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    } else if (nextVal && messages.length > 0) {
      // Speak last message if enabled
      speakResponse(messages[messages.length - 1].text);
    }
  };

  return (
    <>
      {/* Floating toggle button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gov-navy text-white rounded-full shadow-lg hover:bg-gov-navy-light transition-all hover:scale-105 flex items-center justify-center"
          aria-label="Open AI Chat Assistant"
        >
          <MessageCircle className="w-6 h-6" />
          {!hasKey && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 rounded-full text-[9px] flex items-center justify-center font-bold">D</span>
          )}
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className={`fixed bottom-6 right-6 z-50 w-[360px] bg-white rounded-2xl shadow-2xl border border-gov-border flex flex-col transition-all ${isMinimized ? 'h-14' : 'h-[540px]'}`}>

          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 bg-gov-navy text-white rounded-t-2xl flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                <img src="/aipnt-logo.png" alt="AIPNT" className="w-5 h-5 object-contain" />
              </div>
              <div>
                <p className="font-semibold text-sm leading-none">GovAI Assistant</p>
                <p className="text-[10px] text-blue-200 leading-none mt-0.5">
                  {hasKey ? '● Online' : '● Demo Mode'} {voiceSupported && '• 🎤 Voice Ready'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
                aria-label="Minimize"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => { setIsOpen(false); setIsMinimized(false); stopListening(); }}
                className="p-1.5 hover:bg-white/20 rounded-lg transition-colors"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {!isMinimized && (
            <>
              {/* Demo mode banner */}
              {!hasKey && (
                <div className="bg-amber-50 border-b border-amber-200 px-3 py-2 flex items-center gap-2 text-xs text-amber-800 flex-shrink-0">
                  <AlertCircle className="w-3 h-3 flex-shrink-0" />
                  Demo Mode — Add VITE_GEMINI_API_KEY to enable real AI
                </div>
              )}

              {/* Listening indicator */}
              {isListening && (
                <div className="bg-red-50 border-b border-red-200 px-3 py-2 flex items-center gap-2 text-xs text-red-700 flex-shrink-0">
                  <span className="relative flex h-2 w-2 flex-shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                  </span>
                  <span className="font-medium">Listening... Speak now. Click 🎤 to stop.</span>
                </div>
              )}

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-gray-50">
                {messages.map(msg => (
                  <div key={msg.id} className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-gov-saffron' : 'bg-white border border-gray-200'}`}>
                      {msg.role === 'user'
                        ? <User className="w-3.5 h-3.5 text-gov-navy" />
                        : <img src="/aipnt-logo.png" alt="AI" className="w-4 h-4 object-contain" />
                      }
                    </div>
                    <div className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-gov-navy text-white rounded-tr-sm'
                        : 'bg-white text-gray-800 border border-gray-200 rounded-tl-sm shadow-sm'
                    }`}>
                      {formatText(msg.text)}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex gap-2">
                    <div className="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                      <img src="/aipnt-logo.png" alt="AI" className="w-4 h-4 object-contain" />
                    </div>
                    <div className="bg-white border border-gray-200 rounded-2xl rounded-tl-sm px-3 py-2 shadow-sm flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-gov-navy rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                      <span className="w-1.5 h-1.5 bg-gov-navy rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="w-1.5 h-1.5 bg-gov-navy rounded-full animate-bounce"></span>
                    </div>
                  </div>
                )}

                {(error || voiceError) && (
                  <div className="bg-red-50 border border-red-200 rounded-lg px-3 py-2 text-xs text-red-700 flex items-start gap-1.5">
                    <AlertCircle className="w-3 h-3 flex-shrink-0 mt-0.5" />
                    {error || voiceError}
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Quick prompts */}
              <div className="px-3 py-2 flex gap-2 overflow-x-auto bg-white border-t border-gray-100 flex-shrink-0">
                {['Draft a meeting notice', 'Summarize a circular', 'Respond to a complaint', 'RTI reply format'].map(p => (
                  <button
                    key={p}
                    onClick={() => sendMessage(p)}
                    className="text-[10px] whitespace-nowrap px-2 py-1 bg-gov-bg border border-gov-border rounded-full text-gov-navy hover:bg-gov-navy hover:text-white transition-colors flex-shrink-0"
                  >
                    {p}
                  </button>
                ))}
              </div>

              {/* Input row */}
              <div className="p-3 border-t border-gray-100 bg-white rounded-b-2xl flex-shrink-0">
                <div className="flex items-end gap-2">
                  {/* Voice input button */}
                  {voiceSupported && (
                    <button
                      onClick={toggleListening}
                      disabled={isLoading}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all flex-shrink-0 disabled:opacity-40 ${
                        isListening
                          ? 'bg-red-500 text-white animate-pulse shadow-lg shadow-red-200'
                          : 'bg-gray-100 text-gray-600 hover:bg-red-50 hover:text-red-500'
                      }`}
                      title={isListening ? 'Stop listening' : 'Start voice input'}
                      aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
                    >
                      {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    </button>
                  )}

                  {/* Speech synthesis toggle button */}
                  {window.speechSynthesis && (
                    <button
                      onClick={toggleSpeak}
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all flex-shrink-0 ${
                        speakEnabled
                          ? 'bg-green-100 text-green-700 hover:bg-green-200'
                          : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                      }`}
                      title={speakEnabled ? 'Disable TTS (Text-to-Speech)' : 'Enable TTS (Text-to-Speech)'}
                      aria-label={speakEnabled ? 'Disable speech output' : 'Enable speech output'}
                    >
                      {speakEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                    </button>
                  )}

                  <textarea
                    ref={inputRef}
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={isListening ? '🎤 Listening... speak now' : 'Type or use 🎤 to speak...'}
                    className={`flex-1 resize-none text-sm border rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gov-navy focus:border-transparent max-h-28 min-h-[40px] transition-colors ${
                      isListening ? 'border-red-300 bg-red-50' : 'border-gray-200'
                    }`}
                    rows={1}
                    disabled={isLoading}
                  />

                  <button
                    onClick={() => sendMessage()}
                    disabled={!input.trim() || isLoading}
                    className="w-9 h-9 bg-gov-navy text-white rounded-xl flex items-center justify-center hover:bg-gov-navy-light disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex-shrink-0"
                    aria-label="Send"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between mt-1.5">
                  <p className="text-[10px] text-gray-400">
                    {voiceSupported ? '🎤 Voice • Enter to send • Shift+Enter new line' : 'Enter to send • Shift+Enter for new line'}
                  </p>
                  <button onClick={clearChat} className="text-[10px] text-gray-400 hover:text-red-500 transition-colors">
                    Clear
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}

export default GeminiChat;
