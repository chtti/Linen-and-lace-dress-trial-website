
export interface Dress {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  description: string;
}

export enum AnalyticsEvent {
  PAGE_VIEW = 'page_view',
  ITEM_CLICK = 'item_click'
}
