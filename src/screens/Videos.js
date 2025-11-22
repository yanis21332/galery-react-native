import { useEffect, useState } from "react";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  View,
  Image,
  Pressable,
} from "react-native";
import * as MediaLibrary from "expo-media-library";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const NUM_COLUMNS = 3;
const GAP = 6;
const IMAGE_SIZE = Math.floor(
  (SCREEN_WIDTH - GAP * (NUM_COLUMNS + 1)) / NUM_COLUMNS
);

export default function Videos({ route, navigation }) {
  const [videos, setVideos] = useState([]);
  const hasPermission = route.params?.HasPermission;
  let after = null;

  useEffect(() => {
    console.log("Videos loaded:", videos.length);
  }, [videos]);
  useEffect(() => {
    if (!hasPermission) return;
    if (videos.length > 0) return; // évite le double chargement

    const fetchAllVideos = async () => {
      let safety = 0;

      while (true) {
        if (safety > 2000) break; // sécurité
        safety++;

        const media = await MediaLibrary.getAssetsAsync({
          first: 2,
          mediaType: "video",
          after: after,
        });

        setVideos((prev) => {
          const newVideos = media.assets.filter(
            (asset) => !prev.some((v) => v.filename === asset.filename)
          );
          return [...prev, ...newVideos];
        });
        after = media.endCursor;
        console.log("dzdz : " + after)
        if (!media.hasNextPage) break;
      }
    };

    fetchAllVideos();
  }, [hasPermission]);

  return (
    <View style={styles.container}>
      <FlatList
        data={videos}
        keyExtractor={(item, index) => `${item.creationTime}-${index}`}
        numColumns={NUM_COLUMNS}
        showsVerticalScrollIndicator={true}
        renderItem={({ item }) => (
          <View style={styles.imageWrapper}>
            <Pressable
              onPress={() => navigation.navigate("Video", { uri: item.uri })}
            >
              <Image source={{ uri: item.uri }} style={styles.image} />
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  imageWrapper: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    marginRight: GAP,
    marginBottom: GAP,
    borderWidth: 1,
    borderColor: "#ddd",
    overflow: "hidden",
    borderRadius: 8,
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
});
