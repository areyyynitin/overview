import { create } from "zustand";

interface LandingState {
  // Navbar
  scrolled: boolean;
  menuOpen: boolean;
  activeSection: string;

  // Actions
  setScrolled: (v: boolean) => void;
  setMenuOpen: (v: boolean) => void;
  toggleMenu: () => void;
  setActiveSection: (section: string) => void;
}

export const useLandingStore = create<LandingState>((set, get) => ({
  scrolled: false,
  menuOpen: false,
  activeSection: "hero",

  setScrolled: (scrolled) => set({ scrolled }),
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  toggleMenu: () => set({ menuOpen: !get().menuOpen }),
  setActiveSection: (activeSection) => set({ activeSection }),
}));