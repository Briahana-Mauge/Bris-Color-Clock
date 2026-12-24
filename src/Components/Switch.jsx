import React from 'react';

// A small group of buttons where one option is always selected.
function Switch({ label, options, value, onChange }) {
    return (
        <div className='switch' role='group' aria-label={label}>
            {options.map((option) => (
                <button
                    key={option.label}
                    type='button'
                    aria-pressed={option.value === value}
                    onClick={() => onChange(option.value)}
                >
                    {option.label}
                </button>
            ))}
        </div>
    )
}

export default Switch;
