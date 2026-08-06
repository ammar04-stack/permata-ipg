import { supabase } from "../supabase";
import { Program } from "../types/program";

export async function getPrograms(): Promise<Program[]> {
  const { data, error } = await supabase
    .from("programs")
    .select("*")
    .order("date", { ascending: false });

  if (error) {
    console.error(error);
    return [];
  }

  return data as Program[];
}
export async function getFeaturedProgram() {
  const { data, error } = await supabase
    .from("programs")
    .select("*");

  console.log("DATA:", data);
  console.log("ERROR:", error);

  if (error) return null;

  return data?.find((item) => item.featured) ?? null;
}
export async function getProgram(slug: string) {
  const { data, error } = await supabase
    .from("programs")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) return null;

  return data;
}
export async function createProgram(program: Partial<Program>) {
  const { data, error } = await supabase
    .from("programs")
    .insert(program)
    .select();

  console.log("CREATE DATA:", data);
  console.log("CREATE ERROR:", error);

  return { data, error };
}
export async function updateProgram(
  id: string,
  program: Partial<Program>
) {
  return await supabase
    .from("programs")
    .update(program)
    .eq("id", id);
}
export async function deleteProgram(id: string) {
  return await supabase
    .from("programs")
    .delete()
    .eq("id", id);
}