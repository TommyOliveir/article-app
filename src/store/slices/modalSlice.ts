import { createSlice } from '@reduxjs/toolkit';

interface ModalSliceState {
  modalName: string | null;
  data: Record<string, unknown>;
}

export const initialState: ModalSliceState = {
  modalName: null,
  data: {},
};

export const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    onOpen: (state, action) => {
      state.modalName = action.payload.name;
      state.data = action.payload.data;
    },
    onClose: (state) => {
      state.modalName = null;
      state.data = {};
    },
  },
});
export const { onOpen: onOpenModal, onClose: onCloseModal } = modalSlice.actions;
