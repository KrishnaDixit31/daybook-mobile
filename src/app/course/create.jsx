import colors from "@/theme/colors";
import DateTimePicker from "@react-native-community/datetimepicker";
import { useRouter } from "expo-router";
import { CalendarDays, Check, ChevronLeft } from "lucide-react-native";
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
import { SafeAreaView } from "react-native-safe-area-context";
import CounterField from "../../features/courseScreen/components/CounterField";
import PlanPreview from "../../features/courseScreen/components/PlanPreview";

const formatDate = (date) => {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const CreateCourseScreen = () => {
  const router = useRouter();

  const [courseName, setCourseName] = useState("");
  const [totalLectures, setTotalLectures] = useState(10);
  const [dailyLectures, setDailyLectures] = useState(1);
  const [startDate, setStartDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleCreateCourse = () => {
    if (!courseName.trim()) return;

    const newCourse = {
      id: Date.now().toString(),
      name: courseName.trim(),
      totalLectures,
      dailyLectures,
      startDate: startDate.toISOString(),
      completedLectures: 0,
    };

    console.log("New course:", newCourse);

    // Navigate back after saving.
    // router.back();
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View className="flex-1">
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingHorizontal: 12,
              paddingTop: 12,
              paddingBottom: 24,
            }}
            keyboardShouldPersistTaps="handled"
          >
            {/* Header */}
            <View className="flex-row items-center justify-between">
              <Pressable
                onPress={() => router.back()}
                className="w-12 h-12 rounded-full border border-line items-center justify-center"
              >
                <ChevronLeft size={22} color={colors.ink} />
              </Pressable>

              <Text className="text-muted text-[11px] font-mono tracking-[2px]">
                NEW COURSE
              </Text>

              <View className="w-12" />
            </View>

            {/* Heading */}
            <Text className="text-ink text-[34px] font-serif mb-5">
              Course <Text className="text-accent italic">details</Text>
            </Text>

            {/* Course name */}
            <Text className="text-muted text-sm font-medium mb-2">
              Course name
            </Text>

            <TextInput
              value={courseName}
              onChangeText={setCourseName}
              placeholder="e.g. React Native"
              placeholderTextColor={colors.muted}
              className="h-[58px] px-4 rounded-[18px] border border-accent bg-surface text-ink text-base"
              selectionColor={colors.accent}
            />

            {/* Lecture counters */}
            <View className="flex-row gap-3 mt-4">
              <CounterField
                label="Total lectures"
                value={totalLectures}
                onChange={setTotalLectures}
              />

              <CounterField
                label="Daily lectures"
                value={dailyLectures}
                onChange={setDailyLectures}
              />
            </View>

            {/* Start date */}
            <Text className="text-muted text-sm mt-5 mb-2">Start date</Text>

            <Pressable
              onPress={() => setShowDatePicker(true)}
              className="h-[58px] flex-row items-center px-4 bg-surface border border-line rounded-[18px]"
            >
              <CalendarDays size={19} color={colors.accent} />

              <Text className="text-ink text-sm ml-3 flex-1">Start date</Text>

              <View className="bg-card rounded-full px-3 py-2">
                <Text className="text-ink text-xs">
                  {formatDate(startDate)}
                </Text>
              </View>
            </Pressable>

            {showDatePicker && (
              <DateTimePicker
                value={startDate}
                mode="date"
                display={Platform.OS === "ios" ? "spinner" : "default"}
                minimumDate={new Date()}
                onValueChange={(event, selectedDate) => {
                  if (selectedDate) {
                    setStartDate(selectedDate);
                  }
                  setShowDatePicker(false);
                }}
                onDismiss={() => setShowDatePicker(false)}
              />
            )}

            {/* Plan preview */}
            <PlanPreview
              totalLectures={totalLectures}
              dailyLectures={dailyLectures}
              startDate={startDate}
            />
          </ScrollView>

          {/* Bottom button */}
          <View className="px-5 py-4 border-t border-line">
            <Pressable
              onPress={handleCreateCourse}
              disabled={!courseName.trim()}
              className={`h-[58px] rounded-full flex-row items-center justify-center gap-2 ${
                courseName.trim() ? "bg-accent" : "bg-accent/40"
              }`}
            >
              <Check size={20} color="#17130B" />

              <Text className="text-[#17130B] text-base font-semibold">
                Create course
              </Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CreateCourseScreen;
