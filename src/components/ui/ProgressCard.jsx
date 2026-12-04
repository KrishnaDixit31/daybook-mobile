import { Text, View } from "react-native";
import ProgressCircle from "../ui/ProgressCircle";
import StatsRow from "./statsRow";

const ProgressCard = () => {
  return (
    <View className="w-full h-[180px] bg-surface rounded-3xl border border-line p-4 gap-4">
      <View className="flex-row gap-5">
        <View className="relative w-[80px] h-[80px] flex-row justify-center items-center">
          <ProgressCircle percentage={45} />
          <View className="absolute z-10 flex-row items-baseline">
            <Text className="text-white text-2xl font-serif">45</Text>
            <Text className="text-white text-sm font-serif">%</Text>
          </View>
        </View>
        <View className="flex-grow">
          <Text className="text-3xl font-serif text-ink">3 of 7 done</Text>
          <Text className="text-sm font-sans text-muted">4 task left</Text>
          <View className="flex-row gap-1 mt-2">
            <View className="flex-grow bg-accent h-1.5 rounded-lg"></View>
            <View className="flex-grow bg-accent h-1.5 rounded-lg"></View>
            <View className="flex-grow bg-accent h-1.5 rounded-lg"></View>
            <View className="flex-grow bg-line h-1.5 rounded-lg"></View>
            <View className="flex-grow bg-line h-1.5 rounded-lg"></View>
            <View className="flex-grow bg-line h-1.5 rounded-lg"></View>
            <View className="flex-grow bg-line h-1.5 rounded-lg"></View>
          </View>
        </View>
      </View>
      <View className="flex-1 flex-row items-center border-t border-line pt-3 gap-2">
        <StatsRow icon="Flame" text={"12 days"} subtext={"Streak"} />
        <View className="h-full w-0.5 flex-shrink-0 bg-line mr-1" />
        <StatsRow icon="BookOpen" text={"Day 4"} subtext={"1/4 Lectures"} />
        <View className="h-full w-0.5 flex-shrink-0 bg-line mr-1" />
        <StatsRow icon="Clock" text={"1h 45m"} subtext={"Focus"} />
      </View>
    </View>
  );
};

export default ProgressCard;
