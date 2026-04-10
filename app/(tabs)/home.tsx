import { Link, Stack } from "expo-router";
import { Button, Text, View } from "react-native";

export default function Home() {
  return (
    <>
      <Stack.Screen options={{ title: "home" }} />
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 16 }}>
        <Text style={{ fontSize: 18, fontWeight: "bold", marginBottom: 8 }}>
          Navigation List
        </Text>

        <Link href="/email" push asChild>
          <Button title="Go to Email Screen" />
        </Link>

        <Link href="/userList" push asChild>
          <Button title="Go to User List Page" />
        </Link>
      </View>
    </>
  );
}