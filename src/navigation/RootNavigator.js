import { createNativeStackNavigator } from '@react-navigation/native-stack';
import SplashScreen from '../screens/SplashScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import SignInScreen from '../screens/SignInScreen';
import SignUpScreen from '../screens/SignUpScreen';
import VerificationScreen from '../screens/VerificationScreen';
import ResetPasswordScreen from '../screens/ResetPasswordScreen';
import MainTabs from '../screens/MainTabs';
import EventDetailScreen from '../screens/EventDetailScreen';
import SearchScreen from '../screens/SearchScreen';
import FilterScreen from '../screens/FilterScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import InviteFriendsScreen from '../screens/InviteFriendsScreen';
import MenuScreen from '../screens/MenuScreen';

const Stack = createNativeStackNavigator();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false, animation: 'fade' }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="SignIn" component={SignInScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
      <Stack.Screen name="Verification" component={VerificationScreen} />
      <Stack.Screen name="ResetPassword" component={ResetPasswordScreen} />
      <Stack.Screen name="Main" component={MainStack} />
    </Stack.Navigator>
  );
}

const Main = createNativeStackNavigator();

function MainStack() {
  return (
    <Main.Navigator screenOptions={{ headerShown: false }}>
      <Main.Screen name="MainTabs" component={MainTabs} />
      <Main.Screen name="EventDetail" component={EventDetailScreen} />
      <Main.Screen name="Search" component={SearchScreen} />
      <Main.Screen
        name="Filter"
        component={FilterScreen}
        options={{ presentation: 'modal' }}
      />
      <Main.Screen name="Notifications" component={NotificationsScreen} />
      <Main.Screen name="InviteFriends" component={InviteFriendsScreen} />
      <Main.Screen
        name="Menu"
        component={MenuScreen}
        options={{ presentation: 'modal', animation: 'slide_from_left' }}
      />
    </Main.Navigator>
  );
}
