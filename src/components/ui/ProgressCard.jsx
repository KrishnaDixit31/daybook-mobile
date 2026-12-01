import { Text, View } from "react-native";
import ProgressCircle from "../ui/ProgressCircle";

const ProgressCard = () => {
  return (
    <View className="w-full h-[180px] bg-surface rounded-3xl border-2 border-line p-4 gap-3">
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
          <Text className="text-base font-serif text-ink">4 task left</Text>
          <View className="flex-row gap-1 mt-2">
            <View className="flex-grow bg-accent h-1.5 rounded-lg"></View>
            <View className="flex-grow bg-accent h-1.5 rounded-lg"></View>
            <View className="flex-grow bg-accent h-1.5 rounded-lg"></View>
          </View>
        </View>
      </View>
      <View className="h-[52px] bg-slate-800"></View>
    </View>
  );
};

export default ProgressCard;
