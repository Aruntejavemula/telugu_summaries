import { Link, Stack } from "expo-router";
import { Text, View } from "react-native";

export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: "Not found" }} />
      <View className="flex-1 items-center justify-center bg-cream px-6">
        <Text className="text-xl font-bold text-grey">This screen does not exist.</Text>
        <Link href="/" className="mt-4">
          <Text className="text-base text-orange">Go home</Text>
        </Link>
      </View>
    </>
  );
}
