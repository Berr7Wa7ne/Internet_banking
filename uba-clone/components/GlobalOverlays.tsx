import { MessageCircle } from "lucide-react";

export default function GlobalOverlays() {
  return (
    <>
      <div className="fixed top-0 right-0 h-full w-[6px] bg-uba-red z-30" />
      <button className="fixed bottom-5 right-6 z-40 w-14 h-14 rounded-full bg-uba-red flex items-center justify-center shadow-lg hover:brightness-110 transition">
        <MessageCircle className="w-6 h-6 text-white" fill="white" strokeWidth={0} />
      </button>
    </>
  );
}