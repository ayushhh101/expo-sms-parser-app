import React, { useEffect, useState } from "react";
import { View, Text, TextInput, StyleSheet, Button } from "react-native";
import SMSRetriever from "react-native-sms-retriever";

export default function OTPInput({ route, navigation }) {
  const [otp, setOtp] = useState(route?.params?.otp || "");

  useEffect(() => {
    async function start() {
      try {
        await SMSRetriever.startSmsRetriever();
        SMSRetriever.addSmsListener((event) => {
          const match = event.message.match(/\b(\d{4,6})\b/);
          if (match) setOtp(match[1]);
          SMSRetriever.removeSmsListener();
        });
      } catch (e) {
        console.log("Retriever error", e);
      }
    }
    start();

    return () => SMSRetriever.removeSmsListener();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Enter OTP</Text>
      <TextInput
        style={styles.input}
        value={otp}
        onChangeText={setOtp}
        keyboardType="numeric"
      />
      <Button title="Submit" onPress={() => navigation.goBack()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24 },
  label: { fontSize: 18, marginBottom: 12 },
  input: {
    borderWidth: 1,
    padding: 10,
    fontSize: 20,
    borderRadius: 8,
    marginBottom: 20,
  },
});
