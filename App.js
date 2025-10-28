import React from "react";
import ReactDOM from "react-dom/client";
// creating nested structure using core of react

const child1 = React.createElement(
  "h1",
  { id: "child1" },
  "This is Namaste React 🚀"
);
const child2 = React.createElement("h1", { id: "child2" }, "Hi I'm Child 2");
const main = React.createElement(
  "main", // element
  { id: "main" }, // attribute
  React.createElement("div", { id: "parent" }, [child1, child2]) //children of the element
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(main);
