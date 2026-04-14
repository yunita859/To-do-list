import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { X, Calendar, AlertCircle, TrendingUp, ChevronLeft, ChevronRight } from "lucide-react-native";
import { useRouter } from "expo-router";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AddTask() {
  const [todo, setTodo] = useState('');
  const [details, setDetails] = useState('');
  const [intensity, setIntensity] = useState('Steady Pace');
  const router = useRouter();

  const [viewDate, setViewDate] = useState(new Date()); 
  const [selectedDate, setSelectedDate] = useState(new Date().getDate());

  const currentMonth = viewDate.getMonth();
  const currentYear = viewDate.getFullYear();
  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const daysOfWeek = ["S", "M", "T", "W", "T", "F", "S"];

  const changeMonth = (offset) => {
    const newDate = new Date(currentYear, currentMonth + offset, 1);
    setViewDate(newDate);
  };

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const calendarDates = [];
  for (let i = 0; i < firstDayOfMonth; i++) { calendarDates.push(""); }
  for (let i = 1; i <= daysInMonth; i++) { calendarDates.push(i); }

  const simpanData = async () => {
    if (todo.trim() === "") return;
    try {
      const existing = await AsyncStorage.getItem("todo");
      const current = existing ? JSON.parse(existing) : [];
      const newTask = {
        title: todo,
        context: details,
        intensity: intensity,
        date: selectedDate,
        month: monthNames[currentMonth],
        year: currentYear
      };
      const updated = [...current, JSON.stringify(newTask)];
      await AsyncStorage.setItem("todo", JSON.stringify(updated));
      router.back();
    } catch (e) { console.log(e); }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', padding: 20, alignItems: 'center', marginTop: 20 }}>
          <TouchableOpacity onPress={() => router.back()}><X color="#000" size={24} /></TouchableOpacity>
          <Text style={{ fontSize: 16, fontWeight: 'bold' }}>New Task</Text>
          <TouchableOpacity onPress={simpanData}><Text style={{ color: '#7c3aed', fontWeight: 'bold', fontSize: 16 }}>Save</Text></TouchableOpacity>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{ padding: 25 }}>
            <Text style={{ fontSize: 12, color: '#6366F1', fontWeight: 'bold', marginBottom: 10 }}>TASK CREATION</Text>
            <Text style={{ fontSize: 32, fontWeight: 'bold', color: '#111827', marginBottom: 30 }}>Define your{"\n"}next move.</Text>
            
            <Text style={{ fontSize: 11, fontWeight: 'bold', color: '#9ca3af', letterSpacing: 1, marginBottom: 10 }}>THE OBJECTIVE</Text>
            <View style={{ backgroundColor: '#F3F4F6', borderRadius: 16, paddingHorizontal: 15, marginBottom: 25 }}>
              <TextInput style={{ fontSize: 16, paddingVertical: 15, color: '#111827' }} placeholder="What needs to be done?" value={todo} onChangeText={setTodo} />
            </View>

            <Text style={{ fontSize: 11, fontWeight: 'bold', color: '#9ca3af', letterSpacing: 1, marginBottom: 10 }}>CONTEXT & DETAILS</Text>
            <View style={{ backgroundColor: '#F3F4F6', borderRadius: 16, paddingHorizontal: 15, marginBottom: 30, minHeight: 100 }}>
              <TextInput style={{ fontSize: 16, paddingVertical: 15, color: '#111827', textAlignVertical: 'top' }} placeholder="Add requirements..." value={details} onChangeText={setDetails} multiline numberOfLines={4} />
            </View>

            <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 20, marginBottom: 20, elevation: 2 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
                <View style={{ backgroundColor: '#E0E7FF', padding: 8, borderRadius: 10 }}><Calendar color="#6366F1" size={20} /></View>
                <Text style={{ marginLeft: 12, fontWeight: 'bold', color: '#4B5563' }}>TIMELINE</Text>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <TouchableOpacity onPress={() => changeMonth(-1)}><ChevronLeft color="#9ca3af" size={24} /></TouchableOpacity>
                <Text style={{ fontWeight: 'bold', fontSize: 16 }}>{monthNames[currentMonth]} {currentYear}</Text>
                <TouchableOpacity onPress={() => changeMonth(1)}><ChevronRight color="#9ca3af" size={24} /></TouchableOpacity>
              </View>
              <View style={{ flexDirection: 'row', justifyContent: 'space-around', marginBottom: 10 }}>
                {daysOfWeek.map((d, i) => <Text key={i} style={{ width: 35, textAlign: 'center', color: '#9ca3af', fontWeight: 'bold', fontSize: 12 }}>{d}</Text>)}
              </View>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-around' }}>
                {calendarDates.map((date, index) => (
                  <TouchableOpacity key={index} onPress={() => date !== "" && setSelectedDate(date)} style={{ width: 35, height: 35, borderRadius: 17.5, justifyContent: 'center', alignItems: 'center', marginBottom: 8, backgroundColor: date === selectedDate ? '#6366F1' : 'transparent' }}>
                    <Text style={{ color: date === selectedDate ? '#fff' : '#4B5563', fontWeight: 'bold' }}>{date}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            <View style={{ backgroundColor: '#fff', borderRadius: 24, padding: 20, marginBottom: 40, elevation: 2 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
                <View style={{ backgroundColor: '#FCE7F3', padding: 8, borderRadius: 10 }}><AlertCircle color="#EC4899" size={20} /></View>
                <Text style={{ marginLeft: 12, fontWeight: 'bold', color: '#4B5563' }}>INTENSITY</Text>
              </View>
              {['High Priority', 'Steady Pace', 'Low Focus'].map((option) => (
                <TouchableOpacity key={option} onPress={() => setIntensity(option)} style={{ padding: 16, borderRadius: 15, backgroundColor: '#F9FAFB', marginBottom: 10, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: intensity === option ? '#6366F1' : 'transparent' }}>
                  <View style={{ width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: intensity === option ? '#6366F1' : '#D1D5DB', marginRight: 15, justifyContent: 'center', alignItems: 'center' }}>
                    {intensity === option && <View style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: '#6366F1' }} />}
                  </View>
                  <Text style={{ color: '#4B5563', fontWeight: '500', flex: 1 }}>{option}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity onPress={simpanData} style={{ backgroundColor: '#6366F1', padding: 20, borderRadius: 20, alignItems: 'center', marginBottom: 30, elevation: 4 }}>
              <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Save Task</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}