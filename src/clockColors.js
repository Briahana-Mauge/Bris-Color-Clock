const pad = (number) => String(number).padStart(2, '0');

const toHex = (channel) => channel.toString(16).padStart(2, '0');

// Full Color: stretch a clock value (0 to max) across the full 0 to 255 range.
const stretch = (value, max) => Math.round((value / max) * 255);

// Hex Time: read the two clock digits as a hex pair, so 43 becomes 0x43.
const readAsHex = (value) => parseInt(pad(value), 16);

// Relative luminance from the WCAG contrast formula: 0 is black, 1 is white.
const getLuminance = (channels) => {
    const [r, g, b] = channels.map((channel) => {
        const c = channel / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

// Hours set the red, minutes the green and seconds the blue.
// Colors always use 24-hour time, so 9 AM and 9 PM never match.
export const getClockColors = (date, mode) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const seconds = date.getSeconds();
    const channels = mode === 'hex'
        ? [hours, minutes, seconds].map(readAsHex)
        : [stretch(hours, 23), stretch(minutes, 59), stretch(seconds, 59)];
    return {
        background: `#${channels.map(toHex).join('')}`,
        // Above 0.179, black text has more contrast than white.
        text: getLuminance(channels) > 0.179 ? '#000000' : '#ffffff'
    };
};

export const formatTime = (date, use24Hour) => {
    const hours = date.getHours();
    const rest = `${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
    if (use24Hour) {
        return `${pad(hours)}:${rest}`;
    }
    return `${hours % 12 || 12}:${rest} ${hours < 12 ? 'AM' : 'PM'}`;
};
