import { MessageCircle } from 'lucide-react';

export default function CustomerSupport() {
  return (
    <button 
      className="support-fab"
      onClick={() => alert('Support chat coming soon!')}
      aria-label="Customer Support"
    >
      <MessageCircle size={28} />
    </button>
  );
}
