import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CalendarScreen from './src/screens/CalendarScreen';
import AddScheduleScreen from './src/screens/AddScheduleScreen';
import { Schedule } from './src/types'; // Schedule 型を共通化

export type RootStackParamList = {
  Calendar: undefined;
  AddSchedule: { onAdd: (schedule: Schedule) => void };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Calendar">
        <Stack.Screen
          name="Calendar"
          component={CalendarScreen}
          options={{ title: 'カレンダー' }}
        />
        <Stack.Screen
          name="AddSchedule"
          component={AddScheduleScreen}
          options={{ title: '予定追加' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}