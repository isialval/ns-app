import React from 'react';
import { View, Text, ScrollView, Image } from 'react-native';
import { styled } from 'nativewind';
import Icon from 'react-native-vector-icons/MaterialIcons';
import BottomNavBar from './components/navBar'; 

const Container = styled(View);
const Title = styled(Text);
const Section = styled(View);
const RecommendationItem = styled(View);
const RecommendationText = styled(Text);

export default function Home() {
  return (
    <View style={{ flex: 1 }} className="bg-gradient-to-b from-white to-orange-50">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="p-6">
        <Container className="w-full items-center mb-4">
          <Title className="text-2xl font-bold text-gray-800 mb-6">Bienvenido otra vez</Title>
        </Container>

        <Container className="bg-orange-50 rounded-lg shadow mb-6 w-full items-center p-6">
          <Image
            source={require('../assets/banner.png')} 
            style={{ width: '100%', height: 180, resizeMode: 'contain' }}
          />
        </Container>

        <Text className="text-gray-700 text-center mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.
        </Text>

        <Section className="w-full mb-6">
          <RecommendationItem className="flex-row items-center mb-4">
            <Icon name="info" size={24} className="text-pink-500 mr-4" />
            <RecommendationText className="text-gray-800">
              Recuerda registrar tus comidas para poder brindar recomendaciones que se ajusten a tu información nutricional.
            </RecommendationText>
          </RecommendationItem>
          <RecommendationItem className="flex-row items-center mb-4">
            <Icon name="info" size={24} className="text-pink-500 mr-4" />
            <RecommendationText className="text-gray-800">
              Recuerda actualizar tu perfil cada cierto tiempo, esto permitirá entregar una mejor retroalimentación acorde a ti y a tus objetivos.
            </RecommendationText>
          </RecommendationItem>
        </Section>
      </ScrollView>
      <BottomNavBar />
    </View>
  );
}
