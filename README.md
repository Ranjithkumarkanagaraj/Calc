# Ex.06 Design of a Standard Calculator
## Date:09.12.26

## AIM:
To design a web application for a standard calculator with minimum five operations using JavaScript.

## DESIGN STEPS:

### Step 1:
Clone the github repository and create Django admin interface.

### Step 2:
Change settings.py file to allow request from all hosts.

### Step 3:
Use CSS for creating attractive colors.

### Step 4:
Write JavaScript program for implementing five different operations.

### Step 5:
Validate the HTML and CSS code.

### Step 6:
Publish the website in Localhost.

## PROGRAM :
```
calc.html

<html>
    <head>
        <title>Calculator</title>
        <link href="calc.css" rel="stylesheet">
        <script src="script.js"></script>
    </head>
    <body>
        <h1>Ranjithkumar-(26017811)</h1>
        <div class="Calculator">

            <input type="text" id="display" disabled>
            <br><br>

            <button onclick="Append('1')">1</button>
            <button onclick="Append('2')">2</button>
            <button onclick="Append('3')">3</button>
            <button onclick="Append('+')">+</button>

            <br><br>

            <button onclick="Append('4')">4</button>
            <button onclick="Append('5')">5</button>
            <button onclick="Append('6')">6</button>
            <button onclick="Append('-')">-</button>

            <br><br>

            <button onclick="Append('7')">7</button>
            <button onclick="Append('8')">8</button>
            <button onclick="Append('9')">9</button>
            <button onclick="Append('*')">*</button>

            <br><br>

            <button onclick="Append('0')">0</button>
            <button onclick="equalto()">=</button>
            <button onclick="remove()">AC</button>
            <button onclick="Append('/')">/</button>

        </div>
    </body>
</html>

calc.css

.Calculator
{
    border: 2px solid black;
    width: 220px;
    padding: 12px;
    background-color: white;
    box-sizing: border-box;
}

button
{
    border: 1px solid black;
    padding: 3;
}

script.js

function Append(x) {
        document.getElementById("display").value += x;
    }

    function remove() {
        document.getElementById("display").value = "";
    }

    function equalto() {
        var expr = document.getElementById("display").value;
        document.getElementById("display").value = eval(expr);
    }

```
## OUTPUT:
![alt text](image.png)
## RESULT:
The program for designing a standard calculator using HTML, CSS and JavaScript is executed successfully.
