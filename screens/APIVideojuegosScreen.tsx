import { FlatList, Image, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'

export default function APIVideojuegosScreen() {
  const [data, setdata] = useState<any[]>([])

  useEffect(() => {
    async function cargar() {
      try {
        const resp = await fetch('https://jritsqmet.github.io/web-api/videojuegos.json');
        const json = await resp.json();
        setdata(json.videojuegos) 
      } catch (error) {
        console.log("Error cargando API:", error)
      }
    }
    cargar()
  }, [])

  return (
    <View>
      <Text>APIVideojuegosScreen</Text>
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) =>
          <View style={{ margin: 10, padding: 10, borderWidth: 1, borderRadius: 10 }}>
            <Text> Nombre: {item.titulo}</Text>
            <Text> Precio: ${item.precio}</Text>
            <Text> Plataformas: {item.plataforma.join(", ")}</Text>
            <Image
              source={{ uri: item.imagen }}
              style={{ width: 120, height: 150, marginTop: 5 }}
              resizeMode="contain"
            />
          </View>
        }
      />
    </View>
  )
}

const styles = StyleSheet.create({})
