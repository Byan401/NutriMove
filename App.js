/*import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';


export default function App() {
  return (
    <View style={styles.container}>
      <Text>Hello, World!</Text>
      <StatusBar style="auto" />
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
});*/

/*import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>NutriMove</Text>
      <Text style={styles.subTitle}>Welcome to your fitness journey!</Text>
      <StatusBar style="light" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E9ECEF', // light gray
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2D6A4F', // primary green
    marginBottom: 10,
  },
  subTitle: {
    fontSize: 16,
    color: '#6C757D', // gray
  },
  startButton: {
    backgroundColor: '#2D6A4F', // green
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 40, // يجعل الشكل بيضاوي
  },
  startButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});*/


import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  SafeAreaView,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Colors = {
  primaryGreen: "#2D6A4F",
  secondaryGreen: "#40916C",
  softGreen: "#95D5B2",
  gray: "#6C757D",
  lightGray: "#E9ECEF",
  white: "#FFFFFF",
  black: "#1B1B1B",
};

const Stack = createNativeStackNavigator();

// Intro Screen
function IntroScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.introContent}>
        <Text style={styles.introTitle}>FitLife</Text>
        <Text style={styles.introSubtitle}>Your Personal Fitness Journey Starts Here</Text>
        <View style={styles.featureContainer}>
          <Text style={styles.featureText}>🏋️ Custom Workouts</Text>
          <Text style={styles.featureText}>🥗 AI Nutrition Plans</Text>
          <Text style={styles.featureText}>📅 Track Your Progress</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => navigation.navigate('SignIn')}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// Sign In Screen
function SignInScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Welcome Back</Text>
        <Text style={styles.subtitle}>Sign in to continue your fitness journey</Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('UserInfo1')}
        >
          <Text style={styles.buttonText}>Sign In</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.textButton}>
          <Text style={styles.linkText}>Don't have an account? Sign Up</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// User Info Screen 1
