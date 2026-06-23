import { useMemo } from 'react';
import { create } from 'zustand';
import { SOSPStore } from '../../stores/SOSPStore';

const useModalStore = create((set, get) => ({
  isCreateModalOpen: false,
  isPostModalOpen: false,
  isEventModalOpen: false,
  isMarketModalOpen: false,
  isSocialManagerOpen: false,
  postModalConfig: null,
  isConnectionModalOpen: false,
  connectionConfig: null,
  isAgentSelectorOpen: false,
  agentSelectorConfig: null,
  isViewerOpen: false,
  viewerConfig: null,
  isLegalModalOpen: false,
  legalConfig: null,
  editConfig: null,
  isEditModalOpen: false,
  isMagicPregonerOpen: false,
  isTranslationModalOpen: false,
  translationConfig: null,
  socialManagerContext: null,
  isNotePadOpen: false,
  isGuestInteractionModalOpen: false,

  setIsCreateModalOpen: (value) => set({ isCreateModalOpen: !!value }),
  setIsPostModalOpen: (value, config = null) => set({ isPostModalOpen: !!value, postModalConfig: config }),
  openPostModal: (config = null) => {
    set({ isPostModalOpen: true, postModalConfig: config });
    try { SOSPStore.actions.modal.open('comment', config || {}); } catch {}
  },
  setIsEventModalOpen: (value) => set({ isEventModalOpen: !!value }),
  setIsMarketModalOpen: (value) => set({ isMarketModalOpen: !!value }),
  setIsSocialManagerOpen: (value) => set({ isSocialManagerOpen: !!value }),
  closeConnectionModal: () => set({ isConnectionModalOpen: false, connectionConfig: null }),
  closeAgentSelector: () => set({ isAgentSelectorOpen: false, agentSelectorConfig: null }),
  closeViewer: () => set({ isViewerOpen: false, viewerConfig: null }),
  closeLegalModal: () => set({ isLegalModalOpen: false, legalConfig: null }),
  closeEditModal: () => set({ isEditModalOpen: false, editConfig: null }),
  setIsMagicPregonerOpen: (value) => set({ isMagicPregonerOpen: !!value }),
  openTranslationModal: (config = null) => {
    set({ isTranslationModalOpen: true, translationConfig: config });
    try { SOSPStore.actions.modal.open('translate', config || {}); } catch {}
  },
  closeTranslationModal: () => set({ isTranslationModalOpen: false, translationConfig: null }),
  setIsNotePadOpen: (value) => set({ isNotePadOpen: !!value }),
  setIsGuestInteractionModalOpen: (value) => set({ isGuestInteractionModalOpen: !!value }),
  setIsConnectionModalOpen: (value, config = null) => set({ isConnectionModalOpen: !!value, connectionConfig: config }),
  setIsAgentSelectorOpen: (value, config = null) => set({ isAgentSelectorOpen: !!value, agentSelectorConfig: config }),
  setIsViewerOpen: (value, config = null) => set({ isViewerOpen: !!value, viewerConfig: config }),
  setIsLegalModalOpen: (value, config = null) => set({ isLegalModalOpen: !!value, legalConfig: config }),
  setIsEditModalOpen: (value, config = null) => set({ isEditModalOpen: !!value, editConfig: config }),
  setSocialManagerContext: (value) => set({ socialManagerContext: value }),
}));

export const useModalState = () => useModalStore();

export const useModalDispatch = () => useModalStore();

export const useModal = () => {
  const state = useModalStore();
  return useMemo(() => state, [state]);
};

