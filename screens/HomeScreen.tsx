import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput, // เพิ่ม TextInput สำหรับช่องค้นหา
  SafeAreaView, // เพิ่ม SafeAreaView เพื่อความสวยงาม
} from "react-native";
import React from "react";
import { products } from "../data/product";

const HomeScreen = ({ navigation }: any) => {
  // ไม่จำเป็นต้องคำนวณ Grid แล้ว เพราะเปลี่ยนเป็น List View ที่ปรับตัวง่ายกว่า

  return (
    <SafeAreaView className="flex-1 bg-[#F8F9FA]">
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* 1. Header & Search Section (ดีไซน์ใหม่: พื้นหลังขาว ตัดขอบโค้งด้านล่าง) */}
        <View className="bg-white px-6 pt-4 pb-8 rounded-b-[35px] shadow-sm mb-6 z-10">
          <View className="flex-row justify-between items-center mb-6">
            <View>
              <Text className="text-gray-400 text-xs font-medium uppercase tracking-wider mb-1">Welcome back</Text>
              <Text className="text-3xl font-extrabold text-gray-900 tracking-tight">
                Tech Store <Text className="text-blue-600">.</Text>
              </Text>
            </View>
            <View className="w-12 h-12 bg-gray-100 rounded-full justify-center items-center border border-gray-200">
              {/* Avatar Placeholder */}
              <Text className="text-xl">👤</Text>
            </View>
          </View>

          {/* Search Bar */}
          <View className="flex-row items-center bg-gray-100 rounded-2xl px-4 py-4 border border-gray-200">
            <Text className="mr-3 text-lg opacity-50">🔍</Text>
            <TextInput 
              placeholder="ค้นหาแกดเจ็ต..." 
              className="flex-1 text-base text-gray-800 font-medium"
              placeholderTextColor="#9CA3AF"
            />
          </View>
        </View>

        {/* 2. Hot Deals (เปลี่ยน Banner นิ่งๆ เป็น Scroll แนวนอน ดูทันสมัย) */}
        <View className="mb-8">
          <View className="flex-row justify-between items-end px-6 mb-4">
            <Text className="text-xl font-bold text-gray-900">🔥 Hot Deals</Text>
            <TouchableOpacity><Text className="text-blue-600 text-sm font-semibold">ดูทั้งหมด</Text></TouchableOpacity>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24 }}>
            {products.slice(0, 3).map((p) => (
              <TouchableOpacity 
                key={p.id}
                onPress={() => navigation.navigate("Detail", { product: p })}
                className="mr-5 w-80 h-48 bg-[#1a1a1a] rounded-3xl overflow-hidden flex-row shadow-lg shadow-blue-900/20"
              >
                <View className="flex-1 p-5 justify-between z-10">
                  <View>
                    <View className="bg-blue-600 self-start px-2 py-1 rounded-md mb-2">
                      <Text className="text-[10px] font-bold text-white uppercase tracking-wider">PROMO</Text>
                    </View>
                    <Text className="text-white font-bold text-lg leading-6" numberOfLines={2}>{p.name}</Text>
                  </View>
                  <Text className="text-blue-400 font-extrabold text-xl">฿{p.price.toLocaleString()}</Text>
                </View>
                {/* Image Background Effect */}
                <View className="w-36 h-full bg-gray-800 justify-center items-center relative">
                   <Image 
                    source={{ uri: p.image }} 
                    className="w-full h-full opacity-90" 
                    resizeMode="cover"
                  />
                  <View className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-[#1a1a1a] to-transparent" />
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* 3. Category Chips (ส่วนเสริมเพื่อให้ดูเป็นแอป Shopping จริงจัง) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mb-6 pl-6">
          {['All Product', 'Laptops', 'Smartphones', 'Gadgets', 'Audio'].map((cat, index) => (
            <TouchableOpacity 
              key={cat} 
              className={`mr-3 px-6 py-2.5 rounded-full border ${index === 0 ? 'bg-gray-900 border-gray-900' : 'bg-white border-gray-200'}`}
            >
              <Text className={`${index === 0 ? 'text-white' : 'text-gray-600'} font-semibold text-sm`}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* 4. Main List (เปลี่ยนจาก Grid เป็น List แนวนอนยาว อ่านง่าย สบายตา) */}
        <View className="px-6 pb-20">
          <Text className="text-lg font-bold text-gray-900 mb-4">สินค้าแนะนำสำหรับคุณ</Text>
          
          {products.map((p) => (
            <TouchableOpacity
              key={p.id}
              onPress={() => navigation.navigate("Detail", { product: p })}
              className="bg-white rounded-2xl mb-4 p-4 flex-row items-center shadow-sm border border-gray-100"
            >
              {/* รูปภาพอยู่ด้านซ้าย */}
              <View className="w-24 h-24 bg-gray-50 rounded-xl p-2 mr-4 justify-center items-center border border-gray-100">
                <Image
                  source={{ uri: p.image }}
                  className="w-full h-full"
                  resizeMode="contain"
                />
              </View>

              {/* ข้อมูลสินค้าอยู่ด้านขวา */}
              <View className="flex-1 justify-between h-24 py-1">
                <View>
                  <Text className="text-xs text-blue-500 font-bold mb-1 uppercase tracking-wide">{p.category}</Text>
                  <Text className="text-gray-800 font-bold text-base leading-5" numberOfLines={2}>
                    {p.name}
                  </Text>
                </View>
                
                <View className="flex-row justify-between items-center mt-2">
                  <Text className="text-lg font-extrabold text-gray-900">
                    ฿{p.price.toLocaleString()}
                  </Text>
                  {/* ปุ่มลูกศรเล็กๆ */}
                  <View className="bg-gray-100 w-8 h-8 rounded-full justify-center items-center">
                    <Text className="text-gray-600 text-[10px]">➜</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

      </ScrollView>
    </SafeAreaView>
  );
};

export default HomeScreen;