import { createClient } from "@/lib/supabase/server";
import { getCurrentUser } from "@/lib/auth/user";
import { redirect } from "next/navigation";
import { RequestFormPage } from "./_components/request-form-page";

export default async function RequestPrivateSessionPage() {
  const currentUser = await getCurrentUser();
  if (!currentUser) redirect("/login");

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const supabase = (await createClient()) as any;

  const { data: coaches } = await supabase
    .from("profiles")
    .select("id, first_name, last_name")
    .eq("is_coach", true)
    .eq("is_active", true)
    .eq("is_coach_active", true)
    // A player who coaches doesn't book a session with themselves
    .neq("id", currentUser.id)
    .order("first_name");

  const { data: privatePackages } = await supabase
    .from("packages")
    .select("price, private_session_players")
    .in("private_session_players", [1, 2]);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const pkgs = (privatePackages || []) as any[];
  const individualPrice = pkgs.find((p) => p.private_session_players === 1)?.price ?? null;
  const teamPrice = pkgs.find((p) => p.private_session_players === 2)?.price ?? null;

  return (
    <RequestFormPage
      coaches={coaches || []}
      individualPrice={individualPrice}
      teamPrice={teamPrice}
    />
  );
}
