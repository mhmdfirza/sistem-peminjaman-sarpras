import { useCallback, useMemo, useState } from 'react';

import { qrCode, recoveryCodes, secretKey } from '@/routes/two-factor';

interface TwoFactorSetupData {
    svg: string;
    url: string;
}

interface TwoFactorSecretKey {
    secretKey: string;
}

export const OTP_MAX_LENGTH = 6;

const fetchJson = async <T>(url: string): Promise<T> => {
    const response = await fetch(url, {
        headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
        throw new Error(`Failed to fetch: ${response.status}`);
    }

    return response.json();
};

/**
 * Custom hook for managing Two-Factor Authentication (2FA) setup and recovery.
 * 
 * This hook handles the communication with the backend to retrieve the 2FA
 * QR Code, secret key (for manual setup), and recovery codes. It manages the
 * loading states, errors, and provides functions to trigger the fetch operations.
 * 
 * @returns An object containing the 2FA states and helper functions to manage them.
 */
export const useTwoFactorAuth = () => {
    // --- State Management ---
    // Stores the raw SVG string of the QR code returned by the server
    const [qrCodeSvg, setQrCodeSvg] = useState<string | null>(null);
    // Stores the alphanumeric secret key for users who can't scan the QR
    const [manualSetupKey, setManualSetupKey] = useState<string | null>(null);
    // Stores the list of backup recovery codes
    const [recoveryCodesList, setRecoveryCodesList] = useState<string[]>([]);
    // Collects non-fatal errors during fetch operations
    const [errors, setErrors] = useState<string[]>([]);

    /**
     * Computed state to determine if the setup data (QR and Key) 
     * has been successfully loaded and is ready to be displayed.
     */
    const hasSetupData = useMemo<boolean>(
        () => qrCodeSvg !== null && manualSetupKey !== null,
        [qrCodeSvg, manualSetupKey],
    );

    const fetchQrCode = useCallback(async (): Promise<void> => {
        try {
            const { svg } = await fetchJson<TwoFactorSetupData>(qrCode.url());
            setQrCodeSvg(svg);
        } catch {
            setErrors((prev) => [...prev, 'Failed to fetch QR code']);
            setQrCodeSvg(null);
        }
    }, []);

    const fetchSetupKey = useCallback(async (): Promise<void> => {
        try {
            const { secretKey: key } = await fetchJson<TwoFactorSecretKey>(
                secretKey.url(),
            );
            setManualSetupKey(key);
        } catch {
            setErrors((prev) => [...prev, 'Failed to fetch a setup key']);
            setManualSetupKey(null);
        }
    }, []);

    const clearErrors = useCallback((): void => {
        setErrors([]);
    }, []);

    const clearSetupData = useCallback((): void => {
        setManualSetupKey(null);
        setQrCodeSvg(null);
        clearErrors();
    }, [clearErrors]);

    const fetchRecoveryCodes = useCallback(async (): Promise<void> => {
        try {
            clearErrors();
            const codes = await fetchJson<string[]>(recoveryCodes.url());
            setRecoveryCodesList(codes);
        } catch {
            setErrors((prev) => [...prev, 'Failed to fetch recovery codes']);
            setRecoveryCodesList([]);
        }
    }, [clearErrors]);

    const fetchSetupData = useCallback(async (): Promise<void> => {
        try {
            clearErrors();
            await Promise.all([fetchQrCode(), fetchSetupKey()]);
        } catch {
            setQrCodeSvg(null);
            setManualSetupKey(null);
        }
    }, [clearErrors, fetchQrCode, fetchSetupKey]);

    return {
        qrCodeSvg,
        manualSetupKey,
        recoveryCodesList,
        hasSetupData,
        errors,
        clearErrors,
        clearSetupData,
        fetchQrCode,
        fetchSetupKey,
        fetchSetupData,
        fetchRecoveryCodes,
    };
};
