import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface UserHeaderProps {
    nombre: string;
    ocupacion: string;
}

export default function UserHeader({ nombre, ocupacion }: UserHeaderProps) {
    return (
        <View style={styles.headerContainer}>
            <Text style={styles.nombre}>{nombre}</Text>
            <Text style={styles.ocupacion}>{ocupacion}</Text>
        </View>
    );
}   

const styles = StyleSheet.create({
    headerContainer: {},
        nombre: {
        fontSize: 24,
        },
        ocupacion: {
        fontSize: 18,
        color: 'gray',
        }
  })