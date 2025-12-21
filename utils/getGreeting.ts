export const getGreeting = () => {
  const hour = new Date().getHours();

  if (hour < 12) return { text: "Good morning", emoji: "☀️" };
  if (hour < 17) return { text: "Good afternoon", emoji: "🌤️" };
  if (hour < 21) return { text: "Good evening", emoji: "🌙" };
  return { text: "Good night", emoji: "🌌" };
};
