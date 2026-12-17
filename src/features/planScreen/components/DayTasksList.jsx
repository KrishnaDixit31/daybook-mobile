import { dummyTasks } from "@/data/dummyTasks";
import { FlatList } from "react-native";
import DayTaskCard from "./DayTaskCard";

const DayTasksList = ({ selectedDate }) => {
  // Date ko Y-M-D format mein convert karo
  const dateKey = [
    selectedDate.getFullYear(),
    String(selectedDate.getMonth() + 1).padStart(2, "0"),
    String(selectedDate.getDate()).padStart(2, "0"),
  ].join("-");

  // Selected date ke tasks filter karo
  const filteredTasks = dummyTasks.filter(
    (task) => task.scheduledDate === dateKey,
  );

  return (
    <FlatList
      className="flex-1"
      data={filteredTasks}
      keyExtractor={(t) => t.id}
      renderItem={({ item }) => <DayTaskCard task={item} />}
      contentContainerStyle={{ paddingBottom: 96, gap: 8 }}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default DayTasksList;
