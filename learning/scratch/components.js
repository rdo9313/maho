import React from "../../web/node_modules/react/index.js";
import { renderToStaticMarkup } from "../../web/node_modules/react-dom/server.node.js";

function TicketStub() {
  return React.createElement("p", null, "Tokyo to Kyoto");
}

console.log(renderToStaticMarkup(React.createElement(TicketStub)));