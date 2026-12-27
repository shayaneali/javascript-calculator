let display = document.getElementById("display");

    function press(value) {
        display.innerText += value;
    }

    // Pi: appends the value of Math.PI to the current expression,
    // so it can be used in calculations (e.g. 2 x π = 6.2831853072).
    function pressPi() {
        press(String(Math.PI));
    }

    // Result precision: results display rounded to the chosen number of
    // decimal places (2 or 4, switched with the 2 dp / 4 dp toggle above
    // the keypad). Rounding here also keeps binary floating-point
    // artefacts (e.g. 0.1 + 0.2 = 0.30000000000000004) from showing.
    // The choice is saved in localStorage and restored on load.
    const ROUND_KEY = "calc_result_decimals";
    let resultDecimals = 2;
    try {
        const savedDecimals = Number(localStorage.getItem(ROUND_KEY));
        if (savedDecimals === 2 || savedDecimals === 4) resultDecimals = savedDecimals;
    } catch (e) {}
    function roundResult(value) {
        return typeof value === 'number' && Number.isFinite(value)
            ? parseFloat(value.toFixed(resultDecimals))
            : value;
    }
    // Rounding toggle: switches result display between 2 and 4 decimal
    // places. It applies to the next calculation; a number already on
    // the display is re-rounded to the new precision where possible.
    function toggleRounding() {
        resultDecimals = resultDecimals === 2 ? 4 : 2;
        try { localStorage.setItem(ROUND_KEY, String(resultDecimals)); } catch (e) {}
        renderRoundBtn();
        const current = Number(display.innerText.trim());
        if (display.innerText.trim() && Number.isFinite(current)) {
            display.innerText = String(roundResult(current));
        }
    }
    function renderRoundBtn() {
        const btn = document.getElementById("roundBtn");
        if (!btn) return;
        btn.textContent = resultDecimals + " dp";
        btn.setAttribute("aria-pressed", resultDecimals === 4 ? "true" : "false");
        btn.title = "Result precision: " + resultDecimals + " decimal places (tap for " + (resultDecimals === 2 ? 4 : 2) + ")";
    }
    renderRoundBtn();

    function calculate() {
        const expr = display.innerText.trim();
        if (!expr) return;
        try {
            // ^ is an exponent operator: convert it to JS ** before evaluating
            // (e.g. 2^3 becomes 2**3 = 8). The history line keeps the original ^.
            const result = roundResult(eval(expr.replace(/\^/g, '**')));
            display.innerText = result;
            // Keep the last 5 completed calculations, persisted in localStorage.
            addToHistory(expr + " = " + result);
        } catch {
            display.innerText = "Error";
        }
    }

    
    // Square root: replaces the display with the square root of the
    // current value; Error on negative or invalid input.
    function sqrtDisplay() {
        const raw = display.innerText.trim();
        const value = Number(raw);
        if (!raw || Number.isNaN(value) || value < 0) {
            display.innerText = "Error";
            return;
        }
        const result = roundResult(Math.sqrt(value));
        display.innerText = String(result);
        document.getElementById("history").innerText = "√(" + raw + ") = " + result;
    }

    // Square: replaces the display with the square of the
    // current value; Error on invalid input. The history line
    // shows the squaring, e.g. 5² = 25.
    function squareDisplay() {
        const raw = display.innerText.trim();
        const value = Number(raw);
        if (!raw || Number.isNaN(value)) {
            display.innerText = "Error";
            return;
        }
        const result = roundResult(value * value);
        display.innerText = String(result);
        document.getElementById("history").innerText = raw + "² = " + result;
    }

    // Cube: replaces the display with the cube of the
    // current value; Error on invalid input. The history line
    // shows the cubing, e.g. 5³ = 125.
    function cubeDisplay() {
        const raw = display.innerText.trim();
        const value = Number(raw);
        if (!raw || Number.isNaN(value)) {
            display.innerText = "Error";
            return;
        }
        const result = roundResult(value * value * value);
        display.innerText = String(result);
        document.getElementById("history").innerText = raw + "³ = " + result;
    }

    // 10^x: replaces the display with 10 raised to the power of the
    // current value; Error on invalid input. The history line
    // shows the power, e.g. 10^2 = 100.
    function pow10Display() {
        const raw = display.innerText.trim();
        const value = Number(raw);
        if (!raw || Number.isNaN(value)) {
            display.innerText = "Error";
            return;
        }
        const result = roundResult(Math.pow(10, value));
        display.innerText = String(result);
        document.getElementById("history").innerText = "10^" + raw + " = " + result;
    }

    // Log base 10: replaces the display with log₁₀ of the current
    // value; Error on empty, non-numeric or non-positive input.
    // The history line shows the log, e.g. log₁₀(100) = 2.
    function log10Display() {
        const raw = display.innerText.trim();
        const value = Number(raw);
        if (!raw || Number.isNaN(value) || value <= 0) {
            display.innerText = "Error";
            return;
        }
        const result = roundResult(Math.log10(value));
        display.innerText = String(result);
        document.getElementById("history").innerText = "log₁₀(" + raw + ") = " + result;
    }

    // Reciprocal: replaces the display with the reciprocal of the
    // current value; Error on zero or invalid input. The history line
    // shows the reciprocal, e.g. 1/4 = 0.25.
    function reciprocalDisplay() {
        const raw = display.innerText.trim();
        const value = Number(raw);
        if (!raw || Number.isNaN(value) || value === 0) {
            display.innerText = "Error";
            return;
        }
        const result = roundResult(1 / value);
        display.innerText = String(result);
        document.getElementById("history").innerText = "1/" + raw + " = " + result;
    }

    // Factorial: replaces the display with the factorial of the
    // current value; Error on empty, non-integer, negative or
    // too-large input (170! is the largest factorial that fits in
    // a double — 171! overflows to Infinity). The history line
    // shows the factorial, e.g. 5! = 120.
    function factorialDisplay() {
        const raw = display.innerText.trim();
        const value = Number(raw);
        if (!raw || Number.isNaN(value) || !Number.isInteger(value) || value < 0 || value > 170) {
            display.innerText = "Error";
            return;
        }
        let result = 1;
        for (let i = 2; i <= value; i++) result *= i;
        result = roundResult(result);
        display.innerText = String(result);
        document.getElementById("history").innerText = raw + "! = " + result;
    }

    // Percentage: converts the current entry/result to its percentage
    // (divides by 100) and shows the conversion in the history line.
    // Non-numeric displays ("Error", expressions) are ignored.
    function percentDisplay() {
        const raw = display.innerText.trim();
        const value = Number(raw);
        if (!raw || Number.isNaN(value)) return;
        const result = roundResult(value / 100);
        display.innerText = String(result);
        document.getElementById("history").innerText = raw + "% = " + result;
    }

    // Plus/minus toggle: flips the sign of the current entry or result.
    // Non-numeric displays ("Error", expressions) are ignored.
    function toggleSign() {
        const raw = display.innerText.trim();
        const value = Number(raw);
        if (!raw || Number.isNaN(value)) return;
        display.innerText = String(roundResult(-value));
    }

    // Backspace (⌫ button and keyboard Backspace): deletes the last
    // character of the current entry. An "Error" display is cleared
    // outright instead of being sliced to "Erro"; a calculated result
    // is treated as an editable entry, so deleting from it just edits it.
    function removeChar() {
        const current = display.innerText;
        if (!current || current === "Error") {
            display.innerText = "";
            return;
        }
        display.innerText = current.slice(0, -1);
    }

    function clearDisplay() {
        display.innerText = "";
    }

    // Copy the current display value to the clipboard, with brief
    // "Copied" feedback on the button. Empty display or "Error" is ignored.
    // Falls back to a hidden textarea when the Clipboard API is unavailable.
    function copyResult() {
        const value = display.innerText.trim();
        if (!value || value === "Error") return;
        const btn = document.getElementById("copyBtn");
        const showCopied = () => {
            if (!btn) return;
            const original = btn.innerText;
            btn.innerText = "✓ COPIED";
            setTimeout(() => { btn.innerText = original; }, 1500);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(value).then(showCopied).catch(() => fallbackCopyText(value, showCopied));
        } else {
            fallbackCopyText(value, showCopied);
        }
    }

    function fallbackCopyText(text, done) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
        if (done) done();
    }

    // Memory: MC clears, MR recalls (replacing the display),
    // M+ adds the displayed value, M- subtracts it.
    // Non-numeric displays ("Error", empty) are ignored by M+/M-.
    let memory = 0;

    function memoryClear() {
        memory = 0;
    }

    function memoryRecall() {
        display.innerText = String(memory);
    }

    function memoryAdd() {
        const value = parseFloat(display.innerText);
        if (!isNaN(value)) memory += value;
    }

    function memorySubtract() {
        const value = parseFloat(display.innerText);
        if (!isNaN(value)) memory -= value;
    }

    // Keyboard support: digits/operators type, Enter calculates,
    // Backspace deletes, Escape clears. "?" opens the shortcuts help;
    // while the help modal is open, keys do not type and Escape closes it.
    document.addEventListener("keydown", function (e) {
        // Typing in a panel input (converters, percentage, quadratic)
        // must not also type into the main calculator display.
        if (e.target && ["INPUT", "SELECT", "TEXTAREA"].includes(e.target.tagName)) return;
        var helpModal = document.getElementById("helpModal");
        var helpOpen = helpModal && !helpModal.classList.contains("hidden");
        if (e.key === "?") {
            openHelp();
            return;
        }
        if (helpOpen) {
            if (e.key === "Escape") closeHelp();
            return;
        }
        if (/^[0-9.]$/.test(e.key) || "+-*/^".includes(e.key)) {
            press(e.key);
        } else if (e.key === "%") {
            percentDisplay();
        } else if (e.key === "!") {
            factorialDisplay();
        } else if (e.key === "Enter" || e.key === "=") {
            e.preventDefault();
            calculate();
        } else if (e.key === "Backspace") {
            removeChar();
        } else if (e.key === "Escape") {
            clearDisplay();
        }
    });

    // Keyboard shortcuts help modal: opened by the "? Help" button or the
    // "?" key, closed by the X button, a click outside the card, or Escape.
    function openHelp() {
        document.getElementById("helpModal").classList.remove("hidden");
    }
    function closeHelp() {
        document.getElementById("helpModal").classList.add("hidden");
    }
    document.getElementById("helpModal").addEventListener("click", function (e) {
        if (e.target === this) closeHelp();
    });
    // Light and dark theme toggle: dark-green is the default, the choice
    // is saved in localStorage and restored on load.
    const THEME_KEY = "calc_theme";
    function applyTheme(theme) {
        const light = theme === "light";
        document.body.classList.toggle("light", light);
        const btn = document.getElementById("themeBtn");
        if (btn) btn.textContent = light ? "🌙 Dark" : "☀️ Light";
    }
    function toggleTheme() {
        const next = document.body.classList.contains("light") ? "dark" : "light";
        try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
        applyTheme(next);
    }
    (function loadTheme() {
        let saved = "dark";
        try { saved = localStorage.getItem(THEME_KEY) === "light" ? "light" : "dark"; } catch (e) {}
        applyTheme(saved);
    })();

    // Last-5 history list, persisted in localStorage and restored on load.
    const HISTORY_KEY = "calc_history";
    function getHistoryItems() {
        let items = [];
        try { items = JSON.parse(localStorage.getItem(HISTORY_KEY)) || []; } catch (e) { items = []; }
        return items;
    }
    function renderHistory() {
        const el = document.getElementById("history");
        if (!el) return;
        const items = getHistoryItems();
        el.innerHTML = "";
        items.forEach(text => {
            const line = document.createElement("div");
            line.textContent = text;
            el.appendChild(line);
        });
    }
    function addToHistory(entry) {
        const items = [entry, ...getHistoryItems()].slice(0, 5);
        localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
        renderHistory();
    }
    renderHistory();

    // Copy history: copies all entries in the last-5 history panel as
    // text (one per line) to the clipboard, with brief "Copied" feedback
    // on the button. Empty history is ignored. Falls back to a hidden
    // textarea when the Clipboard API is unavailable.
    function copyHistory() {
        const items = getHistoryItems();
        if (items.length === 0) return;
        const text = items.join("\n");
        const btn = document.getElementById("copyHistoryBtn");
        const showCopied = () => {
            if (!btn) return;
            const original = btn.innerText;
            btn.innerText = "✓ Copied";
            setTimeout(() => { btn.innerText = original; }, 1500);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(showCopied).catch(() => fallbackCopyText(text, showCopied));
        } else {
            fallbackCopyText(text, showCopied);
        }
    }

    // Clear history: empties the last-5 history list (localStorage and
    // the panel) with brief "Cleared" feedback on the button. Empty
    // history is ignored.
    function clearHistory() {
        const items = getHistoryItems();
        if (items.length === 0) return;
        try { localStorage.removeItem(HISTORY_KEY); } catch (e) {}
        renderHistory();
        const btn = document.getElementById("clearHistoryBtn");
        if (btn) {
            const original = btn.innerText;
            btn.innerText = "✓ Cleared";
            setTimeout(() => { btn.innerText = original; }, 1500);
        }
    }

    // Show/hide toggle for the last-5 history panel; the choice is
    // saved in localStorage and restored on load (shown by default).
    const HISTORY_VISIBLE_KEY = "calc_history_visible";
    function applyHistoryVisibility(visible) {
        const el = document.getElementById("history");
        if (el) el.style.display = visible ? "" : "none";
        const btn = document.getElementById("historyBtn");
        if (btn) btn.textContent = visible ? "Hide history" : "Show history";
    }
    function toggleHistory() {
        let visible = true;
        try { visible = localStorage.getItem(HISTORY_VISIBLE_KEY) !== "hidden"; } catch (e) {}
        visible = !visible;
        try { localStorage.setItem(HISTORY_VISIBLE_KEY, visible ? "shown" : "hidden"); } catch (e) {}
        applyHistoryVisibility(visible);
    }
    (function loadHistoryVisibility() {
        let visible = true;
        try { visible = localStorage.getItem(HISTORY_VISIBLE_KEY) !== "hidden"; } catch (e) {}
        applyHistoryVisibility(visible);
    })();

