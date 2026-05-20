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
    router,
} from 'expo-router';

import { useAuth } from '../../context/AuthContext';

export default function RegisterScreen() {
    const { register } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleRegister = async () => {
        if (!email || !password || !confirmPassword) {
            Alert.alert('Помилка', 'Заповніть усі поля');
            return;
        }

        if (password !== confirmPassword) {
            Alert.alert('Помилка', 'Паролі не співпадають');
            return;
        }

        try {
            await register(email, password);
            router.replace('/profile');
        } catch (error) {
            Alert.alert(
                'Помилка',
                error.message
            );
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Реєстрація</Text>

            <Text style={styles.label}>Email</Text>

            <TextInput
                style={styles.input}
                placeholder="Введіть email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />

            <Text style={styles.label}>Пароль</Text>

            <TextInput
                style={styles.input}
                placeholder="Введіть пароль"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />

            <Text style={styles.label}>Підтвердження паролю</Text>

            <TextInput
                style={styles.input}
                placeholder="Повторіть пароль"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
            />

            <TouchableOpacity
                style={styles.button}
                onPress={handleRegister}
            >
                <Text style={styles.buttonText}>Зареєструватися</Text>
            </TouchableOpacity>

            <Link href="/login" style={styles.link}>
                Уже є акаунт? Увійти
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
        fontSize: 34,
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