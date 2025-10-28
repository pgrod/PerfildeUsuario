import React from "react";
import { View, Text, StyleSheet } from "react-native";
import UserHeader from "./UserHeader";
import UserDetails from "./UserDetails";

interface User{
    nombre: string;
    edad: number;
    ciudad: string;
    ocupacion: string;
}

interface UserProfileProps {
    user: User;
}

export default function UserProfile({ user }: UserProfileProps) {
    return (
        <View style={styles.container}>
            <UserHeader nombre={user.nombre} ocupacion={user.ocupacion}/>
            <UserDetails edad={user.edad} ciudad={user.ciudad} />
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