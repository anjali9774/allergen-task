# Allergen Label Displayer

This is a full-stack web application that allows users to upload an Excel file containing recipes and ingredients, fetch allergen information for each ingredient using a provided API, and display allergen details grouped by recipe.

The solution focuses on correct functionality, robustness, and clear data handling, without spending time on animations or advanced UI effects.

--------------------------------------------------------------------

README REQUIREMENTS

1. Setup Instructions
2. Solution Explanation

--------------------------------------------------------------------

1. SETUP INSTRUCTIONS

Prerequisites:
- Node.js (v16 or above)
- npm
- Internet connection (required for allergen API)

--------------------------------------------------

Backend Setup:

1. Open a terminal and navigate to the backend folder:
   cd backend

2. Install backend dependencies:
   npm install

3. Start the backend server:
   node server.js

The backend will start on:
http://localhost:5000

The backend is responsible for:
- Accepting Excel file uploads
- Parsing and normalizing Excel data
- Grouping ingredients by recipe
- Communicating with the allergen API

--------------------------------------------------

Frontend Setup:

1. Open a new terminal and navigate to the frontend folder:
   cd frontend

2. Install frontend dependencies:
   npm install

3. Start the frontend application:
   npm start

The frontend will start on:
http://localhost:3000

--------------------------------------------------

How to Upload an Excel File:

1. Open the application in the browser
2. Use the “Upload Excel File” button
3. Upload a .xlsx file with the following format:

   Product | Ingredients
   ---------------------
   Margherita Pizza | Dough
   Margherita Pizza | Tomato Sauce
   Margherita Pizza | Mozzarella Cheese
   Veg Burger | Bun

Notes:
- Each row represents one ingredient
- Multiple rows can belong to the same recipe
- Recipes are automatically grouped by name
- Incorrect or missing data is handled gracefully

--------------------------------------------------

How to Navigate the UI to View Results:

1. Upload the Excel file
2. A list of recipes appears in the UI
3. Click on a recipe name
4. The application displays:
   - Recipe name
   - List of ingredients
   - Identified allergens
   - Unrecognized ingredients
   - Warnings for potential allergens

--------------------------------------------------------------------

2. SOLUTION EXPLANATION

Approach:

Server Creation and File Upload Handling:
- A Node.js and Express server is used
- Excel files are uploaded as multipart form data
- The xlsx library is used to parse Excel files
- Rows are grouped by recipe name so that each recipe appears only once
- Ingredients are cleaned and normalized before sending data to the frontend

--------------------------------------------------

API Integration:
- For each ingredient, the frontend calls the provided allergen API endpoint
- If the ingredient is recognized, allergen data is returned
- If the ingredient is not recognized, it is added to the unrecognized list
- API failures are handled without breaking the application

--------------------------------------------------

UI Rendering and State Management:
- Built using React functional components
- State is managed using useState and useEffect hooks
- UI updates dynamically after file upload and recipe selection
- Defensive rendering is used to prevent runtime errors caused by malformed input

--------------------------------------------------

Warnings Generation:
- Warnings are generated on the frontend
- Each warning combines the ingredient name with detected allergens
- Example warning:
  “Mozzarella Cheese contains Milk, which is a common allergen.”

--------------------------------------------------------------------

Potential Improvements:

Scaling and Optimisation:
- Batch allergen API calls using Promise.all
- Cache allergen results for repeated ingredients
- Improve handling of very large Excel files

Backend Enhancements:
- Validate Excel schema before processing
- Add file size and row limits
- Add logging and monitoring

UI Enhancements:
- Add loading indicators for API calls
- Add search and filtering for recipes
- Allow exporting allergen results as CSV or PDF

--------------------------------------------------------------------

Conclusion:

This application provides a clean and reliable solution for processing recipe data from Excel files and identifying allergens, with a strong focus on functional correctness, clear data presentation, and robust error handling.
