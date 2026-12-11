import FormattedDate from "@/components/ui/date";
import colors from "@/theme/colors";
import { ChevronLeft, ChevronRight } from "lucide-react-native";
import { Text, View } from "react-native";

const Header = () => {
  return (
    <View className="flex-row items-end justify-between">
      <View className="gap-1">
        <FormattedDate variant="Plan" />
        <Text className="text-ink text-4xl font-serif">Plan</Text>
      </View>
      <View className="flex-row items-center p-1.5 gap-1 bg-surface border rounded-full border-line">
        <View className="w-8 h-8 justify-center items-center">
          <ChevronLeft size={18} color={colors.ink} />
        </View>
        <Text className="font-mono-medium  text-sm text-muted">23-29 dec</Text>
        <View className="w-8 h-8justify-center items-center">
          <ChevronRight size={18} color={colors.ink} />
        </View>
      </View>
    </View>
  );
};

export default Header;
