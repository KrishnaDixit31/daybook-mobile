import { dummyTasks } from "@/data/dummyTasks";
import { FlatList } from "react-native";
import TaskCard from "./TaskCard";

const TaskList = () => {
  return (
    <FlatList
      data={dummyTasks}
      keyExtractor={(task) => task.id}
      renderItem={({ item: task }) => <TaskCard key={task.id} task={task} />}
      contentContainerStyle={{ gap: 8 }}
      showsVerticalScrollIndicator={false}
    />
  );
};

export default TaskList;
