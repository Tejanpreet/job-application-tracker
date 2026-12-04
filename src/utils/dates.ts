const DATE_FORMAT = /^\d{4}-\d{2}-\d{2}$/;

// today as YYYY-MM-DD in the phone's local time zone. 

export const getTodayDate = ():string => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

/** True only for real calendar dates in YYYY-MM-DD form ("2026-02-30" is false). */

export const isDateReal = (value : string) : boolean => {
  if (!DATE_FORMAT.test(value)) return false;
  const [year , month , day] = value.split("-").map(Number);
  const date = new Date(year , month-1 , day);
  return (
    date.getFullYear() === year &&
    date.getMonth() === month-1 &&
    date.getDate() === day
  );
}

