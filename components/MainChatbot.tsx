import React, { useState, useRef, useEffect } from 'react';
import { generateSpeech } from '../services/geminiService';
import { decode, decodeAudioData } from '../utils/audio';

interface MainChatbotProps {
    isOpen: boolean;
    onClose: () => void;
}

const MainChatbot: React.FC<MainChatbotProps> = ({ isOpen, onClose }) => {
    const [text, setText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const audioContextRef = useRef<AudioContext | null>(null);

    // Initialize AudioContext on first open
    useEffect(() => {
        if (isOpen && !audioContextRef.current) {
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        }
    }, [isOpen]);


    const playAudio = async (base64Audio: string) => {
        if (!audioContextRef.current || !base64Audio) return;
        
        try {
            if (audioContextRef.current.state === 'suspended') {
                await audioContextRef.current.resume();
            }

            const decodedBytes = decode(base64Audio);
            const audioBuffer = await decodeAudioData(decodedBytes, audioContextRef.current, 24000, 1);
            
            const source = audioContextRef.current.createBufferSource();
            source.buffer = audioBuffer;
            source.connect(audioContextRef.current.destination);
            source.start();
        } catch(err) {
            console.error("Failed to play audio:", err);
            setError("Sorry, there was an issue playing the audio.");
        }
    };


    const handleSpeak = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim() || isLoading) return;

        setIsLoading(true);
        setError('');

        try {
            const audioData = await generateSpeech(text);
            if (audioData) {
                await playAudio(audioData);
            } else {
                 setError("Could not generate speech. The response was empty.");
            }
        } catch (err) {
            console.error("Speech generation error:", err);
            setError("Sorry, I couldn't generate speech. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div 
                className="bg-white w-full max-w-md rounded-2xl shadow-2xl flex flex-col transform transition-all duration-300 scale-95 opacity-0 animate-fade-in-scale p-6 space-y-4"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center">
                    <h3 className="text-2xl font-bold text-brand-green-dark flex items-center">
                        <span className="text-3xl mr-3">🌳</span> Text to Speech
                    </h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-3xl">&times;</button>
                </div>
                
                <p className="text-brand-brown-dark">Type any text below, and I'll read it aloud for you!</p>

                <form onSubmit={handleSpeak} className="space-y-4">
                     <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Hello Farmer's Pal!"
                        className="w-full h-32 p-3 border border-brand-brown-light rounded-lg bg-gray-50 focus:ring-brand-green focus:border-brand-green resize-none"
                        disabled={isLoading}
                    />

                    {error && <p className="text-red-600 text-sm">{error}</p>}
                    
                    <button type="submit" disabled={isLoading || !text.trim()} className="w-full flex justify-center items-center gap-2 px-6 py-3 font-bold rounded-lg shadow-sm transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-brand-green text-white hover:bg-brand-green-dark focus:ring-brand-green disabled:bg-gray-400 disabled:cursor-not-allowed disabled:transform-none">
                         {isLoading ? (
                            <>
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span>Speaking...</span>
                            </>
                         ) : (
                            <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.858 17.142a5 5 0 010-7.072m2.828 9.9a9 9 0 010-12.728" /></svg>
                             <span>Speak Text</span>
                            </>
                         )}
                    </button>
                </form>

            </div>
             <style>{`
                @keyframes fade-in-scale {
                    from { transform: scale(0.95); opacity: 0; }
                    to { transform: scale(1); opacity: 1; }
                }
                .animate-fade-in-scale {
                    animation: fade-in-scale 0.3s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default MainChatbot;
