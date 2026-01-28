import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, TouchableOpacity, Pressable, ActivityIndicator } from 'react-native';
import { styled } from 'nativewind';
import BottomNavBar from './components/navBar'; 
import Icon from 'react-native-vector-icons/MaterialIcons';
import { useFocusEffect } from '@react-navigation/native';
import { router } from 'expo-router';

const Container = styled(View);
const Title = styled(Text);
const InfoBox = styled(View);
const InfoText = styled(Text);
const ObjectiveContainer = styled(View);
const ObjectiveText = styled(Text);
const Button = styled(TouchableOpacity);
const ButtonText = styled(Text);

const USER_ID = 1; 
const API_URL = `${USERS_API_URL}/users/${USER_ID}`;


export default function Profile() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchUserData = () => {
    setLoading(true);
    fetch(API_URL)
      .then(response => response.json())
      .then(data => {
        setUserData(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching user data:', error);
        setLoading(false);
      });
  };

  useFocusEffect(
    useCallback(() => {
      fetchUserData();
    }, [])
  );

  if (loading) {
    return (
      <Container className="flex-1 bg-gradient-to-b from-white to-orange-50 p-6 items-center justify-center">
        <ActivityIndicator size="large" color="#FFA500" />
      </Container>
    );
  }
  if (!userData) {
    return (
      <Container className="flex-1 bg-gradient-to-b from-white to-orange-50 p-6 items-center justify-center">
        <Text className="text-lg text-gray-800">Error al cargar los datos del usuario.</Text>
      </Container>
    );
  }
  return (
    <Container className="flex-1 bg-gradient-to-b from-white to-orange-50 p-6">
      <Container className="items-center mb-4">
        <Title className="text-2xl font-bold text-gray-800 mb-6">Mi Perfil</Title>
      </Container>

      <View className="flex-row justify-around mb-6">
        <InfoBox className="bg-orange-50 rounded-lg shadow p-4 w-1/4 items-center">
          <InfoText className="text-lg font-bold text-orange-500 mb-2">Peso</InfoText>
          <InfoText className="text-lg text-gray-800">{userData.weight} Kg</InfoText>
        </InfoBox>
        <InfoBox className="bg-orange-50 rounded-lg shadow p-4 w-1/4 items-center">
          <InfoText className="text-lg font-bold text-orange-500 mb-2">Altura</InfoText>
          <InfoText className="text-lg text-gray-800">{userData.height} cm</InfoText>
        </InfoBox>
        <InfoBox className="bg-orange-50 rounded-lg shadow p-4 w-1/4 items-center">
          <InfoText className="text-lg font-bold text-orange-500 mb-2">Edad</InfoText>
          <InfoText className="text-lg text-gray-800">{new Date().getFullYear() - new Date(userData.birthday).getFullYear()} años</InfoText>
        </InfoBox>
      </View>

      <Container className="mb-6">
        <Title className="text-lg font-bold text-gray-800 mb-4">Tus objetivos</Title>
        {userData.objectives.map((objective, index) => (
          <ObjectiveContainer key={index} className="flex-row items-center mb-2">
            <Icon name="check-circle" size={24} className="text-orange-500 mr-2" />
            <ObjectiveText className="text-lg text-gray-800">{objective.name}</ObjectiveText>
          </ObjectiveContainer>
        ))}
      </Container>

      <Pressable className="flex-row items-center justify-center border border-orange-500 rounded-full p-3 mt-4" onPress={() => router.push("/editProfile")}>
        <Icon name="edit" size={24} className="text-pink-500 mr-2" />
        <Text className="text-pink-500 text-center text-lg font-bold">Editar Perfil</Text>
      </Pressable>

      <BottomNavBar />
    </Container>
  );
}
