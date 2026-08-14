export interface Committee {
  id: string;

  group_name: "AMT" | "EXCO";

  name: string;

  position: string;

  portfolio: string;

  quote: string;

  image: string;

  front_image: string | null;

  back_image: string | null;

  tasks: string[];

  images: string[];

  created_at: string;
}