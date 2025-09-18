import * as React from 'react';
import { Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Screen_01 from './Screen_01';
import Screen_02 from './Screen_02';
import Screen_03 from './Screen_03';
import Screen_04 from './Screen_04';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Screen_01">

        <Stack.Screen
          name="Screen_01"
          component={Screen_01}
          options={({ navigation }) => ({
            title: "Màn hình 1",
            headerRight: () => (
              <>
                <Button title="Go 2" onPress={() => navigation.navigate('Screen_02')} />
                <Button title="Go 3" onPress={() => navigation.navigate('Screen_03')} />
                <Button title="Go 4" onPress={() => navigation.navigate('Screen_04')} />
              </>
            ),
          })}
        />

        <Stack.Screen
          name="Screen_02"
          component={Screen_02}
          options={({ navigation }) => ({
            title: "Màn hình 2",
            headerRight: () => (
              <>
                <Button title="Go 1" onPress={() => navigation.navigate('Screen_01')} />
                <Button title="Go 3" onPress={() => navigation.navigate('Screen_03')} />
                <Button title="Go 4" onPress={() => navigation.navigate('Screen_04')} />
              </>
            ),
          })}
        />

        <Stack.Screen
          name="Screen_03"
          component={Screen_03}
          options={({ navigation }) => ({
            title: "Màn hình 3",
            headerRight: () => (
              <>
                <Button title="Go 1" onPress={() => navigation.navigate('Screen_01')} />
                <Button title="Go 2" onPress={() => navigation.navigate('Screen_02')} />
                <Button title="Go 4" onPress={() => navigation.navigate('Screen_04')} />
              </>
            ),
          })}
        />

        <Stack.Screen
          name="Screen_04"
          component={Screen_04}
          options={({ navigation }) => ({
            title: "Màn hình 4",
            headerRight: () => (
              <>
                <Button title="Go 1" onPress={() => navigation.navigate('Screen_01')} />
                <Button title="Go 2" onPress={() => navigation.navigate('Screen_02')} />
                <Button title="Go 3" onPress={() => navigation.navigate('Screen_03')} />
              </>
            ),
          })}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
