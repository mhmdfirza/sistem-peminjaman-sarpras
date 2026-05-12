import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Loader2, AlertTriangle } from 'lucide-react';

interface ConfirmationOptions {
    title?: string;
    description?: ReactNode;
    confirmText?: string;
    cancelText?: string;
    variant?: 'default' | 'destructive';
}

interface ConfirmationContextType {
    confirm: (options?: ConfirmationOptions) => Promise<boolean>;
    isLoading: boolean;
    setIsLoading: (loading: boolean) => void;
}

const ConfirmationContext = createContext<ConfirmationContextType | undefined>(undefined);

export const useConfirmation = () => {
    const context = useContext(ConfirmationContext);
    if (!context) {
        throw new Error('useConfirmation must be used within a ConfirmationProvider');
    }
    return context;
};

export const ConfirmationProvider = ({ children }: { children: ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [options, setOptions] = useState<ConfirmationOptions>({});
    const [resolveRef, setResolveRef] = useState<((value: boolean) => void) | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const confirm = useCallback((options: ConfirmationOptions = {}) => {
        setOptions({
            title: 'Konfirmasi Perubahan Data',
            description: 'Apakah Anda yakin ingin mengubah data ini? Perubahan akan memengaruhi sistem dan tidak dapat dibatalkan secara langsung.',
            confirmText: 'Ya, Lanjutkan',
            cancelText: 'Batal',
            variant: 'default',
            ...options,
        });
        setIsOpen(true);
        setIsLoading(false);

        return new Promise<boolean>((resolve) => {
            setResolveRef(() => resolve);
        });
    }, []);

    const handleConfirm = () => {
        // Don't close immediately if loading is expected
        // But here we just return true, the caller handles the async action
        if (resolveRef) {
            resolveRef(true);
        }
        setIsOpen(false);
    };

    const handleCancel = () => {
        if (resolveRef) {
            resolveRef(false);
        }
        setIsOpen(false);
    };

    return (
        <ConfirmationContext.Provider value={{ confirm, isLoading, setIsLoading }}>
            {children}
            <Dialog open={isOpen} onOpenChange={setIsOpen}>
                <DialogContent className="sm:max-w-[425px]" onInteractOutside={(e) => e.preventDefault()}>
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            {options.variant === 'destructive' && <AlertTriangle className="h-5 w-5 text-destructive" />}
                            {options.title}
                        </DialogTitle>
                        <DialogDescription className="py-2">
                            {options.description}
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={handleCancel} disabled={isLoading}>
                            {options.cancelText}
                        </Button>
                        <Button
                            variant={options.variant === 'destructive' ? 'destructive' : 'default'}
                            onClick={handleConfirm}
                            disabled={isLoading}
                        >
                            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            {options.confirmText}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </ConfirmationContext.Provider>
    );
};
