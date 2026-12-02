const budapestClock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Budapest',
  weekday: 'short',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});
const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const huDays = ['vasárnap', 'hétfőn', 'kedden', 'szerdán', 'csütörtökön', 'pénteken', 'szombaton'];
const enDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

// Describe the published weekly schedule in the shop's time zone.
export function weeklyStatus(date, language) {
  const parts = Object.fromEntries(budapestClock.formatToParts(date).map(part => [part.type, part.value]));
  const day = days.indexOf(parts.weekday);
  const minutes = Number(parts.hour) * 60 + Number(parts.minute);
  const en = language === 'en';
  if (day > 0 && day < 6) {
    if (minutes < 600) return en ? 'Regular hours start today at 10:00.' : 'A heti rend szerint ma 10:00-kor nyit a műhely.';
    if (minutes < 750) return en ? 'Regular morning hours run until 12:30 today.' : 'A heti rend szerint ma délelőtt 12:30-ig tart nyitva.';
    if (minutes < 810) return en ? 'Lunch break. Regular hours resume at 13:30.' : 'Ebédszünet. A heti rend szerint 13:30-kor nyit újra.';
    if (minutes < 1020) return en ? 'Regular afternoon hours run until 17:00 today.' : 'A heti rend szerint ma délután 17:00-ig tart nyitva.';
  }
  const next = day >= 1 && day <= 4 ? day + 1 : 1;
  return en ? 'Next regular opening is ' + enDays[next] + ' at 10:00.' : 'A heti rend szerint legközelebb ' + huDays[next] + ' 10:00-kor nyit a műhely.';
}

export function initHours() {
  const element = document.getElementById('schedule-status');
  const update = () => {
    element.textContent = weeklyStatus(new Date(), document.documentElement.lang);
    element.hidden = false;
  };
  update();
  document.addEventListener('dio-language', update);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) update(); });
  setInterval(() => { if (!document.hidden) update(); }, 60000);
}