function UserInfoScreen1({ navigation }) {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Tell Us About Yourself</Text>
        <Text style={styles.subtitle}>Step 1 of 2</Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Age</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your age"
            value={age}
            onChangeText={setAge}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Gender</Text>
          <View style={styles.genderContainer}>
            {['Male', 'Female', 'Other'].map((g) => (
              <TouchableOpacity
                key={g}
                style={[styles.genderButton, gender === g && styles.genderButtonActive]}
                onPress={() => setGender(g)}
              >
                <Text style={[styles.genderButtonText, gender === g && styles.genderButtonTextActive]}>
                  {g}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('UserInfo2')}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// User Info Screen 2
function UserInfoScreen2({ navigation }) {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [goal, setGoal] = useState('');

  const goals = ['Lose Weight', 'Build Muscle', 'Stay Fit', 'Improve Endurance'];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Physical Details</Text>
        <Text style={styles.subtitle}>Step 2 of 2</Text>
        
        <View style={styles.inputContainer}>
          <Text style={styles.label}>Height (cm)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your height"
            value={height}
            onChangeText={setHeight}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Weight (kg)</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your weight"
            value={weight}
            onChangeText={setWeight}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Fitness Goal</Text>
          <View style={styles.goalContainer}>
            {goals.map((g) => (
              <TouchableOpacity
                key={g}
                style={[styles.goalButton, goal === g && styles.goalButtonActive]}
                onPress={() => setGoal(g)}
              >
                <Text style={[styles.goalButtonText, goal === g && styles.goalButtonTextActive]}>
                  {g}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={() => navigation.navigate('MainApp')}
        >
          <Text style={styles.buttonText}>Complete Setup</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// Bottom Tab Navigator Component
function BottomTabs({ activeTab, onTabPress }) {
  const tabs = [
    { name: 'Home', icon: '🏠' },
    { name: 'Workout', icon: '💪' },
    { name: 'Nutrition', icon: '🥗' },
    { name: 'Calendar', icon: '📅' },
    { name: 'Profile', icon: '👤' },
  ];

  return (
    <View style={styles.bottomNav}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab.name}
          style={styles.navItem}
          onPress={() => onTabPress(tab.name)}
        >
          <Text style={styles.navIcon}>{tab.icon}</Text>
          <Text style={[styles.navLabel, activeTab === tab.name && styles.navLabelActive]}>
            {tab.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

// Home Screen
function HomeTab({ navigation }) {
  return (
    <ScrollView style={styles.tabContent}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Hello, User! 👋</Text>
        <Text style={styles.headerSubtitle}>Ready to crush your goals today?</Text>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>1,247</Text>
          <Text style={styles.statLabel}>Calories</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>45</Text>
          <Text style={styles.statLabel}>Minutes</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>8,432</Text>
          <Text style={styles.statLabel}>Steps</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <TouchableOpacity style={styles.actionCard}>
          <Text style={styles.actionIcon}>🏋️</Text>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>Start Workout</Text>
            <Text style={styles.actionSubtitle}>Begin your training session</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Text style={styles.actionIcon}>🥗</Text>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>AI Nutrition</Text>
            <Text style={styles.actionSubtitle}>Get personalized meal plans</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionCard}>
          <Text style={styles.actionIcon}>📅</Text>
          <View style={styles.actionContent}>
            <Text style={styles.actionTitle}>View Calendar</Text>
            <Text style={styles.actionSubtitle}>Track your progress</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// Workout Screen
function WorkoutTab() {
  const workouts = [
    { name: 'Push Day', exercises: '6 exercises', duration: '45 min', icon: '💪' },
    { name: 'Pull Day', exercises: '5 exercises', duration: '40 min', icon: '🏋️' },
    { name: 'Leg Day', exercises: '7 exercises', duration: '50 min', icon: '🦵' },
    { name: 'Core Training', exercises: '4 exercises', duration: '30 min', icon: '🔥' },
  ];

  return (
    <ScrollView style={styles.tabContent}>
      <Text style={styles.screenTitle}>Workouts</Text>
      <Text style={styles.screenSubtitle}>Choose your training plan</Text>

      {workouts.map((workout, index) => (
        <TouchableOpacity key={index} style={styles.workoutCard}>
          <Text style={styles.workoutIcon}>{workout.icon}</Text>
          <View style={styles.workoutInfo}>
            <Text style={styles.workoutName}>{workout.name}</Text>
            <Text style={styles.workoutDetails}>{workout.exercises} • {workout.duration}</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

// Nutrition Screen
function NutritionTab() {
  return (
    <ScrollView style={styles.tabContent}>
      <Text style={styles.screenTitle}>AI Nutrition</Text>
      <Text style={styles.screenSubtitle}>Your personalized meal plan</Text>

      <View style={styles.nutritionCard}>
        <Text style={styles.nutritionTitle}>Today's Macros</Text>
        <View style={styles.macroContainer}>
          <View style={styles.macroItem}>
            <Text style={styles.macroValue}>150g</Text>
            <Text style={styles.macroLabel}>Protein</Text>
          </View>
          <View style={styles.macroItem}>
            <Text style={styles.macroValue}>200g</Text>
            <Text style={styles.macroLabel}>Carbs</Text>
          </View>
          <View style={styles.macroItem}>
            <Text style={styles.macroValue}>60g</Text>
            <Text style={styles.macroLabel}>Fats</Text>
          </View>
        </View>
      </View>

      <View style={styles.mealSection}>
        <Text style={styles.sectionTitle}>Suggested Meals</Text>
        
        {['Breakfast', 'Lunch', 'Dinner', 'Snacks'].map((meal, index) => (
          <TouchableOpacity key={index} style={styles.mealCard}>
            <Text style={styles.mealIcon}>🍽️</Text>
            <View style={styles.mealInfo}>
              <Text style={styles.mealName}>{meal}</Text>
              <Text style={styles.mealCalories}>450 calories</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

// Calendar Screen
function CalendarTab() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dates = [12, 13, 14, 15, 16, 17, 18];
  const [selectedDay, setSelectedDay] = useState(3);

  return (
    <ScrollView style={styles.tabContent}>
      <Text style={styles.screenTitle}>Calendar</Text>
      <Text style={styles.screenSubtitle}>Track your fitness journey</Text>

      <View style={styles.calendarHeader}>
        {days.map((day, index) => (
          <View key={index} style={styles.dayContainer}>
            <Text style={styles.dayLabel}>{day}</Text>
            <TouchableOpacity
              style={[styles.dateButton, selectedDay === index && styles.dateButtonActive]}
              onPress={() => setSelectedDay(index)}
            >
              <Text style={[styles.dateText, selectedDay === index && styles.dateTextActive]}>
                {dates[index]}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      <View style={styles.activitySection}>
        <Text style={styles.sectionTitle}>Today's Activities</Text>
        
        <View style={styles.activityCard}>
          <View style={styles.activityDot} />
          <View style={styles.activityContent}>
            <Text style={styles.activityTitle}>Morning Run</Text>
            <Text style={styles.activityTime}>7:00 AM - 7:45 AM</Text>
          </View>
        </View>

        <View style={styles.activityCard}>
          <View style={styles.activityDot} />
          <View style={styles.activityContent}>
            <Text style={styles.activityTitle}>Gym Session</Text>
            <Text style={styles.activityTime}>6:00 PM - 7:30 PM</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

// Profile Screen
function ProfileTab({ navigation }) {
  return (
    <ScrollView style={styles.tabContent}>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>JD</Text>
        </View>
        <Text style={styles.profileName}>John Doe</Text>
        <Text style={styles.profileEmail}>john.doe@email.com</Text>
      </View>

      <View style={styles.profileStats}>
        <View style={styles.profileStatItem}>
          <Text style={styles.profileStatValue}>23</Text>
          <Text style={styles.profileStatLabel}>Workouts</Text>
        </View>
        <View style={styles.profileStatItem}>
          <Text style={styles.profileStatValue}>15</Text>
          <Text style={styles.profileStatLabel}>Days Streak</Text>
        </View>
        <View style={styles.profileStatItem}>
          <Text style={styles.profileStatValue}>12.5</Text>
          <Text style={styles.profileStatLabel}>Hours</Text>
        </View>
      </View>

      <View style={styles.menuSection}>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuIcon}>👤</Text>
          <Text style={styles.menuText}>Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuIcon}>⚙️</Text>
          <Text style={styles.menuText}>Settings</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuIcon}>📊</Text>
          <Text style={styles.menuText}>Statistics</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuIcon}>❓</Text>
          <Text style={styles.menuText}>Help & Support</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.menuItem}
          onPress={() => navigation.navigate('Intro')}
        >
          <Text style={styles.menuIcon}>🚪</Text>
          <Text style={styles.menuText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

// Main App with Tabs
function MainAppScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('Home');

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'Home':
        return <HomeTab navigation={navigation} />;
      case 'Workout':
        return <WorkoutTab />;
      case 'Nutrition':
        return <NutritionTab />;
      case 'Calendar':
        return <CalendarTab />;
      case 'Profile':
        return <ProfileTab navigation={navigation} />;
      default:
        return <HomeTab navigation={navigation} />;
    }
  };

  return (
    <SafeAreaView style={styles.appContainer}>
      {renderActiveTab()}
      <BottomTabs activeTab={activeTab} onTabPress={setActiveTab} />
    </SafeAreaView>
  );
}

// Main App Component
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Intro" component={IntroScreen} />
        <Stack.Screen name="SignIn" component={SignInScreen} />
        <Stack.Screen name="UserInfo1" component={UserInfoScreen1} />
        <Stack.Screen name="UserInfo2" component={UserInfoScreen2} />
        <Stack.Screen name="MainApp" component={MainAppScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  appContainer: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  tabContent: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 20,
    marginBottom: 80,
  },
  // Intro Screen
  introContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  introTitle: {
    fontSize: 48,
    fontWeight: 'bold',
    color: Colors.primaryGreen,
    marginBottom: 10,
  },
  introSubtitle: {
    fontSize: 18,
    color: Colors.gray,
    textAlign: 'center',
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  featureContainer: {
    gap: 15,
  },
  featureText: {
    fontSize: 20,
    color: Colors.black,
  },
  // Common Elements
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.gray,
    marginBottom: 30,
  },
  primaryButton: {
    backgroundColor: Colors.primaryGreen,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  textButton: {
    padding: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  linkText: {
    color: Colors.secondaryGreen,
    fontSize: 14,
  },
  // Input Fields
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.black,
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.lightGray,
    padding: 14,
    borderRadius: 10,
    fontSize: 16,
  },
  genderContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  genderButton: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    backgroundColor: Colors.lightGray,
    alignItems: 'center',
  },
  genderButtonActive: {
    backgroundColor: Colors.primaryGreen,
  },
  genderButtonText: {
    color: Colors.gray,
    fontSize: 14,
  },
  genderButtonTextActive: {
    color: Colors.white,
  },
  goalContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  goalButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: Colors.lightGray,
  },
  goalButtonActive: {
    backgroundColor: Colors.primaryGreen,
  },
  goalButtonText: {
    color: Colors.gray,
    fontSize: 14,
  },
  goalButtonTextActive: {
    color: Colors.white,
  },
  // Home Screen
  header: {
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.black,
  },
  headerSubtitle: {
    fontSize: 16,
    color: Colors.gray,
    marginTop: 5,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.softGreen,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primaryGreen,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.secondaryGreen,
    marginTop: 4,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 15,
  },
  actionCard: {
    flexDirection: 'row',
    backgroundColor: Colors.lightGray,
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.black,
  },
  actionSubtitle: {
    fontSize: 14,
    color: Colors.gray,
    marginTop: 2,
  },
  // Workout Screen
  screenTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.black,
    marginBottom: 5,
  },
  screenSubtitle: {
    fontSize: 16,
    color: Colors.gray,
    marginBottom: 25,
  },
  workoutCard: {
    flexDirection: 'row',
    backgroundColor: Colors.lightGray,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  workoutIcon: {
    fontSize: 32,
    marginRight: 15,
  },
  workoutInfo: {
    flex: 1,
  },
  workoutName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.black,
  },
  workoutDetails: {
    fontSize: 14,
    color: Colors.gray,
    marginTop: 2,
  },
  chevron: {
    fontSize: 24,
    color: Colors.gray,
  },
  // Nutrition Screen
  nutritionCard: {
    backgroundColor: Colors.softGreen,
    padding: 20,
    borderRadius: 12,
    marginBottom: 25,
  },
  nutritionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.primaryGreen,
    marginBottom: 15,
  },
  macroContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  macroItem: {
    alignItems: 'center',
  },
  macroValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primaryGreen,
  },
  macroLabel: {
    fontSize: 12,
    color: Colors.secondaryGreen,
    marginTop: 4,
  },
  mealSection: {
    marginTop: 10,
  },
  mealCard: {
    flexDirection: 'row',
    backgroundColor: Colors.lightGray,
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
  },
  mealIcon: {
    fontSize: 28,
    marginRight: 15,
  },
  mealInfo: {
    flex: 1,
  },
  mealName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.black,
  },
  mealCalories: {
    fontSize: 14,
    color: Colors.gray,
    marginTop: 2,
  },
  // Calendar Screen
  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  dayContainer: {
    alignItems: 'center',
  },
  dayLabel: {
    fontSize: 12,
    color: Colors.gray,
    marginBottom: 8,
  },
  dateButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateButtonActive: {
    backgroundColor: Colors.primaryGreen,
  },
  dateText: {
    fontSize: 14,
    color: Colors.black,
  },
  dateTextActive: {
    color: Colors.white,
    fontWeight: 'bold',
  },
  activitySection: {
    marginTop: 10,
  },
  activityCard: {
    flexDirection: 'row',
    backgroundColor: Colors.lightGray,
    padding: 16,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
  },
  activityDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.primaryGreen,
    marginRight: 15,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.black,
  },
  activityTime: {
    fontSize: 14,
    color: Colors.gray,
    marginTop: 2,
  },
  // Profile Screen
  profileHeader: {
    alignItems: 'center',
    marginBottom: 30,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.primaryGreen,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  avatarText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.white,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.black,
  },
  profileEmail: {
    fontSize: 14,
    color: Colors.gray,
    marginTop: 5,
  },
  profileStats: {
    flexDirection: 'row',
    backgroundColor: Colors.softGreen,
    padding: 20,
    borderRadius: 12,
    marginBottom: 30,
  },
  profileStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  profileStatValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primaryGreen,
  },
  profileStatLabel: {
    fontSize: 12,
    color: Colors.secondaryGreen,
    marginTop: 4,
  },
  menuSection: {
    gap: 10,
  },
  menuItem: {
    flexDirection: 'row',
    backgroundColor: Colors.lightGray,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  menuIcon: {
    fontSize: 24,
    marginRight: 15,
  },
  menuText: {
    fontSize: 16,
    color: Colors.black,
  },
  // Bottom Navigation
    bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 70,
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderTopWidth: 1,
    borderTopColor: Colors.lightGray,
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navIcon: {
    fontSize: 24,
    marginBottom: 2,
  },
  navLabel: {
    fontSize: 12,
    color: Colors.gray,
  },
  navLabelActive: {
    color: Colors.primaryGreen,
    fontWeight: 'bold',
  },
});

