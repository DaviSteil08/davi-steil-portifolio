/* Contratos entre dados, aplicativos e sistema. Só para a checagem de tipos
   (npm run typecheck): o navegador nunca carrega este arquivo. */

export type AppId = 'readme' | 'projetos' | 'riseup' | 'sobre' | 'competencias' | 'curriculo'
  | 'terminal' | 'contato' | 'lixeira' | 'sistema' | 'recrutador';

export type Tone = 'cobalt' | 'ipe' | 'terra' | 'mata' | 'ceu' | 'grafite';

/* ---- Dados ---- */

export interface Cover {
  src: string;
  width: number;
  height: number;
  alt: string;
  note?: string;
}

export interface CaseStudy {
  problem: string;
  features: string[];
  decisions: { title: string; text: string }[];
}

export interface Project {
  id: string; // também é o endereço: #projetos/<id>
  title: string;
  shortTitle: string;
  kind: 'equipe' | 'individual';
  status: string;
  period: string;
  summary: string;
  tags: string[];
  links: { demo?: string; repo?: string; page?: string };
  /* Aplicativo próprio do estudo de caso; sem ele, o caso abre em Projetos. */
  app?: AppId;
  cover?: Cover;
  study?: CaseStudy;
}

export interface SkillGroup {
  group: string;
  items: { name: string; note?: string }[];
}

export interface Theme {
  id: string;
  label: string;
}

/* ---- Janelas ---- */

export interface Rect { left: number; top: number; width: number; height: number }
export interface Area { width: number; height: number }
export type SnapZone = 'left' | 'right' | 'max';

export interface WindowState { id: AppId; minimized: boolean }

export interface DesktopState {
  compact: boolean;
  focusedId: AppId | null;
  desktopCovered: boolean;
  windows: WindowState[];
}

export interface Layout {
  rects: Partial<Record<AppId, Rect>>;
  open: { id: AppId; minimized: boolean; maximized: boolean }[];
}

/* ---- Aplicativos ---- */

/* O que um aplicativo pode pedir ao sistema. */
export interface System {
  openApp(id: AppId, param?: string): void;
  closeApp(id: AppId): void;
  openProject(id: string): void;
  goUp(id: AppId): void;
  copyEmail(): Promise<void>;
  celebrate(): void;
  setTheme(id: string): void;
  resetLayout(): void;
  search(text: string): SearchEntry[];
  openLightbox(src: string, title: string, description: string): void;
}

export interface App {
  id: AppId;
  hash: string;
  icon: string;
  tone: Tone;
  title: string;
  shortTitle: string;
  /* Uma linha para a busca e o Menu Iniciar. */
  description: string;
  keywords?: string;
  desktopIcon?: string;
  pinned?: boolean;
  width: number;
  height: number;
  flush?: boolean;
  startMaximized?: boolean;
  position?(areaWidth: number, areaHeight: number, width: number, height: number): { left: number; top: number };
  onFocus?(el: HTMLElement, context: { compact: boolean }): void;
  /* Monta o conteúdo. Quem tem telas internas devolve show(param). */
  render(container: HTMLElement, system: System): void | { show(param: string): void };
}

export interface Route { app: App; param: string }

/* ---- Busca ---- */

export interface SearchEntry {
  group: string;
  label: string;
  detail: string;
  keywords?: string;
  icon: string;
  tone: Tone;
  run(): void;
}
