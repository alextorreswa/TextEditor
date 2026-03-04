# 📝 Simple Text Editor with Undo (Stack-Based)

## 📌 Overview

This project implements a simple text editor that supports:

-   Adding a character
-   Deleting the last character
-   Undoing the last operation

The undo functionality is implemented using a **stack data structure
(LIFO)**.

This project simulates a technical interview scenario and demonstrates:

-   Proper use of stacks
-   Object-oriented design
-   Unit testing (normal + edge cases)
-   Time and space complexity analysis
-   Clear communication of algorithmic decisions

------------------------------------------------------------------------

## 🧠 Problem Description

We are building a simple text editor that:

1.  Adds a character to the end of the text.
2.  Deletes the last character.
3.  Supports undo functionality using a stack.
4.  Displays the current state of the text after each operation.

------------------------------------------------------------------------

## 🏗️ Design Approach

### Data Structures Used

-   **String** → Stores the current text.
-   **Stack (Array)** → Stores `TextOperation` objects to support undo
    functionality.

Each operation is recorded as:

``` js
{
  type: "ADD" | "DELETE",
  char: "character involved"
}
```

------------------------------------------------------------------------

## 🔄 How Undo Works

When an operation is performed:

-   `ADD` → Push `{ type: "ADD", char }` onto the stack.
-   `DELETE` → Push `{ type: "DELETE", char }` onto the stack.

When `undo()` is called:

-   If last operation was `ADD` → Remove the last character.
-   If last operation was `DELETE` → Re-add the deleted character.

Because a stack is **Last-In-First-Out (LIFO)**, the most recent
operation is undone first.

------------------------------------------------------------------------

## 🧪 Test Cases

This project includes **6 unit tests**.

### ✅ Normal Cases

1.  Adding multiple characters builds the correct string.
2.  Deleting removes the last character.
3.  Undo restores previous states correctly.

### ⚠ Edge Cases

1.  Deleting when text is empty.
2.  Undo when there are no operations.
3.  Multiple undos beyond available history.

------------------------------------------------------------------------

## ⏱ Time Complexity

  Operation   Time Complexity
  ----------- -----------------
  add()       O(1)
  delete()    O(1)
  undo()      O(1)

All operations run in constant time.

------------------------------------------------------------------------

## 📦 Space Complexity

-   Text storage → **O(n)**
-   Stack storage → **O(m)** (number of operations)
-   Total space → **O(n + m)**

------------------------------------------------------------------------

## 🚀 How to Run

### Install Dependencies

    npm install

### Run Tests

    npm test

### Run CLI Demo

    npm run start

------------------------------------------------------------------------

## 📁 Project Structure

    src/
     ├── TextEditor.js
     ├── TextEditor.test.js
     ├── main.js
    README.md
    package.json

------------------------------------------------------------------------

## 🎥 Video Demonstration

Insert your YouTube link here (public or unlisted).

------------------------------------------------------------------------

## 👤 Author

Alex Torres\
Application Development Student\
Technical Interview Preparation Project
