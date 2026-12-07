// A coach can be set inactive without touching their account: is_coach_active is the coach
// switch, is_active is the account. An inactive coach isn't offered for private sessions.

/** Active as a coach: the account is open and the coach switch is on */
export function coachIsActive(p: { is_active: boolean; is_coach_active: boolean }): boolean {
  return p.is_active && p.is_coach_active;
}

/** The columns the coach Active/Inactive switch writes. A coach-only account is the coach, so
 *  its account status follows; a player or admin who coaches keeps their account as it is. */
export function coachStatusUpdate(role: string, active: boolean): { is_coach_active: boolean; is_active?: boolean } {
  return role === "coach" ? { is_coach_active: active, is_active: active } : { is_coach_active: active };
}
