function contactWhatsApp(productName) {
  const phoneNumber = "9928027444"; // Replace with owner's WhatsApp number
  const message = `Hello! I'm interested in purchasing: ${productName}. Please share details.`;
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}