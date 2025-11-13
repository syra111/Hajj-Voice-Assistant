import { motion } from 'framer-motion';

interface TranscriptDisplayProps {
  transcript: string;
}

const TranscriptDisplay = ({ transcript }: TranscriptDisplayProps) => {
  if (!transcript) {
    return null;
  }
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="card mt-6 text-gray-800"
    >
      <p>{transcript}</p>
    </motion.div>
  );
};

export default TranscriptDisplay;