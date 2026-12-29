import React, { useState } from 'react';
import { Image } from 'react-native';
import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
} from 'react-native';

const MENU = [
  { id: '1', name: 'Chicken Sandwich', price: 9 },
  { id: '2', name: 'Steak Sandwich', price: 11 },
  { id: '3', name: 'Salad Bowl', price: 8 },
  { id: '4', name: 'Soup Cup', price: 5 },
  { id: '5', name: 'egg salad', price: 6 },
];

export default function App() {
  const [cart, setCart] = useState<any[]>([]);

  const addToCart = (item: any) => {
    setCart([...cart, item]);
  };

  return (
    <SafeAreaView style={styles.container}>
      
      <View style={styles.header}>
  <Image
    source={require('./assets/brocklees.png')}
    style={styles.logo}
    resizeMode="contain"
  />
  <Text style={styles.title}>BrockLees</Text>
</View>

      <FlatList
        data={MENU}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text>${item.price}</Text>
            </View>

            <Pressable
              style={styles.button}
              onPress={() => addToCart(item)}
            >
              <Text style={styles.buttonText}>Add</Text>
            </Pressable>
          </View>
        )}
      />

      <View style={styles.cart}>
        <Text>Cart Items: {cart.length}</Text>
      </View>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
  },
  name: {
    fontSize: 18,
  },
  button: {
    backgroundColor: 'black',
    padding: 10,
    borderRadius: 6,
  },
  buttonText: {
    color: 'white',
  },
  cart: {
    marginTop: 20,
    padding: 15,
    borderTopWidth: 1,
  },
  header: {
  alignItems: 'center',
  marginBottom: 20,
  },

  logo: {
    width: 180,
    height: 180,
  },
});