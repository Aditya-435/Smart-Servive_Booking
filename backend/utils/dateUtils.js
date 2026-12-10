const todayKey = () => new Date().toLocaleDateString('en-CA');
const dateKeyToUTC = key => new Date(`${key}T00:00:00.000Z`);
const addDaysToKey = (key, days) => {
  const date = dateKeyToUTC(key);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};
const slotToMinutes = slot => {
  const match = /^(\d{1,2}):(\d{2})\s?(AM|PM)$/i.exec(slot);
  if (!match) return NaN;
  let hours = Number(match[1]) % 12;
  if (match[3].toUpperCase() === 'PM') hours += 12;
  return hours * 60 + Number(match[2]);
};
const isSlotInPast = (dateKey, slot) => {
  const today = todayKey();
  if (dateKey < today) return true;
  if (dateKey > today) return false;
  const now = new Date();
  return slotToMinutes(slot) <= now.getHours() * 60 + now.getMinutes();
};
module.exports = {
  todayKey,
  dateKeyToUTC,
  addDaysToKey,
  slotToMinutes,
  isSlotInPast
};
