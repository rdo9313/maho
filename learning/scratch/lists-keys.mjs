import React from "../../web/node_modules/react/index.js";
import { renderToStaticMarkup } from "../../web/node_modules/react-dom/server.node.js";

const stations = ["Shibuya", "Tokyo", "Roppongi"];

function GinzaLine() {
  return React.createElement(
    "ol",
    null,
    stations.map((name) => React.createElement("li", { key: name }, name)),
  );
}

console.log(renderToStaticMarkup(React.createElement(GinzaLine)));
