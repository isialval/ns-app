import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, Alert } from 'react-native';
import { styled } from 'nativewind';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { router } from 'expo-router';

const Container = styled(View);
const Title = styled(Text);
const InputContainer = styled(View);
const InputField = styled(TextInput);
const Button = styled(Pressable);
const ButtonText = styled(Text);

export default function register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState('');
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  const handleNext = () => {
    console.log('handleNext called');
    console.log('Username:', username);
    console.log('Email:', email);

    if (!username || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'Todos los campos son obligatorios.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Las contraseñas no coinciden.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Correo electrónico no válido.');
      return;
    }

    router.push({
      pathname: '/registerStep2',
      params: {
        username,
        email,
        password,
      },
    });
  };

  return (
    <Container className="items-center bg-gradient-to-b from-white to-orange-50 p-6">
      <Container className="w-full items-center mb-10">
        <View className="flex-row justify-center items-center space-x-2 mb-4">
          <View className="h-1 w-12 bg-orange-500 rounded-full"></View>
          <View className="h-1 w-12 bg-gray-300 rounded-full"></View>
        </View>
        <Title className="text-2xl font-bold text-gray-800">Datos de la cuenta</Title>
      </Container>

      <InputContainer className="w-full mb-4">
        <Text className="text-gray-700 mb-2">Usuario</Text>
        <Container className="flex-row items-center border border-gray-300 rounded-lg p-3 bg-white">
          <Icon name="person" size={20} className="text-gray-500" />
          <InputField
            placeholder="Usuario"
            className="flex-1 ml-2"
            value={username}
            onChangeText={setUsername}
          />
        </Container>
      </InputContainer>

      <InputContainer className="w-full mb-4">
        <Text className="text-gray-700 mb-2">Correo electrónico</Text>
        <Container className="flex-row items-center border border-gray-300 rounded-lg p-3 bg-white">
          <Icon name="email" size={20} className="text-gray-500" />
          <InputField
            placeholder="Correo electrónico"
            className="flex-1 ml-2"
            value={email}
            onChangeText={setEmail}
          />
        </Container>
      </InputContainer>

      <InputContainer className="w-full mb-4">
        <Text className="text-gray-700 mb-2">Contraseña</Text>
        <Container className="flex-row items-center border border-gray-300 rounded-lg p-3 bg-white">
          <Icon name="lock" size={20} className="text-gray-500" />
          <InputField
            placeholder="Contraseña"
            secureTextEntry={!passwordVisible}
            className="flex-1 ml-2"
            value={password}
            onChangeText={setPassword}
          />
          <Pressable onPress={() => setPasswordVisible(!passwordVisible)}>
            <Icon
              name={passwordVisible ? "visibility" : "visibility-off"}
              size={20}
              className="text-gray-500"
            />
          </Pressable>
        </Container>
      </InputContainer>

      <InputContainer className="w-full mb-4">
        <Text className="text-gray-700 mb-2">Confirmar contraseña</Text>
        <Container className="flex-row items-center border border-gray-300 rounded-lg p-3 bg-white">
          <Icon name="lock" size={20} className="text-gray-500" />
          <InputField
            placeholder="Confirmar contraseña"
            secureTextEntry={!confirmPasswordVisible}
            className="flex-1 ml-2"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />
          <Pressable onPress={() => setConfirmPasswordVisible(!confirmPasswordVisible)}>
            <Icon
              name={confirmPasswordVisible ? "visibility" : "visibility-off"}
              size={20}
              className="text-gray-500"
            />
          </Pressable>
        </Container>
      </InputContainer>

      <Pressable className="w-full bg-orange-400 p-3 rounded-full" onPress={handleNext}>
        <Text className="text-white text-center text-lg font-bold">Siguiente</Text>
      </Pressable>
    </Container>
  );
}
