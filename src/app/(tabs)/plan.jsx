import BottomBlur from "@/components/ui/BottomBlur";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import DayTasksList from "../../features/planScreen/components/DayTasksList";
import Header from "../../features/planScreen/components/header";
import WeekCalendar from "../../features/planScreen/components/WeekCalendar";

export default function Plan() {
  return (
    <SafeAreaView className="flex-1 bg-background px-3">
      <View className="flex-1 gap-3.5">
        <Header />

        <WeekCalendar />

        <DayTasksList />
      </View>
      <BottomBlur />
    </SafeAreaView>
  );
}
