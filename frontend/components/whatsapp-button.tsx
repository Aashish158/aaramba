import { contact } from "@/lib/courier";
import { WhatsappIcon } from "./icons";

export function WhatsAppButton() {
  return (
    <a
      href={contact.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-6px_rgb(0_0_0/0.5)] transition hover:scale-110 sm:bottom-6 sm:right-6 sm:h-16 sm:w-16"
    >
      <WhatsappIcon size={30} strokeWidth={2} />
    </a>
  );
}
