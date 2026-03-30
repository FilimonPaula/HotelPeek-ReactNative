import "@expo/metro-runtime";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import { FIREBASE_AUTH } from "./FirebaseConfig";
import { NavigationContainer } from "@react-navigation/native";
import HomeScreen from "./app/screens/HomeScreen";
import HotelDetailsScreen from "./app/screens/HotelDetailsScreen";
import LoginScreen from "./app/screens/LoginScreen";
import RegisterScreen from "./app/screens/RegisterScreen";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { RootStackParamList } from "./app/navigation/NavStackParams";
import HotelResultsScreen from "./app/screens/HotelResultsScreen";
import { FavoritesProvider } from "./app/context/FavoritesContext";
import FavoritesScreen from "./app/screens/FavoritesScreen";
import SettingsScreen from "./app/screens/SettingsScreen";
import AccountScreen from "./app/screens/AccountScreen";
import { ThemeProvider } from "./app/context/ThemeContext";

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState(null);

  // Handle user state changes
  const onAuthStateChangedHandler = (user: any) => {
    setUser(user);
    if (initializing) {
      setInitializing(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      FIREBASE_AUTH,
      onAuthStateChangedHandler
    );

    return unsubscribe;
  }, []);

  if (initializing) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <FavoritesProvider>
        <ThemeProvider>
          <NavigationContainer>
            <Stack.Navigator
            // screenOptions={{ headerShown: false }}
            >
              {user ? (
                <>
                  <Stack.Screen name="Home" component={HomeScreen} />
                  <Stack.Screen name="Details" component={HotelDetailsScreen} />
                  <Stack.Screen
                    name="HotelResults"
                    component={HotelResultsScreen}
                  />
                  <Stack.Screen name="Favorites" component={FavoritesScreen} />
                  <Stack.Screen name="Settings" component={SettingsScreen} />
                  <Stack.Screen name="Account" component={AccountScreen} />
                </>
              ) : (
                <>
                  <Stack.Screen name="Login" component={LoginScreen} />
                  <Stack.Screen name="Register" component={RegisterScreen} />
                </>
              )}
            </Stack.Navigator>
          </NavigationContainer>
        </ThemeProvider>
      </FavoritesProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
