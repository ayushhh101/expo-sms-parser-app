import { useState, useRef } from "react";
import SmsListener from 'react-native-sms-listener';
import SMSRetriever from "react-native-sms-retriever";
import { parseTransactionFromText, extractOTPFromText } from "../utils/parser";

export default function useSMSListener() {
  const [parsedMessages, setParsedMessages] = useState([]);
  const [lastOTP, setLastOTP] = useState(null);
  const listener = useRef(null);

  const start = async () => {
    try {
      listener.current = SmsListener.addListener((msg) => {
        const parsed = parseTransactionFromText(msg.body);
        const entry = {
          summary: parsed.summary,
          date: new Date().toLocaleString(),
        };
        setParsedMessages((p) => [entry, ...p]);
      });

      // OTP Listener
      await SMSRetriever.startSmsRetriever();
      SMSRetriever.addSmsListener((event) => {
        const otp = extractOTPFromText(event.message);
        if (otp) setLastOTP(otp);
      });
    } catch (e) {
      console.log("SMS start error", e);
    }
  };

  const stop = () => {
    listener.current?.remove?.();
    SMSRetriever.removeSmsListener?.();
  };

  return { parsedMessages, lastOTP, start, stop };
}
