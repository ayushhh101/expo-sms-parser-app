import React from "react";
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from "react-native";
import { FAB } from "react-native-paper";

export default function InboxScreen({ parsedMessages, lastOTP, navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Parsed SMS</Text>

      <FlatList
        data={parsedMessages}
        keyExtractor={(item, i) => i.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.title}>{item.summary}</Text>
            <Text style={styles.meta}>{item.date}</Text>
          </View>
        )}
      />

      <FAB
        label="Manual"
        style={styles.fab}
        onPress={() => navigation.navigate("ManualEntry")}
      />

      <TouchableOpacity
        style={styles.otpBar}
        onPress={() => navigation.navigate("OTPInput", { otp: lastOTP })}
      >
        <Text>Latest OTP: {lastOTP || "-"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 40 },
  header: { fontSize: 22, fontWeight: "700", padding: 16 },
  card: { padding: 16, borderBottomWidth: 1, borderColor: "#eee" },
  title: { fontSize: 16, fontWeight: "600" },
  meta: { fontSize: 12, marginTop: 4, color: "#777" },
  fab: { position: "absolute", right: 20, bottom: 20 },
  otpBar: {
    position: "absolute",
    left: 20,
    bottom: 20,
    backgroundColor: "white",
    padding: 10,
    borderRadius: 8,
    elevation: 3,
  },
});
