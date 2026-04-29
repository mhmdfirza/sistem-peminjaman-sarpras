import { Combobox, ComboboxButton, ComboboxInput, ComboboxOption, ComboboxOptions } from '@headlessui/react'
import { Check, ChevronsUpDown } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'

export interface Option {
    value: string | number
    label: string
}

interface SearchableSelectProps {
    options: Option[]
    value?: string | number
    onChange: (value: string | number) => void
    placeholder?: string
    disabled?: boolean
    className?: string
}

export function SearchableSelect({
    options,
    value,
    onChange,
    placeholder = "Select an option...",
    disabled = false,
    className
}: SearchableSelectProps) {
    const [query, setQuery] = useState('')

    const selectedOption = options.find((option) => option.value == value)

    const filteredOptions =
        query === ''
            ? options
            : options.filter((option) => {
                return option.label.toLowerCase().includes(query.toLowerCase())
            })

    return (
        <Combobox
            value={selectedOption || null}
            onChange={(option: Option | null) => {
                if (option) onChange(option.value)
            }}
            disabled={disabled}
            onClose={() => setQuery('')}
        >
            <div className={cn("relative w-full", className)}>
                <div className="relative w-full cursor-default overflow-hidden rounded-md border border-input bg-background text-left focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2">
                    <ComboboxInput
                        className={cn(
                            "w-full border-none py-2 pl-3 pr-10 text-sm leading-5 text-foreground bg-transparent focus:ring-0 focus:outline-none placeholder:text-muted-foreground",
                            disabled && "cursor-not-allowed opacity-50"
                        )}
                        displayValue={(option: Option) => option?.label || ''}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder={placeholder}
                    />
                    <ComboboxButton className="absolute inset-y-0 right-0 flex items-center pr-2">
                        <ChevronsUpDown
                            className="h-4 w-4 text-muted-foreground opacity-50"
                            aria-hidden="true"
                        />
                    </ComboboxButton>
                </div>

                <ComboboxOptions
                    anchor="bottom start"
                    transition
                    className={cn(
                        "absolute z-50 mt-1 max-h-60 w-[var(--input-width)] overflow-auto rounded-md bg-popover py-1 text-base shadow-lg ring-1 ring-black/5 focus:outline-none sm:text-sm empty:invisible",
                        "data-closed:opacity-0 data-leave:transition data-leave:duration-100 data-leave:ease-in"
                    )}
                >
                    {filteredOptions.length === 0 && query !== '' ? (
                        <div className="relative cursor-default select-none px-4 py-2 text-muted-foreground">
                            Nothing found.
                        </div>
                    ) : (
                        filteredOptions.map((option) => (
                            <ComboboxOption
                                key={option.value}
                                value={option}
                                className={({ focus, selected }) =>
                                    cn(
                                        "relative cursor-default select-none py-2 pl-10 pr-4 text-sm outline-none",
                                        focus ? "bg-accent text-accent-foreground" : "text-popover-foreground",
                                        selected && "bg-accent"
                                    )
                                }
                            >
                                {({ selected }) => (
                                    <>
                                        <span
                                            className={cn(
                                                "block truncate",
                                                selected ? "font-medium" : "font-normal"
                                            )}
                                        >
                                            {option.label}
                                        </span>
                                        {selected ? (
                                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-primary">
                                                <Check className="h-4 w-4" aria-hidden="true" />
                                            </span>
                                        ) : null}
                                    </>
                                )}
                            </ComboboxOption>
                        ))
                    )}
                </ComboboxOptions>
            </div>
        </Combobox>
    )
}
