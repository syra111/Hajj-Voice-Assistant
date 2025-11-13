interface DuaCardProps {
  arabic: string;
  translation: string;
}

const DuaCard = ({ arabic, translation }: DuaCardProps) => {
  return (
    <div className="card mt-6 bg-background-off border-l-4 border-accent animate-fade-in">
      <div className="mb-4 px-4 py-3 bg-gradient-to-r from-accent/10 to-transparent rounded-lg">
        <p dir="rtl" className="arabic-text text-gray-900">{arabic}</p>
      </div>
      <p className="text-gray-700 italic">{translation}</p>
    </div>
  );
};

export default DuaCard;