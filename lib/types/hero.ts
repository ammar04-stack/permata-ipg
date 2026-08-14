export interface HeroSlide {
  id: string;

  image_url: string | null;

  title: string;

  subtitle: string;

  order_index: number;

  active: boolean;

  created_at?: string;
}