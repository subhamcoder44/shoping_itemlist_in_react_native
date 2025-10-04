import { StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './Home';
import Details from './Details';
// import { product } from '.';

type Product = {
  id: string;
  phone_name: string;
  main_price: number;
  discount: string;
  final_price: number;
  details: string;
  image_url: string;
};

export type RootStackParamList = {
  Home: undefined;
  Details: { product: Product };
};
const Stack = createNativeStackNavigator<RootStackParamList>();
const Navigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={Home} 
        options={{
          title:"New Phones",
          
        }}
        />
        <Stack.Screen name="Details" component={Details} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigator;

const styles = StyleSheet.create({});
