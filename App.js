import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Provider as PaperProvider } from "react-native-paper";

import ConsentScreen from "./src/screens/ConsentScreen";
import InboxScreen from "./src/screens/InboxScreen";
import OTPInput from "./src/components/OTPInput";
import ManualEntryModal from "./src/components/ManualEntryModal";
import useSMSListener from "./src/hooks/useSMSListener";

const Stack = createNativeStackNavigator();

export default function App() {
  const [consent, setConsent] = useState(false);
  const { parsedMessages, start, stop, lastOTP } = useSMSListener();

  useEffect(() => {
    if (consent) start();
    else stop();
  }, [consent]);

  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {!consent ? (
            <Stack.Screen name="Consent">
              {(p) => <ConsentScreen {...p} onAccept={() => setConsent(true)} />}
            </Stack.Screen>
          ) : (
            <>
              <Stack.Screen name="Inbox">
                {(p) => (
                  <InboxScreen
                    {...p}
                    parsedMessages={parsedMessages}
                    lastOTP={lastOTP}
                  />
                )}
              </Stack.Screen>
              <Stack.Screen name="OTPInput" component={OTPInput} />
              <Stack.Screen name="ManualEntry" component={ManualEntryModal} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
