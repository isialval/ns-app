import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, ScrollView, Alert } from 'react-native';
import { styled } from 'nativewind';
import Icon from 'react-native-vector-icons/MaterialIcons';
import RNModal from 'react-native-modal';
import { useSearchParams, router } from 'expo-router';

const Container = styled(View);
const Title = styled(Text);
const InputContainer = styled(View);
const InputField = styled(TextInput);
const Button = styled(Pressable);
const ButtonText = styled(Text);

export default function registerStep2() {
  const { username, email, password } = useSearchParams();

  const [birthdate, setBirthdate] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [objectives, setObjectives] = useState([
    'Ganar masa muscular',
    'Consumir más vegetales',
    'Consumir mayor variedad de alimentos',
  ]);
  const [isModalVisible, setModalVisible] = useState(false);
  const [newObjective, setNewObjective] = useState('');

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

  const validateDate = (date) => {
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    return regex.test(date);
  };

  const handleBirthdateChange = (text) => {
    let formattedText = text.replace(/[^0-9]/g, '');
    if (formattedText.length > 4) {
      formattedText = formattedText.slice(0, 4) + '-' + formattedText.slice(4);
    }
    if (formattedText.length > 7) {
      formattedText = formattedText.slice(0, 7) + '-' + formattedText.slice(7, 10);
    }
    setBirthdate(formattedText);
  };

  const handleRegister = async () => {
    if (!validateDate(birthdate)) {
      Alert.alert('Error', 'La fecha de nacimiento debe estar en el formato AAAA-MM-DD.');
      return;
    }

    if (!weight || isNaN(weight) || parseFloat(weight) <= 0) {
      Alert.alert('Error', 'Peso inválido.');
      return;
    }

    if (!height || isNaN(height) || parseFloat(height) <= 0) {
      Alert.alert('Error', 'Altura inválida.');
      return;
    }

    const data = {
      username,
      email,
      password,
      weight: parseFloat(weight),
      height: parseFloat(height),
      birthday: birthdate,
      objectives: objectives.map(obj => ({ name: obj }))
    };

    try {
      const response = await fetch(`${USERS_API_URL}/users/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      const responseText = await response.text();

      if (response.ok) {
        try {
          const responseData = JSON.parse(responseText);
          Alert.alert('Registro exitoso', 'Tu cuenta ha sido creada con éxito.');
        } catch (e) {
          Alert.alert('Registro exitoso', 'Tu cuenta ha sido creada con éxito.');
        }
        router.push('/');
      } else {
        try {
          const errorData = JSON.parse(responseText);
          Alert.alert('Error', errorData.message || 'Algo salió mal.');
        } catch (e) {
          Alert.alert('Error', 'Algo salió mal.');
        }
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo completar el registro. Por favor, intenta nuevamente.');
    }
  };

  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="bg-gradient-to-b from-white to-orange-50 p-6">
      <Container className="w-full items-center mb-10">
        <View className="flex-row justify-center items-center space-x-2 mb-4">
          <View className="h-1 w-12 bg-gray-300 rounded-full"></View>
          <View className="h-1 w-12 bg-orange-500 rounded-full"></View>
        </View>
        <Title className="text-2xl font-bold text-gray-800">Información personal</Title>
      </Container>

      <InputContainer className="w-full mb-4">
        <Text className="text-gray-700 mb-2">Fecha de nacimiento</Text>
        <Container className="flex-row items-center border border-gray-300 rounded-lg p-3 bg-white">
          <Icon name="calendar-today" size={20} className="text-gray-500" />
          <InputField
            placeholder="AAAA-MM-DD"
            className="flex-1 ml-2"
            value={birthdate}
            onChangeText={handleBirthdateChange}
            keyboardType="numeric"
          />
        </Container>
      </InputContainer>

      <View className="flex-row w-full justify-between mb-4">
        <InputContainer className="flex-1 mr-2">
          <Text className="text-gray-700 mb-2">Peso (KG)</Text>
          <Container className="flex-row items-center border border-gray-300 rounded-lg p-3 bg-white">
            <Icon name="fitness-center" size={20} className="text-gray-500" />
            <InputField
              placeholder="58 KG"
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
              placeholder="162 cm"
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

      <Pressable className="w-full bg-orange-400 p-3 rounded-full" onPress={handleRegister}>
        <Text className="text-white text-center text-lg font-bold">Crear Cuenta</Text>
      </Pressable>

      <RNModal isVisible={isModalVisible}>
        <Container className="bg-white p-6 rounded-lg">
          <Text className="text-lg font-bold mb-4">Añadir objetivo</Text>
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
      </RNModal>
    </ScrollView>
  );
}
