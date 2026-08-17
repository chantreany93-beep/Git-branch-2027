// ========================================
// STUDENT DATA
// ========================================

let students = JSON.parse(localStorage.getItem("students")) || [
    {
        id: 1,
        name: "Sarin Chan",
        major: "Web Development",
        age: 20,
        email: "sarin@example.com",
        phone: "012345678",
        status: "Active"
    },
    {
        id: 2,
        name: "Dara Sok",
        major: "Software Development",
        age: 21,
        email: "dara@example.com",
        phone: "098765432",
        status: "Active"
    },
    {
        id: 3,
        name: "Lina Kim",
        major: "Data Science",
        age: 19,
        email: "lina@example.com",
        phone: "077123456",
        status: "Active"
    },
    {
        id: 4,
        name: "Vannak Lim",
        major: "Networking",
        age: 22,
        email: "vannak@example.com",
        phone: "096555444",
        status: "Inactive"
    }
];


// ========================================
// SAVE DATA
// ========================================

function saveStudents() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}


// ========================================
// DASHBOARD
// ========================================

function loadDashboard() {

    const totalStudents =
        document.getElementById("totalStudents");

    if (!totalStudents) {
        return;
    }

    const activeStudents =
        document.getElementById("activeStudents");

    const totalMajors =
        document.getElementById("totalMajors");

    const averageAge =
        document.getElementById("averageAge");

    totalStudents.textContent = students.length;

    activeStudents.textContent =
        students.filter(
            student => student.status === "Active"
        ).length;

    const majors = new Set(
        students.map(student => student.major)
    );

    totalMajors.textContent = majors.size;

    if (students.length > 0) {

        const totalAge = students.reduce(
            (sum, student) => sum + Number(student.age),
            0
        );

        averageAge.textContent =
            Math.round(totalAge / students.length);

    } else {

        averageAge.textContent = 0;

    }

    loadRecentStudents();
}


// ========================================
// RECENT STUDENTS
// ========================================

function loadRecentStudents() {

    const table =
        document.getElementById("recentStudents");

    if (!table) {
        return;
    }

    table.innerHTML = "";

    const recentStudents =
        students.slice(-5).reverse();

    recentStudents.forEach(student => {

        table.innerHTML += `
            <tr>
                <td>#${student.id}</td>

                <td>
                    <span class="student-name">
                        ${student.name}
                    </span>
                </td>

                <td>${student.major}</td>

                <td>${student.age}</td>

                <td>
                    <span class="student-email">
                        ${student.email}
                    </span>
                </td>

                <td>
                    <span class="status ${student.status.toLowerCase()}">
                        ${student.status}
                    </span>
                </td>
            </tr>
        `;
    });
}


// ========================================
// STUDENT TABLE
// ========================================

function loadStudentsTable(
    filteredStudents = students
) {

    const table =
        document.getElementById("studentsTable");

    if (!table) {
        return;
    }

    const emptyMessage =
        document.getElementById("emptyMessage");

    table.innerHTML = "";

    if (filteredStudents.length === 0) {

        emptyMessage.style.display = "block";

        return;

    }

    emptyMessage.style.display = "none";

    filteredStudents.forEach(student => {

        table.innerHTML += `
            <tr>

                <td>#${student.id}</td>

                <td>
                    <span class="student-name">
                        ${student.name}
                    </span>
                </td>

                <td>${student.major}</td>

                <td>${student.age}</td>

                <td>
                    <span class="student-email">
                        ${student.email}
                    </span>
                </td>

                <td>${student.phone}</td>

                <td>
                    <span class="status ${student.status.toLowerCase()}">
                        ${student.status}
                    </span>
                </td>

                <td>

                    <div class="action-buttons">

                        <button
                            class="action-btn btn-edit"
                            onclick="editStudent(${student.id})"
                        >
                            Edit
                        </button>

                        <button
                            class="action-btn btn-danger"
                            onclick="deleteStudent(${student.id})"
                        >
                            Delete
                        </button>

                    </div>

                </td>

            </tr>
        `;
    });
}


// ========================================
// MAJOR FILTER
// ========================================

function loadMajorFilter() {

    const filter =
        document.getElementById("majorFilter");

    if (!filter) {
        return;
    }

    const majors = [
        ...new Set(
            students.map(student => student.major)
        )
    ];

    majors.forEach(major => {

        const option =
            document.createElement("option");

        option.value = major;
        option.textContent = major;

        filter.appendChild(option);

    });
}


