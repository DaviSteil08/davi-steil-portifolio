import { findAll } from './dom.js';

/**
 * @param {Element | null | undefined} el
 * @returns {el is HTMLElement}
 */
export const canFocus = el => el instanceof HTMLElement && el !== document.body && el.isConnected
  && el.checkVisibility() && !el.closest('[inert]');

/**
 * Diálogo modal: o restante da página fica inerte e o foco volta ao fechar.
 * @param {HTMLElement} el
 */
export function createModal(el) {
  const background = findAll('.os-shell, .case-shell-page, .skip-link');
  /** @type {Element | null} */
  let previous = null;

  return {
    get isOpen() { return !el.hidden; },
    /** @param {HTMLElement} focusTarget */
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
