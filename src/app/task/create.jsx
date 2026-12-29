import { TASK_ICONS } from "@/constants/taskIcons";
import colors from "@/theme/colors";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import { CalendarDays, Check, Clock3, X } from "lucide-react-native";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

const categories = [
  { name: "General", icon: "general" },
  { name: "Development", icon: "code" },
  { name: "Learning", icon: "learning" },
  { name: "Reading", icon: "reading" },
  { name: "Work", icon: "work" },
  { name: "Fitness", icon: "fitness" },
  { name: "Health", icon: "health" },
  { name: "Meeting", icon: "meeting" },
  { name: "Personal", icon: "personal" },
  { name: "Shopping", icon: "shopping" },
  { name: "Planning", icon: "planning" },
  { name: "Goal", icon: "goal" },
];

// Format date as YYYY-MM-DD
const getDateKey = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const AddTask = () => {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [date, setDate] = useState(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return today;
  });

  const [time, setTime] = useState(() => {
    const initialTime = new Date();
    initialTime.setHours(19, 0, 0, 0);
    return initialTime;
  });

  const [selectedCategory, setSelectedCategory] = useState("Learning");

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Generate quick dates
  const getQuickDate = (days) => {
    const newDate = new Date();
    newDate.setHours(0, 0, 0, 0);
    newDate.setDate(newDate.getDate() + days);
    return newDate;
  };

  const quickDates = [
    { label: "Today", days: 0 },
    { label: "Tomorrow", days: 1 },
  ];

  const isSameDate = (first, second) =>
    getDateKey(first) === getDateKey(second);

  const formatDate = (value) =>
    value.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });

  const formatTime = (value) =>
    value.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });

  // Get selected category information
  const selected = categories.find((item) => item.name === selectedCategory);

  // Create task
  const handleCreateTask = () => {
    if (!title.trim()) {
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      title: title.trim(),
      time: `${String(time.getHours()).padStart(2, "0")}:${String(time.getMinutes()).padStart(2, "0")}`,
      scheduledDate: getDateKey(date),
      category: selectedCategory,
      icon: selected.icon,
      completed: false,
    };

    console.log("New Task:", newTask);

    // Save task in SQLite

    setTitle("");
    setDate(today);
    setTime(() => {
      const resetTime = new Date();
      resetTime.setHours(19, 0, 0, 0);
      return resetTime;
    });
    setSelectedCategory("Learning");
    setShowDatePicker(false);
    setShowTimePicker(false);
  };

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-background"
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 12,
          paddingTop: 12,
          paddingBottom: 24,
          gap: 22,
        }}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between">
          <Pressable
            onPress={() => router.back()}
            className="w-12 h-12 rounded-full border border-line items-center justify-center"
          >
            <X size={21} color={colors.ink} />
          </Pressable>

          <Text className="text-muted text-xs font-mono tracking-[2px]">
            NEW TASK
          </Text>

          <View className="w-12" />
        </View>

        {/* Task Title */}
        <View className="gap-3 -mt-3">
          <Text className="text-ink text-4xl font-serif">
            What&apos;s the <Text className="text-accent italic">plan</Text>?
          </Text>

          <View className="flex-row items-center bg-surface border border-accent rounded-2xl px-4">
            <TextInput
              value={title}
              onChangeText={setTitle}
              placeholder="Add a task..."
              placeholderTextColor={colors.muted}
              className="flex-1 text-ink text-base py-5"
              selectionColor={colors.accent}
            />
          </View>
        </View>

        {/* Category */}
        <View className="gap-3">
          <Text className="text-muted text-sm">Category</Text>

          <View className="flex-row flex-wrap gap-2">
            {categories.map((category) => {
              const isSelected = selectedCategory === category.name;
              const iconData = TASK_ICONS[category.icon];

              return (
                <Pressable
                  key={category.name}
                  onPress={() => setSelectedCategory(category.name)}
                  className={`flex-row items-center gap-2 px-4 py-3 rounded-full border ${
                    isSelected ? "border-accent bg-accent-soft" : "border-line"
                  }`}
                >
                  <View
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: iconData.color }}
                  />

                  <Text
                    className={`text-sm ${
                      isSelected ? "text-accent" : "text-ink"
                    }`}
                  >
                    {category.name}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* Date */}
        <View className="gap-3">
          <Text className="text-muted text-sm">Date</Text>

          <View className="flex-row flex-wrap gap-2">
            {quickDates.map((item) => {
              const quickDate = getQuickDate(item.days);
              const isSelected = isSameDate(date, quickDate);

              return (
                <Pressable
                  key={item.label}
                  onPress={() => setDate(quickDate)}
                  className={`px-5 py-3 rounded-full border ${
                    isSelected ? "bg-accent-soft border-accent" : "border-line"
                  }`}
                >
                  <Text
                    className={`text-sm ${
                      isSelected ? "text-accent" : "text-ink"
                    }`}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              );
            })}

            <Pressable
              onPress={() => setShowDatePicker(true)}
              className="flex-row items-center gap-2 px-4 py-3 rounded-full border border-dashed border-muted"
            >
              <CalendarDays size={15} color={colors.muted} />

              <Text className="text-muted text-sm">{formatDate(date)}</Text>
            </Pressable>
          </View>

          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              minimumDate={today}
              display="default"
              onValueChange={(_event, selectedDate) => {
                if (selectedDate) {
                  setDate(selectedDate);
                }
                setShowDatePicker(false);
              }}
              onDismiss={() => setShowDatePicker(false)}
            />
          )}
        </View>

        {/* Time */}
        <View className="gap-3">
          <Text className="text-muted text-sm">Time</Text>

          <Pressable
            onPress={() => setShowTimePicker(true)}
            className="flex-row items-center justify-between bg-surface border border-line rounded-2xl px-4 py-4"
          >
            <View className="flex-row items-center gap-3">
              <Clock3 size={21} color={colors.accent} />

              <Text className="text-ink text-base">Time</Text>
            </View>

            <Text className="text-ink font-sans-semibold">
              {formatTime(time)}
            </Text>
          </Pressable>

          {showTimePicker && (
            <DateTimePicker
              value={time}
              mode="time"
              display="default"
              onValueChange={(_event, selectedTime) => {
                if (selectedTime) {
                  setTime(selectedTime);
                }
                setShowTimePicker(false);
              }}
              onDismiss={() => setShowTimePicker(false)}
            />
          )}
        </View>
      </ScrollView>

      {/* Bottom Add Button */}
      <View className="px-6 pt-4 pb-6 border-t border-line bg-background">
        <Pressable
          onPress={handleCreateTask}
          disabled={!title.trim()}
          className={`flex-row items-center justify-center gap-3 rounded-full py-5 ${
            title.trim() ? "bg-accent" : "bg-surface"
          }`}
        >
          <Check
            size={21}
            color={title.trim() ? colors["on-accent"] : colors.muted}
          />

          <Text
            className={`text-base font-sans-semibold ${
              title.trim() ? "text-on-accent" : "text-muted"
            }`}
          >
            Add Task
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
};

export default AddTask;
