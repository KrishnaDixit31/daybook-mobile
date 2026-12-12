import { getWeekDates } from "@/utils/dateUtils";
import { useEffect, useState } from "react";
import { AppState, Pressable, Text, View } from "react-native";

const WeekCalendar = () => {
  const [today, setToday] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Refresh date at midnight and when app becomes active.
  useEffect(() => {
    let timeout;

    const updateDate = () => {
      const now = new Date();

      setToday(now);
      setSelectedDate(now);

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

  const weekDates = getWeekDates(today);

  const isSameDate = (date1, date2) =>
    date1.toDateString() === date2.toDateString();

  return (
    <View className="gap-3">
      <View className="flex-row gap-1.5">
        {weekDates.map((date) => {
          const selected = isSameDate(date, selectedDate);
          const isToday = isSameDate(date, today);

          const day = date
            .toLocaleDateString("en-US", { weekday: "short" })
            .toUpperCase();

          return (
            <Pressable
              key={date.toISOString()}
              onPress={() => setSelectedDate(date)}
              className={`flex-1 h-20 justify-center items-center gap-1.5 border rounded-[18px] ${
                selected ? "bg-accent" : "bg-surface"
              } ${isToday ? "border-accent" : "border-line "}`}
            >
              <Text
                className={`font-mono-medium text-xs ${
                  selected ? "text-background" : "text-ink"
                }`}
              >
                {day}
              </Text>

              <Text
                className={`text-lg font-sans-semibold ${
                  selected ? "text-background" : "text-ink"
                }`}
              >
                {date.getDate()}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View className="flex-row justify-between items-baseline px-0.5">
        <Text className="text-ink font-serif text-xl tracking-wide">
          {`${selectedDate.toLocaleDateString("en-US", {
            weekday: "long",
          })}, ${selectedDate.getDate()} ${selectedDate.toLocaleDateString(
            "en-US",
            {
              month: "short",
            },
          )}`}
        </Text>
        <Text className="text-muted text-sm font-sans-medium tracking-wide">
          4/7 left
        </Text>
      </View>
    </View>
  );
};

export default WeekCalendar;
