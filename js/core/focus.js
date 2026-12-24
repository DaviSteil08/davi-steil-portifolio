export const canFocus = el => Boolean(el) && el !== document.body && el.isConnected
  && el.checkVisibility() && !el.closest('[inert]');

/* Diálogo modal: o restante da página fica inerte e o foco volta ao fechar. */
export function createModal(el) {
  const background = document.querySelectorAll('.os-shell, .case-shell-page, .skip-link');
  let previous = null;

  return {
    get isOpen() { return !el.hidden; },
    open(focusTarget) {
      previous = document.activeElement;
      el.hidden = false;
      background.forEach(node => { node.inert = true; });
      focusTarget.focus();
    },
    close() {
      if (el.hidden) return false;
      el.hidden = true;
      background.forEach(node => { node.inert = false; });
      if (canFocus(previous)) previous.focus({ preventScroll: true });
      return true;
    }
  };
}