// ========================================
// SEARCH
// ========================================

function setupSearch() {

    const searchInput =
        document.getElementById("searchInput");

    const majorFilter =
        document.getElementById("majorFilter");

    if (!searchInput) {
        return;
    }

    function filterStudents() {

        const search =
            searchInput.value.toLowerCase();

        const selectedMajor =
            majorFilter.value;

        const filtered =
            students.filter(student => {

                const matchesSearch =
                    student.name
                        .toLowerCase()
                        .includes(search) ||

                    student.email
                        .toLowerCase()
                        .includes(search) ||

                    student.phone
                        .toLowerCase()
                        .includes(search);

                const matchesMajor =
                    selectedMajor === "" ||
                    student.major === selectedMajor;

                return matchesSearch && matchesMajor;

            });

        loadStudentsTable(filtered);
    }

    searchInput.addEventListener(
        "input",
        filterStudents
    );

    majorFilter.addEventListener(
        "change",
        filterStudents
    );
}


// ========================================
// ADD STUDENT
// ========================================

function setupAddStudent() {

    const form =
        document.getElementById("studentForm");

    if (!form) {
        return;
    }

    form.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const newStudent = {

                id: getNextId(),

                name:
                    document.getElementById("name").value.trim(),

                major:
                    document.getElementById("major").value,

                age:
                    Number(
                        document.getElementById("age").value
                    ),

                email:
                    document.getElementById("email").value.trim(),

                phone:
                    document.getElementById("phone").value.trim(),

                status:
                    document.getElementById("status").value
            };

            students.push(newStudent);

            saveStudents();

            alert("Student added successfully!");

            window.location.href =
                "students.html";
        }
    );
}


// ========================================
// NEXT ID
// ========================================

function getNextId() {

    if (students.length === 0) {
        return 1;
    }

    return Math.max(
        ...students.map(student => student.id)
    ) + 1;
}


// ========================================
// DELETE STUDENT
// ========================================

function deleteStudent(id) {

    const student =
        students.find(
            student => student.id === id
        );

    if (!student) {
        return;
    }

    const confirmDelete =
        confirm(
            `Are you sure you want to delete ${student.name}?`
        );

    if (!confirmDelete) {
        return;
    }

    students =
        students.filter(
            student => student.id !== id
        );

    saveStudents();

    loadStudentsTable();

    alert("Student deleted successfully!");
}


// ========================================
// EDIT STUDENT
// ========================================

function editStudent(id) {

    window.location.href =
        `edit-student.html?id=${id}`;
}


// ========================================
// LOAD EDIT FORM
// ========================================

function loadEditStudent() {

    const form =
        document.getElementById("editStudentForm");

    if (!form) {
        return;
    }

    const params =
        new URLSearchParams(
            window.location.search
        );

    const id =
        Number(params.get("id"));

    const student =
        students.find(
            student => student.id === id
        );

    if (!student) {

        alert("Student not found!");

        window.location.href =
            "students.html";

        return;
    }

    document.getElementById("editId").value =
        student.id;

    document.getElementById("editName").value =
        student.name;

    document.getElementById("editMajor").value =
        student.major;

    document.getElementById("editAge").value =
        student.age;

    document.getElementById("editEmail").value =
        student.email;

    document.getElementById("editPhone").value =
        student.phone;

    document.getElementById("editStatus").value =
        student.status;

    form.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            student.name =
                document.getElementById(
                    "editName"
                ).value.trim();

            student.major =
                document.getElementById(
                    "editMajor"
                ).value;

            student.age =
                Number(
                    document.getElementById(
                        "editAge"
                    ).value
                );

            student.email =
                document.getElementById(
                    "editEmail"
                ).value.trim();

            student.phone =
                document.getElementById(
                    "editPhone"
                ).value.trim();

            student.status =
                document.getElementById(
                    "editStatus"
                ).value;

            saveStudents();

            alert(
                "Student updated successfully!"
            );

            window.location.href =
                "students.html";
        }
    );
}


// ========================================
// INITIALIZE SYSTEM
// ========================================

document.addEventListener(
    "DOMContentLoaded",
    function() {

        loadDashboard();

        loadStudentsTable();

        loadMajorFilter();

        setupSearch();

        setupAddStudent();

        loadEditStudent();

    }
);