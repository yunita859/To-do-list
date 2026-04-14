import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, SafeAreaView, ScrollView, TextInput, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Camera, Globe, Palette, CheckCircle2 } from "lucide-react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
// Kamu perlu menginstal expo-image-picker: npx expo install expo-image-picker
import * as ImagePicker from 'expo-image-picker';

export default function EditProfile() {
  const router = useRouter();
  
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [profileImage, setProfileImage] = useState('https://i.pravatar.cc/100');

  useEffect(() => {
    const loadData = async () => {
      const savedName = await AsyncStorage.getItem("userFullName");
      const savedEmail = await AsyncStorage.getItem("userEmail");
      const savedBio = await AsyncStorage.getItem("userBio");
      const savedPhoto = await AsyncStorage.getItem("userPhoto");
      
      setFullName(savedName || "Alex Rivers");
      setEmail(savedEmail || "alex.rivers@atelier.digital");
      setBio(savedBio || "Digital Curator & Minimalist Architect.");
      if (savedPhoto) setProfileImage(savedPhoto);
    };
    loadData();
  }, []);

  const pickImage = async () => {
    // Meminta izin akses galeri
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Izin Dibutuhkan', 'Maaf, kami butuh izin galeri untuk mengubah foto.');
      return;
    }

    // Meluncurkan pemilih gambar
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1], // Mengatur crop square sesuai UI
      quality: 1,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const handleSave = async () => {
    try {
      await AsyncStorage.setItem("userFullName", fullName);
      await AsyncStorage.setItem("userEmail", email);
      await AsyncStorage.setItem("userBio", bio);
      await AsyncStorage.setItem("userPhoto", profileImage); // Menyimpan URI foto
      Alert.alert("Sukses", "Profil berhasil diperbarui!");
      router.back();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F9FAFB',paddingTop:15 }}>
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
      }}>
        <TouchableOpacity onPress={() => router.back()}>
          <ChevronLeft color="#111827" size={28} />
        </TouchableOpacity>
        <Text style={{ fontSize: 22, fontWeight: '700', color: '#111827', flex: 1, marginLeft: 15 }}>Edit Profile</Text>
        <Image
          source={{ uri: profileImage }} // Menggunakan state profileImage
          style={{ width: 36, height: 36, borderRadius: 18, backgroundColor: '#E5E7EB' }}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>
        <View style={{ alignItems: 'center', marginTop: 20, marginBottom: 30 }}>
          <View style={{ position: 'relative' }}>
            <Image
              source={{ uri: profileImage }} // Menggunakan state profileImage
              style={{ width: 180, height: 180, borderRadius: 40, backgroundColor: '#E5E7EB' }}
            />
            <TouchableOpacity 
              onPress={pickImage} // Menjalankan fungsi pemilih gambar
              style={{
                position: 'absolute',
                bottom: -5,
                right: -5,
                backgroundColor: '#2563EB',
                padding: 10,
                borderRadius: 20,
                borderWidth: 4,
                borderColor: '#F9FAFB',
              }}>
              <Camera color="#fff" size={20} />
            </TouchableOpacity>
          </View>
          <Text style={{ fontSize: 12, color: '#9CA3AF', fontWeight: '800', marginTop: 20, letterSpacing: 0.5 }}>MEMBER SINCE 2023</Text>
          <Text style={{ fontSize: 11, color: '#D1D5DB', marginTop: 4 }}>Recommended: 1000 × 1000px</Text>
        </View>

        <View style={{ paddingHorizontal: 25 }}>
          <Text style={{ fontSize: 11, color: '#2563EB', fontWeight: '800', letterSpacing: 1, marginBottom: 8, marginTop: 20 }}>NAMA LENGKAP</Text>
          <View style={{ backgroundColor: '#fff', borderRadius: 12, height: 56, justifyContent: 'center', paddingHorizontal: 15, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4 }}>
            <TextInput 
              style={{ fontSize: 16, color: '#111827', fontWeight: '600' }}
              value={fullName}
              onChangeText={setFullName}
            />
          </View>

          <Text style={{ fontSize: 11, color: '#2563EB', fontWeight: '800', letterSpacing: 1, marginBottom: 8, marginTop: 20 }}>EMAIL ADDRESS</Text>
          <View style={{ backgroundColor: '#fff', borderRadius: 12, height: 56, justifyContent: 'center', paddingHorizontal: 15, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4 }}>
            <TextInput 
              style={{ fontSize: 16, color: '#111827', fontWeight: '600' }}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
            />
          </View>

          <Text style={{ fontSize: 11, color: '#2563EB', fontWeight: '800', letterSpacing: 1, marginBottom: 8, marginTop: 20 }}>BIO</Text>
          <View style={{ backgroundColor: '#fff', borderRadius: 12, height: 120, paddingHorizontal: 15, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4 }}>
            <TextInput 
              style={{ fontSize: 16, color: '#111827', fontWeight: '600', textAlignVertical: 'top', paddingTop: 15, flex: 1 }}
              value={bio}
              onChangeText={setBio}
              multiline={true}
              numberOfLines={4}
            />
          </View>

          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 25 }}>
            <View style={{ backgroundColor: '#fff', width: '48%', padding: 15, borderRadius: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 2 }}>
              <View>
                <Text style={{ fontSize: 10, color: '#9CA3AF', fontWeight: '800' }}>LOCATION</Text>
                <Text style={{ fontSize: 14, color: '#111827', fontWeight: '700', marginTop: 2 }}>Copenhagen, DK</Text>
              </View>
              <Globe color="#9CA3AF" size={18} />
            </View>

            <View style={{ backgroundColor: '#fff', width: '48%', padding: 15, borderRadius: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', elevation: 2 }}>
              <View>
                <Text style={{ fontSize: 10, color: '#9CA3AF', fontWeight: '800' }}>THEME</Text>
                <Text style={{ fontSize: 14, color: '#111827', fontWeight: '700', marginTop: 2 }}>Azure Light</Text>
              </View>
              <Palette color="#9CA3AF" size={18} />
            </View>
          </View>
        </View>

        <View style={{ flexDirection: 'row', alignItems: 'center', paddingHorizontal: 25, marginTop: 40 }}>
          <TouchableOpacity onPress={() => router.back()} style={{ flex: 1, alignItems: 'center' }}>
            <Text style={{ color: '#6B7280', fontWeight: '600' }}>Discard Changes</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            onPress={handleSave}
            style={{ backgroundColor: '#2563EB', flex: 2, height: 60, borderRadius: 30, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', elevation: 4, shadowColor: '#2563EB', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 10 }}>
            <CheckCircle2 color="#fff" size={20} style={{ marginRight: 8 }} />
            <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}