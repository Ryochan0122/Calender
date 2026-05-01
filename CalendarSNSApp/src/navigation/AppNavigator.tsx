import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CalendarScreen from '../screens/CalendarScreen';
import AddScheduleScreen from '../screens/AddScheduleScreen';

export type Schedule = {
  date: string;
  time?: string;
  title: string;
  priority?: '高' | '中' | '低';
};

export type RootStackParamList = {
  Calendar: undefined;
  AddSchedule: { onAdd: (schedule: Schedule, repeat?: '日' | '週' | '月') => void };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => (
  <Stack.Navigator initialRouteName="Calendar">
    <Stack.Screen name="Calendar" component={CalendarScreen} options={{ title: 'カレンダー' }} />
    <Stack.Screen name="AddSchedule" component={AddScheduleScreen} options={{ title: '予定追加' }} />
  </Stack.Navigator>
);

export default AppNavigator;