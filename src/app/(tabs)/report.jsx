import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { activityData } from "../../../NOTES.md/Dummyactivitydata";
import BottomBlur from "../../components/ui/BottomBlur";
import Header from "../../features/reportScreen/components/header";
import MonthlyActivityCalendar from "../../features/reportScreen/components/MonthlyActivityCalendar";
import TodayProgressCard from "../../features/reportScreen/components/TodayProgressCard";

export default function Report() {
  return (
    <SafeAreaView className="flex-1 bg-background px-3">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <View className="flex-1 gap-3.5">
          <Header />
          <TodayProgressCard
            progress={43}
            completedTasks={3}
            totalTasks={7}
            focusTime="1h 45m"
            completedLectures={1}
            totalLectures={3}
          />
          <MonthlyActivityCalendar activityData={activityData} />
        </View>
      </ScrollView>
      <BottomBlur />
    </SafeAreaView>
  );
}
