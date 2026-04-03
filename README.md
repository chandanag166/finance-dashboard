# 💰 Finance Dashboard

## 📌 Project Overview

The Finance Dashboard is a responsive web application built using React that allows users to track, manage, and analyze their financial activities.

This project focuses on frontend development concepts such as UI design, component structure, state management, and user interaction without relying on a backend.


## 🎯 Objective

The goal of this project is to create a clean and interactive dashboard that enables users to:

* View financial summaries
* Manage transactions
* Understand spending patterns
* Experience role-based UI behavior



## 🚀 Features

### 📊 1. Dashboard Overview

* Displays **Total Balance, Income, and Expenses**
* Includes:

  * 📈 Line chart for balance trend (time-based visualization)
  * 🥧 Pie chart for spending breakdown (category-based visualization)
* Provides quick financial insights at a glance



### 📋 2. Transactions Management

* View transactions in a structured table with:

  * Date
  * Category
  * Amount
  * Type (Income / Expense)

#### Functionalities:

* 🔍 Search transactions by category
* 🎯 Filter by type (All / Income / Expense)
* ✏️ Edit existing transactions
* 🗑 Delete transactions with confirmation
* ➕ Add new transactions via form



### 👤 3. Role-Based UI (Simulated)

* **Admin**

  * Can Add, Edit, Delete transactions
* **Viewer**

  * Can only view data (no modifications allowed)

Role switching is implemented using a dropdown for demonstration purposes.



### 📊 4. Insights Section

Provides useful financial insights such as:

* Highest spending category
* Monthly expense comparison
* Smart tips to improve savings


## 🧠 State Management

* Managed using **React Hooks (useState, useContext)**
* Centralized transaction data using **Context API**
* Handles:

  * Transactions list
  * Filters and search input
  * Role selection



## 🎨 UI & UX Design

* Clean and minimal design for better readability
* Sidebar-based navigation for easy access
* Responsive layout:

  * Works on desktop, tablet, and mobile
* Smooth user interactions and intuitive flow



## ⚙️ Tech Stack

| Technology   | Usage                |
| ------------ | -------------------- |
| React        | Frontend framework   |
| React Router | Navigation & routing |
| Tailwind CSS | Styling              |
| Recharts     | Data visualization   |
| Context API  | State management     |



## 📂 Project Structure

```
src/
│
├── components/
│   ├── dashboard/
│   ├── transactions/
│   ├── layout/
│   └── Insights/
│
├── pages/
│   ├── Dashboard.jsx
│   ├── AddTransaction.jsx
│   ├── EditTransaction.jsx
│   ├── TransactionsPage.jsx
│   └── InsightsPage.jsx
│
├── context/
│   └── TransactionContext.jsx
│
├── App.jsx
├── main.jsx
```


## ▶️ Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Run Development Server

```bash
npm run dev
```

### 3. Open in Browser

```
http://localhost:5173
```


## 📌 Key Highlights

* Fully frontend-based (no backend required)
* Modular component structure
* Interactive charts and data handling
* Role-based UI simulation
* Clean and responsive design



## 🔮 Future Enhancements (Optional)

* Data persistence using localStorage or API
* Advanced filtering and sorting
* Export transactions (CSV/JSON)
* Dark mode support
* Authentication system



## ✅ Conclusion

This project demonstrates strong understanding of frontend development concepts including:

* Component-based architecture
* State management
* UI/UX design principles
* Responsive layouts
* Interactive data visualization

It fulfills all core requirements of a finance dashboard and provides a solid foundation for further enhancements.


