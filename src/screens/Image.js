import { useEffect, useState } from "react";
import { View, Image, Dimensions, ActivityIndicator } from "react-native";

export default function ImageDisplayer({ route }) {
  const { uri } = route.params;
  const [size, setSize] = useState(null);

  useEffect(() => {
    Image.getSize(uri, (width, height) => {
      const screenWidth = Dimensions.get("window").width;
      const screenHeight = Dimensions.get("window").height;

      const ratio = Math.min(screenWidth / width, screenHeight / height);

      setSize({
        width: width * ratio,
        height: height * ratio,
      });
    });
  }, [uri]);

  if (!size) return <ActivityIndicator style={{ flex: 1 }} />;
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Image source={{ uri: uri }} style={{
          width: size.width,
          height: size.height,
          resizeMode: "contain",
        }} />
    </View>
  );
}
