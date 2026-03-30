import React, { useState, useLayoutEffect, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { NavStackParams } from "../navigation/NavStackParams";
import { searchHotels } from "../services/amadeus-api";
import { useThemeMode } from "../context/ThemeContext";
import { themes } from "../theme/colors";
import { useNetworkStatus } from "../hooks/useNetworkStatus";
import { FIREBASE_AUTH } from "../../FirebaseConfig";
import { getUserData } from "../services/firebase-utils";

type HomeScreenNavigationProp = StackNavigationProp<NavStackParams, "Home">;

const SEARCH_INPUT_KEY = "search_input";
const SEARCH_RESULTS_KEY = "cached_results";

export default function HomeScreen() {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const { theme } = useThemeMode();
  const currentTheme = themes[theme ?? "dark"];
  const isConnected = useNetworkStatus();

  const [userName, setUserName] = useState("Guest");
  const [location, setLocation] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("");

  useEffect(() => {
    const loadUserName = async () => {
      const user = FIREBASE_AUTH.currentUser;
      if (user) {
        try {
          const data = await getUserData(user.uid);
          setUserName(`${data.firstName} ${data.lastName}`);
        } catch (error) {
          console.error("Failed to fetch user data:", error);
          setUserName("Guest");
        }
      }
    };
    loadUserName();
  }, []);

  useEffect(() => {
    if (!isConnected) {
      Alert.alert(
        "Offline",
        "You're offline. Showing cached data if available."
      );
      loadCachedInput();
    }
  }, [isConnected]);

  const loadCachedInput = async () => {
    try {
      const stored = await AsyncStorage.getItem(SEARCH_INPUT_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setLocation(parsed.location || "");
        setCheckIn(parsed.checkIn || "");
        setCheckOut(parsed.checkOut || "");
        setGuests(parsed.guests || "");
      }
    } catch (err) {
      console.error("Failed to load cached search input:", err);
    }
  };

  const handleFind = async () => {
    if (!location || !checkIn || !checkOut || !guests) {
      alert("Please fill in all required fields");
      return;
    }

    const inputData = { location, checkIn, checkOut, guests };

    if (!isConnected) {
      try {
        const cached = await AsyncStorage.getItem(SEARCH_RESULTS_KEY);
        if (cached) {
          navigation.navigate("HotelResults", { results: JSON.parse(cached) });
        } else {
          alert("You're offline and no cached data is available.");
        }
      } catch (err) {
        console.error("Error loading cached results:", err);
        alert("Error loading cached results.");
      }
      return;
    }

    try {
      const result = await searchHotels({
        location: location.toUpperCase(),
        checkIn,
        checkOut,
        guests,
      });

      const results = result?.data ?? [];

      if (results.length > 0) {
        await AsyncStorage.setItem(SEARCH_INPUT_KEY, JSON.stringify(inputData));
        await AsyncStorage.setItem(SEARCH_RESULTS_KEY, JSON.stringify(results));
        navigation.navigate("HotelResults", { results });
      } else {
        alert("No hotels found.");
      }
    } catch (err) {
      console.error("Hotel search failed:", err);
      alert("Failed to fetch hotel data.");
    }
  };

  // ✅ Always use light-mode-style navbar
  useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: {
        backgroundColor: "#fff",
      },
      headerTintColor: "black",
      headerTitleStyle: {
        color: "black",
      },
      headerRight: () => (
        <View style={{ flexDirection: "row", gap: 16, marginRight: 8 }}>
          <TouchableOpacity onPress={() => navigation.navigate("Favorites")}>
            <Ionicons name="heart-outline" size={22} color="black" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate("Settings")}>
            <Ionicons name="settings-outline" size={22} color="black" />
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation]);

  return (
    <ScrollView
      contentContainerStyle={[
        styles.container,
        { backgroundColor: currentTheme.background },
      ]}
    >
      <Text style={[styles.hello, { color: currentTheme.text }]}>Hello,</Text>
      <Text style={styles.username}>{userName}</Text>
      <Text style={[styles.subtext, { color: currentTheme.text }]}>
        Give us the details to find the best for you
      </Text>

      <Text style={[styles.label, { color: currentTheme.text }]}>
        Location:
      </Text>
      <TextInput
        style={[
          styles.input,
          { color: currentTheme.text, borderColor: currentTheme.border },
        ]}
        placeholder="Enter location"
        value={location}
        onChangeText={setLocation}
        placeholderTextColor={currentTheme.placeholder}
      />

      <Text style={[styles.label, { color: currentTheme.text }]}>
        Check In:
      </Text>
      <TextInput
        style={[
          styles.input,
          { color: currentTheme.text, borderColor: currentTheme.border },
        ]}
        placeholder="YYYY-MM-DD"
        value={checkIn}
        onChangeText={setCheckIn}
        placeholderTextColor={currentTheme.placeholder}
      />

      <Text style={[styles.label, { color: currentTheme.text }]}>
        Check Out:
      </Text>
      <TextInput
        style={[
          styles.input,
          { color: currentTheme.text, borderColor: currentTheme.border },
        ]}
        placeholder="YYYY-MM-DD"
        value={checkOut}
        onChangeText={setCheckOut}
        placeholderTextColor={currentTheme.placeholder}
      />

      <Text style={[styles.label, { color: currentTheme.text }]}>
        No Guests:
      </Text>
      <TextInput
        style={[
          styles.input,
          { color: currentTheme.text, borderColor: currentTheme.border },
        ]}
        placeholder="e.g. 2"
        value={guests}
        onChangeText={setGuests}
        keyboardType="numeric"
        placeholderTextColor={currentTheme.placeholder}
      />

      <TouchableOpacity style={styles.findButton} onPress={handleFind}>
        <Text style={styles.findButtonText}>Find</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 50,
    flexGrow: 1,
  },
  hello: {
    fontSize: 20,
    marginTop: 20,
  },
  username: {
    fontSize: 24,
    color: "darkred",
    marginBottom: 10,
  },
  subtext: {
    marginBottom: 20,
  },
  label: {
    marginTop: 10,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderRadius: 15,
    padding: 10,
  },
  findButton: {
    backgroundColor: "darkred",
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 20,
  },
  findButtonText: {
    color: "#fff",
    fontSize: 18,
  },
});
