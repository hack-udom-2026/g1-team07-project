// JavaScript: สิ่งที่เกิดขึ้นตอนกด

let careers = [
  { id: 1, name: "แพทย์", desc: "ดูแลรักษาผู้ป่วย วินิจฉัยโรค และให้คำแนะนำเรื่องสุขภาพ" },
  { id: 2, name: "ครู", desc: "ถ่ายทอดความรู้และสร้างแรงบันดาลใจให้กับนักเรียน" },
  { id: 3, name: "โปรแกรมเมอร์", desc: "เขียนโค้ดสร้างเว็บไซต์ แอปพลิเคชัน และซอฟต์แวร์ต่าง ๆ" }
];
let nextId = 4;

const careerImages = {
  "แพทย์": "/images/doctor.svg",
  "พยาบาล": "/images/nurse.svg",
  "ครู": "/images/teacher.svg",
  "โปรแกรมเมอร์": "/images/programmer.svg",
  "นักออกแบบ": "/images/designer.svg",
  "วิศวกร": "/images/engineer.svg"
};

function getCareerImage(name) {
  return careerImages[name] || "/images/default.svg";
}

const careerList = document.getElementById("career-list");
const nameInput = document.getElementById("career-name");
const descInput = document.getElementById("career-desc");

document.getElementById("add-career-button").addEventListener("click", function () {
  const name = nameInput.value.trim();
  const desc = descInput.value.trim();
  if (name === "") {
    alert("กรุณาพิมพ์ชื่ออาชีพก่อนกดเพิ่ม");
    return;
  }
  careers.push({ id: nextId, name: name, desc: desc });
  nextId = nextId + 1;
  nameInput.value = "";
  descInput.value = "";
  renderCareers();
});

function renderCareers() {
  careerList.innerHTML = "";
  for (const career of careers) {
    careerList.appendChild(makeCareerItem(career));
  }
}

function makeCareerItem(career) {
  const li = document.createElement("li");
  li.className = "career-card";

  const img = document.createElement("img");
  img.src = getCareerImage(career.name);
  img.alt = career.name;

  const nameTag = document.createElement("strong");
  nameTag.textContent = career.name;

  const descTag = document.createElement("p");
  descTag.textContent = career.desc;

  const info = document.createElement("div");
  info.className = "career-info";
  info.append(nameTag, descTag);

  const editButton = document.createElement("button");
  editButton.textContent = "แก้ไข";
  editButton.addEventListener("click", function () {
    li.replaceWith(makeEditItem(career));
  });

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "ลบ";
  deleteButton.className = "delete-button";
  deleteButton.addEventListener("click", function () {
    if (!confirm("ลบอาชีพ " + career.name + " ไหม?")) return;
    careers = careers.filter(function (item) {
      return item.id !== career.id;
    });
    renderCareers();
  });

  const actions = document.createElement("div");
  actions.className = "item-actions";
  actions.append(editButton, deleteButton);

  li.append(img, info, actions);
  return li;
}

function makeEditItem(career) {
  const li = document.createElement("li");
  li.className = "edit-item";

  const img = document.createElement("img");
  img.src = getCareerImage(career.name);
  img.alt = career.name;

  const editName = document.createElement("input");
  editName.type = "text";
  editName.value = career.name;

  const editDesc = document.createElement("input");
  editDesc.type = "text";
  editDesc.value = career.desc;

  const saveButton = document.createElement("button");
  saveButton.textContent = "บันทึก";
  saveButton.addEventListener("click", function () {
    if (editName.value.trim() === "") {
      alert("ชื่ออาชีพห้ามเป็นค่าว่าง");
      return;
    }
    career.name = editName.value.trim();
    career.desc = editDesc.value.trim();
    renderCareers();
  });

  const fields = document.createElement("div");
  fields.className = "edit-fields";
  fields.append(editName, editDesc);

  li.append(img, fields, saveButton);
  return li;
}

renderCareers();
