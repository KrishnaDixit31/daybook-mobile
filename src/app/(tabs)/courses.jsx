import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Courses() {
  return (
    <SafeAreaView className="flex-1 bg-background">
      <Text className="font-sans text-xl text-ink">courses</Text>
    </SafeAreaView>
  );
}