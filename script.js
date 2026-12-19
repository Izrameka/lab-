let courses = [];

// Ethiopian grading scale
function getGrade(mark) {

    if (mark >= 90) return { grade: "A+", point: 4.00 };
    if (mark >= 85) return { grade: "A", point: 4.00 };
    if (mark >= 80) return { grade: "A-", point: 3.75 };
    if (mark >= 75) return { grade: "B+", point: 3.50 };
    if (mark >= 70) return { grade: "B", point: 3.00 };
    if (mark >= 65) return { grade: "B-", point: 2.75 };
    if (mark >= 60) return { grade: "C+", point: 2.50 };
    if (mark >= 50) return { grade: "C", point: 2.00 };
    if (mark >= 45) return { grade: "C-", point: 1.75 };
    if (mark >= 40) return { grade: "D", point: 1.00 };

    return { grade: "F", point: 0.00 };
}

// Add course
function addCourse() {

    const course = document.getElementById("course").value;
    const credit = Number(document.getElementById("credit").value);
    const markInput = document.getElementById("mark").value;
    const mark = Number(markInput);

    if (!course || !credit || markInput === "") {
        alert("Please fill in all course information!");
        return;
    }

    if (credit < 1 || credit > 10 || !Number.isInteger(credit)) {
        alert("Credit hours must be a whole number between 1 and 10.");
        return;
    }

    if (!Number.isFinite(mark) || mark < 0 || mark > 100) {
        alert("Please enter a valid mark between 0 and 100.");
        return;
    }

    if (courses.some(c => c.name === course)) {
        alert("This course has already been added!");
        return;
    }

    const result = getGrade(mark);

    courses.push({
        name: course,
        credit: credit,
        mark: mark,
        grade: result.grade,
        point: result.point
    });

    displayCourses();

    document.getElementById("course").value = "";
    document.getElementById("credit").value = "";
    document.getElementById("mark").value = "";

    document.getElementById("gpaResult").style.display = "none";
}

// Display courses
function displayCourses() {

    const courseList = document.getElementById("courseList");

    courseList.innerHTML = "";

    courses.forEach((course, index) => {

        const row = document.createElement("tr");

        [
            course.name,
            course.credit,
            course.mark,
            course.grade,
            course.point.toFixed(2)
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Remove";
        deleteButton.className = "delete-btn";
        deleteButton.onclick = () => removeCourse(index);

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        courseList.appendChild(row);
    });
}

// Remove course
function removeCourse(index) {
    courses.splice(index, 1);
    displayCourses();
    document.getElementById("gpaResult").style.display = "none";
}

// Calculate GPA
function calculateGPA() {

    const name = document.getElementById("studentName").value.trim();
    const studentID = document.getElementById("studentID").value.trim();

    if (!name || !studentID) {
        alert("Please enter your name and student ID!");
        return;
    }

    if (courses.length === 0) {
        alert("Please add at least one course!");
        return;
    }

    let totalCredits = 0;
    let totalGradePoints = 0;
    let totalMarks = 0;

    courses.forEach(course => {

        totalCredits += course.credit;

        totalGradePoints += course.credit * course.point;

        totalMarks += course.mark * course.credit;
    });

    const gpa = totalGradePoints / totalCredits;
    const average = totalMarks / totalCredits;

    let status = gpa >= 2.00 ? "PASS" : "WARNING: BELOW 2.00 GPA";

    const result = document.getElementById("gpaResult");

    result.style.display = "block";

    result.innerHTML = `
        <h3>STUDENT RESULT REPORT</h3>

        <p><strong>Student
        Name:</strong> ${escapeHTML(name)}</p>
        <p><strong>Student ID:</strong> ${escapeHTML(studentID)}</p>

        <hr>

        <p><strong>Total Courses:</strong> ${courses.length}</p>
        <p><strong>Total Credit Hours:</strong> ${totalCredits}</p>
        <p><strong>Weighted Average Mark:</strong> ${average.toFixed(2)}%</p>

        <p><strong>Academic Status:</strong> ${status}</p>

        <h3>Final GPA</h3>

        <div class="gpa-value">${gpa.toFixed(2)} / 4.00</div>

        <button onclick="window.print()">Print Result</button>
    `;

    result.scrollIntoView({ behavior: "smooth" });
}

// Safely display student information
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}
