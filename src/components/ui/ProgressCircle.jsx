import Svg, { Circle } from "react-native-svg";
import colors from "../../theme/colors";

const ProgressCircle = ({ percentage }) => {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;

  // Calculate how much of the circle should be visible.
  const progress = (percentage / 100) * circumference;

  return (
    <Svg width={80} height={80} viewBox="0 0 80 80">
      {/* Background circle */}
      <Circle
        cx={40}
        cy={40}
        r={radius}
        fill="none"
        stroke="#333333"
        strokeWidth={8}
      />

      {/* Progress circle */}
      <Circle
        cx={40}
        cy={40}
        r={radius}
        fill="none"
        stroke={colors.accent}
        strokeWidth={8}
        strokeDasharray={`${circumference} ${circumference}`}
        strokeDashoffset={circumference - progress}
        strokeLinecap="round"
        transform="rotate(-90 40 40)"
      />
    </Svg>
  );
};

export default ProgressCircle;
