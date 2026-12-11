import { ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Header from "../../features/planScreen/components/header";
import WeekCalendar from "../../features/planScreen/components/WeekCalendar";

export default function Plan() {
  return (
    <SafeAreaView className="flex-1 bg-background px-3">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100, gap: 14 }}
      >
        <Header />

        <WeekCalendar />
      </ScrollView>
    </SafeAreaView>
  );
}
