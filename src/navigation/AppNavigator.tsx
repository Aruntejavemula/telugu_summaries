import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors } from '../constants/colors';
import { useAuth } from '../hooks/useAuth';
import { RootStackParamList, MainTabParamList } from './types';

import { LandingScreen } from '../screens/onboarding/LandingScreen';
import { OnboardingScreen } from '../screens/onboarding/OnboardingScreen';
import { AuthScreen } from '../screens/auth/AuthScreen';
import { HomeScreen } from '../screens/home/HomeScreen';
import { SearchScreen } from '../screens/search/SearchScreen';
import { LibraryScreen } from '../screens/library/LibraryScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { SummaryDetailsScreen } from '../screens/summary/SummaryDetailsScreen';
import { ReadSummaryScreen } from '../screens/summary/ReadSummaryScreen';
import { AudioFormatSelectionScreen } from '../screens/audio/AudioFormatSelectionScreen';
import { AudioPlayerScreen } from '../screens/audio/AudioPlayerScreen';
import { AIPromptsScreen } from '../screens/aiPrompts/AIPromptsScreen';
import { CategorySummariesScreen } from '../screens/categories/CategorySummariesScreen';
import { RichInsightsScreen } from '../screens/richInsights/RichInsightsScreen';
import { SubscriptionsScreen } from '../screens/subscriptions/SubscriptionsScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.yaleBlue,
        tabBarInactiveTintColor: Colors.silverFoil,
        tabBarStyle: {
          backgroundColor: Colors.white,
          borderTopColor: Colors.cultured,
          paddingTop: 6,
          height: 60,
        },
        tabBarShowLabel: false,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="LibraryTab"
        component={LibraryScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="bookmark" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <MaterialIcons name="settings" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  const { sessionState, loading } = useAuth();

  if (loading) return null;

  const isAuthenticated = sessionState === 'signedIn' || sessionState === 'anonymous';

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {isAuthenticated ? (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="SummaryDetails" component={SummaryDetailsScreen} />
            <Stack.Screen name="ReadSummary" component={ReadSummaryScreen} />
            <Stack.Screen
              name="AudioFormatSelection"
              component={AudioFormatSelectionScreen}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen
              name="AudioPlayer"
              component={AudioPlayerScreen}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen name="AIPrompts" component={AIPromptsScreen} />
            <Stack.Screen name="CategorySummaries" component={CategorySummariesScreen} />
            <Stack.Screen
              name="RichInsights"
              component={RichInsightsScreen}
              options={{ presentation: 'fullScreenModal' }}
            />
            <Stack.Screen
              name="Subscriptions"
              component={SubscriptionsScreen}
              options={{ presentation: 'modal' }}
            />
            <Stack.Screen name="Search" component={SearchScreen} />
            <Stack.Screen name="Auth" component={AuthScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Landing" component={LandingScreen} />
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="Auth" component={AuthScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
