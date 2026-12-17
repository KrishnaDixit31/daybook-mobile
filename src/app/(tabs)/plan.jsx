import BottomBlur from "@/components/ui/BottomBlur";
import { addDays, getWeekDates } from "@/utils/dateUtils";
import { useEffect, useState } from "react";
import { AppState, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import DayTasksList from "../../features/planScreen/components/DayTasksList";
import Header from "../../features/planScreen/components/header";
import WeekCalendar from "../../features/planScreen/components/WeekCalendar";

export default function Plan() {
  // Current date
  const [today, setToday] = useState(() => new Date());

  // Currently displayed week's Monday
  const [weekStart, setWeekStart] = useState(() => getWeekDates(new Date())[0]);

  // Currently selected date
  const [selectedDate, setSelectedDate] = useState(() => new Date());

  // Refresh today's date at midnight and app foreground
  useEffect(() => {
    let timeout;

    const updateDate = () => {
      const now = new Date();
      setToday(now);

      const nextMidnight = new Date(now);
      nextMidnight.setHours(24, 0, 0, 0);

      timeout = setTimeout(updateDate, nextMidnight.getTime() - now.getTime());
    };

    updateDate();

    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") {
        clearTimeout(timeout);
        updateDate();
      }
    });

    return () => {
      clearTimeout(timeout);
      subscription.remove();
    };
  }, []);

  // Previous / Next week
  const handleWeekChange = (direction) => {
    setWeekStart((previous) => addDays(previous, direction * 7));

    setSelectedDate((previous) => addDays(previous, direction * 7));
  };

  const weekDates = getWeekDates(weekStart);

  return (
    <SafeAreaView className="flex-1 bg-background px-3">
      <View className="flex-1 gap-3.5">
        <Header weekStart={weekStart} onChangeWeek={handleWeekChange} />

        <WeekCalendar
          weekDates={weekDates}
          today={today}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />

        <DayTasksList selectedDate={selectedDate} />
      </View>

      <BottomBlur />
    </SafeAreaView>
  );
}
