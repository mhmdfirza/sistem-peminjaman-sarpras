import { useEffect, useState } from 'react';

/**
 * Custom hook to debounce a rapidly changing value.
 * Useful for delaying API calls or state updates (like search inputs) 
 * until the user has stopped typing for a specified delay.
 * 
 * @param value The value to be debounced
 * @param delay The delay in milliseconds
 * @returns The debounced value
 */
export function useDebounce<T>(value: T, delay: number): T {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(handler);
        };
    }, [value, delay]);

    return debouncedValue;
}
