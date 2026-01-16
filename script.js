// // -------- SELECT ELEMENTS --------
// const input = document.querySelector(".input-section input");
// const addBtn = document.querySelector(".input-section button");
// const habitList = document.querySelector(".habit-list");

// const totalCount = document.getElementById("total-count");
// const completedCount = document.getElementById("completed-count");

// const resetBtn = document.querySelector(".reset-btn");
// const modal = document.querySelector(".modal");
// const confirmBtn = document.querySelector(".confirm");
// const cancelBtn = document.querySelector(".cancel");

// // -------- STATE --------
// let totalHabits = 0;
// let completedHabits = 0;

// // -------- ADD HABIT --------
// addBtn.addEventListener("click", () => {
//   const habitText = input.value.trim();

//   if (habitText === "") return;

//   const li = document.createElement("li");

//   li.innerHTML = `
//     <span>${habitText}</span>
//     <input type="checkbox" />
//   `;

//   habitList.appendChild(li);

//   totalHabits++;
//   updateCounters();

//   input.value = "";

//   // checkbox logic
//   const checkbox = li.querySelector("input");

//   checkbox.addEventListener("change", () => {
//     if (checkbox.checked) {
//       completedHabits++;
//       li.style.textDecoration = "line-through";
//     } else {
//       completedHabits--;
//       li.style.textDecoration = "none";
//     }
//     updateCounters();
//   });
// });

// // -------- UPDATE COUNTERS --------
// function updateCounters() {
//   totalCount.textContent = totalHabits;
//   completedCount.textContent = completedHabits;
// }

// // -------- RESET DAY (MODAL) --------
// resetBtn.addEventListener("click", () => {
//   modal.classList.remove("hidden");
// });

// cancelBtn.addEventListener("click", () => {
//   modal.classList.add("hidden");
// });

// confirmBtn.addEventListener("click", () => {
//   habitList.innerHTML = "";
//   totalHabits = 0;
//   completedHabits = 0;
//   updateCounters();
//   modal.classList.add("hidden");
// });

const addNewBtn = document.querySelector(".add-btn");
const modal = document.querySelector(".modal");
const closeModalBtn = document.getElementById("closeModalBtn");
const addHabitBtn = document.getElementById("addHabitBtn");
const habitInput = document.getElementById("habitInput");
const cardsContainer = document.querySelector(".cards");

// open modal
addNewBtn.addEventListener("click", () => {
  modal.classList.remove("hidden");
});

// close modal
closeModalBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
  habitInput.value = "";
});

// add habit
addHabitBtn.addEventListener("click", () => {
  const habitName = habitInput.value.trim();
  if (!habitName) return;

  const card = document.createElement("div");
  card.className = "card green";

  card.innerHTML = `
    <div class="card-top">
      <span>📌</span>
      <input type="checkbox" />
    </div>
    <h3>${habitName}</h3>
    <p>Daily goal</p>
  `;

  cardsContainer.appendChild(card);

  habitInput.value = "";
  modal.classList.add("hidden");
});
