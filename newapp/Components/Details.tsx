import { StyleSheet, Text, View, Image, ScrollView } from 'react-native'
import React from 'react'
import { NativeStackScreenProps } from '@react-navigation/native-stack'
import { RootStackParamList } from './Navigator'

type DetailsProps = NativeStackScreenProps<RootStackParamList, 'Details'>

const Details = ({ route }: DetailsProps) => {
  const { product } = route.params

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: product.image_url }} style={styles.image} />
      <View style={styles.detailsContainer}>
        <Text style={styles.name}>{product.phone_name}</Text>
        <Text style={styles.originalPrice}>₹{product.main_price}</Text>
        <Text style={styles.discountPrice}>{product.discount} OFF</Text>
        <Text style={styles.finalPrice}>₹{product.final_price}</Text>
        <Text style={styles.details}>{product.details}</Text>
      </View>
    </ScrollView>
  )
}

export default Details

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'contain',
  },
  detailsContainer: {
    padding: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#000000',
  },
  originalPrice: {
    fontSize: 18,
    color: 'rgba(0, 0, 0, 0.5)',
    textDecorationLine: 'line-through',
    marginBottom: 4,
  },
  discountPrice: {
    fontSize: 16,
    color: '#4bb550',
    fontWeight: '600',
    marginBottom: 4,
  },
  finalPrice: {
    fontSize: 20,
    color: '#000000',
    fontWeight: 'bold',
    marginBottom: 16,
  },
  details: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333333',
  },
})