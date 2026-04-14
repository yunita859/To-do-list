import React, { useState, useCallback } from 'react';
import { View, Text, Image, TouchableOpacity, SafeAreaView, ScrollView, Switch } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { ChevronLeft, Pencil, User, ShieldCheck, Bell, Moon, LogOut, ChevronRight } from "lucide-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Profile() {
  const router = useRouter();
  const [fullName, setFullName] = useState("Alex Rivera");
  const [email, setEmail] = useState("alex.rivera@smartnote.ai");
  const [profileImage, setProfileImage] = useState('https://i.pravatar.cc/100');
  const [isDarkMode, setIsDarkMode] = useState(false);
  
  const toggleSwitch = () => setIsDarkMode(previousState => !previousState);

  const loadProfile = async () => {
    try {
      const savedName = await AsyncStorage.getItem("userFullName");
      const savedEmail = await AsyncStorage.getItem("userEmail");
      const savedPhoto = await AsyncStorage.getItem("userPhoto");
      if (savedName) setFullName(savedName);
      if (savedEmail) setEmail(savedEmail);
      if (savedPhoto) setProfileImage(savedPhoto); 
    } catch (error) {
      console.log(error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadProfile();
    }, [])
  );

  const MenuItem = ({ icon: Icon, label, onPress }) => (
    <TouchableOpacity 
      onPress={onPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 18,
        paddingHorizontal: 20,
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderBottomColor: '#F3F4F6', 
      }}>
      <View style={{
        backgroundColor: '#E0E7FF', 
        padding: 10,
        borderRadius: 12,
        marginRight: 15,
      }}>
        <Icon color="#6366F1" size={20} />
      </View>
      
      <Text style={{
        flex: 1,
        fontSize: 16,
        color: '#111827',
        fontWeight: '600',
      }}>{label}</Text>
      
      <ChevronRight color="#9CA3AF" size={20} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F9FAFB',paddingTop:10 }}>
      <View style={{ 
        flexDirection: 'row', 
        alignItems: 'center', 
        paddingHorizontal: 20, 
        paddingTop: 15, 
        paddingBottom: 25,
      }}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft color="#111827" size={28} />
        </TouchableOpacity>
        <Text style={{ 
          marginLeft: 15, 
          fontSize: 20, 
          fontWeight: '700', 
          color: '#111827' 
        }}>Profile</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{ alignItems: 'center', marginBottom: 35 }}>
          <View style={{ marginBottom: 20 }}>
            <Image
              source={{ uri: profileImage }} // Menggunakan state profileImage
              style={{ width: 110, height: 110, borderRadius: 55, backgroundColor: '#E5E7EB' }}
            />
            <TouchableOpacity 
              onPress={() => router.push('/editprofile')}
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                backgroundColor: '#6366F1',
                padding: 8,
                borderRadius: 20,
                borderWidth: 2,
                borderColor: '#F9FAFB',
              }}>
              <Pencil color="#fff" size={16} />
            </TouchableOpacity>
          </View>
          
          <Text style={{ fontSize: 26, fontWeight: '800', color: '#111827', marginBottom: 5 }}>{fullName}</Text>
          <Text style={{ fontSize: 14, color: '#6B7280', marginBottom: 15 }}>{email}</Text>

          <View style={{ 
            backgroundColor: '#E0E7FF', 
            paddingHorizontal: 15, 
            paddingVertical: 6, 
            borderRadius: 20, 
            borderWidth: 1, 
            borderColor: '#6366F1'
          }}>
            <Text style={{ color: '#6366F1', fontWeight: 'bold', fontSize: 11 }}>PREMIUM MEMBER</Text>
          </View>
        </View>

        <View style={{ marginHorizontal: 20, marginBottom: 15, backgroundColor: '#fff', borderRadius: 24, overflow: 'hidden', elevation: 2 }}>
          <Text style={{
            fontSize: 11,
            color: '#9CA3AF',
            fontWeight: 'bold',
            letterSpacing: 1,
            paddingTop: 20,
            paddingHorizontal: 20,
            marginBottom: 5,
          }}>AKUN & PREFERENSI</Text>
          
          <MenuItem icon={User} label="Edit Profil" onPress={() => router.push('/editprofile')} />
          <MenuItem icon={ShieldCheck} label="Keamanan" onPress={() => router.push('/keamanan')} />
          <MenuItem icon={Bell} label="Notifikasi" />
        </View>

        <View style={{ marginHorizontal: 20, marginBottom: 30, backgroundColor: '#fff', borderRadius: 24, elevation: 2 }}>
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 18,
            paddingHorizontal: 20,
          }}>
            <View style={{
              backgroundColor: '#E0E7FF',
              padding: 10,
              borderRadius: 12,
              marginRight: 15,
            }}>
              <Moon color="#6366F1" size={20} />
            </View>
            
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 16, color: '#111827', fontWeight: '600' }}>Tema (Gelap/Terang)</Text>
              <Text style={{ fontSize: 12, color: '#9CA3AF' }}>Mode Terang Aktif</Text>
            </View>

            <Switch
              trackColor={{ false: "#D1D5DB", true: "#6366F1" }}
              thumbColor={isDarkMode ? "#fff" : "#fff"}
              onValueChange={toggleSwitch}
              value={isDarkMode}
            />
          </View>
        </View>

        <TouchableOpacity style={{
          flexDirection: 'row',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: '#FCE7F3',
          marginHorizontal: 20,
          paddingVertical: 16,
          borderRadius: 20,
          marginBottom: 50,
        }}>
          <LogOut color="#EC4899" size={20} style={{ marginRight: 10 }} />
          <Text style={{
            color: '#EC4899',
            fontWeight: 'bold',
            fontSize: 16,
          }}>Keluar</Text>
        </TouchableOpacity>

        <View style={{ alignItems: 'center', marginBottom: 20 }}>
          <Text style={{ fontSize: 18, fontWeight: '700', color: '#9CA3AF', marginBottom: 3 }}>To Do List</Text>
          <Text style={{ fontSize: 11, color: '#9CA3AF', fontWeight: 'bold' }}>VERSION 2.4.0 (2024)</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}