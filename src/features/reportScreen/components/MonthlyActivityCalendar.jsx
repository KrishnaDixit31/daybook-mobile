import { ChevronLeft, ChevronRight } from "lucide-react-native";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import colors from "../../../theme/colors";

// Convert date into YYYY-MM-DD format
const getDateKey = (year, month, day) => {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
};

// Return color according to completed tasks for the day
const getActivityColor = (total, done) => {
  if (!total) return colors.surface;

  const progress = (done / total) * 100;

  if (progress === 0) return colors["surface-2"];
  if (progress < 40) return "rgba(242,181,68,0.22)";
  if (progress < 70) return "rgba(242,181,68,0.45)";
  if (progress < 100) return "rgba(242,181,68,0.75)";

  return colors.accent;
};

const MonthlyActivityCalendar = ({ activityData = {} }) => {
  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const [selectedDate, setSelectedDate] = useState(
    getDateKey(today.getFullYear(), today.getMonth(), today.getDate()),
  );

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  // Get selected date activity
  const selectedActivity = activityData[selectedDate] || {};

  const { total = 0, done = 0 } = selectedActivity;

  // Get total days and first weekday of month
  const totalDays = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();

  // Convert Sunday-first to Monday-first
  const emptyDays = (firstDay + 6) % 7;

  //   Generate calendar cells
  const calendarDays = [
    ...Array(emptyDays).fill(null),
    ...Array.from({ length: totalDays }, (_, index) => index + 1),
  ];

  // Complete the last week
  while (calendarDays.length % 7 !== 0) {
    calendarDays.push(null);
  }

  // Split into weeks
  const weeks = [];

  for (let i = 0; i < calendarDays.length; i += 7) {
    weeks.push(calendarDays.slice(i, i + 7));
  }

  // Change month
  const changeMonth = (direction) => {
    const nextMonth = new Date(year, month + direction, 1);

    setCurrentMonth(nextMonth);

    setSelectedDate(
      getDateKey(nextMonth.getFullYear(), nextMonth.getMonth(), 1),
    );
  };

  return (
    <View className="bg-surface border border-line rounded-3xl p-4 gap-4">
      {/* Month Header */}
      <View className="flex-row justify-between items-center">
        <View className="gap-1">
          <Text className="text-ink text-xl font-serif">
            {currentMonth.toLocaleDateString("en-US", {
              month: "long",
              year: "numeric",
            })}
          </Text>

          <Text className="text-muted text-[11px] font-mono">
            YOUR MONTHLY ACTIVITY
          </Text>
        </View>

        <View className="flex-row gap-4">
          <Pressable onPress={() => changeMonth(-1)} hitSlop={16}>
            <ChevronLeft size={20} color={colors.ink} />
          </Pressable>

          <Pressable onPress={() => changeMonth(1)} hitSlop={16}>
            <ChevronRight size={20} color={colors.ink} />
          </Pressable>
        </View>
      </View>

      {/* Weekday Names */}
      <View className="flex-row gap-1">
        {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
          <View key={index} className="flex-1 items-center">
            <Text className="text-muted text-xs font-mono">{day}</Text>
          </View>
        ))}
      </View>

      {/* Calendar Grid */}
      <View className="gap-1.5">
        {weeks.map((week, weekIndex) => (
          <View key={weekIndex} className="flex-row gap-1.5">
            {week.map((day, dayIndex) => {
              if (day === null) {
                return (
                  <View
                    key={`empty-${dayIndex}`}
                    className="flex-1"
                    style={{ aspectRatio: 1 }}
                  />
                );
              }

              const dateKey = getDateKey(year, month, day);

              const { total = 0, done = 0 } = activityData[dateKey] || {};

              const dayProgress = total ? (done / total) * 100 : 0;

              const isSelected = selectedDate === dateKey;

              const isToday =
                today.toDateString() ===
                new Date(year, month, day).toDateString();

              const backgroundColor = getActivityColor(total, done);

              return (
                <Pressable
                  key={dateKey}
                  onPress={() => setSelectedDate(dateKey)}
                  className="flex-1 rounded-[11px] items-center justify-center"
                  style={{
                    aspectRatio: 1,
                    backgroundColor,
                    borderWidth: isSelected || isToday ? 2 : 1,
                    borderColor: isSelected
                      ? colors.ink
                      : isToday
                        ? colors.accent
                        : "transparent",
                  }}
                >
                  <Text
                    style={{
                      color:
                        dayProgress >= 70 ? colors["on-accent"] : colors.ink,
                    }}
                    className="text-xs font-mono-medium"
                  >
                    {day}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </View>

      {/* Color Legend */}
      <View className="flex-row justify-between items-center">
        {/* Selected day task count */}
        <Text className="text-muted text-[10px] font-mono">
          {done}/{total} TASKS
        </Text>

        {/* Activity colors */}
        <View className="flex-row items-center gap-1.5">
          <Text className="text-muted text-[10px] font-sans">Less</Text>

          {[0, 1, 2, 3, 4].map((level) => (
            <View
              key={level}
              className="w-3.5 h-3.5 rounded-[4px]"
              style={{
                backgroundColor: getActivityColor(4, level),
              }}
            />
          ))}

          <Text className="text-muted text-[10px]">More</Text>
        </View>
      </View>
    </View>
  );
};

export default MonthlyActivityCalendar;
