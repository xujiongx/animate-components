import { Select, type SelectProps } from 'animal-island-ui';

type FieldSelectProps = Omit<SelectProps, 'value' | 'onChange'> & {
    value?: string;
    onChange?: (key: string) => void;
};

export function FieldSelect({ value, onChange, options, placeholder, disabled }: FieldSelectProps) {
    return (
        <Select
            options={options}
            placeholder={placeholder}
            disabled={disabled}
            value={value ?? options[0]?.key ?? ''}
            onChange={onChange ?? (() => undefined)}
        />
    );
}
