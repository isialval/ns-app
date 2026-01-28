import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, ActivityIndicator, Keyboard } from 'react-native';
import { styled } from 'nativewind';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Modal from 'react-native-modal';
import BottomNavBar from './components/navBar';
import { router } from 'expo-router';
import { USERS_API_URL } from "./config/api";


const Container = styled(View);
const Title = styled(Text);
const InputContainer = styled(View);
const InputField = styled(TextInput);
const Button = styled(Pressable);
const ButtonText = styled(Text);

const USER_ID = 1;
const API_URL = `${USERS_API_URL}/users/${USER_ID}`;


export default function EditProfile() {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [objectives, setObjectives] = useState([]);
  const [isModalVisible, setModalVisible] = useState(false);
  const [newObjective, setNewObjective] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [birthday, setBirthday] = useState('');

  useEffect(() => {
    fetch(API_URL)
      .then(response => response.json())
      .then(data => {
        setUserData(data);
        setObjectives(data.objectives.map(obj => obj.name));
        setWeight(data.weight.toString());
        setHeight(data.height.toString());
        setBirthday(data.birthday);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching user data:', error);
        setLoading(false);
      });
  }, []);

  const addObjective = () => {
    if (newObjective.trim()) {
      setObjectives([...objectives, newObjective.trim()]);
      setNewObjective('');
      setModalVisible(false);
    }
  };

  const removeObjective = (index) => {
    setObjectives(objectives.filter((_, i) => i !== index));
  };

  const saveChanges = () => {
    const updatedUser = {
      ...userData,
      weight: parseFloat(weight),
      height: parseFloat(height),
      birthday,
      objectives: objectives.map(name => ({ name })),
    };

    fetch(API_URL + "/profile", {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updatedUser),
    })
      .then(response => response.json())
      .then(data => {
        console.log('User updated:', data);
        router.push('/profile');
      })
      .catch(error => {
        console.error('Error updating user:', error);
      });
  };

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
    <View style={{ flex: 1 }} className="bg-gradient-to-b from-white to-orange-50">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="p-6">
        <Container className="w-full items-center mb-10">
          <Title className="text-2xl font-bold text-gray-800">Editar perfil</Title>
        </Container>

       
        <View className="flex-row w-full justify-between mb-4">
          <InputContainer className="flex-1 mr-2">
            <Text className="text-gray-700 mb-2">Peso (KG)</Text>
            <Container className="flex-row items-center border border-gray-300 rounded-lg p-3 bg-white">
              <Icon name="fitness-center" size={20} className="text-gray-500" />
              <InputField
                placeholder={`${userData.weight} kg`}
                className="flex-1 ml-2"
                value={weight}
                onChangeText={setWeight}
                keyboardType="numeric"
              />
            </Container>
          </InputContainer>

          <InputContainer className="flex-1 ml-2">
            <Text className="text-gray-700 mb-2">Altura (cm)</Text>
            <Container className="flex-row items-center border border-gray-300 rounded-lg p-3 bg-white">
              <Icon name="height" size={20} className="text-gray-500" />
              <InputField
                placeholder={`${userData.height} cm`}
                className="flex-1 ml-2"
                value={height}
                onChangeText={setHeight}
                keyboardType="numeric"
              />
            </Container>
          </InputContainer>
        </View>

        <InputContainer className="w-full mb-4">
          <Text className="text-gray-700 mb-2">Objetivos</Text>
          <Container className="border border-gray-300 rounded-lg p-3 bg-white">
            {objectives.map((objective, index) => (
              <View key={index} className="flex-row items-center justify-between mb-2">
                <View className="flex-row items-center">
                  <Icon name="check-circle" size={20} className="text-orange-500 mr-2" />
                  <Text className="text-gray-700">{objective}</Text>
                </View>
                <Pressable onPress={() => removeObjective(index)}>
                  <Icon name="close" size={20} className="text-gray-500" />
                </Pressable>
              </View>
            ))}
            <Pressable className="flex-row items-center mt-2" onPress={() => setModalVisible(true)}>
              <Icon name="add" size={20} className="text-gray-500 mr-2" />
              <Text className="text-gray-500">Añadir objetivo</Text>
            </Pressable>
          </Container>
        </InputContainer>

        <Button className="w-full flex-row items-center justify-center bg-white border border-pink-500 rounded-full p-3 mt-4" onPress={saveChanges}>
          <Icon name="save" size={24} className="text-pink-500 mr-2" />
          <ButtonText className="text-lg text-pink-500 font-bold">Guardar cambios</ButtonText>
        </Button>

        <Modal isVisible={isModalVisible}>
          <Container className="bg-white p-6 rounded-lg">
            <Title className="text-lg font-bold mb-4">Añadir objetivo</Title>
            <InputField
              placeholder="Nuevo objetivo"
              value={newObjective}
              onChangeText={setNewObjective}
              className="border border-gray-300 rounded-lg p-3 mb-4"
            />
            <Button className="w-full bg-pink-500 p-3 rounded-full" onPress={addObjective}>
              <ButtonText className="text-white text-center text-lg font-bold">Añadir</ButtonText>
            </Button>
            <Button className="mt-2" onPress={() => setModalVisible(false)}>
              <ButtonText className="text-center mt-2 text-gray-500">Cancelar</ButtonText>
            </Button>
          </Container>
        </Modal>
      </ScrollView>
      <BottomNavBar />
    </View>
  );
}
