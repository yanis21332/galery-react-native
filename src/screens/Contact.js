import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import * as Contacts from "expo-contacts";
import { FlatList } from "react-native";

export default function Contact({ route }) {
  const contactPermission = route.params?.contactPermission;
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    console.log("Contact Permission in Contact screen:", contactPermission);
    if (!contactPermission) return;
    (async () => {
      const { data } = await Contacts.getContactsAsync({
        fields: [Contacts.Fields.PhoneNumbers, Contacts.Fields.Emails],
      });
      if (data.length > 0) {
        setContacts(data);
      }
    })();
  }, []);
  return (
    <View>
      <Text style={GlobalStyles.title}>Tout vos contacts :</Text>
      <FlatList
        data={contacts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={GlobalStyles.item}>
            <Text style={GlobalStyles.name}>{item.name}</Text>

            <View style={GlobalStyles.phoneContainer}>
              {item.phoneNumbers && item.phoneNumbers.length > 0 && (
                <Text style={GlobalStyles.phone}>
                  {item.phoneNumbers[0].number}
                </Text>
              )}
              {item.phoneNumbers && item.phoneNumbers[1] && (
                <Text style={GlobalStyles.phone}>
                  {item.phoneNumbers[1].number}
                </Text>
              )}
            </View>
          </View>
        )}
      />
    </View>
  );
}

const GlobalStyles = StyleSheet.create({
  container: {},
  title: {
    fontWeight: "bold",
    fontSize: 31,
    textAlign: "center",
    marginTop: 10,
    marginBottom: 10,
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    border: "1px solid lightgray",
    padding: 10,
    borderRadius: 5,
    marginHorizontal: 10,
    boxShadow: "2px 2px 5px  2px rgba(171, 160, 207, 0.25)",
  },
  name: { fontSize: 20, fontWeight: "bold", maxWidth: "40%" },
  phone: { fontSize: 16, color: "gray" },
  phoneContainer: { flexDirection:"column", alignItems:"flex-end" },
});
