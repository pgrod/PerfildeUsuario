import React from "react";
import { View, Text, StyleSheet } from "react-native";

interface UserDetailsProps {
    edad: number;
    ciudad: string;
}

export default function UserDetails({ edad, ciudad }: UserDetailsProps) {
    return (
        <View style={styles.detailsContainer}>
            <Text style={styles.text}>Edad: {edad}</Text>
            <Text style={styles.text}>Ciudad: {ciudad}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    detailsContainer: {},
        text: {
        alignItems: 'center',
        flex: 1,
        backgroundColor: '#fff',
    }});