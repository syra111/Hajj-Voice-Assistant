import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface SessionData {
  id: string;
  date: string;
  summary: string;
  transcript: string;
  type: 'dua' | 'ritual' | 'guidance';
}

interface HistoryCardProps {
  session: SessionData;
}

const HistoryCard = ({ session }: HistoryCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const getTypeColor = (type: string) => {
    switch (type) {
      case 'dua':
        return 'bg-accent/20 text-accent-dark';
      case 'ritual':
        return 'bg-primary/20 text-primary-dark';
      case 'guidance':
        return 'bg-success/20 text-success-dark';
      default:
        return 'bg-gray-200 text-gray-800';
    }
  };
  
  return (
    <div className="card mb-4 border border-gray-100 transition-all duration-300 hover:shadow-lg">
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(session.type)}`}>
              {session.type.charAt(0).toUpperCase() + session.type.slice(1)}
            </span>
            <span className="text-sm text-gray-500">{session.date}</span>
          </div>
          <h3 className="font-medium text-lg">{session.summary}</h3>
        </div>
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-gray-500 hover:text-primary transition-colors"
        >
          {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
      </div>
      
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-gray-100 animate-fade-in">
          <p className="text-gray-700">{session.transcript}</p>
        </div>
      )}
    </div>
  );
};

export default HistoryCard;