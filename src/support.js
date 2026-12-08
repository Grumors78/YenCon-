// Support contact details live here, in one place.
// Right now chats go to the developer's own WhatsApp. When a Yen Con support team exists, put its number here (digits only,
// country code first, no plus sign).
export const SUPPORT_WHATSAPP = "2347033369059";

// Keep this list the same as SUPPORT_TOPICS in the server's src/constants.js.
export const SUPPORT_TOPICS = ["Account or login", "Buying", "Selling", "Report a seller or product", "Something else"];

export const supportWhatsAppLink = (message = "Hi Yen Con support, I need help with ") =>
  `https://wa.me/${SUPPORT_WHATSAPP}?text=${encodeURIComponent(message)}`;
