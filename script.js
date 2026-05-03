let students = [];

// Elements
const aboutPage = document.getElementById("aboutPage");
const appPage = document.getElementById("appPage");

const goToAppBtn = document.getElementById("goToAppBtn");
const backBtn = document.getElementById("backBtn");

const nameInput = document.getElementById("studentName");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("searchInput");

const studentList = document.getElementById("studentList");

const totalCount = document.getElementById("totalCount");
const presentCount = document.getElementById("presentCount");
const attendancePercent = document.getElementById("attendancePercent");


// Page navigation
goToAppBtn.addEventListener("click", function () {
    aboutPage.style.display = "none";
    appPage.style.display = "block";
});

backBtn.addEventListener("click", function () {
    appPage.style.display = "none";
    aboutPage.style.display = "block";
});


// Add student
addBtn.addEventListener("click", function () {
    const name = nameInput.value.trim();

    if (name === "") {
        alert("Enter student name");
        return;
    }

    students.push({ name: name, present: false });
    nameInput.value = "";
    displayStudents();
});


// Search filter
searchInput.addEventListener("input", displayStudents);


// Toggle attendance
function toggleAttendance(index) {
    students[index].present = !students[index].present;
    displayStudents();
}


// Remove student
function removeStudent(index) {
    students.splice(index, 1);
    displayStudents();
}


// Display students
function displayStudents() {
    const filter = searchInput.value.toLowerCase();
    studentList.innerHTML = "";

    students.forEach(function (student, index) {

        if (!student.name.toLowerCase().includes(filter)) {
            return;
        }

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const statusCell = document.createElement("td");
        statusCell.textContent = student.present ? "Present" : "Absent";
        statusCell.className = student.present ? "present" : "absent";

        const markCell = document.createElement("td");
        const markBtn = document.createElement("button");
        markBtn.textContent = student.present ? "Mark Absent" : "Mark Present";
        markBtn.addEventListener("click", function () {
            toggleAttendance(index);
        });
        markCell.appendChild(markBtn);

        const removeCell = document.createElement("td");
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        removeBtn.addEventListener("click", function () {
            removeStudent(index);
        });
        removeCell.appendChild(removeBtn);

        row.appendChild(nameCell);
        row.appendChild(statusCell);
        row.appendChild(markCell);
        row.appendChild(removeCell);

        studentList.appendChild(row);
    });

    updateStats();
}


// Stats update
function updateStats() {
    const total = students.length;
    const present = students.filter(s => s.present).length;
    const percent = total === 0 ? 0 : ((present / total) * 100).toFixed(1);

    totalCount.textContent = total;
    presentCount.textContent = present;
    attendancePercent.textContent = percent + "%";
}