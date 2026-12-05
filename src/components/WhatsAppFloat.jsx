import { MessageCircle } from 'lucide-react';
import { MESSAGES, waLink } from '../config/site.js';

export default function WhatsAppFloat() {
  return (
    <a
      href={waLink(MESSAGES.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with VALVINDO on WhatsApp"
      className="fixed bottom-5 right-5 z-30 flex h-14 items-center gap-2 rounded-full bg-[#25D366] px-4 font-semibold text-ink shadow-xl shadow-black/50 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-ink sm:px-5"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="hidden text-sm sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
