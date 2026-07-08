import { create } from 'zustand';

type ActiveTool = 'add' | 'cursor' | 'hand';

interface UIState {
  activeTool: ActiveTool;
  isPostModalOpen: boolean;
  isDropdownOpen: boolean;
  isLoginModalOpen: boolean;
  modalMode: 'login' | 'register';

  setActiveTool: (tool: ActiveTool) => void;
  openPostModal: () => void;
  closePostModal: () => void;
  toggleDropdown: () => void;
  closeDropdown: () => void;
  openLoginModal: (mode?: 'login' | 'register') => void;
  closeLoginModal: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  activeTool: 'cursor',
  isPostModalOpen: false,
  isDropdownOpen: false,
  isLoginModalOpen: false,
  modalMode: 'login',

  setActiveTool: (tool) => set({ activeTool: tool }),

  openPostModal: () => set({ isPostModalOpen: true, isDropdownOpen: false }),
  closePostModal: () => set({ isPostModalOpen: false }),

  toggleDropdown: () => set((s) => ({ isDropdownOpen: !s.isDropdownOpen })),
  closeDropdown: () => set({ isDropdownOpen: false }),

  openLoginModal: (mode = 'login') =>
    set({ isLoginModalOpen: true, modalMode: mode }),
  closeLoginModal: () => set({ isLoginModalOpen: false }),
}));