// Trig (degrees), natural log, random number, length/weight converters, memory display.
function currentValue(){const v=Number(display.innerText.trim());return display.innerText.trim()&&Number.isFinite(v)?v:NaN;}
function setResult(label,value){if(!Number.isFinite(value)){display.innerText="Error";return;}const r=roundResult(value);display.innerText=String(r);document.getElementById("history").innerText=label+" = "+r;}
function trigDisplay(fn){const v=currentValue();if(Number.isNaN(v)){display.innerText="Error";return;}setResult(fn+"("+v+"°)",Math[fn](v*Math.PI/180));}
function lnDisplay(){const v=currentValue();if(!(v>0)){display.innerText="Error";return;}setResult("ln("+v+")",Math.log(v));}
function randomDisplay(){setResult("Random",Math.random());}
function convertLength(){const v=Number(document.getElementById("lengthInput").value);const f={m:1,ft:0.3048,km:1000,mi:1609.344};const from=document.getElementById("lengthFrom").value,to=document.getElementById("lengthTo").value;if(!Number.isFinite(v))return;const r=v*f[from]/f[to];document.getElementById("lengthResult").textContent="= "+roundResult(r)+" "+to;display.innerText=String(roundResult(r));}
function convertWeight(){const v=Number(document.getElementById("weightInput").value);const from=document.getElementById("weightFrom").value,to=document.getElementById("weightTo").value;if(!Number.isFinite(v))return;const kg=from==="kg"?v:v*0.45359237;const r=to==="kg"?kg:kg/0.45359237;document.getElementById("weightResult").textContent="= "+roundResult(r)+" "+to;display.innerText=String(roundResult(r));}
function convertTemperature(){const raw=document.getElementById("tempInput").value.trim();const v=Number(raw);const from=document.getElementById("tempFrom").value,to=document.getElementById("tempTo").value;const out=document.getElementById("tempResult");if(raw===""||!Number.isFinite(v)){out.textContent="Enter a temperature";return;}const r=from===to?v:(from==="C"?v*9/5+32:(v-32)*5/9);out.textContent="= "+roundResult(r)+" °"+to;display.innerText=String(roundResult(r));}
function updateMemoryDisplay(){const el=document.getElementById("memoryDisplay");if(el)el.textContent="Memory: "+memory;}
document.querySelectorAll(".btns button").forEach(b=>{if(["MC","MR","M+","M-"].includes(b.textContent.trim()))b.addEventListener("click",updateMemoryDisplay);});
updateMemoryDisplay();


