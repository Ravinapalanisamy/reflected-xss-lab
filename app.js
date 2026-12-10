const name = new URLSearchParams(location.search).get("name") || "Guest";
document.getElementById("output").textContent = "Hello " + name;
