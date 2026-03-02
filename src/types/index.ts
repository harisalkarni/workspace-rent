export type ItemCategory = 'DESK' | 'CHAIR' | 'ACCESSORY';

export interface WorkspaceItem {
  id: string;
  name: string;
  category: ItemCategory;
  price: number;
  imageUrl: string;
  defaultSlot?: 'center' | 'left' | 'right' | 'back' | 'freestanding';
  description?: string;
  tag?: string;
  color?: string;
}

export interface WorkspaceSetup {
  desk: WorkspaceItem | null;
  chair: WorkspaceItem | null;
  accessories: WorkspaceItem[];
}
