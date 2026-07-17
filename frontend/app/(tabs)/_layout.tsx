import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
    return (
        <Tabs screenOptions={{ tabBarActiveTintColor: '#e91e63' }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Trends',
                    tabBarIcon: ({ color }) => <Ionicons name="flame" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="cart"
                options={{
                    title: 'Cart',
                    tabBarIcon: ({ color }) => <Ionicons name="cart" size={24} color={color} />,
                }}
            />
        </Tabs>
    );
}
