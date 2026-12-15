const stages = [...document.querySelectorAll(".ease-stage")];
function activate(selected) {
  for (const button of stages) {
    const active = button === selected;
    button.setAttribute("aria-pressed", String(active));
    document.getElementById(button.getAttribute("aria-controls")).hidden =
      !active;
  }
}
for (const button of stages) button.onclick = () => activate(button);
activate(stages[0]);
document.querySelector(".ease-tabs").hidden = false;

const inputs = document.querySelector(".ease-inputs");
if (inputs) {
  const sliders = [...inputs.querySelectorAll("input")];
  function score() {
    const [value, feasibility, risk] = sliders.map((input) => {
      document.getElementById(input.id + "-out").value = input.value;
      return input.valueAsNumber;
    });
    // Each factor contributes 0 to 4 points. Reverse the risk scale.
    const points = value - 1 + (feasibility - 1) + (5 - risk);
    const percent = Math.round((points / 12) * 100);
    const level =
      percent >= 75
        ? "High priority"
        : percent >= 40
          ? "Review"
          : "Low priority";
    document.getElementById("priority").textContent =
      percent + "/100 · " + level + " · Approval required";
  }
  inputs.hidden = false;
  inputs.oninput = score;
  score();
}
function setScores(values){
  inputs.querySelectorAll("input").forEach((el,i)=>el.value=values[i]);
  inputs.dispatchEvent(new Event("input"));
}
document.querySelector("#sample").onclick=()=>{
  setScores([5,4,2]);
  document.querySelector("#calculator").scrollIntoView({block:"center"});
};
document.querySelector("#baseline").onclick=()=>setScores([3,3,3]);