// Percentage calculator mode: percent of a number, and percentage
// increase/decrease between two values. Results also go to the main
// display, like the length/weight/temperature converters above.
function calculatePercentOf() {
    const percentRaw = document.getElementById("percentInput").value.trim();
    const numberRaw = document.getElementById("percentOfInput").value.trim();
    const percent = Number(percentRaw);
    const number = Number(numberRaw);
    const out = document.getElementById("percentOfResult");
    if (percentRaw === "" || numberRaw === "" || !Number.isFinite(percent) || !Number.isFinite(number)) {
        out.textContent = "Enter a percent and a number";
        return;
    }
    const result = roundResult(percent / 100 * number);
    out.textContent = "= " + result;
    display.innerText = String(result);
    addToHistory(percent + "% of " + number + " = " + result);
}

function calculatePercentChange() {
    const fromRaw = document.getElementById("changeFromInput").value.trim();
    const toRaw = document.getElementById("changeToInput").value.trim();
    const from = Number(fromRaw);
    const to = Number(toRaw);
    const out = document.getElementById("percentChangeResult");
    if (fromRaw === "" || toRaw === "" || !Number.isFinite(from) || !Number.isFinite(to)) {
        out.textContent = "Enter both values";
        return;
    }
    if (from === 0) {
        out.textContent = "Cannot calculate percentage change from 0";
        return;
    }
    const change = roundResult((to - from) / Math.abs(from) * 100);
    const label = change > 0 ? "increase" : change < 0 ? "decrease" : "no change";
    out.textContent = "= " + Math.abs(change) + "% " + label;
    display.innerText = String(change);
    addToHistory(from + " → " + to + " = " + Math.abs(change) + "% " + label);
}

