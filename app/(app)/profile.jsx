import React, {
    useEffect,
    useState,
} from 'react';

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ScrollView,
} from 'react-native';

import { router } from 'expo-router';

import { useAuth } from '../../context/AuthContext';

export default function ProfileScreen() {
    const {
        user,
        logout,
        getUserProfile,
        updateUserProfile,
        removeAccount,
    } = useAuth();

    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [city, setCity] = useState('');
    const [deletePassword, setDeletePassword] = useState('');

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        try {
            const profile = await getUserProfile();

            if (profile) {
                setName(profile.name || '');
                setAge(profile.age || '');
                setCity(profile.city || '');
            }
        } catch (error) {
            Alert.alert(
                'Помилка',
                'Не вдалося завантажити профіль'
            );
        }
    };

    const handleSave = async () => {
        if (!user) {
            Alert.alert('Помилка', 'Користувач не авторизований');
            return;
        }

        try {
            await updateUserProfile({
                name,
                age,
                city,
            });

            Alert.alert(
                'Успішно',
                'Профіль збережено'
            );
        } catch (error) {
            Alert.alert(
                'Помилка',
                'Не вдалося зберегти профіль'
            );
        }
    };

    const handleLogout = async () => {
        await logout();
        router.replace('/login');
    };

    const handleDeleteAccount = () => {
        if (!deletePassword) {
            Alert.alert(
                'Помилка',
                'Введіть пароль для підтвердження'
            );

            return;
        }

        Alert.alert(
            'Видалення акаунта',
            'Ви точно хочете видалити акаунт?',
            [
                {
                    text: 'Скасувати',
                    style: 'cancel',
                },
                {
                    text: 'Видалити',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await removeAccount(deletePassword);

                            Alert.alert(
                                'Готово',
                                'Акаунт видалено'
                            );

                            router.replace('/login');
                        } catch (error) {
                            Alert.alert(
                                'Помилка',
                                'Не вдалося видалити акаунт. Перевірте пароль.'
                            );
                        }
                    },
                },
            ]
        );
    };

    return (
        <ScrollView style={styles.container}>
            <Text style={styles.title}>
                Профіль користувача
            </Text>

            <View style={styles.card}>
                <Text style={styles.email}>
                    Email: {user?.email}
                </Text>

                <Text style={styles.label}>
                    Ім'я
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Введіть ім'я"
                    value={name}
                    onChangeText={setName}
                />

                <Text style={styles.label}>
                    Вік
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Введіть вік"
                    value={age}
                    onChangeText={setAge}
                    keyboardType="numeric"
                />

                <Text style={styles.label}>
                    Місто
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Введіть місто"
                    value={city}
                    onChangeText={setCity}
                />

                <TouchableOpacity
                    style={styles.button}
                    onPress={handleSave}
                >
                    <Text style={styles.buttonText}>
                        Зберегти профіль
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.logoutButton}
                    onPress={handleLogout}
                >
                    <Text style={styles.buttonText}>
                        Вийти
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={styles.deleteCard}>
                <Text style={styles.deleteTitle}>
                    Видалення акаунта
                </Text>

                <Text style={styles.deleteText}>
                    Для видалення акаунта потрібно повторно ввести пароль.
                </Text>

                <TextInput
                    style={styles.input}
                    placeholder="Пароль"
                    value={deletePassword}
                    onChangeText={setDeletePassword}
                    secureTextEntry
                />

                <TouchableOpacity
                    style={styles.deleteButton}
                    onPress={handleDeleteAccount}
                >
                    <Text style={styles.buttonText}>
                        Видалити акаунт
                    </Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        paddingTop: 50,
        backgroundColor: '#f5f5f5',
    },

    title: {
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },

    card: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 16,
        marginBottom: 20,
        elevation: 3,
    },

    email: {
        fontSize: 16,
        marginBottom: 20,
        color: '#333',
        textAlign: 'center',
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
        marginBottom: 16,
        borderWidth: 1,
        borderColor: '#ddd',
    },

    button: {
        backgroundColor: '#007bff',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 8,
    },

    logoutButton: {
        backgroundColor: '#555',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 12,
    },

    deleteCard: {
        backgroundColor: '#fff',
        padding: 20,
        borderRadius: 16,
        marginBottom: 40,
        elevation: 3,
    },

    deleteTitle: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#dc3545',
        marginBottom: 10,
        textAlign: 'center',
    },

    deleteText: {
        fontSize: 15,
        color: '#555',
        marginBottom: 15,
        textAlign: 'center',
    },

    deleteButton: {
        backgroundColor: '#dc3545',
        padding: 15,
        borderRadius: 12,
        alignItems: 'center',
        marginTop: 5,
    },

    buttonText: {
        color: '#fff',
        fontSize: 17,
        fontWeight: 'bold',
    },
});