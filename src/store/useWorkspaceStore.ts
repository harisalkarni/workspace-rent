import { create } from 'zustand';
import { WorkspaceItem } from '../types';
import { DESKS, CHAIRS } from '../lib/data';

interface WorkspaceState {
  desk: WorkspaceItem | null;
  chair: WorkspaceItem | null;
  accessories: WorkspaceItem[];
  setDesk: (desk: WorkspaceItem) => void;
  setChair: (chair: WorkspaceItem) => void;
  addAccessory: (accessory: WorkspaceItem) => void;
  removeAccessory: (accessoryId: string) => void;
  clearWorkspace: () => void;
  totalPrice: () => number;
}

export const useWorkspaceStore = create<WorkspaceState>((set, get) => ({
  desk: DESKS[0], // pre-select default
  chair: CHAIRS[0], // pre-select default
  accessories: [],
  setDesk: (desk) => set({ desk }),
  setChair: (chair) => set({ chair }),
  addAccessory: (accessory) => {
    // Only add if not already present
    if (!get().accessories.find(a => a.id === accessory.id)) {
      set((state) => ({ accessories: [...state.accessories, accessory] }));
    }
  },
  removeAccessory: (accessoryId) => set((state) => ({
    accessories: state.accessories.filter(a => a.id !== accessoryId)
  })),
  clearWorkspace: () => set({ desk: null, chair: null, accessories: [] }),
  totalPrice: () => {
    const { desk, chair, accessories } = get();
    let total = 0;
    if (desk) total += desk.price;
    if (chair) total += chair.price;
    accessories.forEach(a => total += a.price);
    return total;
  }
}));
