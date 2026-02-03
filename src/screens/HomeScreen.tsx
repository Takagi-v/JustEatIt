import { View, Text, Pressable, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { MotiView, MotiText } from 'moti';
import { useState, useEffect } from 'react';
import * as Haptics from 'expo-haptics';
import { useTranslation } from 'react-i18next';
import { LinearGradient } from 'expo-linear-gradient';
import { POPULAR_CATEGORIES, RECENT_HISTORY, getLocalizedName } from '../utils/mockData';

type Mode = 'nearby' | 'delivery' | 'cook';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }: any) {
    const { t, i18n } = useTranslation();
    const [selectedMode, setSelectedMode] = useState<Mode>('nearby');
    const [greeting, setGreeting] = useState('');

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 5) setGreeting('night');
        else if (hour < 11) setGreeting('morning');
        else if (hour < 14) setGreeting('noon');
        else if (hour < 17) setGreeting('afternoon');
        else if (hour < 22) setGreeting('evening');
        else setGreeting('night');
    }, []);

    const handleSelect = (mode: Mode) => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        setSelectedMode(mode);
    };

    const handleStart = () => {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        navigation.navigate('Spin', { mode: selectedMode });
    };

    const toggleLanguage = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        i18n.changeLanguage(i18n.language === 'zh' ? 'en' : 'zh');
    };

    return (
        <View className="flex-1 bg-gray-50">
            {/* Background Gradient */}
            <LinearGradient
                colors={['#FFEDD5', '#F3F4F6', '#F3F4F6']}
                style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 400 }}
            />

            <SafeAreaView className="flex-1">
                <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
                    {/* Header */}
                    <View className="px-6 pt-4 flex-row justify-between items-center">
                        <View className="flex-row items-center bg-white/60 px-3 py-1.5 rounded-full border border-white/40">
                            <MaterialCommunityIcons name="map-marker" size={16} color="#F97316" />
                            <Text className="text-gray-700 ml-1 font-medium text-xs">Beijing</Text>
                        </View>
                        <Pressable onPress={toggleLanguage} className="bg-white/60 p-2 rounded-full border border-white/40">
                            <Text className="text-xs font-bold text-gray-700">{i18n.language === 'zh' ? 'EN' : '中'}</Text>
                        </Pressable>
                    </View>

                    {/* Greeting & Title */}
                    <View className="px-6 mt-8 mb-6">
                        <MotiText
                            from={{ opacity: 0, translateY: 10 }}
                            animate={{ opacity: 1, translateY: 0 }}
                            className="text-orange-600 font-bold uppercase tracking-wider text-xs mb-2"
                        >
                            {t(`app.greetings.${greeting}`)}
                        </MotiText>
                        <Text className="text-4xl font-black text-gray-900 leading-tight">
                            {t('app.title')}
                        </Text>
                        <Text className="text-gray-500 text-base mt-2 max-w-[80%]">
                            {t('app.subtitle')}
                        </Text>
                    </View>

                    {/* Mode Grid */}
                    <View className="px-6 flex-row flex-wrap justify-between">
                        {/* Go Out - Large Card */}
                        <Pressable
                            onPress={() => handleSelect('nearby')}
                            className="w-full mb-4"
                        >
                            <MotiView
                                animate={{ scale: selectedMode === 'nearby' ? 1.02 : 1 }}
                                className={`h-40 rounded-[32px] p-6 justify-between overflow-hidden relative ${selectedMode === 'nearby' ? 'bg-orange-500' : 'bg-white'}`}
                                style={{ shadowColor: '#F97316', shadowOffset: { width: 0, height: 10 }, shadowOpacity: selectedMode === 'nearby' ? 0.3 : 0.05, shadowRadius: 20 }}
                            >
                                <View className="z-10">
                                    <View className={`w-12 h-12 rounded-full items-center justify-center mb-3 ${selectedMode === 'nearby' ? 'bg-white/20' : 'bg-orange-50'}`}>
                                        <MaterialCommunityIcons name="map-marker-radius" size={24} color={selectedMode === 'nearby' ? 'white' : '#F97316'} />
                                    </View>
                                    <Text className={`text-2xl font-bold ${selectedMode === 'nearby' ? 'text-white' : 'text-gray-900'}`}>{t('modes.goOut.title')}</Text>
                                    <Text className={`text-sm mt-1 ${selectedMode === 'nearby' ? 'text-orange-100' : 'text-gray-500'}`}>{t('modes.goOut.subtitle')}</Text>
                                </View>
                                {/* Decorative Circle */}
                                <View className={`absolute -right-10 -bottom-10 w-40 h-40 rounded-full ${selectedMode === 'nearby' ? 'bg-white/10' : 'bg-gray-50'}`} />
                            </MotiView>
                        </Pressable>

                        {/* Delivery - Half Card */}
                        <Pressable
                            onPress={() => handleSelect('delivery')}
                            style={{ width: (width - 48 - 16) / 2 }}
                        >
                            <MotiView
                                animate={{ scale: selectedMode === 'delivery' ? 1.02 : 1 }}
                                className={`h-48 rounded-[32px] p-5 justify-between ${selectedMode === 'delivery' ? 'bg-yellow-400' : 'bg-white'}`}
                            >
                                <View>
                                    <View className={`w-10 h-10 rounded-full items-center justify-center mb-3 ${selectedMode === 'delivery' ? 'bg-black/10' : 'bg-yellow-50'}`}>
                                        <MaterialCommunityIcons name="moped" size={20} color={selectedMode === 'delivery' ? 'black' : '#EAB308'} />
                                    </View>
                                    <Text className={`text-lg font-bold leading-6 ${selectedMode === 'delivery' ? 'text-gray-900' : 'text-gray-900'}`}>{t('modes.delivery.title')}</Text>
                                </View>
                                <Text className={`text-xs ${selectedMode === 'delivery' ? 'text-gray-800' : 'text-gray-400'}`}>{t('modes.delivery.subtitle')}</Text>
                            </MotiView>
                        </Pressable>

                        {/* Cook - Half Card */}
                        <Pressable
                            onPress={() => handleSelect('cook')}
                            style={{ width: (width - 48 - 16) / 2 }}
                        >
                            <MotiView
                                animate={{ scale: selectedMode === 'cook' ? 1.02 : 1 }}
                                className={`h-48 rounded-[32px] p-5 justify-between ${selectedMode === 'cook' ? 'bg-green-500' : 'bg-white'}`}
                            >
                                <View>
                                    <View className={`w-10 h-10 rounded-full items-center justify-center mb-3 ${selectedMode === 'cook' ? 'bg-white/20' : 'bg-green-50'}`}>
                                        <MaterialCommunityIcons name="chef-hat" size={20} color={selectedMode === 'cook' ? 'white' : '#22C55E'} />
                                    </View>
                                    <Text className={`text-lg font-bold leading-6 ${selectedMode === 'cook' ? 'text-white' : 'text-gray-900'}`}>{t('modes.cook.title')}</Text>
                                </View>
                                <Text className={`text-xs ${selectedMode === 'cook' ? 'text-green-100' : 'text-gray-400'}`}>{t('modes.cook.subtitle')}</Text>
                            </MotiView>
                        </Pressable>
                    </View>

                    {/* Popular Categories */}
                    <View className="mt-8">
                        <View className="px-6 flex-row justify-between items-end mb-4">
                            <Text className="text-lg font-bold text-gray-900">{t('app.sections.popular')}</Text>
                            <Text className="text-xs text-orange-500 font-bold">See All</Text>
                        </View>
                        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 24, gap: 12 }}>
                            {POPULAR_CATEGORIES.map((item, index) => (
                                <Pressable key={index} className="bg-white px-5 py-3 rounded-2xl border border-gray-100 shadow-sm flex-row items-center">
                                    <Text className="mr-2">{item.icon}</Text>
                                    <Text className="text-gray-700 font-medium">{getLocalizedName(item, i18n.language)}</Text>
                                </Pressable>
                            ))}
                        </ScrollView>
                    </View>

                    {/* Recent History Mock */}
                    <View className="mt-8 px-6">
                        <Text className="text-lg font-bold text-gray-900 mb-4">{t('app.sections.history')}</Text>
                        {RECENT_HISTORY.map((item, index) => (
                            <View key={index} className="bg-white p-4 rounded-3xl flex-row items-center border border-gray-100 mb-3">
                                <View className="w-12 h-12 bg-gray-100 rounded-2xl items-center justify-center">
                                    <Text className="text-xl">{item.icon}</Text>
                                </View>
                                <View className="ml-4 flex-1">
                                    <Text className="text-gray-900 font-bold">{getLocalizedName(item, i18n.language)}</Text>
                                    <Text className="text-gray-400 text-xs mt-0.5">{item.time} • {item.type}</Text>
                                </View>
                                <Pressable className="bg-gray-50 p-2 rounded-full">
                                    <MaterialCommunityIcons name="refresh" size={20} color="#9CA3AF" />
                                </Pressable>
                            </View>
                        ))}
                    </View>
                </ScrollView>
            </SafeAreaView>

            {/* Bottom FAB */}
            <View className="absolute bottom-10 w-full items-center px-6">
                <Pressable
                    onPress={handleStart}
                    className="w-full bg-gray-900 rounded-[28px] py-5 items-center shadow-2xl active:scale-95 transition-transform"
                    style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 20 }}
                >
                    <Text className="text-white text-xl font-bold">{t('actions.startDeciding')}</Text>
                </Pressable>
            </View>
        </View>
    );
}
