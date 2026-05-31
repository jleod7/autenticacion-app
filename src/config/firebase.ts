import { initializeApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyBgJDsJYI00b54tb9UZa-C4r472OkynmYw",
  authDomain: "autenthication-app.firebaseapp.com",
  projectId: "autenthication-app",
  storageBucket: "autenthication-app.firebasestorage.app",
  messagingSenderId: "345522467577",
  appId: "1:345522467577:web:014642328207451cb5e828"
};

export const app = initializeApp(firebaseConfig);
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});