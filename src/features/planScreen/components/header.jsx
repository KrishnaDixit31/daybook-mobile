import FormattedDate from "@/components/ui/date";
import colors from "@/theme/colors";
import { ChevronLeft, ChevronRight } from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

const Header = ({ weekStart, onChangeWeek }) => {
  const weekEnd = new Date(weekStart);
  weekEnd.setDate(weekEnd.getDate() + 6);

  const formatDate = (date) =>
    date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
    });

  return (
    <View className="flex-row items-end justify-between">
      <View className="gap-1">
        <FormattedDate variant="Plan" />
        <Text className="text-ink text-4xl font-serif">Plan</Text>
      </View>
      <View className="flex-row items-center p-1.5 gap-1 bg-surface border rounded-full border-line">
        <Pressable
          onPress={() => onChangeWeek(-1)}
          className="w-8 h-8 justify-center items-center"
        >
          <ChevronLeft size={18} color={colors.ink} />
        </Pressable>

        <Text className="font-mono-medium text-sm text-muted">
          {formatDate(weekStart)} – {formatDate(weekEnd)}
        </Text>

        <Pressable
          onPress={() => onChangeWeek(1)}
          className="w-8 h-8 justify-center items-center"
        >
          <ChevronRight size={18} color={colors.ink} />
        </Pressable>
      </View>
    </View>
  );
};

export default Header;
