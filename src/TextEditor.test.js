import { describe, test, expect } from "vitest";
import { TextEditor } from "./TextEditor.js";

describe("TextEditor - normal cases", () => {
  test("adds characters to build a word", () => {
    const editor = new TextEditor();
    editor.add("a");
    editor.add("b");
    editor.add("c");
    expect(editor.getText()).toBe("abc");
  });

  test("delete removes the last character", () => {
    const editor = new TextEditor();
    editor.add("h");
    editor.add("i");
    editor.delete();
    expect(editor.getText()).toBe("h");
  });

  test("undo restores previous state after add and delete", () => {
    const editor = new TextEditor();
    editor.add("x");   // "x"
    editor.add("y");   // "xy"
    editor.delete();   // "x"
    editor.undo();     // undo delete -> "xy"
    editor.undo();     // undo add(y) -> "x"
    expect(editor.getText()).toBe("x");
  });
});

describe("TextEditor - edge cases", () => {
  test("delete on empty text does nothing", () => {
    const editor = new TextEditor();
    editor.delete();
    expect(editor.getText()).toBe("");
  });

  test("undo when stack is empty does nothing", () => {
    const editor = new TextEditor();
    editor.undo();
    expect(editor.getText()).toBe("");
  });

  test("multiple undos beyond history does not crash", () => {
    const editor = new TextEditor();
    editor.add("a");
    editor.add("b");   // "ab"
    editor.undo();     // "a"
    editor.undo();     // ""
    editor.undo();     // still ""
    expect(editor.getText()).toBe("");
  });
});