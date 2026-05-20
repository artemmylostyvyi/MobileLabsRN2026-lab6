import React, { useState } from 'react';

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';

import {
    Link,
} from 'expo-router';

import { useAuth } from '../../context/AuthContext';

export default function ResetPasswordScreen() {
    const { resetPassword } = useAuth();

    const [email, setEmail] = useState('');

    const handleReset = async () => {
        if (!email) {
            Alert.alert('Помилка', 'Введіть email');
            return;
        }

        try {
            await resetPassword(email);

            Alert.alert(
                'Успішно',
                'Лист для відновлення паролю надіслано'
            );
        } catch (error) {
            Alert.alert(
                'Помилка',
                'Не вдалося надіслати лист'
            );
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Відновлення паролю</Text>

            <Text style={styles.label}>Email</Text>

            <TextInput
                style={styles.input}
                placeholder="Введіть email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />

            <TouchableOpacity
                style={styles.button}
                onPress={handleReset}
            >
                <Text style={styles.buttonText}>
                    Надіслати лист
                </Text>
            </TouchableOpacity>

            <Link href="/login" style={styles.link}>
                Повернутися до входу
            </Link>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 25,
        backgroundColor: '#f5f5f5',
    },

    title: {
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 30,
    },

    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 6,
        color: '#333',
    },

    input: {
        backgroundColor: '#fff',
        padding: 14,
        borderRadius: 12,
        marginBottom: 18,
        borderWidth: 1,
        borderColor: '#ddd',
    },

    button: {
        backgroundColor: '#007bff',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 10,
    },

    buttonText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: 'bold',
    },

    link: {
        marginTop: 20,
        textAlign: 'center',
        color: '#007bff',
        fontSize: 16,
    },
});