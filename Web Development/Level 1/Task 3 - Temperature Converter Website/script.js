const temperatureInput = document.getElementById("temperature");

const unitSelect = document.getElementById("unit");

const convertBtn = document.getElementById("convertBtn");

const errorMessage = document.getElementById("errorMessage");

const celsiusResult = document.getElementById("celsiusResult");

const fahrenheitResult = document.getElementById("fahrenheitResult");

const kelvinResult = document.getElementById("kelvinResult");


// Temperature Conversion Function

function convertTemperature() {

    // Get Input Values

    const inputValue = temperatureInput.value.trim();

    const selectedUnit = unitSelect.value;


    // Check Empty Input

    if (inputValue === "") {

        showError("Please enter a temperature value.");

        return;
    }


    // Check Numeric Input

    const temperature = Number(inputValue);

    if (!Number.isFinite(temperature)) {

        showError("Please enter a valid numeric temperature.");

        return;
    }


    // Convert Input Into Celsius First

    let celsius;

    if (selectedUnit === "celsius") {

        celsius = temperature;

    } else if (selectedUnit === "fahrenheit") {

        celsius = (temperature - 32) * 5 / 9;

    } else if (selectedUnit === "kelvin") {

        celsius = temperature - 273.15;

    }


    // Check Absolute Zero

    if (celsius < -273.15) {

        showError(
            "Temperature cannot be below absolute zero (-273.15 °C)."
        );

        return;
    }


    // Convert Celsius Into Other Units

    const fahrenheit = (celsius * 9 / 5) + 32;

    const kelvin = celsius + 273.15;


    // Display Results

    celsiusResult.textContent =
        celsius.toFixed(2) + " °C";

    fahrenheitResult.textContent =
        fahrenheit.toFixed(2) + " °F";

    kelvinResult.textContent =
        kelvin.toFixed(2) + " K";


    // Clear Error Message

    errorMessage.textContent = "";

}


// Error Handling Function

function showError(message) {

    errorMessage.textContent = message;

    celsiusResult.textContent = "-- °C";

    fahrenheitResult.textContent = "-- °F";

    kelvinResult.textContent = "-- K";

}


// Button Click Event

convertBtn.addEventListener("click", convertTemperature);


// Enter Key Support

temperatureInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        convertTemperature();

    }

});


// Clear Error When User Changes Input

temperatureInput.addEventListener("input", function() {

    errorMessage.textContent = "";

});
