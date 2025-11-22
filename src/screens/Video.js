import { Video } from "expo-av";
import { useEffect, useRef, useState } from "react";
import { Dimensions, StyleSheet, View } from "react-native";

export default function VideoDisplayer({ route }) {
  const { uri } = route.params;

  return (
    <View>
      <Video
        style={videoStyle.video}
        source={{ uri: uri }}
        useNativeControls
        resizeMode="contain"
        isLooping
      />
    </View>
  );
}

const videoStyle = StyleSheet.create({
  video: {
    width: "100%",
    height: "100%",
    position: "relative",
    bottom: 30,
  },
});
