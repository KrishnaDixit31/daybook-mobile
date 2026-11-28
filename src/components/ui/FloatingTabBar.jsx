import colors from "@/theme/colors";
import {
  ChartNoAxesCombined,
  Home,
  Notebook,
  NotepadText,
} from "lucide-react-native";
import { Pressable, Text, View } from "react-native";

export function FloatingTabBar({ state, descriptors, navigation }) {
  return (
    <View
      style={{
        backgroundColor: colors.surface,
        borderColor: colors.line,
      }}
      className="absolute bottom-5 right-5 left-5 flex-row rounded-full items-center justify-around border px-3 py-2.5 shadow-lg "
    >
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const { options } = descriptors[route.key];
        const label =
          typeof options.tabBarLabel === "string"
            ? options.tabBarLabel
            : (options.title ?? route.name);
        const iconColor = isFocused ? colors["on-accent"] : colors.muted;
        const labelColor = isFocused ? colors["on-accent"] : colors.ink;

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            activeOpacity={0.85}
            style={{
              backgroundColor: isFocused ? colors.accent : "transparent",
            }}
            className="flex-cols items-center gap-1 rounded-full px-5 py-2"
          >
            {route.name === "index" && <Home size={22} color={iconColor} />}
            {route.name === "plan" && (
              <NotepadText size={22} color={iconColor} />
            )}
            {route.name === "courses" && (
              <Notebook size={22} color={iconColor} />
            )}
            {route.name === "report" && (
              <ChartNoAxesCombined size={22} color={iconColor} />
            )}
            <Text
              style={{ color: labelColor }}
              className="text-[12px] font-bold"
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
