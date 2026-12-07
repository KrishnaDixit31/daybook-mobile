import { LinearGradient } from "expo-linear-gradient";
import { View } from "react-native";

const BottomBlur = () => {
  return (
    <View
      pointerEvents="none"
      className="absolute bottom-0 left-0 right-0 h-32"
    >
      <LinearGradient
        colors={["transparent", "rgba(15,14,12,0.6)", "#0F0E0C"]}
        locations={[0, 0.55, 1]}
        style={{ flex: 1 }}
      />
    </View>
  );
};

export default BottomBlur;
