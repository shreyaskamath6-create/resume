<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Factorial Calculator</title>
    <script>
        function factorialcalc() {
            // Get the user input through a prompt
            let number = parseInt(prompt("Enter a number. I'll calculate its factorial:", "Whole numbers bigger than zero, please"));

            // Check if the input is valid
            if (isNaN(number) || number < 0) {
                alert("Please enter a valid whole number greater than or equal to 0.");
                return;
            }

            // Calculate factorial
            let factorial = 1;
            for (let i = 1; i <= number; i++) {
                factorial *= i;
            }

            // Display the result
            alert("The factorial of " + number + " is " + factorial);
        }
    </script>
</head>
<body>
    <form>
        <!-- Button to trigger the factorial function -->
        <input type="button" value="Calculate Factorial" onclick="factor
