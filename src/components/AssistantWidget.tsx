import { useEffect, useRef } from 'react';

interface AssistantWidgetProps {
  onTranscriptUpdate?: (transcript: string) => void;
  onDuaDetected?: (dua: { arabic: string; translation: string }) => void;
}

const AssistantWidget = ({ 
  onTranscriptUpdate, 
  onDuaDetected 
}: AssistantWidgetProps) => {
  const widgetRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    // Mock implementation for the widget
    // In a real app, this would integrate with Vapi or another voice service
    
    const mockTranscripts = [
      "Welcome to Hajj Voice Assistant. How can I help you today?",
      "To perform Tawaf, you should start at the Black Stone, then circle the Kaaba seven times in a counterclockwise direction.",
      "The dua for entering Masjid al-Haram is as follows:"
    ];
    
    const mockDua = {
      arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
      translation: "O Allah, open the doors of Your mercy for me"
    };
    
    // Simulate assistant responses
    let index = 0;
    const interval = setInterval(() => {
      if (index < mockTranscripts.length) {
        onTranscriptUpdate?.(mockTranscripts[index]);
        
        // After the last transcript, send a dua
        if (index === mockTranscripts.length - 1) {
          setTimeout(() => {
            onDuaDetected?.(mockDua);
          }, 1000);
        }
        
        index++;
      } else {
        clearInterval(interval);
      }
    }, 3000);
    
    return () => clearInterval(interval);
  }, [onTranscriptUpdate, onDuaDetected]);
  
  return (
    <div 
      ref={widgetRef} 
      className="card bg-primary-light h-64 flex items-center justify-center text-white rounded-2xl"
    >
      <div className="text-center">
        <div className="w-16 h-16 rounded-full bg-white mx-auto flex items-center justify-center">
          <div className="w-8 h-8 rounded-full bg-primary animate-pulse"></div>
        </div>
        <p className="mt-4 font-medium">Tap to speak or ask a question</p>
        <p className="text-sm mt-2 text-white/80">Say "Help with Tawaf" or "Dua for Ihram"</p>
      </div>
    </div>
  );
};

export default AssistantWidget;