import React from "../../web/node_modules/react/index.js";
import { renderToStaticMarkup } from "../../web/node_modules/react-dom/server.node.js";

function TicketStub() {
  return React.createElement("p", null, "Shinjuku");
}

function Wallet() {
  return React.createElement(
    "div",
    null,
    React.createElement("p", null, "My tickets"),
    React.createElement(TicketStub),
    React.createElement(TicketStub)
  );
}

console.log(renderToStaticMarkup(React.createElement(Wallet)));