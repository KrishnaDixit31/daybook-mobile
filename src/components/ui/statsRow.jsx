import { BookOpen, Clock, Flame } from "lucide-react-native";
import { Text, View } from "react-native";
import colors from "../../theme/colors";

const StatsRow = ({ icon, text, subtext }) => {
  const getIcon = () => {
    if (icon === "Clock") return <Clock size={18} color={colors.accent} />;
    if (icon === "BookOpen")
      return <BookOpen size={18} color={colors.accent} />;
    if (icon === "Flame") return <Flame size={18} color={colors.accent} />;
  };

  return (
    <View className="flex-1 items-center flex-row gap-2">
      {getIcon()}
      <View>
        <Text className="text-base font-sans-semibold text-ink">{text}</Text>
        <Text className="text-sm font-sans text-muted">{subtext}</Text>
      </View>
    </View>
  );
};

export default StatsRow;
