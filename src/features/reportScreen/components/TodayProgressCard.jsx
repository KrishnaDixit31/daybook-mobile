import colors from "@/theme/colors";
import { Text, View } from "react-native";

const TodayProgressCard = ({
  progress = 0,
  completedTasks = 0,
  totalTasks = 0,
  focusTime = "1h 00m",
  completedLectures = 0,
  totalLectures = 0,
}) => {
  const categories = [
    { name: "Work", percentage: 40, color: colors.lavender },
    { name: "Learning", percentage: 30, color: colors.accent },
    { name: "Health", percentage: 20, color: colors.sage },
    { name: "Free", percentage: 10, color: colors.bar },
  ];

  return (
    <View className="bg-surface border border-line rounded-3xl p-4 gap-4">
      <View className="flex-row items-center justify-between">
        <View className="flex-1 gap-1">
          <View className="flex-row items-baseline">
            <Text className="text-accent text-[54px] font-serif">
              {progress}
            </Text>
            <Text className="text-accent text-2xl font-mono-medium">%</Text>
          </View>

          <Text className="text-muted text-sm">Todays progress</Text>
        </View>

        <View className="flex-1 gap-3">
          <View className="flex-row justify-between items-center">
            <Text className="text-muted text-sm">Tasks</Text>
            <Text className="text-ink text-sm font-sans-semibold">
              {completedTasks} / {totalTasks}
            </Text>
          </View>

          <View className="flex-row justify-between items-center">
            <Text className="text-muted text-sm">Focus</Text>
            <Text className="text-ink text-sm font-sans-semibold">
              {focusTime}
            </Text>
          </View>

          <View className="flex-row justify-between items-center">
            <Text className="text-muted text-sm">Lectures</Text>
            <Text className="text-ink text-sm font-sans-semibold">
              {completedLectures} / {totalLectures}
            </Text>
          </View>
        </View>
      </View>

      <View className="flex-row h-3 gap-1 rounded-full overflow-hidden">
        {categories.map((item) => (
          <View
            key={item.name}
            style={{
              flex: item.percentage,
              backgroundColor: item.color,
              borderRadius: 20,
            }}
          />
        ))}
      </View>

      <View className="flex-row flex-wrap justify-between gap-y-2">
        {categories.map((item) => (
          <View key={item.name} className="flex-row items-center gap-1.5">
            <View
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: item.color }}
            />

            <Text className="text-muted text-[11px]">
              {item.name} {item.percentage}%
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default TodayProgressCard;
