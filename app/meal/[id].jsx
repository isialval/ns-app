import React, { useEffect, useState } from 'react';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { View, Text, Image, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { styled } from 'nativewind';
import BottomNavBar from '../components/navBar'; 
import { USERS_API_URL } from "../config/api";


const Container = styled(View);
const Title = styled(Text);
const Section = styled(View);
const SectionTitle = styled(Text);
const IngredientText = styled(Text);
const ObservationsText = styled(Text);
const Button = styled(TouchableOpacity);
const ButtonText = styled(Text);

export default function MealDetail() {
  const { id } = useLocalSearchParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${USERS_API_URL}/foods/summary/${id}`)
      .then(response => response.json())
      .then(data => {
        setMeal(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching meal data:', error);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <Container className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#FFA500" />
      </Container>
    );
  }

  if (!meal) {
    return (
      <Container className="flex-1 justify-center items-center bg-white">
        <Text>Error loading meal data</Text>
      </Container>
    );
  }

  return (
    <Container className="flex-1 bg-gradient-to-b from-white to-orange-50 p-6">
      <Container className="items-center">
        <Title className="text-2xl font-bold text-gray-800 mb-2">{meal.name}</Title>
      </Container>

      <Section className="flex-row bg-orange-50 rounded-lg shadow p-4 mb-4 items-center">
        <Image
          source={meal.picture ? { uri: meal.picture } : require('../../assets/comida.jpg')} 
          style={styles.image}
        />
        <View style={styles.nutritionInfo}>
          <Text style={styles.kcal}>KCal</Text>
          <Text style={styles.largeText}>{meal.totalCalories}</Text>
          <Text style={styles.nutritionText}>Carbohidratos</Text>
          <Text style={styles.smallText}>{meal.totalCarbohydrates} g</Text>
          <Text style={styles.nutritionText}>Proteínas</Text>
          <Text style={styles.smallText}>{meal.totalProtein} g</Text>
          <Text style={styles.nutritionText}>Grasas</Text>
          <Text style={styles.smallText}>{meal.totalFat} g</Text>
        </View>
      </Section>

      <Section className="bg-orange-50 rounded-lg shadow p-4 mb-4">
        <SectionTitle className="text-lg font-bold text-orange-500 mb-2">Ingredientes</SectionTitle>
        {meal.ingredients.map((ingredient, index) => (
          <IngredientText key={index} className="text-orange-700">
            {ingredient.name} .......................................... {ingredient.calories} KCal
          </IngredientText>
        ))}
      </Section>

      <Section className="bg-orange-50 rounded-lg shadow p-4 mb-4">
        <SectionTitle className="text-lg font-bold text-orange-500 mb-2">Observaciones</SectionTitle>
        <ObservationsText className="text-orange-700">
          {meal.description}
        </ObservationsText>
      </Section>
      <BottomNavBar />
    </Container>
  );
}

const styles = StyleSheet.create({
  image: {
    width: 150,
    height: 150,
    borderRadius: 10,
  },
  nutritionInfo: {
    flex: 1,
    marginLeft: 20,
  },
  kcal: {
    fontSize: 14,
    color: 'gray',
  },
  largeText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: 'black',
  },
  nutritionText: {
    fontSize: 14,
    color: 'gray',
  },
  smallText: {
    fontSize: 16,
    color: 'black',
  },
});
