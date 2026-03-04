// src/main.js
import readline from "node:readline";
import { TextEditor } from "./TextEditor.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const editor = new TextEditor();

console.log("Simple Text Editor");
console.log("Commands:");
console.log("  add <char>   (example: add a)");
console.log("  del          (delete last char)");
console.log("  undo         (undo last op)");
console.log("  show         (print current text)");
console.log("  exit");

function prompt() {
  rl.question("> ", (line) => {
    const [cmd, arg] = line.trim().split(/\s+/);

    try {
      if (cmd === "add") {
        editor.add(arg);
        console.log("Text:", editor.getText());
      } else if (cmd === "del") {
        editor.delete();
        console.log("Text:", editor.getText());
      } else if (cmd === "undo") {
        editor.undo();
        console.log("Text:", editor.getText());
      } else if (cmd === "show") {
        console.log("Text:", editor.getText());
      } else if (cmd === "exit") {
        rl.close();
        return;
      } else {
        console.log("Unknown command. Try: add <char>, del, undo, show, exit");
      }
    } catch (e) {
      console.log("Error:", e.message);
    }

    prompt();
  });
}

prompt();