import { useLayoutEffect } from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack'

import * as React from 'react';
import { View, Text, StyleSheet } from 'react-native';

type Props = NativeStackNavigationProp<any>

const SecondScreen = ({ navigation }: Props) => {
  useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: { backgroundColor: 'red' },
      headerTintColor: '#fff',
      });
  }, []
);

return (
    <View style={styles.container}>
      <Text style={styles.text}>Welcome to the Second Screen!</Text>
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

export default SecondScreen;