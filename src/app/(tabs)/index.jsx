import BottomBlur from "@/components/ui/BottomBlur";
import { useRouter } from "expo-router";
import { Bell, Plus } from "lucide-react-native";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import FormattedDate from "../../components/ui/date";
import ProgressCard from "../../components/ui/ProgressCard";
import TaskList from "../../components/ui/TaskList";
import colors from "../../theme/colors";

const Index = () => {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 bg-background px-3">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        <FormattedDate variant="home" />

        <View className="flex-row justify-between mb-4">
          <View>
            <Text className="font-serif text-[32px] text-ink ">Hello,</Text>
            <Text className="font-serif text-[32px] text-accent -mt-2">
              Krishna.
            </Text>
          </View>
          <View className="flex-row justify-between gap-2">
            <View className="bg-background w-12 h-12 justify-center items-center rounded-full border border-line">
              <Bell size={20} color={colors.ink} />
            </View>
            <Pressable
              onPress={() => {
                router.push("/task/create");
              }}
              className="bg-accent w-12 h-12 justify-center items-center rounded-full border border-line"
            >
              <Plus size={20} color={colors.background} />
            </Pressable>
          </View>
        </View>

        <ProgressCard />

        <View className="flex-row justify-between items-center px-1 mt-3 mb-5">
          <Text className="text-ink text-xl font-serif">Today&apos;s Task</Text>
          <Text className="text-muted text-sm font-sans">7 Total</Text>
        </View>

        <TaskList />
      </ScrollView>

      <BottomBlur />
    </SafeAreaView>
  );
};

export default Index;
