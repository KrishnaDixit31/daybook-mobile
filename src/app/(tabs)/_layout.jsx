import { withLayoutContext } from "expo-router";
import { createMaterialTopTabNavigator } from "expo-router/js-top-tabs";

import {
  ChartNoAxesCombined,
  Home,
  Notebook,
  NotepadText,
} from "lucide-react-native";

import { FloatingTabBar } from "../../components/ui/FloatingTabBar";
import colors from "../../theme/colors";

const { Navigator } = createMaterialTopTabNavigator();

// Connect Material Top Tabs with Expo Router's file-based routing.
const SwipeTabs = withLayoutContext(Navigator);

const TabLayout = () => {
  return (
    <SwipeTabs
      tabBarPosition="bottom"
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        swipeEnabled: true,
        animationEnabled: true,
        lazy: true,
        sceneStyle: { backgroundColor: colors.background },
      }}
    >
      <SwipeTabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => <Home size={size} color={color} />,
        }}
      />

      <SwipeTabs.Screen
        name="plan"
        options={{
          title: "Plan",
          tabBarIcon: ({ color, size }) => (
            <NotepadText size={size} color={color} />
          ),
        }}
      />

      <SwipeTabs.Screen
        name="courses"
        options={{
          title: "Courses",
          tabBarIcon: ({ color, size }) => (
            <Notebook size={size} color={color} />
          ),
        }}
      />

      <SwipeTabs.Screen
        name="report"
        options={{
          title: "Report",
          tabBarIcon: ({ color, size }) => (
            <ChartNoAxesCombined size={size} color={color} />
          ),
        }}
      />
    </SwipeTabs>
  );
};

export default TabLayout;
