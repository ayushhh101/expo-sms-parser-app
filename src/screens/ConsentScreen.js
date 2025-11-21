import React from "react";
import { ScrollView, Text, StyleSheet } from "react-native";
import { Button } from "react-native-paper";

export default function ConsentScreen({ onAccept }) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>SMS Permission Required</Text>
      <Text style={styles.text}>
        This app auto-detects OTPs and parses transaction SMS locally.
      </Text>
      <Text style={styles.text}>
        No SMS is uploaded. Everything stays on your device.
      </Text>

      <Button mode="contained" style={{ marginTop: 20 }} onPress={onAccept}>
        Allow & Continue
      </Button>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 22 },
  title: { fontSize: 22, fontWeight: "700" },
  text: { marginTop: 12, fontSize: 16 },
});
