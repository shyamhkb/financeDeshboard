FINANCES DASHBOARD 
This is a simple Finance Dashboard Web App made using React and Tailwind CSS (CDN).
It help users to track their income and expenses, see charts, and understand their financial condition easily.

FAETURES
DASHBOARD 

Shows total Income
Shows total Expenses
Shows current Balance


CHARTS

Balance Trend (Line Chart)
Spending Breakdown (Pie Chart)


INSIGHTS

Monthly comparison (basic idea)
Highest spending category
Simple message:

If spending is more → warning
If income is more → good condition




ROLE BASED ACCESS

ADMIN

Can add transactions
Can edit transactions


VIEWER

Can only view data

DARK MODE

Button to switch between Light and Dark mode
UI automatically adjusts colors


TECH USE

React (with useState)
Tailwind CSS (CDN)
Recharts (for charts)
Framer Motion (for animation)


DEPENDENCIES
npm install recharts
npm install framer-motion

WE DON'T INSTALL TAILWIND BECAUSE WE USE TAILWIND (CDN) METHOD

CDN USE
Tailwind directly used in html
<script src="https://cdn.tailwindcss.com"></script>


HOW TO RUN

Install packages:

npm install

START PROJECT

npm run dev

OPEN IN BROWSER

http://localhost:5173


📁 PROJECT STRUCTRE
src/
 ├── components/
 │   ├── SummaryCard.jsx
 │   ├── TransactionList.jsx
 │   ├── Charts.jsx
 │   ├── Insights.jsx
 │   ├── RoleSwitcher.jsx
 │
 ├── data/
 │   └── data.js
 │
 ├── App.jsx
 └── main.jsx


APPROACH

Used useState to store and manage data
Used filter and reduce to calculate income and expenses from transactions
Divided the application into different components for each part
Controlled the UI based on user roles (Admin / Viewer)
Implemented dark mode toggle
Used Recharts for data visualization (charts)


PROBLEM FIXED
 

Transactions were showing twice

Reason: The component was being rendered twice

Fix: Removed the extra <TransactionList /> component
Dark mode was not working
Fix:
Added proper Tailwind classes:
bg-white dark:bg-gray-800 text-black dark:text-white


Edit button was not working
Fix:
Passed the required props:
setShowForm
setEditData


OUTPUT

Dashboard UI
Charts
Transaction list
Admin control
Dark mode


FUTURE WORK

Delete transaction
Have to add backend 
Login system
Save data (database)


AUTHOR
Arpit Kumar 

CONCLUSION
This is a basic finance dashboard frontend project
which covers React concepts, UI design, charts, and simple logic.
Recommended for learning and practicing