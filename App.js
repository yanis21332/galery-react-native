import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import NavApp from "./src/navigation/StackNavigator";
import * as NavigationBar from "expo-navigation-bar";
import { useEffect, useState } from "react";
import * as MediaLibrary from "expo-media-library";
import * as Contacts from "expo-contacts";

export default function App() {
  const [hasPermission, setHasPermission] = useState(null);
  const [contactPermission, setContactPermission] = useState(null);

  useEffect(() => {
    (async () => {
      const { status } = await MediaLibrary.requestPermissionsAsync();
      setHasPermission(status === "granted");
      console.log("Permission status:", status);
    })();
  }, []);
  useEffect(()=>{
    (async ()=>{
      const {status} = await Contacts.requestPermissionsAsync();
      setContactPermission(status==="granted");
      console.log("Contact Permission status:", status);
    })();
  },[])
  useEffect(() => {
    NavigationBar.setVisibilityAsync("hidden"); // ou "immersive"
  }, []);
  return (
    <View style={styles.container}>
      <NavApp HasPermission={hasPermission} contactPermission={contactPermission}/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    justifyContent: "center",
  },
});
