import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import UserProfile from './Componentes/UserProfile';

interface User{
  nombre: string;
  edad: number;
  ciudad: string;
  ocupacion: string;
}

export default function App() {
  const usuario: User []= [
    {
    nombre: 'Paola Rodriguez',
    edad: 28,
    ciudad: 'Tegucigalpa',
    ocupacion: 'Desarrollador de Aplicaciones web',
  },

  {
    nombre: 'Javier Cerrato',
    edad: 26,
    ciudad: 'La Ceiba',
    ocupacion: 'Abogado',
  },

  {
    nombre: 'Beatriz Rodriguez',
    edad: 30,
    ciudad: 'Tegucigalpa',
    ocupacion: 'Psicologa',
  }
];
  return (
    <View style={styles.container}>
      <Text>Perfil de Usuario</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
