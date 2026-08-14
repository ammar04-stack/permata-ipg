export interface Committee {
  id: string;

  created_at?: string;

  group_name: "AMT" | "EXCO";

  position: string;

  name: string;

  portfolio: string;

  quote: string;

  image: string;

  front_image?: string;

  back_image?: string;

  images?: string[];

  tasks?: string[];

  display_order?: number;

  active?: boolean;
}