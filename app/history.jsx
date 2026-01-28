import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { styled } from 'nativewind';
import Icon from 'react-native-vector-icons/MaterialIcons';
import BottomNavBar from './components/navBar';
import { router } from 'expo-router'; 
import { USERS_API_URL } from "./config/api";


const Container = styled(View);
const Title = styled(Text);
const DayButton = styled(TouchableOpacity);
const MealButton = styled(TouchableOpacity);
const ButtonText = styled(Text);

const USER_ID = 1;
import { USERS_API_URL } from "./config/api";
const API_URL = `${USERS_API_URL}/foods/summary`;


export default function History() {
  const [selectedDay, setSelectedDay] = useState('');
  const [days, setDays] = useState([]);
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [totalCalories, setTotalCalories] = useState(0);

  useEffect(() => {
    const getLast7Days = () => {
      const daysOfWeek = ['DOM', 'LUN', 'MAR', 'MIE', 'JUE', 'VIE', 'SAB'];
      let result = [];
      for (let i = 6; i >= 0; i--) {
        let date = new Date();
        date.setHours(date.getHours() - 4);
        console.log(date);
        date.setDate(date.getDate() - i);
        result.push({
          day: daysOfWeek[date.getDay()],
          date: date.getDate().toString(),
          fullDate: date.toISOString().split('T')[0]
        });
      }
      return result;
    };

    const last7Days = getLast7Days();
    setDays(last7Days);
    setSelectedDay(last7Days[6].day);
    fetchMeals(last7Days[6].fullDate);
  }, []);

  const fetchMeals = (dateStr) => {
    setLoading(true);
    fetch(`${API_URL}?userId=${USER_ID}&dateStr=${dateStr}`)
      .then(response => {
        if (response.status === 204) {
          return [];
        }
        return response.json();
      })
      .then(data => {
        if (data.length > 0) {
          setMeals(data);
          setMessage('');
          calculateTotalCalories(data);
        } else {
          setMeals([]);
          setMessage('No se registraron comidas ese día.');
          setTotalCalories(0);
        }
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching meals:', error);
        setMeals([]);
        setMessage('Error al cargar las comidas.');
        setTotalCalories(0);
        setLoading(false);
      });
  };

  const calculateTotalCalories = (meals) => {
    const total = meals.reduce((sum, meal) => sum + meal.totalCalories, 0);
    setTotalCalories(total);
  };

  const handleDaySelection = (day, fullDate) => {
    setSelectedDay(day);
    fetchMeals(fullDate);
  };

  return (
    <View style={{ flex: 1 }} className="bg-gradient-to-b from-white to-orange-50">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="p-6">
        <Container className="w-full items-center mb-4">
          <Title className="text-2xl font-bold text-gray-800 mb-6">Mis Comidas</Title>
        </Container>

        <View className="flex-row justify-around mb-6">
          {days.map((day) => (
            <DayButton
              key={day.date}
              className={`px-4 py-2 rounded-full ${selectedDay === day.day ? 'bg-orange-200' : 'bg-white'}`}
              onPress={() => handleDaySelection(day.day, day.fullDate)}
            >
              <Text className={`text-${selectedDay === day.day ? 'orange-500' : 'gray-800'} font-bold`}>{day.date}</Text>
              <Text className={`text-${selectedDay === day.day ? 'orange-500' : 'gray-800'}`}>{day.day}</Text>
            </DayButton>
          ))}
        </View>

        <Container className="w-full mb-6">
          <Title className="text-lg font-bold text-gray-800 mb-4">Tus comidas</Title>
          {loading ? (
        <ActivityIndicator size="large" color="#FFA500" />
      ) : meals.length > 0 ? (
        meals.map((meal, index) => (
          <TouchableOpacity
            key={index}
            className={`w-full flex-row items-center justify-between rounded-lg p-4 py-6 mb-2 ${index % 2 === 0 ? 'bg-pink-500' : 'bg-orange-500'}`}
            onPress={() => router.push(`/meal/${meal.id}`)}
          >
            <Text className="text-white text-sm">{meal.time}</Text>
            <View className='flex flex-col justify-center items-center'>
              <Text className="text-white text-lg font-bold">{meal.name}</Text>
              <Text className="text-white text-lg font-bold">{meal.totalCalories} KCal</Text>
            </View>
            <Icon name="chevron-right" size={24} className="text-white" />
          </TouchableOpacity>
        ))
      ) : (
        <Text className="text-gray-800">{message}</Text>
      )}
        </Container>

        <Container className="w-full items-center mb-2">
          <View className="border border-orange-500 rounded-full px-8 py-2 flex flex-col items-center align-middle">
            <Text className="text-2xl font-bold text-orange-500">{totalCalories} KCal</Text>
            <Text className="text-orange-500">Totales</Text>
          </View>
        </Container>
      </ScrollView>
      <BottomNavBar />
    </View>
  );
}
