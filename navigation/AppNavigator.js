import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import WelcomeScreen from "../screens/WelcomeScreen";
import LibraryScreen from "../screens/LibraryScreen";
import BookDetailScreen from "../screens/BookDetailScreen";
import CollectionsScreen from "../screens/CollectionsScreen";
import FavouritesScreen from "../screens/FavouritesScreen";
import ToReadScreen from "../screens/ToReadScreen";
import JournalScreen from "../screens/JournalScreen";
import AddBookScreen from "../screens/AddBookScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="Library" component={LibraryScreen} />
        <Stack.Screen name="BookDetail" component={BookDetailScreen} />
        <Stack.Screen name="Collections" component={CollectionsScreen} />
        <Stack.Screen name="Favourites" component={FavouritesScreen} />
        <Stack.Screen name="ToRead" component={ToReadScreen} />
        <Stack.Screen name="Journal" component={JournalScreen} />
        <Stack.Screen name="AddBook" component={AddBookScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
