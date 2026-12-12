import { create } from 'zustand';

interface UiState {
  isSupportChatOpen: boolean;
  aiTryOnProductId: string | null;
  setSupportChatOpen: (isOpen: boolean) => void;
  openAiTryOn: (productId: string) => void;
  closeAiTryOn: () => void;
}

export const useUiStore = create<UiState>()((set) => ({
  isSupportChatOpen: false,
  aiTryOnProductId: null,
  setSupportChatOpen: (isSupportChatOpen) => set({ isSupportChatOpen }),
  openAiTryOn: (aiTryOnProductId) => set({ aiTryOnProductId }),
  closeAiTryOn: () => set({ aiTryOnProductId: null }),
}));
