import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";

/**
 * O edital em foco é o do cronograma ativo (ou, sem cronograma, o mais recente).
 * Os outros editais ficam guardados, mas fora das listas do dia a dia: mudam de
 * foco quando você ativa um cronograma deles.
 */
export async function editalEmFoco(supabase: SupabaseClient): Promise<string | null> {
  const [{ data: ativo }, { data: recente }] = await Promise.all([
    supabase.from("cronogramas").select("edital_id").eq("ativo", true).maybeSingle(),
    supabase.from("editais").select("id").order("created_at", { ascending: false }).limit(1),
  ]);
  return (ativo?.edital_id as string | undefined) ?? (recente?.[0]?.id as string | undefined) ?? null;
}
