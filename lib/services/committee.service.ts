import { supabase } from "../supabase";

import {
  createClient as createBrowserSupabaseClient,
} from "../auth/client";

import { Committee } from "../types/committee";


// =====================================================
// CLIENT UNTUK MUTATION ADMIN
// =====================================================

function getAdminClient() {
  if (typeof window === "undefined") {
    throw new Error(
      "Operasi pentadbir hanya boleh dilakukan melalui browser."
    );
  }

  return createBrowserSupabaseClient();
}


// =====================================================
// GET ALL
// =====================================================

export async function getCommittees(): Promise<Committee[]> {
  const { data, error } = await supabase
    .from("committee")
    .select("*")
    .order("display_order", {
      ascending: true,
    });

  if (error) {
    console.error(
      "Gagal mendapatkan committee:",
      error
    );

    return [];
  }

  return (data ?? []) as Committee[];
}


// =====================================================
// GET BY GROUP
// =====================================================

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
    console.error(
      "Gagal mendapatkan committee mengikut kumpulan:",
      error
    );

    return [];
  }

  return (data ?? []) as Committee[];
}


// =====================================================
// CREATE
// =====================================================

export async function createCommittee(
  committee: Partial<Committee>
): Promise<Committee> {
  const adminSupabase =
    getAdminClient();

  const { data, error } =
    await adminSupabase
      .from("committee")
      .insert(committee)
      .select()
      .single();

  if (error) {
    console.error(
      "=== CREATE COMMITTEE ERROR ==="
    );

    console.error(
      "MESSAGE:",
      error.message
    );

    console.error(
      "CODE:",
      error.code
    );

    console.error(
      "DETAILS:",
      error.details
    );

    console.error(
      "HINT:",
      error.hint
    );

    throw error;
  }

  if (!data) {
    throw new Error(
      "Data committee tidak dipulangkan."
    );
  }

  return data as Committee;
}


// =====================================================
// UPDATE
// =====================================================

export async function updateCommittee(
  id: string,
  committee: Partial<Committee>
): Promise<Committee> {
  const adminSupabase =
    getAdminClient();

  // Semak user untuk debugging
  const {
    data: { user },
  } =
    await adminSupabase.auth.getUser();

  console.log(
    "UPDATE COMMITTEE USER:",
    user?.email ?? "Tiada sesi"
  );

  const { data, error } =
    await adminSupabase
      .from("committee")
      .update(committee)
      .eq("id", id)
      .select()
      .single();

  if (error) {
    console.error(
      "=== UPDATE COMMITTEE ERROR ==="
    );

    console.error(
      "MESSAGE:",
      error.message
    );

    console.error(
      "CODE:",
      error.code
    );

    console.error(
      "DETAILS:",
      error.details
    );

    console.error(
      "HINT:",
      error.hint
    );

    console.error(
      "COMMITTEE ID:",
      id
    );

    throw error;
  }

  if (!data) {
    throw new Error(
      "Committee tidak ditemui atau tidak dapat dikemas kini."
    );
  }

  return data as Committee;
}


// =====================================================
// DELETE
// =====================================================

export async function deleteCommittee(
  id: string
): Promise<void> {
  const adminSupabase =
    getAdminClient();

  const { error } =
    await adminSupabase
      .from("committee")
      .delete()
      .eq("id", id);

  if (error) {
    console.error(
      "Gagal memadam committee:",
      error
    );

    throw error;
  }
}


// =====================================================
// UPDATE ORDER
// =====================================================

export async function updateCommitteeOrders(
  committees: {
    id: string;
    display_order: number;
  }[]
): Promise<void> {
  const adminSupabase =
    getAdminClient();

  const results =
    await Promise.all(
      committees.map((item) =>
        adminSupabase
          .from("committee")
          .update({
            display_order:
              item.display_order,
          })
          .eq("id", item.id)
      )
    );

  const failed =
    results.find(
      (result) =>
        result.error
    );

  if (failed?.error) {
    console.error(
      "Gagal mengemas kini susunan committee:",
      failed.error
    );

    throw failed.error;
  }
}