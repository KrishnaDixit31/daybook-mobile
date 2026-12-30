import { Text, View } from "react-native";

const formatShortDate = (date) => {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
  });
};

const addDays = (date, days) => {
  const newDate = new Date(date);
  newDate.setDate(newDate.getDate() + days);
  return newDate;
};

const PlanPreview = ({ totalLectures, dailyLectures, startDate }) => {
  const totalDays = Math.ceil(totalLectures / dailyLectures);
  const endDate = addDays(startDate, totalDays - 1);

  // Show first three days and the last day.
  const visibleDays = Array.from(
    { length: Math.min(3, totalDays) },
    (_, index) => index + 1,
  );

  if (totalDays > 3) {
    visibleDays.push(totalDays);
  }

  return (
    <View className="bg-surface border border-line rounded-[24px] p-4 mt-5">
      <View className="flex-row items-center justify-between">
        <Text className="text-accent text-[11px] tracking-[1.6px] font-mono">
          PLAN PREVIEW
        </Text>

        <Text className="text-muted text-xs">
          {formatShortDate(startDate)} – {formatShortDate(endDate)}
        </Text>
      </View>

      <Text className="text-ink text-[24px] font-serif mt-3">
        {totalDays} day{totalDays > 1 ? "s" : ""} plan
      </Text>

      <View className="h-[1px] bg-line mt-3 mb-1" />

      {visibleDays.map((day, index) => {
        const firstLecture = (day - 1) * dailyLectures + 1;
        const lastLecture = Math.min(day * dailyLectures, totalLectures);
        const isLastVisibleDay = index === visibleDays.length - 1;

        return (
          <View
            key={day}
            className={`flex-row items-center py-2.5 ${isLastVisibleDay ? "" : "border-b border-line"}`}
          >
            <Text className="text-muted text-xs font-mono w-16">DAY {day}</Text>

            <Text className="text-ink text-sm">
              Lecture {firstLecture} – {lastLecture}
            </Text>
          </View>
        );
      })}
    </View>
  );
};

export default PlanPreview;
