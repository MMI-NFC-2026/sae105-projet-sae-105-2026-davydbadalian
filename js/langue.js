// Retient la langue choisie (TP multilingue, étape 7) :
// un clic sur un lien de langue enregistre le cookie nf_lang.
const liensLangue = document.querySelectorAll("[data-langue]");

liensLangue.forEach((lien) => {
  lien.addEventListener("click", () => {
    document.cookie = `nf_lang=${lien.dataset.langue}; path=/; SameSite=Strict`;
  });
});