// Quadratic equation solver: enter a, b and c for ax² + bx + c = 0.
// Shows both real roots, one repeated root when the discriminant is
// zero, and a clear message when there are no real roots. The result
// also goes to the main display and the history list.
function solveQuadratic() {
    const raws = ["quadAInput", "quadBInput", "quadCInput"]
        .map(id => document.getElementById(id).value.trim());
    const [a, b, c] = raws.map(Number);
    const out = document.getElementById("quadraticResult");
    if (raws.some(raw => raw === "") || ![a, b, c].every(Number.isFinite)) {
        out.textContent = "Enter values for a, b and c";
        return;
    }
    if (a === 0) {
        out.textContent = "a cannot be 0 — that is not a quadratic equation";
        return;
    }
    const discriminant = b * b - 4 * a * c;
    const equation = a + "x² + " + b + "x + " + c + " = 0";
    if (discriminant < 0) {
        out.textContent = "No real roots (discriminant = " + roundResult(discriminant) + ")";
        addToHistory(equation + " → no real roots");
        return;
    }
    if (discriminant === 0) {
        const root = roundResult(-b / (2 * a));
        out.textContent = "One repeated root: x = " + root;
        display.innerText = String(root);
        addToHistory(equation + " → x = " + root);
        return;
    }
    const sqrtDisc = Math.sqrt(discriminant);
    const root1 = roundResult((-b + sqrtDisc) / (2 * a));
    const root2 = roundResult((-b - sqrtDisc) / (2 * a));
    out.textContent = "x = " + root1 + " or x = " + root2;
    display.innerText = root1 + ", " + root2;
    addToHistory(equation + " → x = " + root1 + ", " + root2);
}

