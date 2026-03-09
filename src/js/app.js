function formatText() {
	const input = document.getElementById("textInput").value;
	const result = formatString(input);

	document.getElementById("result").innerText = result;
}

function formatString(text) {
	if (text === "") return "";
	return text.charAt(0).toUpperCase() + text.slice(1);
}
