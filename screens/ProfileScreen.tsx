import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Ionicons } from '@expo/vector-icons'

const ProfileScreen = () => {
  // State ข้อมูลผู้ใช้
  const [user, setUser] = useState({
    username: 'tech_lover',
    firstName: 'นายเกม',
    lastName: 'ใจใหญ่',
    email: 'gay.design@email.com',
    image: 'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcSsIS0Nb7MKm_CNi4HqQybylXJ6MJPP0wNNw5h9HUa_YSJOcIl2' , 
  });

  return (
    <SafeAreaView className="flex-1 bg-[#F8F9FA]">
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* 1. Header & Cover (ดีไซน์ใหม่) */}
        <View className="bg-white pb-8 rounded-b-[35px] shadow-sm mb-6 overflow-hidden">
          {/* Cover Background */}
          <View className="h-32 bg-[#1a1a1a] relative">
             <View className="absolute inset-0 bg-blue-900/20" />
          </View>

          {/* Profile Image & Name (ดันขึ้นไปทับ Cover) */}
          <View className="items-center -mt-16">
            <View className="relative">
              <View className="w-32 h-32 rounded-full bg-white p-1 justify-center items-center shadow-md">
                {user.image ? (
                  <Image 
                    source={{ uri: user.image }} 
                    className="w-full h-full rounded-full"
                  />
                ) : (
                  <View className="w-full h-full bg-gray-100 rounded-full justify-center items-center">
                    <Ionicons name="person" size={50} color="#9CA3AF" />
                  </View>
                )}
              </View>
              {/* Edit Icon */}
              <TouchableOpacity className="absolute bottom-1 right-1 bg-blue-600 p-2 rounded-full border-4 border-white">
                 <Ionicons name="camera" size={14} color="white" />
              </TouchableOpacity>
            </View>

            <Text className="text-2xl font-extrabold text-gray-900 mt-3">
              {user.firstName} {user.lastName}
            </Text>
            <Text className="text-blue-600 font-medium">@{user.username}</Text>
          </View>
        </View>

        {/* 2. Menu / Settings List (เปลี่ยนจาก Card ก้อนเดียว เป็น List แนวนอนยาวๆ Clean ๆ) */}
        <View className="px-6">
          <Text className="text-gray-900 font-bold text-lg mb-4">ข้อมูลส่วนตัว</Text>
          
          <View className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            
            {/* Username Item */}
            <View className="flex-row items-center py-4 border-b border-gray-100">
              <View className="w-10 h-10 bg-blue-50 rounded-full justify-center items-center mr-4">
                <Ionicons name="at" size={20} color="#2563EB" />
              </View>
              <View className="flex-1">
                <Text className="text-xs text-gray-400 font-medium uppercase">Username</Text>
                <Text className="text-gray-800 text-base font-semibold">{user.username}</Text>
              </View>
            </View>

             {/* Name Item */}
             <View className="flex-row items-center py-4 border-b border-gray-100">
              <View className="w-10 h-10 bg-blue-50 rounded-full justify-center items-center mr-4">
                <Ionicons name="person-outline" size={20} color="#2563EB" />
              </View>
              <View className="flex-1">
                <Text className="text-xs text-gray-400 font-medium uppercase">ชื่อ - นามสกุล</Text>
                <Text className="text-gray-800 text-base font-semibold">{user.firstName} {user.lastName}</Text>
              </View>
            </View>

            {/* Email Item */}
            <View className="flex-row items-center py-4">
              <View className="w-10 h-10 bg-blue-50 rounded-full justify-center items-center mr-4">
                <Ionicons name="mail-outline" size={20} color="#2563EB" />
              </View>
              <View className="flex-1">
                <Text className="text-xs text-gray-400 font-medium uppercase">อีเมล</Text>
                <Text className="text-gray-800 text-base font-semibold">{user.email}</Text>
              </View>
            </View>
          
          </View>

          {/* 3. Action Buttons (เพิ่มปุ่ม Logout ให้ดูครบ) */}
          <TouchableOpacity className="mt-6 flex-row items-center bg-gray-100 p-4 rounded-xl justify-center">
            <Ionicons name="log-out-outline" size={20} color="#EF4444" style={{ marginRight: 8 }} />
            <Text className="text-red-500 font-bold">ออกจากระบบ</Text>
          </TouchableOpacity>

        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

export default ProfileScreen