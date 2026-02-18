const skillContainer = document.getElementById("skill-container");
const addBtn = document.getElementById("add-btn");
const skillNameInput = document.querySelector(".nam");
const skillLevelInput = document.querySelector(".lev");
const skillIconInput = document.querySelector(".icon");
const swap = document.getElementById("swap");
const toggleThemeButton = document.getElementById("theme-btn");
const colorInput = document.querySelector(".color");
let defaultSkills = [
  {
    name: "HTML5",
    level: "95%",
    icon: "fa-brands fa-html5",
    color: "#9e9c9b",
    delay: "0.1s",
  },
  {
    name: "Bootstrap",
    level: "90%",
    icon: "fa-brands fa-bootstrap",
    color: "#563d7c",
    delay: "0.15s",
  },
  {
    name: ".NET",
    level: "90%",
    icon: "fa-solid fa-cubes",
    color: "#512bd4",
    delay: "0.16s",
  },
  {
    name: "Tailwind CSS",
    level: "90%",
    icon: "fa-brands fa-tailwind",
    color: "#38bdf8",
    delay: "0.18s",
  },
  {
    name: "CSS3",
    level: "90%",
    icon: "fa-brands fa-css3-alt",
    color: "#264de4",
    delay: "0.2s",
  },
  {
    name: "JavaScript",
    level: "85%",
    icon: "fa-brands fa-js",
    color: "#f7df1e",
    delay: "0.3s",
  },
  {
    name: "React JS",
    level: "80%",
    icon: "fa-brands fa-react",
    color: "#61dafb",
    delay: "0.4s",
  },
];

toggleThemeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
});

let skills = JSON.parse(localStorage.getItem("skills")) || defaultSkills;

swap.addEventListener("click", rotateBar);

function rotateBar() {
  document.body.classList.toggle("swap");
}

function renderSkills() {
  skillContainer.innerHTML = "";

  skills.forEach((skill, index) => {
    const barDiv = document.createElement("div");
    barDiv.classList.add("bar");
    barDiv.innerHTML = `
      <div class="info">
        <span><i class="${skill.icon}" style="color: ${skill.color}"></i>${skill.name}</span>
      </div>
      <div class="track">
        <div class="fill" style="--w: ${skill.level}; --clr: ${skill.color}; --delay: ${skill.delay}">
          <span class="tooltip">${skill.level}</span>
        </div>
      </div>
      <div class="deleteIcon" onclick="deleteSkill(${index})">
            <i class="fa-solid fa-xmark"></i>
      </div>
    `;
    skillContainer.appendChild(barDiv);
  });

  localStorage.setItem("skills", JSON.stringify(skills));
}

function addSkill() {
  const name = skillNameInput.value.trim();
  const level = skillLevelInput.value.trim();
  const icon = skillIconInput.value.trim();
  const color = colorInput.value;
  console.log(color);

  if (name === "" || level === "") {
    alert("Lütfen tüm alanları doldurun.");
    return;
  }

  if (isNaN(level) || level < 0 || level > 100) {
    alert("Lütfen geçerli bir seviye (0-100) girin.");
    return;
  }

  if (skills.some((s) => s.name.toLowerCase() === name.toLowerCase())) {
    alert("Bu isimde bir yetenek zaten mevcut.");
    return;
  }
  if (!/^[a-zA-Z\s]+$/.test(name)) {
    alert("Yetenek İsmi Sadece harflerden oluşmalıdır.");
    return;
  }

  skills.push({
    name: name,
    level: level + "%",
    icon: icon || "fa-solid fa-cubes",
    color: color || "#000",
    delay: (0.1 * skills.length).toFixed(1) + "s",
  });

  renderSkills();

  skillNameInput.value = "";
  skillLevelInput.value = "";
  skillIconInput.value = "";
}

function deleteSkill(index) {
  if (confirm("Bu yeteneği silmek istediğinize emin misiniz?")) {
    skills.splice(index, 1);
    renderSkills();
  }
}

addBtn.addEventListener("click", addSkill);
renderSkills();
