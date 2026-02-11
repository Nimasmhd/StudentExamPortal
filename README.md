# Exam Registration Frontend App (React Native)

## Description
This is a **React Native frontend application** for student exam registration.  
The app allows users to select subjects, choose exam types, enter personal details, view payment details, and confirm registration.  

> ⚠️ This project is **frontend only**, no backend integration has been implemented yet.

---

## Features / Screens

### 1. Login Screen
- Develop a login screen where the user enters their **registration number** as the username.
- The **password** is created by the user.
- At least **two user records** are assigned using arrays containing usernames and passwords.
- Users must enter correct credentials to proceed.

### 2. Home Screen
- Displays **at least four subjects** that students can select based on their preference.
- Students may select **any combination of subjects** to apply for the examination.
- A **“Proceed”** button navigates to the **Record Screen**.

### 3. Record Screen
- Contains a **user form** to collect student details.
- Form fields include:
  - **Type of exam entry** (Medical / Resit / Update)
  - **Phone number**
  - **Email address**
- Payment details are displayed below the form using a **FlatList**, including:
  - Payment for Medical: Rs. 500 per subject
  - Payment for Resit or Update: Rs. 750 per subject
  - Administrative fee: Rs. 200 (fixed)
- A **“Confirm Registration”** button at the bottom:
  - Validates phone number (10 digits)
  - Validates email address
  - Shows a **popup alert** confirming successful registration and instructions to pay the fee at the Examination Branch Shroff counter.

## Dependencies

Before running the app, make sure you have the following installed:

### React Navigation
```bash
React Native & Expo CLI (if not installed)
1. npm install -g expo-cli

## Other wise:

1. npm install
2. npm install @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context
3. npx expo install react-dom react-native-web
4. npm start (To Start the Project)
