import { StyleSheet, Text, View } from 'react-native'
import React, { PropsWithChildren } from 'react'
  import { Image } from 'react-native'

type Product = {
  id: string
  phone_name: string
  main_price: number
  discount: string
  final_price: number
  details: string
  image_url: string
}

type ProductProps = PropsWithChildren<{
  product: Product
}>

const ProductsItems: React.FC<ProductProps> = ({ product }) => {
  return (
    <View style={styles.container}>
      <Image source={{ uri: product.image_url }} style={styles.image} />
      <View>
        <Text style={styles.name}>{product.phone_name}</Text>
        <Text style={styles.originalPrice}>₹{product.main_price}</Text>
        <Text style={styles.discountPrice}>{product.discount} OFF</Text>
        <Text style={styles.offerPercentage}>₹{product.final_price}</Text>
      </View>
    </View>
  )
}

export default ProductsItems

const styles = StyleSheet.create({
    container: {
      margin: 8,
      flexDirection: 'row',
    },
    rowContainer: {
      flexDirection: 'row',
    },
    image: {
      width: 90,
      height: 150,
      resizeMode: 'contain',
  
      marginRight: 12,
    },
    name: {
      marginBottom: 4,
  
      fontSize: 15,
      fontWeight: '500',
    },
    ratingContainer: {
      marginBottom: 8,
    },
    priceContainer: {
      marginBottom: 12,
    },
    rating: {
      borderRadius: 4,
      paddingHorizontal: 8,
      justifyContent: 'center',
      backgroundColor: '#008c00',
  
      marginRight: 4,
    },
    ratingText: {
      color: '#fff',
      fontSize: 12,
      fontWeight: '600',
    },
    ratingCount: {
      color: '#878787',
    },
    originalPrice: {
      fontSize: 18,
      marginRight: 4,
      fontWeight: '600',
  
      color: 'rgba(0, 0, 0, 0.5)',
      textDecorationLine: 'line-through',
    },
    discountPrice: {
      fontSize: 18,
      marginRight: 4,
      fontWeight: '600',
  
      color: '#000000',
    },
    offerPercentage: {
      fontSize: 17,
      fontWeight: '600',
      color: '#4bb550',
    },
  });