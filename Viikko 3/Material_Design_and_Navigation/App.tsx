import 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button,Provider } from 'react-native-paper'
import CustomNavigationBar from './components/CustomNavigationBar';
import { createNativeStackNavigator, NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamsList } from './types/navigation';


const Stack = createNativeStackNavigator<RootStackParamsList>()
type Props = NativeStackScreenProps<RootStackParamsList, 'Home'>

function HomeScreen({ navigation }:Props) { 
    return (
        <View style={styles.container}>
            <Text>Home screen</Text>
            <Button mode="contained" onPress={() => navigation.navigate('Details')}>
              Go to details
            </Button>
        </View>
    )
}

function DetailsScreen() { 
    return (
        <View style={styles.container}>
            <Text>Details screen</Text>
        </View>
    )
}

export default function App() {
  return (
    <Provider>
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        screenOptions={{
          header: (props) => <CustomNavigationBar {...props} />,
        }}
        >
        <Stack.Screen name='Home' component={HomeScreen} />
        <Stack.Screen name='Details' component={DetailsScreen} />
      </Stack.Navigator>
    </NavigationContainer>
    </Provider>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
    }
})