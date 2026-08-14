import { supabase } from "../supabase";
import { Committee } from "../types/committee";

// ===============================
// GET ALL
// ===============================

export async function getCommittees(): Promise<Committee[]> {
  const { data, error } = await supabase
    .from("committee")
    .select("*")
    .order("display_order", {
      ascending: true,
    });

  if (error) {
    console.error(error);
    return [];
  }

  return data as Committee[];
}

// ===============================
// GET BY GROUP
// ===============================

export async function getCommitteeByGroup(
  group: "AMT" | "EXCO"
): Promise<Committee[]> {
  const { data, error } = await supabase
    .from("committee")
    .select("*")
    .eq("group_name", group)
    .eq("active", true)
    .order("display_order", {
      ascending: true,
    });

  if (error) {
    console.error(error);
    return [];
  }

  return data as Committee[];
}

// ===============================
// CREATE
// ===============================

export async function createCommittee(
  committee: Partial<Committee>
) {
  const { data, error } = await supabase
    .from("committee")
    .insert(committee)
    .select()
    .single();

  return {
    data,
    error,
  };
}

// ===============================
// UPDATE
// ===============================

export async function updateCommittee(
  id: string,
  committee: Partial<Committee>
) {
  const { data, error } = await supabase
    .from("committee")
    .update(committee)
    .eq("id", id)
    .select()
    .single();

  return {
    data,
    error,
  };
}

// ===============================
// DELETE
// ===============================

export async function deleteCommittee(
  id: string
) {
  const { error } = await supabase
    .from("committee")
    .delete()
    .eq("id", id);

  return error;
}
// ===============================
// UPDATE ORDER
// ===============================

export async function updateCommitteeOrders(
  committees: {
    id: string;
    display_order: number;
  }[]
) {
  const updates = committees.map((item) =>
    supabase
      .from("committee")
      .update({
        display_order: item.display_order,
      })
      .eq("id", item.id)
  );

  await Promise.all(updates);
}