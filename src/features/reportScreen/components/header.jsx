import { EllipsisVertical } from "lucide-react-native";
import { Text, View } from "react-native";
import FormattedDate from "../../../components/ui/date";
import colors from "../../../theme/colors";

const Header = () => {
  return (
    <View className="flex-row items-end justify-between">
      <View className="gap-1">
        <FormattedDate variant="home" />
        <Text className="text-ink text-4xl font-serif">
          Today&apos;s <Text className="text-accent">report</Text>
        </Text>
      </View>
      <View className="bg-transparent w-12 h-12 justify-center items-center rounded-full border border-line">
        <EllipsisVertical size={20} color={colors.ink} />
      </View>
    </View>
  );
};

export default Header;
