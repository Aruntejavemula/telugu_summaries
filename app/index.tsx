import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  return (
    <SafeAreaView className="flex-1 bg-cream">
      <View className="flex-1 items-center justify-center px-6">
        <View className="mb-6 rounded-2xl bg-mint px-6 py-3">
          <Text className="text-sm font-semibold uppercase tracking-widest text-grey">
            Story Walker
          </Text>
        </View>
        <Text className="text-center text-3xl font-bold text-grey">
          Your stories start here
        </Text>
        <Text className="mt-4 text-center text-base text-grey/80">
          Expo scaffold ready for iOS and Android.
        </Text>
        <View className="mt-8 h-1 w-16 rounded-full bg-orange" />
      </View>
    </SafeAreaView>
  );
}
