import { supabase } from "./supabase";

export async function getPrograms() {
  const { data, error } = await supabase
    .from("programs")
    .select("*")
    .order("date", { ascending: false });

  if (error) throw error;

  return data;
}