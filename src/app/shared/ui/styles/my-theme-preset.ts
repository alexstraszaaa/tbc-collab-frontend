import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const MyCustomPreset = definePreset(Aura, {
    semantic: {
        primary: {
            50: '#f8fafc',
            100: '#f1f5f9',
            200: '#e2e8f0',
            300: '#cbd5e1',
            400: '#94a3b8',
            500: '#171717',
            600: '#000000',
            700: '#404040',
            800: '#262626',
            900: '#171717',
            950: '#0a0a0a',
        },
        colorScheme: {
            light: {
                primary: {
                    color: '#171717',
                    contrastColor: '#ffffff',
                    hoverColor: '#404040',
                    activeColor: '#000000',
                },
                highlight: {
                    background: '#171717',
                    focusBackground: '#404040',
                    color: '#ffffff',
                    focusColor: '#ffffff',
                },
                formField: {
                    border: '#D4D4D4',
                    hoverBorder: '#171717',
                    focusBorder: '#171717',
                },
            },
        },
    },
});
