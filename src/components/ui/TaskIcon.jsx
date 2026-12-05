import { TASK_ICONS } from "@/constants/taskIcons";
import { View } from "react-native";

export default function TaskIcon({
  name = "general",
  size = 20,
  containerSize = 38,
}) {
  const config = TASK_ICONS[name] || TASK_ICONS.general;

  const { Icon, color, backgroundColor } = config;

  return (
    <View
      style={{
        width: containerSize,
        height: containerSize,
        borderRadius: containerSize / 3,
        backgroundColor,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Icon size={size} color={color} />
    </View>
  );
}
