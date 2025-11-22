import { useEffect, useState } from "react";
import {
  StyleSheet,
  View,
  FlatList,
  Image,
  Dimensions,
  Pressable,
} from "react-native";
import * as MediaLibrary from "expo-media-library";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const NUM_COLUMNS = 3;
const GAP = 6; // espace entre images
const IMAGE_SIZE = Math.floor(
  (SCREEN_WIDTH - GAP * (NUM_COLUMNS + 1)) / NUM_COLUMNS
);

export default function Images({ route, navigation }) {
  const [images, setImages] = useState([]);

  const hasPermission = route.params?.HasPermission;
  const [after, setAfter] = useState(null);

  useEffect(() => {
    if (!hasPermission) return;

    const fetchAllPhotos = async () => {
      while (true) {
        const media = await MediaLibrary.getAssetsAsync({
          first: 200,
          mediaType: "photo",
          after: after,
        });

        setImages((prev) => [...prev, ...media.assets]);
        setAfter(media.endCursor);

        if (!media.hasNextPage) break;
      }
    };

    fetchAllPhotos();
  }, [hasPermission]); // <-- important : dépendance

  return (
    <View style={styles.container}>
      <FlatList
        data={images}
        keyExtractor={(item) => `${item.id}-${item.creationTime}`}
        numColumns={NUM_COLUMNS}
        showsVerticalScrollIndicator={true}
        style={styles.list} // prend flex:1
        contentContainerStyle={styles.content} // padding intérieur
        renderItem={({ item }) => (
          <View style={styles.imageWrapper}>
            <Pressable
              onPress={() => navigation.navigate("Image", { uri: item.uri })}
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
  container: {
    flex: 1,
    width: "100%",
    backgroundColor: "#fff",
  },
  list: {
    flex: 1,
  },
  content: {
    padding: GAP,
  },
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
