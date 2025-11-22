import { Pressable, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from 'react';


export default function Home({ navigation }) {
  
  const ImagesHandler = () => {
    navigation.navigate("Images");
  };
  const VideosHandler = () => {
    navigation.navigate("Videos");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.homeText}>Votre Galerie</Text>
      <View>
        <Pressable style={({pressed})=>[styles.btn, {backgroundColor:"lightblue"},pressed && {opacity:0.7}]} onPress={ImagesHandler}>
          <Text style={styles.btnText}>Voir Vos Photos!</Text>
        </Pressable>
        <Pressable style={({pressed})=>[styles.btn, {backgroundColor:"lightgreen"},pressed && {opacity:0.7}]} onPress={VideosHandler}>
            <Text style={styles.btnText}>Voir Vos Vidéos!</Text>
        </Pressable>
        <Pressable style={({pressed})=>[styles.btn, {backgroundColor:"lightcoral"},pressed && {opacity:0.7}]} onPress={() => navigation.navigate("Contact")}>
            <Text style={styles.btnText}>Voir Vos Contacts!</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  homeText: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 20,
  },
  btn: {
    padding: 10,
    margin: 10,
    borderRadius: 5,
    transitionDuration: "200ms",
    boxShadow: "2px 2px 5px  2px rgba(171, 160, 207, 0.25)",
  },
  btnText: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});
