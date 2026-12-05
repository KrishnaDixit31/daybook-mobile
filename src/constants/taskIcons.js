import {
  BookOpen,
  Brain,
  BriefcaseBusiness,
  CalendarDays,
  Code,
  Dumbbell,
  Heart,
  House,
  ListTodo,
  ShoppingCart,
  Target,
  Users,
} from "lucide-react-native";

export const TASK_ICONS = {
  general: {
    Icon: ListTodo,
    color: "#F2B544",
    backgroundColor: "rgba(242, 181, 68, 0.15)",
  },

  code: {
    Icon: Code,
    color: "#B7A6F5",
    backgroundColor: "rgba(183, 166, 245, 0.15)",
  },

  reading: {
    Icon: BookOpen,
    color: "#8FD3B6",
    backgroundColor: "rgba(143, 211, 182, 0.15)",
  },

  learning: {
    Icon: Brain,
    color: "#B7A6F5",
    backgroundColor: "rgba(183, 166, 245, 0.15)",
  },

  work: {
    Icon: BriefcaseBusiness,
    color: "#F2B544",
    backgroundColor: "rgba(242, 181, 68, 0.15)",
  },

  fitness: {
    Icon: Dumbbell,
    color: "#8FD3B6",
    backgroundColor: "rgba(143, 211, 182, 0.15)",
  },

  health: {
    Icon: Heart,
    color: "#F28B82",
    backgroundColor: "rgba(242, 139, 130, 0.15)",
  },

  meeting: {
    Icon: Users,
    color: "#B7A6F5",
    backgroundColor: "rgba(183, 166, 245, 0.15)",
  },

  personal: {
    Icon: House,
    color: "#8FD3B6",
    backgroundColor: "rgba(143, 211, 182, 0.15)",
  },

  shopping: {
    Icon: ShoppingCart,
    color: "#F2B544",
    backgroundColor: "rgba(242, 181, 68, 0.15)",
  },

  planning: {
    Icon: CalendarDays,
    color: "#B7A6F5",
    backgroundColor: "rgba(183, 166, 245, 0.15)",
  },

  goal: {
    Icon: Target,
    color: "#F2B544",
    backgroundColor: "rgba(242, 181, 68, 0.15)",
  },
};
