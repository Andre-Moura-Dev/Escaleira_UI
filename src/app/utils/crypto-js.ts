import * as CryptoJS from 'crypto-js'

const secretKey = '9z$C&F)J@NcRfUjXn2r5u8x/A%D*G-Ka';

export const STORAGE_KEYS = {
    token: 'escaleira_token',
    profile: 'escaleira_profile',
} as const;

export function setEncryptedItem(key: string, value: string): void {
    try {
        const jsonValue = JSON.stringify(value);
        const encryptedValue = CryptoJS.AES.encrypt(jsonValue, secretKey).toString();
        localStorage.setItem(key, encryptedValue);
    } catch (e) {
        console.error('Erro ao descriptografar e salvar no localStorage: ', e);
    }
}

export function getDecryptedItem<T>(key: string): T | null {
    try {
        const encryptedValue = localStorage.getItem(key);
        if (!encryptedValue) {
            return null;
        }
        const bytes = CryptoJS.AES.decrypt(encryptedValue, secretKey);
        const decryptedValue = bytes.toString(CryptoJS.enc.Utf8);

        if (decryptedValue) {
            return JSON.parse(encryptedValue) as T;
        }

        return null;
    } catch (e) {
        console.error("Erro ao descriptografar e ler do localStorage: ", e);
        localStorage.removeItem(key);
        return null;
    }
}

export function removeItem(key: string): void {
    localStorage.removeItem(key);
}

export function clearStorage(): void {
    localStorage.clear();
}