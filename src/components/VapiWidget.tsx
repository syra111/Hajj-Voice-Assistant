import React, { useState, useEffect } from 'react';
import Vapi from '@vapi-ai/web';

interface VapiWidgetProps {
  apiKey: string;
  assistantId: string;
}

const VapiWidget: React.FC<VapiWidgetProps> = ({ apiKey, assistantId }) => {
  const [vapi, setVapi] = useState<Vapi | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [transcript, setTranscript] = useState<
    Array<{ role: string; text: string }>
  >([]);

  useEffect(() => {
    const vapiInstance = new Vapi(apiKey);
    setVapi(vapiInstance);

    vapiInstance.on('call-start', () => setIsConnected(true));
    vapiInstance.on('call-end', () => {
      setIsConnected(false);
      setIsSpeaking(false);
    });
    vapiInstance.on('speech-start', () => setIsSpeaking(true));
    vapiInstance.on('speech-end', () => setIsSpeaking(false));
    vapiInstance.on('message', (message) => {
      if (message.type === 'transcript') {
        setTranscript((prev) => [
          ...prev,
          { role: message.role, text: message.transcript },
        ]);
      }
    });
    vapiInstance.on('error', (error) => console.error('Vapi error:', error));

    return () => {
      vapiInstance?.stop();
    };
  }, [apiKey]);

  const startCall = () => {
    if (vapi) {
      vapi.start(assistantId);
    }
  };

  const endCall = () => {
    vapi?.stop();
  };

  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1000 }}>
      {!isConnected ? (
        <button onClick={startCall} style={{ padding: 16, borderRadius: 50, background: '#12A594', color: '#fff' }}>
          🎤 Talk to Assistant
        </button>
      ) : (
        <div style={{ background: '#fff', padding: 20, width: 320, borderRadius: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
            <span>{isSpeaking ? 'Assistant Speaking...' : 'Listening...'}</span>
            <button onClick={endCall} style={{ background: '#ff4444', color: '#fff', borderRadius: 6, padding: '6px 12px' }}>
              End Call
            </button>
          </div>
          <div style={{ maxHeight: 200, overflowY: 'auto', background: '#f8f9fa', borderRadius: 8, padding: 8 }}>
            {transcript.map((msg, i) => (
              <div key={i} style={{ textAlign: msg.role === 'user' ? 'right' : 'left', marginBottom: 8 }}>
                <span style={{ background: msg.role === 'user' ? '#12A594' : '#333', color: '#fff', padding: '8px 12px', borderRadius: 12 }}>
                  {msg.text}
                </span>
              </div>
            ))}
            {transcript.length === 0 && <p style={{ color: '#666' }}>Conversation will appear here...</p>}
          </div>
        </div>
      )}
    </div>
  );
};

export default VapiWidget;