// BMI calculator mode: height in centimetres and weight in kilograms.
// BMI = kg / (height in metres)², shown to one decimal place with its
// category. The result also goes to the main display and history.
function calculateBmi() {
    const heightRaw = document.getElementById("bmiHeightInput").value.trim();
    const weightRaw = document.getElementById("bmiWeightInput").value.trim();
    const heightCm = Number(heightRaw);
    const weightKg = Number(weightRaw);
    const out = document.getElementById("bmiResult");
    if (heightRaw === "" || weightRaw === "" || !Number.isFinite(heightCm) || !Number.isFinite(weightKg)) {
        out.textContent = "Enter your height and weight";
        return;
    }
    if (heightCm < 50 || heightCm > 300 || weightKg < 2 || weightKg > 500) {
        out.textContent = "Enter a realistic height (50–300 cm) and weight (2–500 kg)";
        return;
    }
    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);
    const category = bmi < 18.5 ? "Underweight"
        : bmi < 25 ? "Healthy weight"
        : bmi < 30 ? "Overweight"
        : "Obese";
    const shown = bmi.toFixed(1);
    out.textContent = "BMI = " + shown + " (" + category + ")";
    display.innerText = shown;
    addToHistory("BMI: " + weightKg + " kg, " + heightCm + " cm = " + shown + " (" + category + ")");
}

