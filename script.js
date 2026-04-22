const first = ["Neo", "Hyper", "Meta", "Cyber", "Quantum", "Hyper", "Ultra"];
const second = ["Labs", "Net", "Works", "Tech", "Hub", "Systems", "AI"];

function generateName() {
  const a = first[Math.floor(Math.random() * first.length)];
  const b = second[Math.floor(Math.random() * second.length)];

  document.getElementById("name").innerText = a + " " + b;
}
