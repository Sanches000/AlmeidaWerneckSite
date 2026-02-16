import { MessageCircle } from "lucide-react";

const WhatsAppButton = () => {
  const phoneNumber = "5541999443014"; // Replace with actual number
  const message = "Olá! Gostaria de mais informações sobre os produtos.";

  const handleClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full p-4 industrial-shadow transition-all duration-300 hover:scale-110 z-40"
      aria-label="Fale conosco no WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </button>
  );
};

export default WhatsAppButton;
