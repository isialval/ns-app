import React, { useEffect, useState } from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { styled } from 'nativewind';
import { useSearchParams } from 'expo-router';
import * as FileSystem from 'expo-file-system';
import BottomNavBar from './components/navBar';
import { TouchableOpacity } from 'react-native-gesture-handler';

const Container = styled(View);
const Title = styled(Text);
const Section = styled(View);
const SectionTitle = styled(Text);
const IngredientText = styled(Text);
const ObservationsText = styled(Text);
const Button = styled(TouchableOpacity);
const ButtonText = styled(Text);

export default function ResultsScreen() {
  const { photoUri, foodData } = useSearchParams();
  const [food, setFood] = useState(null);
  const [ingredientList, setIngredientList] = useState([]);
  const [totals, setTotals] = useState({
    kcal: 0,
    carbohydrates: 0,
    protein: 0,
    fat: 0
  });

  useEffect(() => {
    if (foodData) {
      const parsedFoodData = JSON.parse(foodData);
      setFood(parsedFoodData.food);
      setIngredientList(parsedFoodData.ingredients);

      if (parsedFoodData.ingredients.length > 0) {
        const totalKcal = parsedFoodData.ingredients.reduce((sum, ingredient) => sum + ingredient.kcal, 0);
        const totalCarbohydrates = parsedFoodData.ingredients.reduce((sum, ingredient) => sum + ingredient.carbohydrates, 0);
        const totalProtein = parsedFoodData.ingredients.reduce((sum, ingredient) => sum + ingredient.protein, 0);
        const totalFat = parsedFoodData.ingredients.reduce((sum, ingredient) => sum + ingredient.fat, 0);

        setTotals({
          kcal: totalKcal,
          carbohydrates: totalCarbohydrates,
          protein: totalProtein,
          fat: totalFat
        });
      }
    }
  }, [foodData]);

  useEffect(() => {
    const deletePhoto = async () => {
      if (photoUri) {
        try {
          await FileSystem.deleteAsync(photoUri);
          console.log(`Photo deleted from: ${photoUri}`);
        } catch (error) {
          console.error('Error deleting photo:', error);
        }
      }
    };

    const timer = setTimeout(deletePhoto, 3000);

    return () => clearTimeout(timer);
  }, [photoUri]);

  return (
    <Container className="flex-1 bg-gradient-to-b from-white to-orange-50">
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Container className="items-center p-6">
          <Title className="text-2xl font-bold text-gray-800 mb-2">Resultados</Title>
        </Container>

        <Section className="flex-row bg-white rounded-lg shadow p-4 mb-4 items-center">
          {photoUri ? (
            <Image source={{ uri: photoUri }} style={styles.image} />
          ) : (
            <Text>Photo has been deleted</Text>
          )}
          <View style={styles.nutritionInfo}>
            <Text style={styles.kcal}>KCal</Text>
            <Text style={styles.largeText}>{totals.kcal.toFixed(1)}</Text>
            <Text style={styles.nutritionText}>Carbohidratos</Text>
            <Text style={styles.smallText}>{totals.carbohydrates.toFixed(1)} g</Text>
            <Text style={styles.nutritionText}>Proteínas</Text>
            <Text style={styles.smallText}>{totals.protein.toFixed(1)} g</Text>
            <Text style={styles.nutritionText}>Grasas</Text>
            <Text style={styles.smallText}>{totals.fat.toFixed(1)} g</Text>
          </View>
        </Section>

        {ingredientList.length > 0 ? (
          <>
            <Section className="bg-orange-50 rounded-lg shadow p-4 mb-4">
              <SectionTitle className="text-lg font-bold text-orange-500 mb-2">Ingredientes</SectionTitle>
              {ingredientList.map((ingredient, index) => (
                <IngredientText key={index} className="text-orange-700">
                  {ingredient.name} .......................................... {ingredient.kcal.toFixed(1)} KCal
                </IngredientText>
              ))}
            </Section>

            <Section className="bg-orange-50 rounded-lg shadow p-4 mb-4">
              <SectionTitle className="text-lg font-bold text-orange-500 mb-2">Observaciones</SectionTitle>
              <ObservationsText className="text-orange-700">
                La comida que se ha detectado es: {food}
              </ObservationsText>
            </Section>
          </>
        ) : (
          <Section className="bg-orange-50 rounded-lg shadow p-4 mb-4">
            <Text className="text-orange-700">No se han detectado alimentos.</Text>
          </Section>
        )}

        <Button className="bg-orange-500 p-3 rounded-full mt-4 mb-6">
          <ButtonText className="text-white text-center text-lg font-bold">Guardar datos</ButtonText>
        </Button>
      </ScrollView>
      <BottomNavBar />
    </Container>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    paddingBottom: 20,
  },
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
