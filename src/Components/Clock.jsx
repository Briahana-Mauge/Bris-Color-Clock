import React from 'react';
import '../CSS/clock.css';
import Switch from './Switch';
import HowItWorks from './HowItWorks';
import { getClockColors, formatTime } from '../clockColors';
import { loadSettings, saveSettings } from '../settings';

const MODES = [
    { label: 'Full Color', value: 'full' },
    { label: 'Hex Time', value: 'hex' }
];

const MODE_NOTES = {
    full: 'The time, stretched across the full range of color.',
    hex: 'The 24-hour time is the color code. 21:43:30 becomes #214330.'
};

class Clock extends React.Component {
    constructor(props) {
        super(props);
        this.state = { now: new Date(), ...loadSettings() };
    }
    componentDidMount() {
        this.intervalID = setInterval(() =>
            this.updateClock(), 1000
        )
    }
    componentWillUnmount() {
        clearInterval(this.intervalID)
    }

    updateClock() {
        this.setState({ now: new Date() })
    }

    updateSettings(changes) {
        this.setState(changes, () => {
            const { mode, use24Hour } = this.state
            saveSettings({ mode, use24Hour })
        })
    }

    setMode = (mode) => {
        this.updateSettings({ mode })
    }

    toggleFormat = () => {
        this.updateSettings({ use24Hour: !this.state.use24Hour })
    }

    render() {
        const { now, mode, use24Hour } = this.state
        // In Hex Time the 24-hour time is the color code, so the format is fixed.
        const isHex = mode === 'hex'
        const { background, text } = getClockColors(now, mode)
        return (
            <div className='clock' style={{ backgroundColor: background, color: text, '--clock-color': background, '--clock-text': text }}>
                <button
                    type='button'
                    role='switch'
                    aria-checked={use24Hour}
                    aria-label='24 Hour time'
                    className='format-toggle'
                    style={{ visibility: isHex ? 'hidden' : 'visible' }}
                    onClick={this.toggleFormat}
                >
                    <span className='format-label'>12 Hour</span>
                    <span className='format-track'><span className='format-knob' /></span>
                    <span className='format-label'>24 Hour</span>
                </button>
                <p className='description'>Visualize time as color with <strong><em>Bri's Color Clock</em></strong>!</p>
                <div className='time'>
                    <p>{formatTime(now, isHex || use24Hour)}</p>
                    <p className='hex'>{background}</p>
                </div>
                <Switch label='Color mode' options={MODES} value={mode} onChange={this.setMode} />
                <p className='mode-note' aria-live='polite'>{MODE_NOTES[mode]}</p>
                <HowItWorks />
            </div>
        )
    }
}
export default Clock;
