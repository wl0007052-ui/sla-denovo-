const codeButton = document.querySelector(".primary");
const pairingCode = document.querySelector(".pairing-box strong");

const generateCode = () => {
  const charset = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const section = () =>
    Array.from({ length: 3 }, () => charset[Math.floor(Math.random() * charset.length)]).join("");
  pairingCode.textContent = `${section()}-${section()}-${section()}`;
};

codeButton?.addEventListener("click", generateCode);
