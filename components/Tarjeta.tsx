import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function Tarjeta(props:any) {
  return (
    <View>
      <Text>Id:{props.info.id}</Text>
      <Text>Nombre:{props.info.gameName}</Text>
      <Text>Puntaje: {props.info.scoreGame}</Text>

      
    </View>
  )
}

const styles = StyleSheet.create({})