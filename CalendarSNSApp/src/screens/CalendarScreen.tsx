import React, { useState } from 'react';
import { View, Text, Button, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { Calendar, CalendarProps } from 'react-native-calendars';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { Schedule } from '../types';

type CalendarScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Calendar'>;

const CalendarScreen: React.FC = () => {
  const navigation = useNavigation<CalendarScreenNavigationProp>();
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [schedules, setSchedules] = useState<Schedule[]>([]);

  const onDayPress: CalendarProps['onDayPress'] = (day) => {
    setSelectedDate(day.dateString);
  };

  const handleAddSchedule = (schedule: Schedule) => {
    setSchedules([...schedules, schedule]);
  };

  const selectedSchedules = schedules.filter((s) => s.date === selectedDate);

  const deleteSchedule = (index: number) => {
    const updated = [...schedules];
    const targetIndex = schedules.findIndex(
      (s, idx) => s.date === selectedDate && selectedSchedules.indexOf(s) === index
    );
    if (targetIndex !== -1) {
      updated.splice(targetIndex, 1);
      setSchedules(updated);
    }
  };

  const markedDates = schedules.reduce<{ [key: string]: any }>((acc, curr) => {
    if (acc[curr.date]) {
      acc[curr.date].dots.push({ color: 'blue' });
    } else {
      acc[curr.date] = { marked: true, dots: [{ color: 'blue' }] };
    }
    return acc;
  }, {});

  if (selectedDate) {
    markedDates[selectedDate] = {
      ...markedDates[selectedDate],
      selected: true,
      selectedColor: 'orange',
    };
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>カレンダー</Text>
      <Calendar onDayPress={onDayPress} markedDates={markedDates} markingType="multi-dot" />

      <Button
        title="予定を追加"
        onPress={() => navigation.navigate('AddSchedule', { onAdd: handleAddSchedule })}
      />

      {selectedDate ? (
        <View style={styles.scheduleList}>
          <Text style={styles.subtitle}>{selectedDate} の予定</Text>
          {selectedSchedules.length > 0 ? (
            selectedSchedules.map((s, idx) => (
              <TouchableOpacity key={idx} onPress={() => deleteSchedule(idx)}>
                <Text style={styles.scheduleItem}>- {s.title} (タップで削除)</Text>
              </TouchableOpacity>
            ))
          ) : (
            <Text>予定はありません</Text>
          )}
        </View>
      ) : (
        <Text style={{ textAlign: 'center', marginTop: 20 }}>日付を選択してください</Text>
      )}
    </ScrollView>
  );
};

export default CalendarScreen;

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, textAlign: 'center' },
  scheduleList: { marginTop: 20 },
  subtitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  scheduleItem: { fontSize: 16, paddingVertical: 4 },
});