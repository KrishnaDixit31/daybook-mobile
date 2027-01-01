import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { Text, View } from "react-native";
import { getTodayTasks } from "../../database/taskQueries";
import TaskCard from "./TaskCard";

const TaskList = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [tasks, setTasks] = useState([]);

  useFocusEffect(
    useCallback(() => {
      const fetchTasks = async () => {
        const data = await getTodayTasks();
        setTasks(data);
      };

      fetchTasks();
    }, []),
  );

  // Update current time every minute.
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  const currentHour = currentTime.getHours();

  // Sort tasks by time.
  const sortedTasks = [...tasks].sort((a, b) => a.time.localeCompare(b.time));

  const handleCompletionChange = (taskId, completed) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId ? { ...task, completed: completed ? 1 : 0 } : task,
      ),
    );
  };

  const groups = {
    Currently: [],
    Morning: [],
    Afternoon: [],
    Evening: [],
  };

  sortedTasks.forEach((task) => {
    // if (task.completed) return;

    const hour = Number(task.time.split(":")[0]);

    if (hour === currentHour) {
      groups.Currently.push(task);
    } else if (hour >= 5 && hour < 12) {
      groups.Morning.push(task);
    } else if (hour >= 12 && hour < 17) {
      groups.Afternoon.push(task);
    } else {
      groups.Evening.push(task);
    }
  });

  return (
    <View className="gap-5">
      {Object.entries(groups).map(([title, tasks]) => {
        if (tasks.length === 0) return null;

        return (
          <View key={title} className="gap-2">
            <View className="flex-row justify-between items-center px-1">
              <Text
                className={`text-base font-mono-medium ${
                  title === "Currently" ? "text-accent" : "text-muted"
                }`}
              >
                {title}
              </Text>

              <Text className="text-muted text-xs">{tasks.length} Tasks</Text>
            </View>

            <View className="gap-2">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onCompletionChange={handleCompletionChange}
                />
              ))}
            </View>
          </View>
        );
      })}
    </View>
  );
};

export default TaskList;
