import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Dimensions, ActivityIndicator, Alert } from 'react-native';
import { styled } from 'nativewind';
import { PieChart } from 'react-native-chart-kit';
import Icon from 'react-native-vector-icons/MaterialIcons';
import BottomNavBar from './components/navBar'; 
import { USERS_API_URL, RECOMMENDER_API_URL } from "./config/api";


const Container = styled(View);
const Title = styled(Text);
const Section = styled(View);
const RecommendationItem = styled(View);
const RecommendationText = styled(Text);

const API_URL_NUTRITION = `${USERS_API_URL}/foods/weekly/1`;
const API_URL_RECOMMENDATIONS = `${RECOMMENDER_API_URL}/api/recommendations/weekly/1`;

export default function Recommendations() {
  const [data, setData] = useState([]);
  const [totalMeals, setTotalMeals] = useState(0);
  const [loading, setLoading] = useState(true);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const responseNutrition = await fetch(API_URL_NUTRITION);
        if (!responseNutrition.ok) {
          throw new Error('Error en la solicitud de nutrición');
        }
        const nutritionData = await responseNutrition.json();
        const { totalCarbohydrates, totalFat, totalProtein, totalMeals } = nutritionData;
        
        setData([
          { name: 'Carbohidratos', population: parseFloat(totalCarbohydrates.toFixed(2)), color: '#EC8438', legendFontColor: '#EC8438', legendFontSize: 12 },
          { name: 'Proteína', population: parseFloat(totalProtein.toFixed(2)), color: '#E93073', legendFontColor: '#E93073', legendFontSize: 12 },
          { name: 'Grasas', population: parseFloat(totalFat.toFixed(2)), color: '#16BFD6', legendFontColor: '#16BFD6', legendFontSize: 12 },
        ]);
        setTotalMeals(totalMeals);
        
        const responseRecommendations = await fetch(API_URL_RECOMMENDATIONS);
        if (!responseRecommendations.ok) {
          throw new Error('Error en la solicitud de recomendaciones');
        }
        const recommendationsData = await responseRecommendations.json();
        setRecommendations(recommendationsData.recommendations);
        
        setLoading(false);
      } catch (error) {
        console.error('Error fetching data:', error);
        Alert.alert('Error', 'Error fetching data: ' + error.message);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const screenWidth = Dimensions.get('window').width;

  return (
    <View style={{ flex: 1 }} className="bg-gradient-to-b from-white to-orange-50">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="p-6">
        <Container className="w-full items-center mb-4">
          <Title className="text-2xl font-bold text-gray-800 mb-2">Recomendaciones</Title>
        </Container>

        {loading ? (
          <ActivityIndicator size="large" color="#FFA500" />
        ) : (
          <>
            <Section className="bg-orange-50 rounded-lg shadow p-6 mb-6 w-full items-center">
              <PieChart
                data={data}
                width={screenWidth - 40}
                height={180}
                chartConfig={{
                  backgroundColor: '#FFFFFF',
                  backgroundGradientFrom: '#FFFFFF',
                  backgroundGradientTo: '#FFFFFF',
                  color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
                }}
                accessor="population"
                backgroundColor="transparent"
                absolute
              />
            </Section>

            <Text className="text-orange-500 text-center mb-4">
              Has registrado <Text className="font-bold">{totalMeals} comidas</Text> en los últimos 7 días, a continuación puedes encontrar recomendaciones adaptadas a tus objetivos:
            </Text>

            <Section className="w-full mb-6">
              {recommendations.map((recommendation, index) => (
                <RecommendationItem key={index} className="flex-row items-center mb-4">
                  <Icon name="check-circle" size={24} className={`mr-4 ${index % 2 === 0 ? 'text-pink-500' : 'text-orange-500'}`} />
                  <RecommendationText className="text-gray-800">
                    {recommendation}
                  </RecommendationText>
                </RecommendationItem>
              ))}
            </Section>
          </>
        )}
      </ScrollView>
      <BottomNavBar />
    </View>
  );
}
