import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LandingScreen from '../screens/LandingScreen';
import EmailDetails from '../screens/EmailDetails';

export type RootStackParamList = {
  Landing: undefined;
  EmailDetails: undefined;
};

const Stack = createNativeStackNavigator<any>();

export function MainNavigation() {
    console.log('MainNavigation rendered');
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Landing">
                <Stack.Screen
                    name="Landing"
                    component={LandingScreen}
                    options={{ title: 'TLand Email',
                        headerShown: false

                     }} />
                <Stack.Screen
                    name="EmailDetails"
                    component={EmailDetails}
                    options={{ title: 'Email Details',
                        headerShown: true,
                        headerTitle:""
                     }} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}
