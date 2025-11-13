import { useState } from 'react';
import AssistantWidget from '../components/AssistantWidget';
import TranscriptDisplay from '../components/TranscriptDisplay';
import DuaCard from '../components/DuaCard';
import useAuthStore from '../store/authStore';

const PortalPage = () => {
  const [transcript, setTranscript] = useState('');
  const [dua, setDua] = useState<{ arabic: string; translation: string } | null>(null);
  const { user } = useAuthStore();
  
  const handleTranscriptUpdate = (newTranscript: string) => {
    setTranscript(newTranscript);
  };
  
  const handleDuaDetected = (newDua: { arabic: string; translation: string }) => {
    setDua(newDua);
  };
  
  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="container-custom">
        <div className="mb-8 text-center">
          <h1 className="heading-2 mb-2">Welcome to Your Hajj Assistant</h1>
          {user && (
            <p className="text-lg text-gray-600">
              Hello, <span className="font-medium">{user.name}</span>. How can I help you today?
            </p>
          )}
        </div>
        
        <div className="max-w-3xl mx-auto">
          <AssistantWidget 
            onTranscriptUpdate={handleTranscriptUpdate}
            onDuaDetected={handleDuaDetected}
          />
          
          {transcript && <TranscriptDisplay transcript={transcript} />}
          
          {dua && <DuaCard arabic={dua.arabic} translation={dua.translation} />}
          
          <div className="mt-8 text-center text-sm text-gray-600">
            <p>Ask questions like "What is the dua for Tawaf?" or "How do I perform Sa'i?"</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PortalPage;