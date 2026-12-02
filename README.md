# ANSH CALC — Advanced Scientific Calculator

**Created by:** Ansh Pandey  
**Project type:** Front-end web application  
**Purpose:** A browser-based calculator with four useful mathematical tools.

## About the project

ANSH CALC is a responsive web application that brings four calculation tools together in one interface. It is built with HTML, CSS and JavaScript, so it can run directly in a modern web browser without installing software or setting up a backend server.

## Features

### 1. Scientific Calculator
- Basic arithmetic: addition, subtraction, multiplication and division
- Trigonometric functions: sin, cos and tan
- Inverse trigonometric functions
- Logarithms, natural logarithm and square root
- Powers, constants (π and e), absolute value and factorial
- Calculation history for the current browser session
- Trigonometric input is interpreted in degrees

### 2. Matrix
- Matrix addition and subtraction
- Matrix multiplication
- Determinant
- Inverse
- Transpose
- Matrix sizes from 2×2 to 5×5

### 3. Statistics
- Count, mean, median and mode
- Minimum, maximum and range
- Population or sample variance
- Standard deviation
- Simple linear regression, correlation coefficient and R-squared

### 4. Converter
- Length
- Mass / weight
- Temperature
- Area
- Volume
- Speed
- Time
- Digital storage

## Technologies used

| Technology | Use in this project |
|---|---|
| HTML5 | Page structure and input controls |
| CSS3 | Dark theme, layout, styling and responsive design |
| JavaScript | Calculator logic, matrix operations, statistics and conversions |

## Project folder structure

```text
ANSH_CALC/
├── index.html   # Page structure and user interface
├── style.css    # Colours, layout and responsive styling
├── script.js    # All calculator and conversion logic
└── README.md    # Project documentation
```

## How to run the project locally

1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html`, or open it with Chrome, Edge or Firefox.
4. Select a module from the top navigation and use its controls.

No build command, package installation or database is required.

## How to publish using GitHub Pages

1. Sign in to GitHub and create a new repository named `ansh-calc`.
2. Keep the repository **Public** if you want anyone to access the deployed website.
3. Upload `index.html`, `style.css`, `script.js` and `README.md` to the repository's root folder.
4. Open **Settings → Pages** in the repository.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and `/ (root)` folder, then save.
7. Wait for GitHub Pages to publish the site. The public URL will be shown in the Pages section. It usually follows this format:

   `https://YOUR-GITHUB-USERNAME.github.io/ansh-calc/`

Replace `YOUR-GITHUB-USERNAME` with your GitHub username.

## Notes and limitations

- This is a front-end project. Calculations happen locally in the browser.
- The calculation history is kept only in the current page session; it is not a permanent account history.
- The converter uses fixed standard unit factors. Currency conversion and live exchange rates are not included.
- Very large values or floating-point calculations may be affected by normal JavaScript number precision.
- The scientific expression evaluator is intended for the calculator's supported mathematical expressions, not arbitrary user-provided code.

## Author

**Ansh Pandey**
