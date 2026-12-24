import React from 'react';

function HowItWorks() {
    return (
        <details className='how-it-works'>
            <summary>How does this work?</summary>
            <div className='how-it-works-panel'>
                <h2>How does time become a color?</h2>
                <p>Every color on a screen is a mix of red, green and blue. This clock uses hours for red, minutes for green and seconds for blue, so the color changes every second.</p>
                <h3>Full Color</h3>
                <p>Each part of the time goes from none of its color to all of it. Red builds through the day, green builds through each hour, and blue builds through each minute. The day starts at black and ends at white, with bright and soft colors in between.</p>
                <h3>Hex Time</h3>
                <p>Screens write colors as six-character codes, called hex codes. A 24-hour time has six digits, so the time can be the code: 21:43:30 becomes #214330. These colors stay dark because a clock only counts to 23 and 59, while each part of a color code goes much higher.</p>
                <h3>Same moment, two colors</h3>
                <div className='examples'>
                    <p style={{ backgroundColor: '#e9ba82', color: '#000000' }}>Full Color<br />#e9ba82</p>
                    <p style={{ backgroundColor: '#214330', color: '#ffffff' }}>Hex Time<br />#214330</p>
                </div>
                <p>At 9:43:30 PM, Full Color is a warm tan and Hex Time is a deep green.</p>
                <h3>12-hour or 24-hour</h3>
                <p>In Full Color, use the switch in the top corner to show the time either way: 9:43:30 PM or 21:43:30. This only changes how the time is written. Hex Time always shows 24-hour time, because that time is the color code. Colors always follow the 24-hour clock, so 9 AM and 9 PM never look the same.</p>
                <p>Both modes use the time on your device, and your choices are saved for your next visit.</p>
            </div>
        </details>
    )
}

// The clock re-renders every second, but this copy never changes.
export default React.memo(HowItWorks);
