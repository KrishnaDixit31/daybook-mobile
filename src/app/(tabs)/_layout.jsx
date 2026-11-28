import color from "@/theme/colors";
import { Tabs } from "expo-router";
import {
  ChartNoAxesCombined,
  Home,
  Notebook,
  NotepadText,
} from "lucide-react-native";
import { FloatingTabBar } from "../../components/ui/FloatingTabBar";

const TabLayout = () => {
  return (
    <Tabs
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: color.accent,
        tabBarInactiveTintColor: color.muted,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => <Home size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="plan"
        options={{
          title: "Plan",
          tabBarIcon: ({ color }) => <NotepadText size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="courses"
        options={{
          title: "Courses",
          tabBarIcon: ({ color }) => <Notebook size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="report"
        options={{
          title: "Report",
          tabBarIcon: ({ color }) => (
            <ChartNoAxesCombined size={28} color={color} />
          ),
        }}
      />
    </Tabs>
  );
};
export default TabLayout;
