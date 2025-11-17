// src/i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import enTranslations from './translations/en.json';
import frTranslations from './translations/fr.json';

i18n
  .use(initReactI18next) // Pasa l'instance i18n à react-i18next
  .init({
    resources: {
      en: {
        translation: enTranslations,
      },
      fr: {
        translation: frTranslations,
      },
    },
    lng: 'en', // Langue par défaut
    fallbackLng: 'en', // Langue de secours si la langue spécifiée n'existe pas
    interpolation: {
      escapeValue: false, // React échappe déjà les valeurs
    },
  });

export default i18n;