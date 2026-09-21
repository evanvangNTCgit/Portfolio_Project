/**
 * Displays the message or errors sent from backend.
 * 
 * Receives: Messages or errors
 * 
 * Sends: nothing
 * 
 * template output:
<div>
          <% if(locals.errors) {%>
          <div class="errors">
            <ul>
              <% errors.forEach(function (error) {%>
              <li><%= error.msg %></li>
              <%})%>
            </ul>
          </div>
          <%} else if(locals.message) {%>
          <div class="messages">
            <%= message %>
          </div>
          <%}%>
</div>
*/

// Scrapped attempt at message-error component.

// export const MessageErrorComponent = class extends HTMLElement {
//   constructor() {
//     super();
//     this.Render();
//   }

//   async Render() {
//     try {
//       const outerDiv = document.createElement("div");

//       outerDiv.textContent = `
//                 <% if(locals.errors) {%>
//           <div class="errors">
//             <ul>
//               <% errors.forEach(function (error) {%>
//               <li><%= error.msg %></li>
//               <%})%>
//             </ul>
//           </div>
//           <%} else if(locals.message) {%>
//           <div class="messages">
//             <%= message %>
//           </div>
//           <%}%>
//       `;

//       const styling = document.createElement("style");
//       styling.textContent = `
// .messages {
//   margin: 20px auto;
//   max-width: 600px;
//   width: 100%;
//   padding: 15px 20px;
//   border-radius: 8px;
//   background-color: #0F8B8D;
//   color: white;
//   font-size: 18px;
//   box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
// }

// .errors {
//   margin: 20px auto;
//   max-width: 600px;
//   width: 100%;
//   padding: 15px 20px;
//   border-radius: 8px;
//   background-color: #E56B6F;
//   color: white;
//   font-size: 18px;
//   box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
// }

// .errors > ul {
//   padding-left: 25px;
// }

// .errors > ul > li {
//   margin: 5px 0;
// }

// .messages::before {
//   content: "✓ ";
//   font-weight: bold;
// }

// .errors::before {
//   content: "⚠ ";
//   font-weight: bold;
// }
//             `;

//       const shadowRoot = this.attachShadow({ mode: "open" });
//       shadowRoot.append(styling);
//       shadowRoot.append(outerDiv);
//     } catch (err) {
//       console.error("Error trying to Message-Error component: ", err);
//     }
//   }
// };

// customElements.define("message-error", MessageErrorComponent);
