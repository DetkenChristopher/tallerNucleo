import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import LoginScreen from "../auth/LoginScreen";
import RegisterScreen from "../auth/RegisterScreen";
import DatosJuegosScreen from "../screens/DatosJuegosScreen";
import { NavigationContainer } from "@react-navigation/native";
import InfromacionScreen from "../screens/InfromacionScreen";
import APIVideojuegosScreen from "../screens/APIVideojuegosScreen";

const Tab=createBottomTabNavigator();
const Stack=createStackNavigator();

function MyStack(){
    return(
        <Stack.Navigator initialRouteName="Login">
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen  name="Register" component={RegisterScreen}/>
            <Stack.Screen  name="Bottomtab" component={MyTab} />
            


        </Stack.Navigator>





    )


}

function MyTab(){
    return( 
    <Tab.Navigator>
        <Tab.Screen name="Juegos" component={DatosJuegosScreen} />
        <Tab.Screen name="Informacion" component={InfromacionScreen}/>
        <Tab.Screen name="API Videojuegos" component={APIVideojuegosScreen} />
    </Tab.Navigator>

 )
}


export default function NavegadorPrincipal(){
    return(
        <NavigationContainer>

        <MyStack/>


        </NavigationContainer>



    )



}