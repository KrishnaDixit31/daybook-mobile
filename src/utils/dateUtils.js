export const getWeekDates = (date = new Date()) => {
  // Copy the date so the original date is not modified.
  const startDate = new Date(date);

  // Find Monday of the current week.
  const day = startDate.getDay();
  const difference = day === 0 ? -6 : 1 - day;

  startDate.setDate(startDate.getDate() + difference);

  // Generate all 7 dates (Monday to Sunday).
  return Array.from({ length: 7 }, (_, index) => {
    const currentDate = new Date(startDate);

    currentDate.setDate(startDate.getDate() + index);

    return currentDate;
  });
};

export const addDays = (date, days) => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);

  return result;
};
