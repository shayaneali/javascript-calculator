# JavaScript Calculator

A lightweight web-based calculator built with pure JavaScript, implementing clean UI logic and arithmetic operations.

## Live Demo
https://shayaneali.github.io/javascript-calculator/

## Screenshot
![javascript-calculator screenshot](https://image.thum.io/get/width/1200/https://shayaneali.github.io/javascript-calculator/)

## Tech Stack
- HTML5
- CSS3
- JavaScript (ES6+)

## Features
- Basic arithmetic: add, subtract, multiply, divide, plus exponent support via the ^ button (e.g. 2^3 = 8)
- Percentage button (%) that converts the current entry or result to its percentage (divides by 100), with the conversion shown in the history line
- Percentage calculator mode panel: percent of a number (e.g. 15% of 200 = 30) and percentage increase/decrease between two values (e.g. 80 → 100 = 25% increase), with results shown on the main display and saved to history
- Quadratic equation solver panel: enter a, b and c for ax² + bx + c = 0 to get both real roots (e.g. a=1, b=-5, c=6 → x = 3 or x = 2), one repeated root when the discriminant is zero, or a clear "No real roots" message when it is negative; results go to the main display and history
- BMI calculator mode panel: enter height (cm) and weight (kg) to get your BMI value and category — underweight, healthy weight, overweight or obese (e.g. 170 cm and 65 kg → BMI 22.5, healthy weight); results go to the main display and history
- Currency converter panel with live exchange rates from [frankfurter.app](https://frankfurter.app) (free, no API key; European Central Bank reference rates): enter an amount, pick from/to currencies (USD, EUR, GBP, JPY, AUD, CAD, CHF, CNY, INR, SGD), swap them with one tap, and see the converted amount, the unit rate and the rate date; results go to the main display and history, and a failed fetch shows a clear message instead of breaking the calculator
- Plus/minus button (+/-) that flips the sign of the current entry or result
- Results are rounded to 10 decimal places, so floating-point artefacts like 0.1 + 0.2 display as 0.3 (the history line shows the same rounded value)
- Backspace button (⌫) that deletes the last character of the current entry (an "Error" display is cleared instead), plus a clear button (CLEAR)
- Full keyboard support (type digits/operators, Enter to calculate, Backspace to delete, Escape to clear)
- History list showing the last 5 completed calculations, persisted in localStorage
- Copy history button next to the history toggle: copies all entries in the last-5 history panel as text (one per line) to the clipboard, with brief "Copied" feedback
- Show/hide toggle for the history panel (choice saved in localStorage and restored on load)
- Error handling for invalid input
- Simple, responsive layout
- Memory buttons (MC / MR / M+ / M-) that store, recall and adjust a value against the display
- Square root button (√) that replaces the display with the square root of the current value (Error on negative or invalid input)
- Square button (x²) that replaces the display with the square of the current value (Error on invalid input), with the squaring shown in the history line
- Reciprocal button (1/x) that replaces the display with the reciprocal of the current value (Error on zero or invalid input), with the reciprocal shown in the history line
- Copy result button (COPY) under the display: copies the current display value to the clipboard, with brief "Copied" feedback
- Light and dark theme toggle (dark-green by default; switch to a light theme, choice saved in localStorage)

## Run Locally
Open `index.html` in a browser, or serve with any static server (e.g. VS Code Live Server).
