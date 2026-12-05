import { dummyTasks } from "@/data/dummyTasks";
import { View } from "react-native";
import TaskCard from "./TaskCard";

const TaskList = () => {
  return (
    <View style={{ gap: 8 }}>
      {dummyTasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </View>
  );
};

export default TaskList;
