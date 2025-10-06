import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import React, { JSX } from "react";
import { StyleProp, TextStyle, useColorScheme } from "react-native";

type AppIconProps = {
  /** Material Icons içindeki ikon ismi — https://icons.expo.fyi/ */
  name: React.ComponentProps<typeof MaterialIcons>["name"];
  /** Boyut (default: 24) */
  size?: number;
  /** Renk (default: tema tabanlı siyah/beyaz) */
  color?: string;
  /** Ek stil */
  style?: StyleProp<TextStyle>;
};

/**
 * Tek tip ikon bileşeni:
 * - Sadece Material Icons kullanır.
 * - Tema (dark/light) desteği vardır.
 * - Uygulama genelinde kullanılabilir.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: AppIconProps): JSX.Element {
  const scheme = useColorScheme();
  const defaultColor = scheme === "dark" ? "#fff" : "#000";

  return (
    <MaterialIcons
      name={name}
      size={size}
      color={color ?? defaultColor}
      style={style}
    />
  );
}
