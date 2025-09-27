import { Button, FlatList, StyleSheet, Text, View } from 'react-native';
import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth, db } from '../firebase/Config';
import { onValue, ref } from 'firebase/database';
import Tarjeta from '../components/Tarjeta';

type Game = {
  id: string;
  gameName: string;
  scoreGame: number;
  dateAdd?: string;
};

type Usuario = {
  nombre: string;
  edad: number;
  email: string;
};

export default function InfromacionScreen({ navigation }: any) {
  const [usuario, setUsuario] = useState<Usuario>({ nombre: '', edad: 0, email: '' });
  const [datos, setDatos] = useState<Game[]>([]);

  // Calcular máximos, total y promedio
  const { maxScore, totalScore, avgScore } = useMemo(() => {
    if (datos.length === 0) return { maxScore: 0, totalScore: 0, avgScore: 0 };
    const scores = datos.map(item => item.scoreGame);
    const total = scores.reduce((acc, s) => acc + s, 0);
    const max = Math.max(...scores);
    const avg = total / scores.length;
    return { maxScore: max, totalScore: total, avgScore: Number(avg.toFixed(2)) };
  }, [datos]);

  // Cargar usuario autenticado
  function cargarUsuario() {
    onAuthStateChanged(auth, user => {
      if (user) {
        const uid = user.uid;
        leerUsuario(uid);
        leerPuntuacion(uid);
      } else {
        console.log('Usuario no encontrado');
      }
    });
  }

  // Leer usuario desde Firebase
  function leerUsuario(id: string) {
    const userRef = ref(db, 'datosUsuario/' + id);
    onValue(userRef, snapshot => {
      const data = snapshot.val();
      if (data) setUsuario(data);
    });
  }

  
  function leerPuntuacion(id: string) {
    const gameRef = ref(db, 'games/' + id);
    onValue(gameRef, snapshot => {
      const data = snapshot.val();
      if (data) {
        const dataArray: Game[] = Object.keys(data).map(key => ({
          id: key,
          gameName: data[key].gameName,
          scoreGame: Number(data[key].scoreGame) || 0,
          dateAdd: data[key].dateAdd
        }));
        setDatos(dataArray);
      }
    });
  }

  // Cargar los juegos 
  function cargarJuego() {
    const starCountRef = ref(db, 'games/');
    onValue(starCountRef, snapshot => {
      const data = snapshot.val();
      if (data) {
        const dataArray: Game[] = Object.keys(data).map(key => ({
          id: key,
          gameName: data[key].gameName,
          scoreGame: Number(data[key].scoreGame) || 0,
          dateAdd: data[key].dateAdd
        }));
        setDatos(dataArray);
      }
    });
  }

  // Cerrar sesión
  function logOut() {
    signOut(auth)
      .then(() => {
        navigation.replace('Login');
      })
      .catch(error => console.log(error));
  }

  useEffect(() => {
    cargarUsuario();
    cargarJuego();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Información del Usuario</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Nombre:</Text>
        <Text style={styles.value}>{usuario.nombre}</Text>

        <Text style={styles.label}>Edad:</Text>
        <Text style={styles.value}>{usuario.edad}</Text>

        <Text style={styles.label}>Email:</Text>
        <Text style={styles.value}>{usuario.email}</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Puntuación más alta:</Text>
        <Text style={styles.value}>{maxScore}</Text>

        <Text style={styles.label}>Puntaje total:</Text>
        <Text style={styles.value}>{totalScore}</Text>

        <Text style={styles.label}>Puntaje promedio:</Text>
        <Text style={styles.value}>{avgScore}</Text>
      </View>

      <Text style={styles.subtitulo}>Puntajes</Text>
      <FlatList
        data={datos}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <Tarjeta info={item} />}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

      <View style={styles.btnContainer}>
        <Button title="Cerrar sesión" color="#e63946" onPress={logOut} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1faee',
    padding: 15
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1d3557',
    textAlign: 'center'
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: '600',
    marginVertical: 10,
    color: '#457b9d'
  },
  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3
  },
  label: {
    fontSize: 13,
    color: '#6c757d',
    fontWeight: 'bold'
  },
  value: {
    fontSize: 15,
    marginBottom: 6,
    color: '#1d3557'
  },
  btnContainer: {
    marginTop: 15,
    borderRadius: 10,
    overflow: 'hidden'
  }
});
