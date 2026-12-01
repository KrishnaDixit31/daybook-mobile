import { useEffect, useState } from "react";
import { AppState, Text } from "react-native";

const FormattedDate = () => {
  const [date, setDate] = useState(() => new Date());

  useEffect(() => {
    let timeout;

    const updateDate = () => {
      const now = new Date();
      setDate(now);

      // Schedule next update at midnight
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

  const weekday = date
    .toLocaleDateString("en-US", { weekday: "long" })
    .toUpperCase();

  const day = date.toLocaleDateString("en-GB", {
    day: "2-digit",
  });

  const month = date
    .toLocaleDateString("en-US", { month: "short" })
    .toUpperCase();

  const newdate = `${weekday} · ${day} ${month}`;

  return (
    <Text className="font-mono-medium  text-sm text-muted mt-3">{newdate}</Text>
  );
};

export default FormattedDate;
