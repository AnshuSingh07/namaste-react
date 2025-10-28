# Episode-01-Inception🚀

## index.html :

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Learing React Using CDN</title>
    <link rel="stylesheet" href="./style.css" />
  </head>
  <body>
    <div id="root"></div>
  </body>
  <!-- <script>
    const heading = document.createElement("h1");
    heading.innerText = "Hello World from Javascript !";
    const root = document.getElementById("root");
    root.appendChild(heading);
  </script> -->
  <script
    crossorigin
    src="https://unpkg.com/react@18/umd/react.development.js"
  ></script>
  <script
    crossorigin
    src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"
  ></script>
  <script src="./App.js"></script>
</html>
```

## App.js :

```js
// creating nested structure using core of react

const child1 = React.createElement("h1", { id: "child1" }, "Hi I'm Child 1");
const child2 = React.createElement("h1", { id: "child2" }, "Hi I'm Child 2");
const main = React.createElement(
  "main", // element
  { id: "main" }, // attribute
  React.createElement("div", { id: "parent" }, [child1, child2]) //children of the element
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(main);
```

<br>

# Episode-02-Igniting Our App🔥

## PARCEL is a BEAST 💪💪

- Hot Module Replacement (HMR)
- File Watcher Algorithm – C++
- Caching (faster builds)
- Dev and Production Build
- Local Server (Provides Port Number)
- Minification
- Compression
- Bundling
- Cleaning our code
- Consistent Hashing
- Code Splitting (Chunking)
- Differential Bundling (Support older browsers , declaring targets in `browserslist` in `package.json`)
- Diagnostics (Error Handling)
- Zero Config
- Tree Shaking
- Image Optimization (Loading image in our web page is the most costly operation , parcel does img opt. for us)
- HTTPS on Dev (provides https on development environment : `npx parcel index.html --https`)
