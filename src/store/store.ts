import { create } from 'zustand';

interface AppState {
  showScroll: boolean;
  setScroll: (value: boolean) => void;
}

const appStore = create<AppState>()((set) => ({
  showScroll: false,
  // toggleScroll: () => set((state) => ({ showScroll: !state.showScroll })),
  setScroll: (value: boolean) => set({ showScroll: value }),
}));

export default appStore;
