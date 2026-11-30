import { Text } from "react-native";

const FormattedDate = () => {
  const date = new Date();

  const weekday = date
    .toLocaleDateString("en-US", {
      weekday: "long",
    })
    .toUpperCase();

  const day = date.toLocaleDateString("en-GB", {
    day: "2-digit",
  });

  const month = date
    .toLocaleDateString("en-US", {
      month: "short",
    })
    .toUpperCase();

  const newdate = `${weekday} · ${day} ${month}`;

  return <Text className="font-mono text-sm text-muted mt-3">{newdate}</Text>;
};

export default FormattedDate;
