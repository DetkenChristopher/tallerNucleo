import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, db } from '../firebase/Config';
import { ref, set } from 'firebase/database';

export default function RegisterScreen({navigation}:any) {

  const [email, setemail] = useState("")
  const [contrasena, setcontrasena] = useState("")
  const [nombre, setnombre] = useState("")
  const [edad, setedad] = useState(0)

  function registro(){
    createUserWithEmailAndPassword(auth, email, contrasena)
    .then((userCredential) => {
      const user = userCredential.user;
      guardar(user.uid)
      navigation.navigate("Login")
    })
    .catch((error) => {
      alert(error.message)
    });
  }

  function guardar(uid:String){
    set(ref(db, 'datosUsuario/' + uid), {
      nombre: nombre,
      email: email,
      edad : edad
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Registro</Text>

      <TextInput 
        placeholder='Ingresar Nombre'
        onChangeText={(texto)=> setnombre(texto)}
        style={styles.input}
      />

      <TextInput 
        placeholder='Ingresar Edad'
        onChangeText={(texto)=> setedad(+texto)}
        style={styles.input}
        keyboardType='numeric'
      />

      <TextInput 
        placeholder='Ingresar Email'
        onChangeText={(texto)=> setemail(texto)}
        style={styles.input}
        keyboardType='email-address'
      />

      <TextInput 
        placeholder='Ingresar Contraseña'
        onChangeText={(texto)=> setcontrasena(texto)}
        style={styles.input}
        secureTextEntry
      />

      <View style={styles.btnContainer}>
        <Button title='Registrarse' color={'#facc15'} onPress={()=>registro()}/>
      </View>

      <Text style={styles.link} onPress={()=> navigation.navigate("Login")}>
        ¿Ya tienes cuenta? Inicia sesión
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'#f0fdf4', 
    padding:20
  },
  titulo:{
    fontSize:32,
    fontWeight:'bold',
    marginBottom:30,
    color:'#166534' 
  },
  input:{
    width:'90%',
    height:55,
    marginVertical:10,
    borderRadius:12,
    backgroundColor:"#bbf7d0", 
    paddingHorizontal:15,
    fontSize:18,
    borderWidth:1,
    borderColor:'#22c55e'
  },
  btnContainer:{
    marginTop:20,
    width:'90%',
    borderRadius:12,
    overflow:'hidden'
  },
  link:{
    marginTop:20,
    fontSize:16,
    color:'#2563eb',
    textDecorationLine:'underline'
  }
})
