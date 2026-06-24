import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useAuth } from "../context/AuthContext";
import {
  Mail,
  Lock,
  User,
  Phone,
  ArrowRight,
  ArrowLeft,
  X,
} from "lucide-react-native";

interface AuthScreenProps {
  onDismiss: () => void;
  onSuccess: () => void;
}

type Step = "email" | "login" | "register";

export const AuthScreen: React.FC<AuthScreenProps> = ({
  onDismiss,
  onSuccess,
}) => {
  const { checkEmailExists, login, register } = useAuth();

  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Registration fields
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleEmailSubmit = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      Alert.alert("Error", "Please enter your email address.");
      return;
    }

    // Simple email regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      Alert.alert("Error", "Please enter a valid email address.");
      return;
    }

    setLoading(true);
    try {
      const exists = await checkEmailExists(trimmedEmail);
      setStep(exists ? "login" : "register");
    } catch (error) {
      console.error("Email check failed", error);
      Alert.alert("Error", "Unable to verify the email. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSubmit = async () => {
    if (!password) {
      Alert.alert("Error", "Please enter your password.");
      return;
    }

    setLoading(true);
    try {
      const result = await login(email.trim().toLowerCase(), password);
      setLoading(false);
      if (result.success) {
        onSuccess();
      } else {
        Alert.alert(
          "Login Failed",
          result.message || "Incorrect password. Please try again."
        );
      }
    } catch (err) {
      setLoading(false);
      Alert.alert("Error", "An error occurred during login.");
    }
  };

  const handleRegisterSubmit = async () => {
    if (!name.trim() || name.trim().length < 2) {
      Alert.alert(
        "Error",
        "Please enter a valid name (at least 2 characters)."
      );
      return;
    }
    const rawPhone = phone.trim();
    const normalizedPhone = rawPhone.replace(/[^0-9]/g, "");
    if (
      !rawPhone ||
      normalizedPhone.length < 10 ||
      !/^[0-9()+\s-]+$/.test(rawPhone)
    ) {
      Alert.alert(
        "Error",
        "Please enter a valid phone number. Include digits and optional +, spaces, or hyphens."
      );
      return;
    }
    if (password.length < 8) {
      Alert.alert("Error", "Password must be at least 8 characters long.");
      return;
    }
    if (
      !/[A-Za-z]/.test(password) ||
      !/\d/.test(password) ||
      !/[@$!%*?&]/.test(password)
    ) {
      Alert.alert(
        "Error",
        "Password must contain letters, numbers, and a special character."
      );
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const result = await register(
        name.trim(),
        email.trim().toLowerCase(),
        phone.trim(),
        password,
        confirmPassword
      );
      setLoading(false);
      if (result.success) {
        onSuccess();
      } else {
        Alert.alert(
          "Error",
          result.message || "Registration failed. Please try again."
        );
      }
    } catch (err) {
      setLoading(false);
      Alert.alert("Error", "An error occurred during registration.");
    }
  };

  const handleBackToEmail = () => {
    setPassword("");
    setName("");
    setPhone("");
    setConfirmPassword("");
    setStep("email");
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.card}>
        {/* Header Close button */}
        <View style={styles.header}>
          {step !== "email" ? (
            <TouchableOpacity
              onPress={handleBackToEmail}
              style={styles.backBtn}
              activeOpacity={0.7}
            >
              <ArrowLeft size={20} color="#0f172a" />
              <Text style={styles.backText}>Back</Text>
            </TouchableOpacity>
          ) : (
            <View style={{ flex: 1 }} />
          )}
          <TouchableOpacity
            onPress={onDismiss}
            style={styles.closeBtn}
            activeOpacity={0.7}
          >
            <X size={20} color="#9ca3af" />
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Email Entry Step */}
          {step === "email" && (
            <View style={styles.stepContainer}>
              <Text style={styles.title}>Let's get started</Text>
              <Text style={styles.subtitle}>
                Enter your email to log in or create a new account.
              </Text>

              <View style={styles.inputBox}>
                <Mail size={18} color="#ff6b35" style={styles.inputIcon} />
                <TextInput
                  placeholder="name@example.com"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  style={styles.input}
                  placeholderTextColor="#9ca3af"
                />
              </View>

              <TouchableOpacity
                style={styles.submitBtn}
                onPress={handleEmailSubmit}
                disabled={loading}
                activeOpacity={0.8}
              >
                {loading ? (
                  <ActivityIndicator color="#ffffff" size="small" />
                ) : (
                  <>
                    <Text style={styles.submitBtnText}>Continue</Text>
                    <ArrowRight
                      size={18}
                      color="#ffffff"
                      style={{ marginLeft: 6 }}
                    />
                  </>
                )}
              </TouchableOpacity>

              <Text style={styles.infoNote}>
                By continuing, you consent to coordinate orders via our delivery
                schedules.
              </Text>
            </View>
          )}

          {/* Login Step */}
          {step === "login" && (
            <View style={styles.stepContainer}>
              <Text style={styles.title}>Welcome back!</Text>
              <Text style={styles.subtitle}>
                Enter the password for *{email}* to access your basket.
              </Text>

              <View style={styles.inputBox}>
                <Lock size={18} color="#ff6b35" style={styles.inputIcon} />
                <TextInput
                  placeholder="Enter password"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  style={styles.input}
                  placeholderTextColor="#9ca3af"
                />
              </View>

              <TouchableOpacity
                style={styles.submitBtn}
                onPress={handleLoginSubmit}
                disabled={loading}
                activeOpacity={0.8}
              >
                {loading ? (
                  <ActivityIndicator color="#ffffff" size="small" />
                ) : (
                  <Text style={styles.submitBtnText}>Log In</Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleBackToEmail}
                style={styles.switchLink}
              >
                <Text style={styles.switchLinkText}>Use a different email</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Register Step */}
          {step === "register" && (
            <View style={styles.stepContainer}>
              <Text style={styles.title}>Create Account</Text>
              <Text style={styles.subtitle}>
                Let's set up a new profile for *{email}*
              </Text>

              {/* Full Name */}
              <View style={styles.inputBox}>
                <User size={18} color="#ff6b35" style={styles.inputIcon} />
                <TextInput
                  placeholder="Full Name"
                  value={name}
                  onChangeText={setName}
                  style={styles.input}
                  placeholderTextColor="#9ca3af"
                />
              </View>

              {/* Phone Number */}
              <View style={styles.inputBox}>
                <Phone size={18} color="#ff6b35" style={styles.inputIcon} />
                <TextInput
                  placeholder="Mobile Number"
                  value={phone}
                  onChangeText={setPhone}
                  keyboardType="phone-pad"
                  style={styles.input}
                  maxLength={15}
                  placeholderTextColor="#9ca3af"
                />
              </View>

              {/* Password */}
              <View style={styles.inputBox}>
                <Lock size={18} color="#ff6b35" style={styles.inputIcon} />
                <TextInput
                  placeholder="Password (min 6 chars)"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  style={styles.input}
                  placeholderTextColor="#9ca3af"
                />
              </View>

              {/* Confirm Password */}
              <View style={styles.inputBox}>
                <Lock size={18} color="#ff6b35" style={styles.inputIcon} />
                <TextInput
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry
                  style={styles.input}
                  placeholderTextColor="#9ca3af"
                />
              </View>

              <TouchableOpacity
                style={styles.submitBtn}
                onPress={handleRegisterSubmit}
                disabled={loading}
                activeOpacity={0.8}
              >
                {loading ? (
                  <ActivityIndicator color="#ffffff" size="small" />
                ) : (
                  <Text style={styles.submitBtnText}>
                    Create Account & Add Item
                  </Text>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleBackToEmail}
                style={styles.switchLink}
              >
                <Text style={styles.switchLinkText}>Use a different email</Text>
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgba(22, 34, 47, 0.4)", // Overlay shade
    justifyContent: "flex-end",
  },
  card: {
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "90%",
    paddingBottom: 30,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 8,
  },
  backBtn: {
    flexDirection: "row",
    alignItems: "center",
  },
  backText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0f172a",
    marginLeft: 4,
  },
  closeBtn: {
    padding: 6,
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  stepContainer: {
    width: "100%",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0f172a",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    color: "#666666",
    lineHeight: 18,
    marginBottom: 24,
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fdfbf7",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#f1ebd9",
    height: 50,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: "#0f172a",
    height: "100%",
  },
  submitBtn: {
    backgroundColor: "#ff6b35",
    height: 50,
    borderRadius: 25,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#ff6b35",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 3,
    marginTop: 8,
    marginBottom: 16,
  },
  submitBtnText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },
  switchLink: {
    alignItems: "center",
    paddingVertical: 10,
  },
  switchLinkText: {
    fontSize: 13,
    color: "#ff6b35",
    fontWeight: "700",
    textDecorationLine: "underline",
  },
  infoNote: {
    fontSize: 11,
    color: "#9ca3af",
    textAlign: "center",
    lineHeight: 16,
    paddingHorizontal: 16,
    marginTop: 8,
  },
});
