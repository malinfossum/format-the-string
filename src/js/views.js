const app = document.getElementById("app");

updateView();

function updateView() {
	app.innerHTML = /*HTML*/ `
      <h1>Format the String</h1>

      <input id="textInput" placeholder="Write a name">

      <button onclick="formatText()">Format</button>

      <div id="result"></div>
  `;
}