// Currency converter with live exchange rates from frankfurter.app
// (free, no API key; European Central Bank reference rates). A failed
// fetch shows a clear message instead of breaking the calculator, and
// converting a currency to itself needs no network call at all.
function swapCurrencies() {
    const from = document.getElementById("currencyFrom");
    const to = document.getElementById("currencyTo");
    const previousFrom = from.value;
    from.value = to.value;
    to.value = previousFrom;
}

function formatCurrency(amount, code) {
    try {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: code,
            maximumFractionDigits: 2
        }).format(amount);
    } catch (e) {
        return amount.toFixed(2) + " " + code;
    }
}

async function convertCurrency() {
    const amountRaw = document.getElementById("currencyAmountInput").value.trim();
    const amount = Number(amountRaw);
    const from = document.getElementById("currencyFrom").value;
    const to = document.getElementById("currencyTo").value;
    const out = document.getElementById("currencyResult");
    const btn = document.getElementById("currencyConvertBtn");
    if (amountRaw === "" || !Number.isFinite(amount) || amount < 0) {
        out.textContent = "Enter an amount to convert";
        return;
    }
    if (from === to) {
        out.textContent = formatCurrency(amount, from) + " = " + formatCurrency(amount, to);
        display.innerText = String(roundResult(amount));
        addToHistory(amount + " " + from + " = " + roundResult(amount) + " " + to);
        return;
    }
    btn.disabled = true;
    out.textContent = "Fetching live rate…";
    try {
        const url = "https://api.frankfurter.app/latest?amount=" + encodeURIComponent(amount)
            + "&from=" + encodeURIComponent(from)
            + "&to=" + encodeURIComponent(to);
        const response = await fetch(url);
        if (!response.ok) throw new Error("Rate request failed (" + response.status + ")");
        const data = await response.json();
        const converted = data && data.rates ? Number(data.rates[to]) : NaN;
        if (!Number.isFinite(converted)) throw new Error("No rate returned for " + to);
        const rateNote = amount > 0
            ? "  (1 " + from + " = " + (converted / amount).toFixed(4) + " " + to
                + (data.date ? ", rate date " + data.date : "") + ")"
            : "";
        out.textContent = formatCurrency(amount, from) + " = " + formatCurrency(converted, to) + rateNote;
        display.innerText = String(roundResult(converted));
        addToHistory(amount + " " + from + " = " + roundResult(converted) + " " + to);
    } catch (e) {
        out.textContent = "Could not fetch live exchange rates — check your connection and try again.";
    } finally {
        btn.disabled = false;
    }
}
