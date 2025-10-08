import type { ParallaxItemType } from "@/app/pictures.mock";
import { Limelight_400Regular, useFonts } from "@expo-google-fonts/limelight";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import Animated, {
  Extrapolation,
  interpolate,
  measure,
  SharedValue,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from "react-native-reanimated";
import { IconSymbol } from "./ui/icon-symbol";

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
  const ref = useAnimatedRef<Text>();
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

  const textAnimatedStyle = useAnimatedStyle(() => {
    if (!_WORKLET) {
      return {};
    }

    const textMeasurement = measure(ref);
    const textSize = textMeasurement?.width ?? 72; //default size;
    return {
      transform: [
        {
          translateX: `${interpolate(
            scrollX.value,
            [index - 1, index, index + 1],
            [100, 0, -100]
          )}%`,
        },

        //older version of reanimated does not support percentage values
        // {
        //   translate: `${interpolate(
        //     scrollX.value,
        //     [index - 1, index, index + 1],
        //     [textSize, 0, -textSize],
        //     Extrapolation.CLAMP
        //   )}%`,
        // },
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
        style={[StyleSheet.absoluteFillObject, { opacity: 1 }, animatedStyle]}
      />
      {/* <View style={styles.titleContainer}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title} numberOfLines={2} ellipsizeMode="tail">
            {item.title}
          </Text>
        </View>
        <IconSymbol name="camera" size={23} color="#fff" />
      </View> */}
      <LinearGradient
        colors={["rgba(0,0,0,.8)", "#00000000"]}
        start={[0, 0.5]}
        end={[1, 0.5]}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
          width: _itemWidth,
        }}
      />
      <Animated.View style={[StyleSheet.absoluteFillObject, textAnimatedStyle]}>
        <IconSymbol
          name="camera"
          size={23}
          color="#fff"
          style={{
            position: "absolute",
            right: 0,
            margin: _spacing,
          }}
        />

        <Animated.View
          style={[
            {
              width: _itemHeight,
              top: _itemHeight,
              transformOrigin: "0% 0%",
              paddingHorizontal: _spacing,
              alignItems: "center",
              justifyContent: "center",
              transform: [
                {
                  rotate: "-90deg",
                },
              ],
            },
          ]}
        >
          <Text
            ref={ref}
            style={[styles.title, styles.customFont]}
            numberOfLines={1}
            ellipsizeMode="tail"
            adjustsFontSizeToFit
          >
            {item.title}
          </Text>
        </Animated.View>
      </Animated.View>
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
  let [fontsLoaded] = useFonts({
    Limelight_400Regular,
  });

  if (!fontsLoaded) {
    return <Text>Font is loading...</Text>;
  }

  return (
    <Animated.FlatList
      data={data}
      keyExtractor={(item) => item.key}
      style={{ flexGrow: 0 }}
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
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    gap: 8,
  },
  title: {
    color: "#fff",
    fontSize: 60,
    fontWeight: "600",
    flexShrink: 1,
    textTransform: "uppercase",
  },
  customFont: {
    fontFamily: "Limelight_400Regular",
  },
});
