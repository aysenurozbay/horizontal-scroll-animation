import PictureParallaxCarousel from "@/components/PictureParallaxCarousel";
import { StyleSheet, View } from "react-native";
import { data } from "../pictures.mock";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <PictureParallaxCarousel data={data} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignContent: "center",
    backgroundColor: "#363E47",
  },
});
