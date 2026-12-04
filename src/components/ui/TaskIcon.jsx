import {
  BookOpen,
  Brain,
  ChartNoAxesCombined,
  Code,
  FolderKanban,
  LayoutDashboard,
} from "lucide-react-native";

const icons = {
  Code,
  LayoutDashboard,
  BookOpen,
  Brain,
  ChartNoAxesCombined,
  FolderKanban,
};

export default function TaskIcon({ name, color, size = 20 }) {
  const Icon = icons[name] || Code;

  return <Icon size={size} color={color} />;
}
