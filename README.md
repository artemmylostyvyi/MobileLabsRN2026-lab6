# Лабораторна робота №6

## Тема

Побудова авторизації та збереження персональних даних у React Native з використанням Firebase Authentication та Firestore.

## Мета

Набути практичних навичок інтеграції авторизації та обробки персональних даних користувача в мобільному застосунку.

---

# Запуск проєкту

## Встановлення залежностей

```bash
npm install
```

## Запуск Expo

```bash
npx expo start
```

Після запуску необхідно відсканувати QR-код через Expo Go.

---

# Реалізований функціонал

## Авторизація користувача

У застосунку реалізовано:

- реєстрацію нового користувача через email та пароль;
- вхід існуючого користувача;
- вихід із системи;
- відновлення паролю через email.

---

## Робота з Firebase

У проєкті використано:

- Firebase Authentication;
- Firebase Firestore;
- колекцію `users`;
- документ користувача з ID, що дорівнює `uid`.

---

## Профіль користувача

Після входу користувач може:

- переглядати email;
- вводити ім’я;
- вводити вік;
- вводити місто;
- зберігати дані у Firestore;
- оновлювати дані профілю.

---

## Захист доступу

Реалізовано:

- захищену навігацію через Expo Router;
- групи маршрутів `(auth)` та `(app)`;
- перенаправлення неавторизованого користувача на `/login`;
- перевірку `uid` у клієнтському коді;
- Firestore Security Rules для доступу тільки до власного документа.

---

## Видалення акаунта

Реалізовано:

- кнопку видалення акаунта;
- підтвердження видалення;
- повторне введення паролю;
- повторну автентифікацію;
- видалення документа з Firestore;
- видалення Firebase Authentication акаунта.

---

# Firestore Security Rules

```js
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    match /users/{userId} {

      allow read, write:
      if request.auth != null
      && request.auth.uid == userId;
    }
  }
}
```

---

# Використані технології

- React Native
- Expo
- Expo Router
- Firebase Authentication
- Firebase Firestore
- React Context
- Firestore Security Rules

---

# Скріншоти роботи

## Екран входу

![Login Screen](./screenshots/login.jpg)

## Екран реєстрації

![Register Screen](./screenshots/register.jpg)

## Відновлення паролю

![Reset Password Screen](./screenshots/reset.jpg)

## Профіль користувача

![Profile Screen](./screenshots/profile.jpg)

## Firestore users collection

![Firestore Screen](./screenshots/firestore.jpg)

## Firestore Rules

![Rules Screen](./screenshots/rules.jpg)

---

# Висновок

У ході виконання лабораторної роботи було реалізовано мобільний застосунок із Firebase Authentication та Firebase Firestore. Було реалізовано реєстрацію, авторизацію, відновлення паролю, редагування профілю користувача та видалення акаунта. Також було налаштовано Firestore Security Rules для захисту персональних даних користувача. У результаті було отримано практичні навички інтеграції Firebase у React Native застосунок.
