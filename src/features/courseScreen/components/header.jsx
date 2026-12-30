import { router } from "expo-router";
import { Plus } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";
import colors from "../../../theme/colors";

const Header = () => {
  return (
    <View className="flex-row items-end justify-between">
      <View className="gap-1">
        <Text className="font-mono-medium text-sm text-muted mt-3 uppercase">
          active courses • 2
        </Text>
        <Text className="text-ink text-4xl font-serif">
          My <Text className="text-accent">courses</Text>
        </Text>
      </View>
      <Pressable
        onPress={() => router.push("/course/create")}
        className="bg-accent w-12 h-12 justify-center items-center rounded-full border border-line"
      >
        <Plus size={20} color={colors.background} />
      </Pressable>
    </View>
  );
};

export default Header;
