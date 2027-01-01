import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { FlatList } from "react-native";
import { getTasksByDate } from "../../../database/taskQueries";
import DayTaskCard from "./DayTaskCard";

const DayTasksList = ({ selectedDate }) => {
  const [tasks, setTasks] = useState([]);

  const dateKey = [
    selectedDate.getFullYear(),
    String(selectedDate.getMonth() + 1).padStart(2, "0"),
    String(selectedDate.getDate()).padStart(2, "0"),
  ].join("-");

  useFocusEffect(
    useCallback(() => {
      const fetchTasks = async () => {
        const data = await getTasksByDate(dateKey);
        setTasks(data);
      };

      fetchTasks();
    }, [dateKey]),
  );

  return (
    <FlatList
      className="flex-1"
      data={tasks}
      keyExtractor={(t) => t.id}
      renderItem={({ item }) => <DayTaskCard task={item} />}
      contentContainerStyle={{ paddingBottom: 96, gap: 8 }}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default DayTasksList;
