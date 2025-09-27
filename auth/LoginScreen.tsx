import { Alert, Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import RegisterScreen from './RegisterScreen'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase/Config'

export default function LoginScreen({navigation}:any) {
    const [email, setemail] = useState("")
    const [contrasena, setcontrasena] = useState("")

  function login(){
      signInWithEmailAndPassword(auth, email, contrasena)
      .then((userCredential) => {
        const user = userCredential.user;
        navigation.navigate("Bottomtab")
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        alert(errorCode)
        alert(errorMessage)
        Alert.alert(errorMessage)
        Alert.alert(errorCode)
      });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      
      <TextInput 
        placeholder='Ingresar Email'
        onChangeText={(texto)=> setemail(texto)}
        style={styles.input}
        placeholderTextColor="#555"
      />
      
      <TextInput 
        placeholder='Ingresar contraseña'
        onChangeText={(texto)=> setcontrasena(texto)}
        style={styles.input}
        secureTextEntry={true}
        placeholderTextColor="#555"
      />

      <View style={styles.btnContainer}>
        <Button title='Iniciar Sesión' onPress={()=>login()} color="#1d3557"/>
      </View>

      <Text style={styles.registerText} onPress={()=> navigation.navigate("Register")}>
        ¿Desea registrarse?
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#f1faee",
    justifyContent:"center",
    alignItems:"center",
    padding:20
  },
  title:{
    fontSize:28,
    fontWeight:"bold",
    color:"#1d3557",
    marginBottom:30
  },
  input:{
    width:'85%',
    height:50,
    marginVertical:10,
    borderRadius:12,
    paddingHorizontal:15,
    backgroundColor:"#fff",
    fontSize:16,
    borderWidth:1,
    borderColor:"#ccc",
    color:"#000"
  },
  btnContainer:{
    width:"85%",
    marginTop:20,
    borderRadius:12,
    overflow:"hidden"
  },
  registerText:{
    marginTop:25,
    color:"#457b9d",
    fontSize:16,
    fontWeight:"600"
  }
})
