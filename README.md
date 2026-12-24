# Bri's Color Clock

Bri's Color Clock allows you to see the time of the day in terms of color.

**See it live:** https://briscolorclock.netlify.app/

## Then and now

The same moment, 1:07:58 PM, in both versions:

| Original (v1.0.0, September 2020) | Full Color (v1.1.0, December 2026) |
| --- | --- |
| ![The original clock at 1:07:58 PM on a very dark navy screen](screenshots/v1.0.0.jpg) | ![The new clock at 1:07:58 PM on a bright purple screen, with a time format toggle and two color modes](screenshots/v1.1.0.jpg) |
| `#130758` | `#901efb` |

The original colors are still there in Hex Time mode.

## How it works

Every color on a screen is a mix of red, green and blue. This clock uses hours for red, minutes for green and seconds for blue, so the color changes every second. The hex code for the current color is shown under the time.

There are two color modes:

- **Full Color** (the default) stretches the time across the full range of color. Red builds through the day, green builds through each hour, and blue builds through each minute. The day starts at black and ends at white.
- **Hex Time** uses the time as the color code. A 24-hour time has six digits, and so does a hex code, so 21:43:30 becomes `#214330`. These colors stay dark because a clock only counts to 23 and 59, while each part of a color code goes up to `ff` (255).

| 9:43:30 PM in | Color |
| --- | --- |
| Full Color | `#e9ba82`, a warm tan |
| Hex Time | `#214330`, a deep green |

### The Full Color formula

```
red   = round(hours   / 23 * 255)
green = round(minutes / 59 * 255)
blue  = round(seconds / 59 * 255)
```

### 12-hour and 24-hour time

In Full Color, the switch in the top corner changes the time between 12-hour and 24-hour. This only changes how the time is written. Colors always follow the 24-hour clock, so 9 AM and 9 PM never look the same.

Hex Time always shows 24-hour time, because that time is the color code.

Your choices are saved in your browser.

The color math is in `src/clockColors.js`.

## Run it locally

You need [Node.js](https://nodejs.org/) (which includes npm) and Git.

1. Clone the repo and go into the folder:

   ```bash
   git clone https://github.com/Briahana-Mauge/Bris-Color-Clock.git
   cd Bris-Color-Clock
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the app:

   ```bash
   npm start
   ```

   It opens at http://localhost:3000.

### If you see `ERR_OSSL_EVP_UNSUPPORTED`

This project uses an older version of Create React App, which can hit this error on Node 17 or newer. On Mac or Linux, start it with this instead:

```bash
NODE_OPTIONS=--openssl-legacy-provider npm start
```

## Built with

- React 16 (Create React App)
- CSS
