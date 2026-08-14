import { supabase } from "../supabase";
import { HeroSlide } from "../types/hero";



// =====================================================
// GET SEMUA HERO
// =====================================================

export async function getHeroSlides(): Promise<HeroSlide[]> {
  const { data, error } = await supabase
    .from("hero_slides")
    .select("*")
    .order("order_index", {
      ascending: true,
    });

  if (error) {
    console.error(
      "Gagal mendapatkan Hero Slider:",
      error
    );

    throw error;
  }

  return data ?? [];
}


// =====================================================
// TAMBAH HERO
// =====================================================

export async function createHeroSlide(
  settings: Omit<
    HeroSlide,
    "id" | "created_at"
  >
) {

  const { data, error } = await supabase
    .from("hero_slides")
    .insert(settings)
    .select()
    .single();

  if (error) {

    console.error(
      "Gagal menambah Hero Slider:",
      error
    );

    throw error;
  }

  return data;
}


// =====================================================
// KEMASKINI HERO
// =====================================================

export async function updateHeroSlide(
  id: string,
  settings: Partial<
    Omit<
      HeroSlide,
      "id" | "created_at"
    >
  >
) {

  const { data, error } = await supabase
    .from("hero_slides")
    .update(settings)
    .eq("id", id)
    .select()
    .single();

  if (error) {

    console.error(
      "Gagal mengemas kini Hero Slider:",
      error
    );

    throw error;
  }

  return data;
}


// =====================================================
// PADAM HERO
// =====================================================

export async function deleteHeroSlide(
  id: string
) {

  const { error } = await supabase
    .from("hero_slides")
    .delete()
    .eq("id", id);

  if (error) {

    console.error(
      "Gagal memadam Hero Slider:",
      error
    );

    throw error;
  }

  return true;
}