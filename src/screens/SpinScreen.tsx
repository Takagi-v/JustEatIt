import { View, Text, Pressable, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { COOK_DISHES, DELIVERY_CATEGORIES, NEARBY_MOCK, getLocalizedName, getLocalizedType } from '../utils/mockData';
import * as Haptics from 'expo-haptics';
import { MotiView } from 'moti';
import { useTranslation } from 'react-i18next';

export default function SpinScreen() {
    const { t, i18n } = useTranslation();
    const route = useRoute();
    const navigation = useNavigation();
    const { mode } = route.params as { mode: 'nearby' | 'delivery' | 'cook' };
    const currentLang = i18n.language;

    const [currentText, setCurrentText] = useState(t('common.loading'));
    const [isSpinning, setIsSpinning] = useState(true);
    const [result, setResult] = useState<any>(null);

    // Get Data Source
    const getData = () => {
        if (mode === 'nearby') return NEARBY_MOCK;
        if (mode === 'delivery') return DELIVERY_CATEGORIES;
        return COOK_DISHES;
    };

    const list = getData();

    useEffect(() => {
        startSpin();
    }, []);

    const startSpin = () => {
        setIsSpinning(true);
        setResult(null);
        let count = 0;
        const interval = setInterval(() => {
            const randomItem = list[Math.floor(Math.random() * list.length)];
            setCurrentText(getLocalizedName(randomItem, currentLang));
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
            count++;
            if (count > 20) { // Approx 2 seconds
                clearInterval(interval);
                finalizeResult(randomItem);
            }
        }, 100);
    };

    const finalizeResult = (item: any) => {
        setIsSpinning(false);
        setResult(item);
        setCurrentText(getLocalizedName(item, currentLang));
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    };

    const handlePrimaryAction = () => {
        if (mode === 'delivery') {
            // Open Meituan
            Linking.openURL('imeituan://www.meituan.com/home');
        } else if (mode === 'nearby') {
            // Open Maps (Generic intent for now)
            Linking.openURL(`http://maps.apple.com/?q=${result.name}`);
        } else {
            // Cook - Save (Mock)
            alert(currentLang === 'zh' ? '已收藏!' : 'Saved to Favorites!');
        }
    };

    const getSpinLabel = () => {
        if (mode === 'cook') return t('spin.cook');
        if (mode === 'delivery') return t('spin.order');
        return t('spin.goTo');
    };

    const getPrimaryButtonLabel = () => {
        if (mode === 'delivery') return t('actions.openMeituan');
        if (mode === 'nearby') return t('actions.navigate');
        return t('actions.saveRecipe');
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-900 items-center justify-center">

            {/* Main Content */}
            <View className="items-center">
                <Text className="text-gray-400 mb-4 uppercase tracking-widest">
                    {getSpinLabel()}
                </Text>

                <MotiView
                    key={isSpinning ? 'spin' : 'result'}
                    from={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring' }}
                >
                    <Text className={`text-center font-bold text-white px-4 ${isSpinning ? 'text-4xl' : 'text-5xl text-yellow-400'}`}>
                        {currentText}
                    </Text>
                    {result && !isSpinning && (
                        <Text className="text-gray-400 text-center mt-2 text-xl">{getLocalizedType(result, currentLang)}</Text>
                    )}
                </MotiView>
            </View>

            {/* Actions */}
            {!isSpinning && (
                <View className="absolute bottom-12 w-full px-8 space-y-4">
                    <Pressable
                        onPress={handlePrimaryAction}
                        className="bg-yellow-500 w-full py-4 rounded-xl items-center shadow-lg active:bg-yellow-600"
                    >
                        <Text className="text-gray-900 font-bold text-lg">
                            {getPrimaryButtonLabel()}
                        </Text>
                    </Pressable>

                    <Pressable
                        onPress={startSpin}
                        className="bg-gray-800 w-full py-4 rounded-xl items-center border border-gray-700 active:bg-gray-700"
                    >
                        <Text className="text-white font-bold text-lg">{t('actions.spinAgain')}</Text>
                    </Pressable>

                    <Pressable onPress={() => navigation.goBack()} className="py-2 items-center">
                        <Text className="text-gray-500">{t('actions.backHome')}</Text>
                    </Pressable>
                </View>
            )}
        </SafeAreaView>
    );
}
