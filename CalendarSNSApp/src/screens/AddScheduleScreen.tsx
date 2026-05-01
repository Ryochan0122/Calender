import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../App';
import { Schedule } from '../types';
import { Picker } from '@react-native-picker/picker';

type AddScheduleScreenRouteProp = RouteProp<RootStackParamList, 'AddSchedule'>;

type Props = {
  route: AddScheduleScreenRouteProp;
  navigation: any;
};

const AddScheduleScreen: React.FC<Props> = ({ route, navigation }) => {
  const [date, setDate] = useState('');
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [priority, setPriority] = useState<'高' | '中' | '低'>('中');

  const addSchedule = () => {
    if (!date || !title) {
      Alert.alert('エラー', '日付とタイトルを入力してください');
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      Alert.alert('エラー', '日付は YYYY-MM-DD 形式で入力してください');
      return;
    }

    const schedule: Schedule = { date, title, time, priority };
    route.params.onAdd(schedule);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>日付 (YYYY-MM-DD)</Text>
      <TextInput style={styles.input} value={date} onChangeText={setDate} />

      <Text style={styles.label}>時間 (任意)</Text>
      <TextInput style={styles.input} value={time} onChangeText={setTime} />

      <Text style={styles.label}>タイトル</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} />

      <Text style={styles.label}>優先度</Text>
      <Picker selectedValue={priority} onValueChange={(v) => setPriority(v)} style={styles.input}>
        <Picker.Item label="高" value="高" />
        <Picker.Item label="中" value="中" />
        <Picker.Item label="低" value="低" />
      </Picker>

      <Button title="追加" onPress={addSchedule} />
    </View>
  );
};

export default AddScheduleScreen;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  label: { fontSize: 16, marginTop: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 10, marginTop: 5 },
});