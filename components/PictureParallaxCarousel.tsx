import type { ParallaxItemType } from "@/app/pictures.mock";
import React from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  SharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { IconSymbol } from "./ui/icon-symbol.ios";

const { width } = Dimensions.get("window");
const _itemWidth = width * 0.7;
const _itemHeight = _itemWidth * 1.67;
const _spacing = 16;
const _itemFullSize = _itemWidth + _spacing;

function ParallaxItem({
  item,
  index,
  scrollX,
}: {
  item: ParallaxItemType;
  index: number;
  scrollX: SharedValue<number>;
}) {
  const scaleFactor = 0.25;
  const _translateX = _itemFullSize * scaleFactor;
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        {
          scale: 1 + scaleFactor,
        },
        {
          translateX: interpolate(
            scrollX.value,
            [index - 1, index, index + 1],
            [-_translateX, 0, _translateX],
            Extrapolation.CLAMP
          ),
        },
      ],
    };
  });
  return (
    <View
      style={{
        width: _itemWidth,
        height: _itemHeight,
        borderRadius: _spacing,
        backgroundColor: "#000",
        overflow: "hidden",
        padding: _spacing,
      }}
    >
      <Animated.Image
        source={{ uri: item.image }}
        style={[StyleSheet.absoluteFillObject, { opacity: 0.6 }, animatedStyle]}
      />
      <View style={styles.titleContainer}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title} numberOfLines={2} ellipsizeMode="tail">
            {item.title}
          </Text>
        </View>
        <IconSymbol name="camera" size={23} color="#fff" />
      </View>
    </View>
  );
}

export default function PictureParallaxCarousel({
  data,
}: {
  data: ParallaxItemType[];
}) {
  const scrollX = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler((event) => {
    scrollX.value = event.contentOffset.x / _itemFullSize; //böldük çünkü sonuç olarak bize 1 2 3  gibi index lazım
  });
  return (
    <View>
      <Animated.FlatList
        data={data}
        keyExtractor={(item) => item.key}
        horizontal
        contentContainerStyle={{
          paddingHorizontal: (width - _itemWidth) / 2,
          gap: _spacing,
        }}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <ParallaxItem item={item} index={index} scrollX={scrollX} />
        )}
        snapToInterval={_itemFullSize}
        decelerationRate="fast"
        //onScroll
        onScroll={onScroll}
        scrollEventThrottle={1000 / 60} // 60 fps
      />
    </View>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
  title: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
    flexShrink: 1,
  },
});
