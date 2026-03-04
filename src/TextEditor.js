// src/TextEditor.js

export class TextOperation {
  /**
   * @param {"ADD"|"DELETE"} type
   * @param {string} char single character involved in the operation
   */
  constructor(type, char) {
    this.type = type;
    this.char = char;
  }
}

export class TextEditor {
  constructor() {
    this.text = "";
    /** @type {TextOperation[]} */
    this.undoStack = [];
  }

  /**
   * Adds ONE character to the end of the text.
   * @param {string} char
   */
  add(char) {
    if (typeof char !== "string" || char.length !== 1) {
      throw new Error("add(char) requires a single character string.");
    }
    this.text += char;
    this.undoStack.push(new TextOperation("ADD", char));
    return this.text;
  }

  /**
   * Deletes the last character if available.
   */
  delete() {
    if (this.text.length === 0) {
      // Nothing to delete; do not record an operation
      return this.text;
    }
    const deletedChar = this.text[this.text.length - 1];
    this.text = this.text.slice(0, -1);
    this.undoStack.push(new TextOperation("DELETE", deletedChar));
    return this.text;
  }

  /**
   * Undoes the last operation if available.
   */
  undo() {
    if (this.undoStack.length === 0) {
      return this.text;
    }

    const lastOp = this.undoStack.pop();

    if (lastOp.type === "ADD") {
      // Undo an add by removing last character (should match lastOp.char)
      if (this.text.length > 0) {
        this.text = this.text.slice(0, -1);
      }
    } else if (lastOp.type === "DELETE") {
      // Undo a delete by re-adding the deleted character
      this.text += lastOp.char;
    } else {
      // Defensive coding (should never happen)
      throw new Error(`Unknown operation type: ${lastOp.type}`);
    }

    return this.text;
  }

  getText() {
    return this.text;
  }
}