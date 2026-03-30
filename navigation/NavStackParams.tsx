// app/navigation/NavStackParams.tsx

import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RouteProp } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";

// Define a Hotel type for strong typing across screens
export type Hotel = {
  hotel: {
    name: string;
    rating?: string;
    media?: { uri: string }[];
    cityCode?: string;
    address?: {
      lines?: string[];
    };
  };
  offers?: {
    price: {
      total: string;
      currency: string;
    };
    room?: {
      description?: { text?: string };
      typeEstimated?: {
        category?: string;
      };
    };
  }[];
};

// Define the navigation parameter types for your screens
export type NavStackParams = {
  Home: undefined;
  Login: undefined;
  Register: undefined;
  Details: { hotel: Hotel };
  NewReport: undefined;
  Favorites: undefined;
  Settings: undefined;
  Account: undefined;
  // ✅ Added for hotel search results
  HotelResults: { results: Hotel[] }; // Replace 'any' with a proper hotel result type if available
};

// Screen-specific navigation props
export type RegisterScreenProps = {
  navigation: NativeStackNavigationProp<NavStackParams, "Register">;
};

export type LoginScreenProps = {
  navigation: NativeStackNavigationProp<NavStackParams, "Login">;
};

export type HomeScreenProps = {
  navigation: NativeStackNavigationProp<NavStackParams, "Home">;
};

export type DetailsScreenNavigationProp = StackNavigationProp<
  NavStackParams,
  "Details"
>;

export type DetailsScreenProps = {
  route: RouteProp<NavStackParams, "Details">;
  navigation: DetailsScreenNavigationProp;
};

// Optional: RootStack for easier stack typing elsewhere
export type RootStackParamList = NavStackParams;
