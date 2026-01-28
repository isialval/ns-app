import React from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, Pressable} from 'react-native';
import { styled } from 'nativewind';
import { router } from 'expo-router';

const Container = styled(View);
const Logo = styled(Image);
const Title = styled(Text);
const InputContainer = styled(View);
const InputField = styled(TextInput);
const Button = styled(TouchableOpacity);
const ButtonText = styled(Text);
const Divider = styled(View);
const LinkText = styled(Text);
import logo from '../assets/splash.png';

export default function Login() {
  return (
    <Container className="flex-1 justify-center items-center bg-gradient-to-b from-white to-orange-50 p-6">
      <Logo
        source={ logo }
        className="w-20 h-24 mb-4 "
      />
      <Title className="text-4xl font-bold text-orange-500 mb-6">NutriScan</Title>

      <InputContainer className="w-full mb-6">
        <Text className="text-gray-700 mb-2">Usuario</Text>
        <Container className="flex-row items-center border border-gray-300 rounded-lg p-3 bg-white">
          <InputField
            placeholder="Usuario"
            className="flex-1 ml-2"
          />
        </Container>
      </InputContainer>

      <InputContainer className="w-full mb-6">
        <Text className="text-gray-700 mb-2">Contraseña</Text>
        <Container className="flex-row items-center border border-gray-300 rounded-lg p-3 bg-white">
          <InputField
            placeholder="Contraseña"
            secureTextEntry
            className="flex-1 ml-2"
          />
        </Container>
      </InputContainer>

      <TouchableOpacity>
        <LinkText className="text-sm text-gray-500 mb-6">¿Olvidaste tu contraseña?</LinkText>
      </TouchableOpacity>

      <Pressable className="w-full bg-pink-500 p-3 rounded-full mb-4" onPress={()=>router.push("/home")}>
          <Text className="text-white text-center text-lg font-bold">Iniciar Sesión</Text>
      </Pressable>

      <Container className="flex-row items-center mb-4">
        <Divider className="h-px flex-1 bg-gray-300"></Divider>
        <Text className="mx-4 text-gray-500">¿Eres nuevo?</Text>
        <Divider className="h-px flex-1 bg-gray-300"></Divider>
      </Container>

      <Pressable className="w-full bg-orange-400 p-3 rounded-full" onPress={()=>router.push("/register")}>
          <Text className="text-white text-center text-lg font-bold">Crear cuenta</Text>
      </Pressable>
    </Container>
  );
}
