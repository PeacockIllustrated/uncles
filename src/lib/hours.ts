// "11-21", "11:00 - 21:00", "11am-9pm" style values become 24h opens/closes.
export function parseHours(v: string): { opens: string; closes: string } | null {
  const m = v.toLowerCase().match(/(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?\s*[-–to]+\s*(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?/);
  if (!m) return null;
  const t = (h: string, min: string | undefined, ap: string | undefined) => {
    let n = Number(h) % 24;
    if (ap === 'pm' && n < 12) n += 12;
    if (ap === 'am' && n === 12) n = 0;
    return `${String(n).padStart(2, '0')}:${min ?? '00'}`;
  };
  return { opens: t(m[1], m[2], m[3]), closes: t(m[4], m[5], m[6]) };
}

export const DAY_KEYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

const fmt = (hm: string) => {
  const [h, m] = hm.split(':').map(Number);
  const ap = h >= 12 && h < 24 ? 'pm' : 'am';
  const h12 = h % 12 || 12;
  return m ? `${h12}:${String(m).padStart(2, '0')}${ap}` : `${h12}${ap}`;
};

// "Open now until 9pm" or "Closed, opens 11am tomorrow", in UK time. Null if no hours.
export function openStatus(hours: Record<string, string> | null, now = new Date()): { open: boolean; text: string } | null {
  if (!hours) return null;
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? '';
  const day = DAY_KEYS.indexOf(get('weekday').slice(0, 3).toLowerCase());
  const mins = Number(get('hour')) * 60 + Number(get('minute'));
  const toMin = (hm: string) => Number(hm.slice(0, 2)) * 60 + Number(hm.slice(3));
  const today = hours[DAY_KEYS[day]] ? parseHours(hours[DAY_KEYS[day]]) : null;
  if (today && mins >= toMin(today.opens) && mins < toMin(today.closes)) return { open: true, text: `Open now until ${fmt(today.closes)}` };
  if (today && mins < toMin(today.opens)) return { open: false, text: `Closed, opens ${fmt(today.opens)} today` };
  for (let i = 1; i <= 7; i++) {
    const k = DAY_KEYS[(day + i) % 7];
    const h = hours[k] ? parseHours(hours[k]) : null;
    if (h) {
      const when = i === 1 ? 'tomorrow' : new Intl.DateTimeFormat('en-GB', { weekday: 'long' }).format(new Date(2024, 0, 7 + ((day + i) % 7)));
      return { open: false, text: `Closed, opens ${fmt(h.opens)} ${when}` };
    }
  }
  return null;
}
