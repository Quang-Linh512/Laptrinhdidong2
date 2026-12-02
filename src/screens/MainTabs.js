import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './HomeScreen';
import EventsScreen from './EventsScreen';
import MapScreen from './MapScreen';
import ProfileScreen from './ProfileScreen';
import { BottomTabBar } from '../components';

const Tab = createBottomTabNavigator();

function CreatePlaceholder() {
  return <View style={{ flex: 1, backgroundColor: '#fff' }} />;
}

export default function MainTabs({ navigation }) {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigation: tabNav }) => {
        const routeName = state.routes[state.index]?.name || 'Explore';
        const activeMap = {
          Explore: 'explore',
          Events: 'events',
          Add: 'add',
          Map: 'map',
          Profile: 'profile',
        };
        return (
          <BottomTabBar
            active={activeMap[routeName] || 'explore'}
            onChange={(id) => {
              if (id === 'explore') tabNav.navigate('Explore');
              else if (id === 'events') tabNav.navigate('Events');
              else if (id === 'map') tabNav.navigate('Map');
              else if (id === 'profile') tabNav.navigate('Profile');
              else if (id === 'add') navigation.navigate('InviteFriends');
            }}
          />
        );
      }}
    >
      <Tab.Screen name="Explore" component={HomeScreen} />
      <Tab.Screen name="Events" component={EventsScreen} />
      <Tab.Screen
        name="Add"
        component={CreatePlaceholder}
        listeners={{
          tabPress: (e) => {
            e.preventDefault();
            navigation.navigate('InviteFriends');
          },
        }}
      />
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
