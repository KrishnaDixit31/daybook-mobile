import { Pressable, Text, View } from "react-native";

const CounterField = ({ label, value, onChange }) => {
  return (
    <View className="flex-1 bg-surface border border-line rounded-[20px] p-4">
      <Text className="text-muted font-medium text-xs mb-3">{label}</Text>

      <View className="flex-row items-center justify-between">
        <Pressable
          onPress={() => onChange(Math.max(1, value - 1))}
          className="w-10 h-10 rounded-full border border-line items-center justify-center"
        >
          <Text className="text-ink text-xl">−</Text>
        </Pressable>

        <Text className="text-ink text-[34px] font-serif">{value}</Text>

        <Pressable
          onPress={() => onChange(value + 1)}
          className="w-10 h-10 rounded-full border border-line items-center justify-center"
        >
          <Text className="text-ink text-xl">+</Text>
        </Pressable>
      </View>
    </View>
  );
};

export default CounterField;
