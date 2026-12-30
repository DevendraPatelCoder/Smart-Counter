const floorLimit = 0;
const targetLimit = 10;
const storageKey = "Counter"
const numCounter = document.querySelector(".counter");
const cheerMsg = document.querySelector(".cheer-msg");
const btnCard = document.querySelector(".btn-card");
const progressMsg = document.querySelector(".progress-txt");
const progressValue = document.querySelector(".progress-value");



// Gaurd function this function will check the values from localStorage for everytype user.
function loadCount() {
    // Reading the value from localstorage.
    const raw = localStorage.getItem(storageKey)

    // Reading value like if value is null or if value is empty after trimming then it will return floorLimit which is 0.
    if (raw === null || raw.trim() === "") {
        return floorLimit
    }

    // Converting value into the number after trimming the value.
    const num = Number(raw.trim())

    // !Number.isFinite(num)  this will caught the type of the value like if 42 so this is right and if value is "abc" then i will stop the code return the floorLimit.
    if (!Number.isFinite(num) || num < floorLimit) {
        return floorLimit
    }

    return Math.floor(num)
}

let count = loadCount()


// Validates and clamps the count before saving it to localStorage.
function saveCount(value) {
    // Declaring a variable.
    let safeValue;

    // Reject non-finite values or anything below the floor limit.
    if (!Number.isFinite(value) || value < floorLimit) {
        safeValue = floorLimit;
    } else {
        safeValue = Math.floor(value)
    }

    // Store the sanitized value as a string.
    localStorage.setItem(storageKey, String(safeValue));
}



// Central state updater that validates, clamps, saves, and updates count.
function setCount(nextValue) {
    // Hold the sanitized value before mutating app state.
    let cleanValue;

    // Reject non-finite values or anything below the floor limit.
    if (!Number.isFinite(nextValue) || nextValue < floorLimit) {
        cleanValue = floorLimit;
    } else {
        // Round valid numbers down to a clean integer.
        cleanValue = Math.floor(nextValue);
    }

    // Update the outer count variable (avoid re-declaring with let).
    count = cleanValue;

    // Persist the updated state to localStorage.
    saveCount(count);

    // Updating value and Progress bar and messages.
    render()
}


// Increases the counter by one through the central state updater.
function increment() {
    setCount(count + 1)
}

// Decreases the counter by one without crossing floorLimit.
function decrement() {
    setCount(count - 1)
}

// Resets the counter back to floorLimit.
function resetCount() {
    setCount(floorLimit)
}


// Syncs the DOM elements with the current count and targetLimit state.
function render() {
    // 1. Update the main counter display text.
    numCounter.textContent = String(count);

    // 2. Calculate progress percentage and cap it at 100% so the bar never overflows.
    const percent = Math.min(100, (count / targetLimit) * 100);

    // 3. Apply the calculated percentage to the progress bar width.
    progressValue.style.width = `${percent}%`;

    // 4. Compute remaining steps, clamped at 0 if count has already passed targetLimit.
    const remaining = Math.max(0, targetLimit - count);

    // 5. Show exact progress against the dynamic targetLimit.
    progressMsg.textContent = `Milestone Progress: ${count}/${targetLimit}`;

    // 6. Switch between encouragement and milestone-unlocked feedback.
    if (count >= targetLimit) {
        cheerMsg.textContent = `⯎ Milestone unlocked! ${count} reached.`;
    } else {
        cheerMsg.textContent = `⯎ Keep going! ${remaining} more to Milestone`;
    }
}



btnCard?.addEventListener('click', (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const action = button.dataset.action?.trim();

    if (action === "increment") {
        return increment();
    } else if (action === "decrement") {
        return decrement();
    } else if (action === "reset") {
        return resetCount();
    }

})

render()
