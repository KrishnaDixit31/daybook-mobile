import colors from "@/theme/colors";
import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const iconSize = 20;

export function FloatingTabBar({ state, descriptors, navigation }) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        backgroundColor: colors["surface-2"],
        borderColor: colors.line,
        bottom: insets.bottom + 20,
      }}
      className="absolute right-5 left-5 flex-row rounded-full items-center justify-around border px-1.5 py-1.5 shadow-lg"
    >
      {state.routes.map((route, index) => {
        const isFocused = state.index === index;
        const { options } = descriptors[route.key];
        const label =
          typeof options.tabBarLabel === "string"
            ? options.tabBarLabel
            : (options.title ?? route.name);
        const iconColor = isFocused ? colors.accent : colors.muted;
        const labelColor = isFocused ? colors.accent : colors.muted;
        const icon =
          typeof options.tabBarIcon === "function"
            ? options.tabBarIcon({
                focused: isFocused,
                color: iconColor,
                size: iconSize,
              })
            : null;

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
            className={`flex-1 flex-col items-center justify-center gap-1 rounded-full py-2 ${
              isFocused ? "bg-accent-soft" : "bg-transparent"
            }`}
          >
            {icon}
            <Text
              style={{ color: labelColor }}
              className="text-[11px] font-bold"
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
