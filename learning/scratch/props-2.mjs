import React from "../../web/node_modules/react/index.js";
import { renderToStaticMarkup } from "../../web/node_modules/react-dom/server.node.js";

function Stop({ name }) {
  return React.createElement("li", null, `${name}`);
}

function Route({ from, to }) {
  return React.createElement(
    "ul",
    null,
    React.createElement(Stop, { name: from }),
    React.createElement(Stop, { name: to }),
  );
}

console.log(renderToStaticMarkup(Route({ from: "Ueno", to: "Shibuya" })));
