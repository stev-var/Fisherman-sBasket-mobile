import React, { useState, useRef } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  StatusBar as RNStatusBar,
  Modal,
  Alert,
  Animated,
  ScrollView,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { AuthProvider, useAuth } from "./src/context/AuthContext";
import { CartProvider, useCart } from "./src/context/CartContext";
import { HomeScreen } from "./src/screens/HomeScreen";
import { ShopScreen } from "./src/screens/ShopScreen";
import { CartScreen } from "./src/screens/CartScreen";
import { SupportScreen } from "./src/screens/SupportScreen";
import { AuthScreen } from "./src/screens/AuthScreen";
import { ProfileScreen } from "./src/screens/ProfileScreen";
import { AnimatedHeaderTitle } from "./src/components/AnimatedHeaderTitle";
import {
  Home,
  Store,
  ShoppingCart,
  HelpCircle,
  LogOut,
  User,
  Menu,
  X,
  Settings,
} from "lucide-react-native";

const DRAWER_WIDTH = 280;

interface PendingAction {
  product: any;
  quantity: number;
  cleaningOption: string;
}

function AppContent() {
  const [activeTab, setActiveTab] = useState<string>("Shop"); // Launch on Shop menu as requested
  const [authModalVisible, setAuthModalVisible] = useState<boolean>(false);
  const [pendingAction, setPendingAction] = useState<PendingAction | null>(
    null
  );

  // Drawer navigation state & animations
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const drawerAnim = useRef(new Animated.Value(0)).current; // 0 = closed, 1 = open

  const { user, logout } = useAuth();
  const { getCartItemCount, addToCart } = useCart();

  const cartCount = getCartItemCount();

  const handleAuthRequired = (action: PendingAction) => {
    setPendingAction(action);
    setAuthModalVisible(true);
  };

  const handleAuthSuccess = () => {
    setAuthModalVisible(false);

    // If there was a pending cart action, execute it now that user is logged in
    if (pendingAction) {
      addToCart(
        pendingAction.product,
        pendingAction.quantity,
        pendingAction.cleaningOption
      );
      Alert.alert(
        "Success",
        `Added ${pendingAction.product.name} to your basket!`
      );
      setPendingAction(null);
    }
  };

  const handleLogout = () => {
    Alert.alert("Log Out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Log Out",
        style: "destructive",
        onPress: async () => {
          const result = await logout();
          if (!result.success) {
            Alert.alert(
              "Logout Failed",
              result.message || "Unable to log out. Please try again."
            );
          }
        },
      },
    ]);
  };

  const toggleDrawer = (open: boolean) => {
    if (open) {
      setDrawerOpen(true);
      Animated.timing(drawerAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(drawerAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }).start(() => {
        setDrawerOpen(false);
      });
    }
  };

  const renderScreen = () => {
    switch (activeTab) {
      case "Home":
        return <HomeScreen setActiveTab={setActiveTab} />;
      case "Shop":
        return (
          <ShopScreen
            setActiveTab={setActiveTab}
            onAuthRequired={handleAuthRequired}
          />
        );
      case "Cart":
        return <CartScreen setActiveTab={setActiveTab} />;
      case "Support":
        return <SupportScreen />;
      case "Profile":
        return (
          <ProfileScreen
            onSignInPress={() => setAuthModalVisible(true)}
            onSaveSuccess={() => setActiveTab("Shop")}
          />
        );
      default:
        return (
          <ShopScreen
            setActiveTab={setActiveTab}
            onAuthRequired={handleAuthRequired}
          />
        );
    }
  };

  const translateX = drawerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [-DRAWER_WIDTH, 0],
  });

  const backdropOpacity = drawerAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 0.5],
  });

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      {/* Brand Header */}
      <View style={styles.appHeader}>
        {/* Hamburger Icon */}
        <TouchableOpacity
          onPress={() => toggleDrawer(true)}
          style={styles.headerBtn}
          activeOpacity={0.7}
        >
          <Menu size={22} color="#0f172a" />
        </TouchableOpacity>

        {/* Animated Title */}
        <AnimatedHeaderTitle />

        {/* User Account Controls */}
        {user ? (
          <TouchableOpacity
            onPress={handleLogout}
            style={styles.userProfile}
            activeOpacity={0.7}
          >
            <User size={14} color="#ff6b35" />
            <Text style={styles.userProfileText} numberOfLines={1}>
              {user.name.split(" ")[0]}
            </Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() => setAuthModalVisible(true)}
            style={styles.signInBtn}
            activeOpacity={0.7}
          >
            <Text style={styles.signInBtnText}>Sign In</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Screen View */}
      <View style={styles.screenContainer}>{renderScreen()}</View>

      {/* Custom Bottom Tab Bar (Products & Basket ONLY) */}
      <View style={styles.tabBar}>
        {/* Shop Tab (Products) */}
        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setActiveTab("Shop")}
          activeOpacity={0.7}
        >
          <Store
            size={22}
            color={activeTab === "Shop" ? "#ff6b35" : "#9ca3af"}
            strokeWidth={activeTab === "Shop" ? 2.5 : 2}
          />
          <Text
            style={[
              styles.tabLabel,
              activeTab === "Shop" && styles.tabLabelActive,
            ]}
          >
            Products
          </Text>
        </TouchableOpacity>

        {/* Cart Tab (Basket) */}
        <TouchableOpacity
          style={styles.tabButton}
          onPress={() => setActiveTab("Cart")}
          activeOpacity={0.7}
        >
          <View>
            <ShoppingCart
              size={22}
              color={activeTab === "Cart" ? "#ff6b35" : "#9ca3af"}
              strokeWidth={activeTab === "Cart" ? 2.5 : 2}
            />
            {cartCount > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{cartCount}</Text>
              </View>
            )}
          </View>
          <Text
            style={[
              styles.tabLabel,
              activeTab === "Cart" && styles.tabLabelActive,
            ]}
          >
            Basket
          </Text>
        </TouchableOpacity>
      </View>

      {/* Sliding Side Drawer Overlay */}
      {drawerOpen && (
        <View style={styles.drawerOverlayContainer}>
          {/* Backdrop */}
          <Animated.View
            style={[styles.backdrop, { opacity: backdropOpacity }]}
          >
            <TouchableOpacity
              style={styles.backdropClickTarget}
              onPress={() => toggleDrawer(false)}
              activeOpacity={1}
            />
          </Animated.View>

          {/* Drawer Menu Body */}
          <Animated.View
            style={[styles.drawerBody, { transform: [{ translateX }] }]}
          >
            {/* Drawer Header */}
            <View style={styles.drawerHeader}>
              <View>
                <Text style={styles.drawerWelcome}>Welcome to</Text>
                <Text style={styles.drawerBrand}>Fisherman's Basket</Text>
              </View>
              <TouchableOpacity
                onPress={() => toggleDrawer(false)}
                style={styles.closeBtn}
                activeOpacity={0.7}
              >
                <X size={20} color="#0f172a" />
              </TouchableOpacity>
            </View>

            {/* User Profile Summary inside Drawer */}
            <View style={styles.drawerUserSummary}>
              {user ? (
                <View style={styles.drawerUserRow}>
                  <View style={styles.drawerAvatar}>
                    <Text style={styles.drawerAvatarText}>
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.drawerUserName} numberOfLines={1}>
                      {user.name}
                    </Text>
                    <Text style={styles.drawerUserEmail} numberOfLines={1}>
                      {user.email}
                    </Text>
                  </View>
                </View>
              ) : (
                <View style={styles.drawerGuestRow}>
                  <Text style={styles.drawerGuestText}>
                    Login to save details and order fresh fish.
                  </Text>
                  <TouchableOpacity
                    style={styles.drawerLoginBtn}
                    onPress={() => {
                      toggleDrawer(false);
                      setAuthModalVisible(true);
                    }}
                    activeOpacity={0.7}
                  >
                    <Text style={styles.drawerLoginBtnText}>
                      Sign In / Register
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>

            {/* Menu Items */}
            <ScrollView
              style={styles.drawerMenuItems}
              showsVerticalScrollIndicator={false}
            >
              {/* Products Catalog */}
              <TouchableOpacity
                style={[
                  styles.menuItem,
                  activeTab === "Shop" && styles.menuItemActive,
                ]}
                onPress={() => {
                  setActiveTab("Shop");
                  toggleDrawer(false);
                }}
                activeOpacity={0.7}
              >
                <Store
                  size={20}
                  color={activeTab === "Shop" ? "#ff6b35" : "#555555"}
                />
                <Text
                  style={[
                    styles.menuItemLabel,
                    activeTab === "Shop" && styles.menuItemLabelActive,
                  ]}
                >
                  Products Catalog
                </Text>
              </TouchableOpacity>

              {/* Basket */}
              <TouchableOpacity
                style={[
                  styles.menuItem,
                  activeTab === "Cart" && styles.menuItemActive,
                ]}
                onPress={() => {
                  setActiveTab("Cart");
                  toggleDrawer(false);
                }}
                activeOpacity={0.7}
              >
                <View style={styles.menuItemIconWrapper}>
                  <ShoppingCart
                    size={20}
                    color={activeTab === "Cart" ? "#ff6b35" : "#555555"}
                  />
                  {cartCount > 0 && (
                    <View style={styles.drawerBadge}>
                      <Text style={styles.drawerBadgeText}>{cartCount}</Text>
                    </View>
                  )}
                </View>
                <Text
                  style={[
                    styles.menuItemLabel,
                    activeTab === "Cart" && styles.menuItemLabelActive,
                  ]}
                >
                  My Basket
                </Text>
              </TouchableOpacity>

              {/* Home Catch Info */}
              <TouchableOpacity
                style={[
                  styles.menuItem,
                  activeTab === "Home" && styles.menuItemActive,
                ]}
                onPress={() => {
                  setActiveTab("Home");
                  toggleDrawer(false);
                }}
                activeOpacity={0.7}
              >
                <Home
                  size={20}
                  color={activeTab === "Home" ? "#ff6b35" : "#555555"}
                />
                <Text
                  style={[
                    styles.menuItemLabel,
                    activeTab === "Home" && styles.menuItemLabelActive,
                  ]}
                >
                  Sunday Catch Info
                </Text>
              </TouchableOpacity>

              {/* Personal Details & Address */}
              <TouchableOpacity
                style={[
                  styles.menuItem,
                  activeTab === "Profile" && styles.menuItemActive,
                ]}
                onPress={() => {
                  setActiveTab("Profile");
                  toggleDrawer(false);
                }}
                activeOpacity={0.7}
              >
                <Settings
                  size={20}
                  color={activeTab === "Profile" ? "#ff6b35" : "#555555"}
                />
                <Text
                  style={[
                    styles.menuItemLabel,
                    activeTab === "Profile" && styles.menuItemLabelActive,
                  ]}
                >
                  Personal & Address
                </Text>
              </TouchableOpacity>

              {/* Support & FAQs */}
              <TouchableOpacity
                style={[
                  styles.menuItem,
                  activeTab === "Support" && styles.menuItemActive,
                ]}
                onPress={() => {
                  setActiveTab("Support");
                  toggleDrawer(false);
                }}
                activeOpacity={0.7}
              >
                <HelpCircle
                  size={20}
                  color={activeTab === "Support" ? "#ff6b35" : "#555555"}
                />
                <Text
                  style={[
                    styles.menuItemLabel,
                    activeTab === "Support" && styles.menuItemLabelActive,
                  ]}
                >
                  Support & FAQs
                </Text>
              </TouchableOpacity>

              {/* Logout Option (only if logged in) */}
              {user && (
                <TouchableOpacity
                  style={[styles.menuItem, styles.logoutMenuItem]}
                  onPress={() => {
                    toggleDrawer(false);
                    handleLogout();
                  }}
                  activeOpacity={0.7}
                >
                  <LogOut size={20} color="#ef4444" />
                  <Text style={[styles.menuItemLabel, { color: "#ef4444" }]}>
                    Log Out
                  </Text>
                </TouchableOpacity>
              )}
            </ScrollView>
          </Animated.View>
        </View>
      )}

      {/* Unified Authentication Modal */}
      <Modal
        visible={authModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setAuthModalVisible(false)}
      >
        <AuthScreen
          onDismiss={() => {
            setAuthModalVisible(false);
            setPendingAction(null); // Cancel pending addition
          }}
          onSuccess={handleAuthSuccess}
        />
      </Modal>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fdfbf7",
    paddingTop: Platform.OS === "android" ? RNStatusBar.currentHeight : 0,
  },
  appHeader: {
    height: 56,
    backgroundColor: "#ffffff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: "#e5dec9",
  },
  headerBtn: {
    padding: 6,
  },
  signInBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 15,
    backgroundColor: "#fff5f2",
    borderWidth: 1,
    borderColor: "#ff6b35",
  },
  signInBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#ff6b35",
  },
  userProfile: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f5f2eb",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#e5dec9",
    maxWidth: 100,
  },
  userProfileText: {
    fontSize: 11,
    fontWeight: "700",
    color: "#16222f",
    marginLeft: 4,
    flexShrink: 1,
  },
  screenContainer: {
    flex: 1,
    backgroundColor: "#f5f2eb",
  },
  tabBar: {
    flexDirection: "row",
    height: 60,
    backgroundColor: "#ffffff",
    borderTopWidth: 1,
    borderColor: "#e5dec9",
    justifyContent: "space-around",
    alignItems: "center",
    paddingBottom: Platform.OS === "ios" ? 8 : 0,
    shadowColor: "#ff6b35",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 10,
  },
  tabButton: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
    height: "100%",
  },
  tabLabel: {
    fontSize: 10,
    color: "#9ca3af",
    fontWeight: "600",
    marginTop: 3,
  },
  tabLabelActive: {
    color: "#ff6b35",
    fontWeight: "700",
  },
  badge: {
    position: "absolute",
    top: -5,
    right: -8,
    backgroundColor: "#e76f51",
    borderRadius: 8,
    width: 16,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#ffffff",
    fontSize: 9,
    fontWeight: "800",
  },

  // Side Menu Drawer Styles
  drawerOverlayContainer: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 9999,
  },
  backdrop: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#000000",
  },
  backdropClickTarget: {
    flex: 1,
  },
  drawerBody: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    width: DRAWER_WIDTH,
    backgroundColor: "#ffffff",
    shadowColor: "#000000",
    shadowOffset: { width: 4, height: 0 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 16,
  },
  drawerHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: Platform.OS === "ios" ? 44 : 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderColor: "#f1ebd9",
    backgroundColor: "#fdfbf7",
  },
  drawerWelcome: {
    fontSize: 10,
    fontWeight: "700",
    color: "#666666",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  drawerBrand: {
    fontSize: 16,
    fontWeight: "900",
    color: "#ff6b35",
    marginTop: 2,
  },
  closeBtn: {
    padding: 6,
  },
  drawerUserSummary: {
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#f1ebd9",
    backgroundColor: "#ffffff",
  },
  drawerUserRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  drawerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#f5f2eb",
    borderWidth: 1,
    borderColor: "#e5dec9",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  drawerAvatarText: {
    fontSize: 13,
    fontWeight: "800",
    color: "#ff6b35",
  },
  drawerUserName: {
    fontSize: 14,
    fontWeight: "800",
    color: "#0f172a",
  },
  drawerUserEmail: {
    fontSize: 11,
    color: "#555555",
    marginTop: 1,
  },
  drawerGuestRow: {
    alignItems: "stretch",
  },
  drawerGuestText: {
    fontSize: 12,
    color: "#555555",
    lineHeight: 16,
    marginBottom: 10,
  },
  drawerLoginBtn: {
    backgroundColor: "#fff5f2",
    borderWidth: 1,
    borderColor: "#ff6b35",
    borderRadius: 18,
    paddingVertical: 8,
    alignItems: "center",
  },
  drawerLoginBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#ff6b35",
  },
  drawerMenuItems: {
    flex: 1,
    padding: 12,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 6,
  },
  menuItemActive: {
    backgroundColor: "#fff5f2",
  },
  menuItemIconWrapper: {
    position: "relative",
  },
  menuItemLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#475569",
    marginLeft: 12,
  },
  menuItemLabelActive: {
    color: "#ff6b35",
    fontWeight: "700",
  },
  drawerBadge: {
    position: "absolute",
    top: -4,
    right: -6,
    backgroundColor: "#e76f51",
    borderRadius: 7,
    width: 14,
    height: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  drawerBadgeText: {
    color: "#ffffff",
    fontSize: 8,
    fontWeight: "800",
  },
  logoutMenuItem: {
    marginTop: 24,
    borderTopWidth: 1,
    borderColor: "#f1ebd9",
    paddingTop: 16,
    borderRadius: 0,
  },
});
