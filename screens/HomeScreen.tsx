import React, { useLayoutEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';

type Props = NativeStackScreenProps<any>

export default function HomeScreen ({navigation}:Props) {
  useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: { backgroundColor: 'red' },
      headerTitleStyle: { color: '#fff' },
      headerRight: () => (
        <Ionicons
          name="arrow-forward"
          size={24}
          color="#fff"
          style={{ marginRight: 0, padding: 0 }}
          onPress={() => navigation.navigate('SecondScreen')}
          />
      ),
    });
  }, []);


  return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to the Home Screen!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 24,
  },
});