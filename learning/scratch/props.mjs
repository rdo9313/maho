import React from "../../web/node_modules/react/index.js";
import { renderToStaticMarkup } from "../../web/node_modules/react-dom/server.node.js";

function Station({ line, name }) {
  return React.createElement("p", null, `${line} line: ${name}`);
}

const stations = React.createElement(
  "div",
  null,
  React.createElement(Station, { line: "Ginza", name: "Shibuya" }),
  React.createElement(Station, { line: "Marunouchi", name: "Tokyo" }),
);

console.log(renderToStaticMarkup(stations));
