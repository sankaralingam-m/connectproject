/* =========================
   CONNECT – CAREER PAGE LOGIC (FIXED)
   ========================= */

/* -------- DATA MODEL (4 × 4 × 4) -------- */

function genMentors(prefix) {
  return [1, 2, 3, 4].map(i => ({
    id: `${prefix}${i}`,
    name: `Mentor ${prefix}-${i}`,
    image: "",
    bio: `${prefix} professional with ${3 + i} years experience`
  }));
}

const CAREER_DATA = [
  {
    id: "engineering",
    title: "Engineering",
    image: "",
    subfields: [
      {
        id: "software",
        title: "Software Engineering",
        image: "",
        description: "Design, build, and maintain software systems.",
        mentors: genMentors("SE")
      },
      {
        id: "mechanical",
        title: "Mechanical Engineering",
        image: "",
        description: "Design and manufacturing systems.",
        mentors: genMentors("ME")
      },
      {
        id: "civil",
        title: "Civil Engineering",
        image: "",
        description: "Infrastructure and construction.",
        mentors: genMentors("CE")
      },
      {
        id: "ai",
        title: "AI & Data Science",
        image: "",
        description: "AI, ML and data systems.",
        mentors: genMentors("AI")
      }
    ]
  },
  {
    id: "medical",
    title: "Medical",
    image: "",
    subfields: [
      { id: "mbbs", title: "MBBS", image: "", description: "Clinical medicine.", mentors: genMentors("MBBS") },
      { id: "dentistry", title: "Dentistry", image: "", description: "Oral healthcare.", mentors: genMentors("DEN") },
      { id: "pharmacy", title: "Pharmacy", image: "", description: "Drug sciences.", mentors: genMentors("PHA") },
      { id: "nursing", title: "Nursing", image: "", description: "Patient care.", mentors: genMentors("NUR") }
    ]
  },
  {
    id: "business",
    title: "Business",
    image: "",
    subfields: [
      { id: "marketing", title: "Marketing", image: "", description: "Brand growth.", mentors: genMentors("MKT") },
      { id: "finance", title: "Finance", image: "", description: "Money & markets.", mentors: genMentors("FIN") },
      { id: "hr", title: "HR", image: "", description: "People management.", mentors: genMentors("HR") },
      { id: "startup", title: "Entrepreneurship", image: "", description: "Startup building.", mentors: genMentors("ENT") }
    ]
  },
  {
    id: "design",
    title: "Arts & Design",
    image: "",
    subfields: [
      { id: "graphic", title: "Graphic Design", image: "", description: "Visual design.", mentors: genMentors("GD") },
      { id: "uiux", title: "UI/UX Design", image: "", description: "User experience.", mentors: genMentors("UX") },
      { id: "animation", title: "Animation", image: "", description: "Motion design.", mentors: genMentors("ANI") },
      { id: "fashion", title: "Fashion Design", image: "", description: "Fashion industry.", mentors: genMentors("FD") }
    ]
  }
];

/* -------- DOM REFERENCES -------- */

const mainGrid = document.getElementById("mainFieldGrid");
const subGrid = document.getElementById("subFieldGrid");
const mentorGrid = document.getElementById("mentorGrid");

const subSection = document.getElementById("subFieldSection");
const mentorSection = document.getElementById("mentorSection");

const searchInput = document.getElementById("mainFieldSearch");

/* -------- RENDER FUNCTIONS -------- */

function renderSubFields(field) {
  subGrid.innerHTML = "";
  mentorGrid.innerHTML = "";
  mentorSection.style.display = "none";

  field.subfields.forEach(sub => {
    subGrid.innerHTML += `
      <div class="mentor-card">
        <img src="${sub.image}">
        <div class="mentor-name">${sub.title}</div>
        <div class="mentor-field">${sub.description}</div>
        <button class="btn" onclick="viewMentors('${field.id}','${sub.id}')">View Mentors</button>
        <button class="btn" onclick="popup('${sub.title}','${sub.description}')">View More</button>
      </div>
    `;
  });

  subSection.style.display = "block";
}

function renderMentors(mentors) {
  mentorGrid.innerHTML = "";

  mentors.forEach(m => {
    mentorGrid.innerHTML += `
      <div class="mentor-card">
        <img src="${m.image}">
        <div class="mentor-name">${m.name}</div>
        <p>${m.bio}</p>
        <button class="btn" onclick="popup('${m.name}','${m.bio}')">View More</button>
        <button class="btn" onclick="bookMentor('${m.name}')">Book Session</button>
      </div>
    `;
  });

  mentorSection.style.display = "block";
}

/* -------- ACTIONS -------- */

window.selectMain = function (id) {
  const field = CAREER_DATA.find(f => f.id === id);
  if (!field) return;

  renderSubFields(field);

  subSection.scrollIntoView({ behavior: "smooth" });
};

window.viewMentors = function (fid, sid) {
  const field = CAREER_DATA.find(f => f.id === fid);
  const sub = field.subfields.find(s => s.id === sid);

  renderMentors(sub.mentors);

  mentorSection.scrollIntoView({ behavior: "smooth" });
};

window.bookMentor = function (name) {
  const list = JSON.parse(localStorage.getItem("bookings") || "[]");
  list.push({ name });
  localStorage.setItem("bookings", JSON.stringify(list));
  window.location.href = "booking.html";
};

/* -------- SEARCH (FIXED) -------- */

searchInput.addEventListener("input", e => {
  const q = e.target.value.toLowerCase();

  document.querySelectorAll("#mainFieldGrid .mentor-card").forEach(card => {
    const title = card.querySelector(".mentor-name").innerText.toLowerCase();
    card.style.display = title.includes(q) ? "block" : "none";
  });
});

/* -------- WIRE STATIC SELECT BUTTONS -------- */

document.querySelectorAll(".select-main").forEach(btn => {
  btn.addEventListener("click", () => {
    const fieldId = btn.closest(".mentor-card").dataset.field;
    selectMain(fieldId);
  });
});
/* -------- POPUP LOGIC (FIXED) -------- */

const popupModal = document.getElementById("popupModal");
const popupTitle = document.getElementById("popupTitle");
const popupContent = document.getElementById("popupContent");
const popupClose = document.getElementById("popupClose");

window.popup = function (title, content) {
  popupTitle.innerText = title;
  popupContent.innerText = content;
  popupModal.style.display = "flex";
};

popupClose.addEventListener("click", () => {
  popupModal.style.display = "none";
});

popupModal.addEventListener("click", e => {
  if (e.target === popupModal) {
    popupModal.style.display = "none";
  }
});
