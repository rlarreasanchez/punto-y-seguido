/**
 * Convierte el plazo del concurso en los días que faltan. Sin JavaScript se
 * queda la fecha escrita en el HTML, que sigue siendo correcta.
 */
const DAY_IN_MS = 24 * 60 * 60 * 1000;

export function initCountdown() {
  const element = document.querySelector("[data-deadline]");
  if (!element) return;

  const [year, month, day] = element.dataset.deadline.split("-").map(Number);
  const today = new Date();
  const start = Date.UTC(
    today.getFullYear(),
    today.getMonth(),
    today.getDate(),
  );
  const days = Math.round((Date.UTC(year, month - 1, day) - start) / DAY_IN_MS);

  if (days < 0) {
    element.textContent = "El plazo para presentar relatos ya se ha cerrado.";
  } else if (days === 0) {
    element.textContent = "Hoy es el último día para presentar tu relato.";
  } else {
    const count = days === 1 ? "Queda 1 día" : `Quedan ${days} días`;
    element.textContent = `${count} para presentar tu relato: hasta el 28 de febrero de 2027.`;
  }
}
