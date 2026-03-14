# 🧠 DOM Manipulation Quiz App (Beginner Project)

A small **JavaScript DOM manipulation project** that allows users to practice questions from different subjects.
This project was built while learning **core JavaScript and DOM manipulation**, so the focus is on understanding how JavaScript interacts with HTML elements.

⚠️ This is an **early learning project**.
A **more improved and structured version is currently in progress**, with better architecture and features.

---

## 📚 What This Project Does

The application allows users to:

* Select a **subject**
* Choose the **number of questions**
* Attempt questions one by one
* Check their answer
* View the **correct answer**
* See the **final score**

The project demonstrates how JavaScript can dynamically control the UI using the **Document Object Model (DOM)**.

---

## 🧩 Concepts Practiced

This project focuses on practicing the fundamentals of DOM manipulation:

* `document.getElementById()`
* `addEventListener()`
* Updating text using `innerText`
* Dynamically showing and hiding elements using CSS
* Handling user input
* Basic program state management
* Using arrays and objects to store structured data
* Navigating through questions using an index

---

## 🗂 Project Structure

Example data structure used in the project:

```javascript
const questions = {
  javascript: [
    { q: "What is DOM?", a: "Document Object Model" },
    { q: "Which keyword declares variable?", a: "let" }
  ],
  science: [
    { q: "H2O is?", a: "Water" }
  ],
  history: [
    { q: "Indian independence year?", a: "1947" }
  ]
};
```

Each subject contains an array of question objects.

---

## ⚙️ How It Works

1️⃣ User selects a **subject and number of questions**

2️⃣ The program slices the required questions

```javascript
questions_practise = [...questions[topic].slice(0, no_of_questions)];
```

3️⃣ Questions are shown one by one

4️⃣ User enters an answer and clicks **Check**

5️⃣ The correct answer and user answer are displayed

6️⃣ User moves to the next question until the quiz ends

7️⃣ Final score is displayed

---

## 💡 What This Project Helped Me Learn

* How JavaScript **controls HTML elements dynamically**
* How to **attach event listeners to buttons**
* Managing simple application **state variables**
* Structuring data using **arrays of objects**
* Building simple interactive UI without frameworks

---

## 🚀 Future Improvements (Next Version)

The upcoming version will include improvements such as:

* Cleaner **modular code structure**
* Better **state management**
* Using **CSS classes instead of inline styles**
* Improved UI/UX
* Better answer validation and scoring
* Code refactoring for readability
* Possibly converting the project into a **component-based architecture**

---

## 🛠 Technologies Used

* HTML
* CSS
* JavaScript
* DOM API

---

## 📌 Note

This project represents an **early step in learning frontend development and DOM manipulation**.
The goal was to understand **how JavaScript interacts with the browser**, rather than build a production-level application.

A **more refined and feature-rich version is currently being developed**.

---

⭐ More improvements coming soon!
