import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import { parseTransactionFromText } from "../utils/parser";

export default function ManualEntryModal() {
  const [text, setText] = useState("");
  const [parsed, setParsed] = useState(null);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Manual SMS Entry</Text>

      <TextInput
        style={styles.box}
        multiline
        value={text}
        onChangeText={setText}
      />

      <Button title="Parse" onPress={() => setParsed(parseTransactionFromText(text))} />

      {parsed && (
        <View style={styles.result}>
          <Text>Type: {parsed.type}</Text>
          <Text>Amount: {parsed.amount}</Text>
          <Text>Merchant: {parsed.merchant}</Text>
          <Text>Summary: {parsed.summary}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  title: { fontSize: 20, fontWeight: "700", marginBottom: 12 },
  box: { borderWidth: 1, minHeight: 120, borderRadius: 6, padding: 10 },
  result: { marginTop: 20, padding: 10, borderWidth: 1, borderRadius: 6 },
});
