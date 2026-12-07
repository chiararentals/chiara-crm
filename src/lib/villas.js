import { diffDays, today } from './dates';

export const SIGN_WAIT_DAYS = 10;

// Vila u statusu "Čekamo potpis" već 10+ dana → vraća broj dana, inače null
export function signWaitDays(v) {
  if (v.status !== 'cekamo' || !v.statusAt) return null;
  const d = diffDays(today(), v.statusAt.slice(0, 10));
  return d >= SIGN_WAIT_DAYS ? d : null;
}
