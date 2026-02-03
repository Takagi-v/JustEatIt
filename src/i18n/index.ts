import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

import zh from './locales/zh.json';
import en from './locales/en.json';

const resources = {
    zh: { translation: zh },
    en: { translation: en },
};

// Get device language, default to Chinese
const deviceLanguage = Localization.getLocales()[0]?.languageCode || 'zh';
const supportedLanguage = ['zh', 'en'].includes(deviceLanguage) ? deviceLanguage : 'zh';

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: supportedLanguage,
        fallbackLng: 'zh',
        interpolation: {
            escapeValue: false,
        },
        compatibilityJSON: 'v4',
    });

export default i18n;
