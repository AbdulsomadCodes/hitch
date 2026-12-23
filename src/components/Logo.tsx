import { Image } from "react-native";

const markSource = require("../../assets/images/Group 3.png");
const iconSource = require("../../assets/images/HITCH.2 1.png");

type Props = {
  variant?: "mark" | "icon";
  size?: number;
};

export function Logo({ variant = "mark", size = 48 }: Props) {
  return (
    <Image
      source={variant === "icon" ? iconSource : markSource}
      style={{ width: size, height: size }}
      resizeMode="contain"
    />
  );
}