/** Centralized user-facing copy for consistent professional tone (V3). */

export const MSG = {
  unknownPmCommand: 'Unknown command. Send HELP or CMDS for the command list.',
  activeSessionRequired: 'No active session. PM LOGIN <CharacterName> <Password> while in the game channel.',
  notLoggedInStats: 'Not logged in. Use !stats <character_name> to look up another player.',
  notLoggedInTime: 'Not logged in. Use !time <character_name> to query another player.',
  notLoggedInMedals: 'Not logged in. Use !medals <character_name> to view another player.',
  nickAlreadyLinked:
    'This IRC nick is already linked to another character. Log in with that character or switch IRC nick before REGISTER.',
} as const;

export function utcDayLabel(dayIndex: number): string {
  if (!Number.isFinite(dayIndex) || dayIndex <= 0) return '';
  return new Date(dayIndex * 86400 * 1000).toISOString().slice(0, 10);
}

export function streakDailyResumeNotice(savedLabel: string, fromDayIndex: number, toDayIndex: number): string {
  const from = utcDayLabel(fromDayIndex);
  const to = utcDayLabel(Math.max(fromDayIndex, toDayIndex - 1));
  const when =
    from && to && from !== to ? `${from}–${to} UTC` : from ? `${from} UTC` : 'UTC';
  return `Idle streak daily resume (${when}): -${savedLabel} from your level timer.`;
}
