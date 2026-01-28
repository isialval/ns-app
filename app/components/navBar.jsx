
import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { styled } from 'nativewind';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { router } from 'expo-router';

const NavBarContainer = styled(View);
const NavBarItem = styled(TouchableOpacity);
const FloatingButtonContainer = styled(View);
const FloatingButton = styled(TouchableOpacity);

export default function BottomNavBar() {
  return (
    <NavBarContainer className="absolute bottom-0 left-0 right-0 flex-row justify-between items-center bg-white h-16 border-t border-gray-200">
      <NavBarItem className="flex-1 items-center justify-center"  onPress={()=> router.push("/home")}>
        <Icon name="home" size={28} className="text-orange-500" />
      </NavBarItem>
      <NavBarItem className="flex-1 items-center justify-center"  onPress={()=> router.push("/history")}>
        <Icon name="event" size={28} className="text-orange-500" />
      </NavBarItem>
      <FloatingButtonContainer  className="absolute -top-10 w-full flex items-center">
        <FloatingButton onPress={()=> router.push("/camera")} className="bg-pink-500 rounded-full p-4 shadow-lg">
          <Icon name="camera-alt" size={28} className="text-white" />
        </FloatingButton>
      </FloatingButtonContainer>
      <NavBarItem className="flex-1 items-center justify-center" onPress={()=> router.push("/recommendations")}>
        <Icon name="lightbulb" size={28} className="text-orange-500" />
      </NavBarItem>
      <NavBarItem className="flex-1 items-center justify-center" onPress={()=> router.push("/profile")}>
        <Icon name="person" size={28} className="text-orange-500" />
      </NavBarItem>
    </NavBarContainer>
  );
}
