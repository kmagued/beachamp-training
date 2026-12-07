export interface CoachRow {
  id: string;
  first_name: string;
  last_name: string;
  email: string | null;
  phone: string | null;
  area: string | null;
  /** The account is open. For a player or admin who coaches, it's their whole account. */
  is_active: boolean;
  /** The coach switch, set from the coach drawer. Off: not offered for private sessions. */
  is_coach_active: boolean;
  created_at: string;
  group_count: number;
  group_names: string[];
  /** A player who coaches (role 'player', is_coach): removing coach access keeps their account */
  is_player: boolean;
  /** 'coach' for a coach-only account; 'player' or 'admin' for someone who also coaches */
  role: string;
}

export type SortField = "name" | "date";
export type SortDir = "asc" | "desc";

/** An open coach invite, as the Coaches page lists it */
export interface InviteRow {
  id: string;
  token: string;
  first_name: string;
  last_name: string;
  phone: string;
  email: string | null;
  created_at: string;
  expires_at: string;
  accepted_at: string | null;
  revoked_at: string | null;
}
