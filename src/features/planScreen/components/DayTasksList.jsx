import { dummyTasks } from "@/data/dummyTasks";
import { FlatList } from "react-native";
import DayTaskCard from "./DayTaskCard";

const DayTasksList = () => {
  return (
    <FlatList
      className="flex-1"
      data={dummyTasks}
      keyExtractor={(t) => t.id}
      renderItem={({ item }) => <DayTaskCard task={item} />}
      contentContainerStyle={{ paddingBottom: 96, gap: 8 }}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default DayTasksList;
