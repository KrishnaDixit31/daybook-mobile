import { useEffect, useState } from "react";
import { AppState, Text } from "react-native";

const FormattedDate = ({ variant = "home" }) => {
  const [date, setDate] = useState(() => new Date());

  useEffect(() => {
    let timeout;

    const updateDate = () => {
      const now = new Date();
      setDate(now);

      // Schedule next update at midnight.
      const nextMidnight = new Date(now);
      nextMidnight.setHours(24, 0, 0, 0);

      timeout = setTimeout(updateDate, nextMidnight.getTime() - now.getTime());
    };

    updateDate();

    const subscription = AppState.addEventListener("change", (state) => {
      if (state === "active") {
        clearTimeout(timeout);
        updateDate();
      }
    });

    return () => {
      clearTimeout(timeout);
      subscription.remove();
    };
  }, []);

  const formattedDate =
    variant === "home"
      ? `${date
          .toLocaleDateString("en-US", {
            weekday: "long",
          })
          .toUpperCase()} · ${date.toLocaleDateString("en-GB", {
          day: "2-digit",
        })} ${date
          .toLocaleDateString("en-US", {
            month: "short",
          })
          .toUpperCase()}`
      : date
          .toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          })
          .toUpperCase();

  return (
    <Text className="font-mono-medium text-sm text-muted mt-3">
      {formattedDate}
    </Text>
  );
};

export default FormattedDate;
