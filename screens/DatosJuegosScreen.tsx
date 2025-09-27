import { Button, StyleSheet, Text, TextInput, View, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { push, ref } from 'firebase/database'
import { db } from '../firebase/Config'
import DateTimePicker from '@react-native-community/datetimepicker';

export default function DatosJuegosScreen() {
  const [game, setgame] = useState("")
  const [score, setscore] = useState("")
  const [date, setdate] = useState(new Date())
  const [showPicker, setShowPicker] = useState(false)

  function GuardarDatos(){
    const gameref = ref(db, 'games/');
    push(gameref, {
      gameName: game,
      scoreGame: Number(score),
      dateAdd: date.toISOString().split("T")[0], 
    });
    setgame("")
    setscore("")
    alert("Juego guardado con éxito")
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Registrar Juego</Text>

      <TextInput 
        style={styles.input}
        placeholder='Nombre del juego'
        value={game}
        onChangeText={setgame}
      />

      <TextInput 
        style={styles.input}
        placeholder='Puntuación del usuario'
        value={score}
        onChangeText={setscore}
        keyboardType="numeric"
      />

      <TouchableOpacity 
        style={styles.dateBtn} 
        onPress={() => setShowPicker(true)}
      >
        <Text style={styles.dateText}>{date.toISOString().split("T")[0]}</Text>
      </TouchableOpacity>

      {showPicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display="calendar"
          onChange={(event, selectedDate) => {
            setShowPicker(false)
            if (selectedDate) {
              setdate(selectedDate)
            }
          }}
        />
      )}

      <View style={styles.btnContainer}>
        <Button title='Guardar' color={"#1d3557"} onPress={GuardarDatos} />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"#f1faee",
    padding:20
  },
  title:{
    fontSize:20,
    fontWeight:"bold",
    color:"#1d3557",
    marginBottom:20,
    textAlign:"center"
  },
  input:{
    borderWidth:1,
    borderColor:"#ccc",
    borderRadius:10,
    padding:10,
    marginBottom:15,
    backgroundColor:"#fff"
  },
  dateBtn:{
    padding:12,
    backgroundColor:"#457b9d",
    borderRadius:10,
    marginBottom:15
  },
  dateText:{
    color:"#fff",
    fontWeight:"bold",
    textAlign:"center"
  },
  btnContainer:{
    marginTop:10,
    borderRadius:10,
    overflow:"hidden"
  }
})
