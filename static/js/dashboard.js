// static/js/dashboard.js

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const studentTableBody = document.getElementById('student-table-body');
    const addStudentBtn = document.getElementById('add-student-btn');
    const addStudentModal = document.getElementById('add-student-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const saveStudentBtn = document.getElementById('save-student-btn');
    const studentForm = document.getElementById('student-form');
    const searchInput = document.getElementById('search-input');
    const averageScoreElement = document.getElementById('average-score');
    const studentCountElement = document.getElementById('student-count');
    const subjectFilter = document.getElementById('subject-filter');

    // State
    let students = [];
    let subjects = [];
    let editingStudentId = null;

    // Initialize the dashboard
    async function initDashboard() {
        try {
            const response = await fetch('/api/students');
            students = await response.json();
            subjects = Object.keys(students[0]).filter(key =>
                key !== 'id' && key !== 'name' && key !== 'email'
            );

            renderStudentTable(students);
            updateStats(students);
            populateSubjectFilter();
        } catch (error) {
            console.error('Error initializing dashboard:', error);
        }
    }

    // Render student table
    function renderStudentTable(studentsToRender) {
        studentTableBody.innerHTML = '';

        studentsToRender.forEach(student => {
            const row = document.createElement('tr');
            row.className = 'student-row';
            row.dataset.id = student.id;

            // Student info cell
            const infoCell = document.createElement('td');
            infoCell.className = 'student-info';
            infoCell.innerHTML = `
                <div class="student-name">${student.name}</div>
                <div class="student-email">${student.email}</div>
            `;
            row.appendChild(infoCell);

            // Subject cells
            subjects.forEach(subject => {
                const cell = document.createElement('td');
                cell.className = 'grade-cell';
                cell.dataset.subject = subject;

                const input = document.createElement('input');
                input.type = 'number';
                input.min = '0';
                input.max = '100';
                input.value = student[subject];
                input.className = 'grade-input';
                input.dataset.studentId = student.id;
                input.dataset.subject = subject;

                input.addEventListener('change', handleGradeChange);
                input.addEventListener('focus', () => {
                    row.classList.add('active-row');
                });
                input.addEventListener('blur', () => {
                    row.classList.remove('active-row');
                });

                cell.appendChild(input);
                row.appendChild(cell);
            });

            // Actions cell
            const actionsCell = document.createElement('td');
            actionsCell.className = 'actions-cell';
            actionsCell.innerHTML = `
                <button class="action-btn edit-btn" data-id="${student.id}">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="action-btn delete-btn" data-id="${student.id}">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            row.appendChild(actionsCell);

            studentTableBody.appendChild(row);
        });

        // Add event listeners to action buttons
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', () => openEditModal(btn.dataset.id));
        });

        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', () => deleteStudent(btn.dataset.id));
        });
    }

    // Handle grade change
    async function handleGradeChange(e) {
        const studentId = parseInt(e.target.dataset.studentId);
        const subject = e.target.dataset.subject;
        const newGrade = parseInt(e.target.value);

        if (isNaN(newGrade) || newGrade < 0 || newGrade > 100) {
            e.target.value = students.find(s => s.id === studentId)[subject];
            return;
        }

        try {
            const response = await fetch(`/api/students/${studentId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ [subject]: newGrade }),
            });

            if (response.ok) {
                const updatedStudent = await response.json();
                const studentIndex = students.findIndex(s => s.id === studentId);
                students[studentIndex] = updatedStudent;
                updateStats(students);
            }
        } catch (error) {
            console.error('Error updating grade:', error);
            e.target.value = students.find(s => s.id === studentId)[subject];
        }
    }

    // Update dashboard statistics
    function updateStats(studentsData) {
        const totalStudents = studentsData.length;
        const totalGrades = totalStudents * subjects.length;
        const sumGrades = studentsData.reduce((sum, student) => {
            return sum + subjects.reduce((subSum, subject) => subSum + student[subject], 0);
        }, 0);
        const average = totalGrades > 0 ? (sumGrades / totalGrades).toFixed(1) : 0;

        studentCountElement.textContent = totalStudents;
        averageScoreElement.textContent = average;
    }

    // Populate subject filter dropdown
    function populateSubjectFilter() {
        subjectFilter.innerHTML = '<option value="all">All Subjects</option>';
        subjects.forEach(subject => {
            const option = document.createElement('option');
            option.value = subject;
            option.textContent = subject.charAt(0).toUpperCase() + subject.slice(1);
            subjectFilter.appendChild(option);
        });
    }

    // Open add student modal
    function openAddModal() {
        editingStudentId = null;
        studentForm.reset();
        document.getElementById('modal-title').textContent = 'Add New Student';
        addStudentModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Open edit student modal
    function openEditModal(studentId) {
        editingStudentId = studentId;
        const student = students.find(s => s.id === studentId);

        document.getElementById('student-name').value = student.name;
        document.getElementById('student-email').value = student.email;
        document.getElementById('math-grade').value = student.math;
        document.getElementById('science-grade').value = student.science;
        document.getElementById('literature-grade').value = student.literature;
        document.getElementById('history-grade').value = student.history;
        document.getElementById('art-grade').value = student.art;

        document.getElementById('modal-title').textContent = 'Edit Student';
        addStudentModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Close modal
    function closeModal() {
        addStudentModal.classList.remove('active');
        document.body.style.overflow = '';
    }

    // Save student (add or edit)
    async function saveStudent(e) {
        e.preventDefault();

        const name = document.getElementById('student-name').value.trim();
        const email = document.getElementById('student-email').value.trim();
        const math = parseInt(document.getElementById('math-grade').value) || 0;
        const science = parseInt(document.getElementById('science-grade').value) || 0;
        const literature = parseInt(document.getElementById('literature-grade').value) || 0;
        const history = parseInt(document.getElementById('history-grade').value) || 0;
        const art = parseInt(document.getElementById('art-grade').value) || 0;

        if (!name || !email) {
            alert('Please fill in all fields');
            return;
        }

        const studentData = {
            name,
            email,
            math,
            science,
            literature,
            history,
            art
        };

        try {
            let response;
            if (editingStudentId) {
                response = await fetch(`/api/students/${editingStudentId}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(studentData),
                });
            } else {
                response = await fetch('/api/students', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(studentData),
                });
            }

            if (response.ok) {
                const updatedStudent = await response.json();
                if (editingStudentId) {
                    const index = students.findIndex(s => s.id === editingStudentId);
                    students[index] = updatedStudent;
                } else {
                    students.push(updatedStudent);
                }

                renderStudentTable(students);
                updateStats(students);
                closeModal();
            }
        } catch (error) {
            console.error('Error saving student:', error);
        }
    }

    // Delete student
    async function deleteStudent(studentId) {
        if (!confirm('Are you sure you want to delete this student?')) {
            return;
        }

        try {
            const response = await fetch(`/api/students/${studentId}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                students = students.filter(s => s.id !== studentId);
                renderStudentTable(students);
                updateStats(students);
            }
        } catch (error) {
            console.error('Error deleting student:', error);
        }
    }

    // Search students
    function handleSearch() {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredStudents = students.filter(student =>
            student.name.toLowerCase().includes(searchTerm) ||
            student.email.toLowerCase().includes(searchTerm)
        );
        renderStudentTable(filteredStudents);
    }

    // Filter by subject
    function handleSubjectFilter() {
        const subject = subjectFilter.value;
        if (subject === 'all') {
            renderStudentTable(students);
            return;
        }

        const filteredStudents = students.map(student => {
            const filteredStudent = { ...student };
            subjects.forEach(sub => {
                if (sub !== subject) {
                    filteredStudent[sub] = '';
                }
            });
            return filteredStudent;
        });

        renderStudentTable(filteredStudents);
    }

    // Event Listeners
    addStudentBtn.addEventListener('click', openAddModal);
    closeModalBtn.addEventListener('click', closeModal);
    saveStudentBtn.addEventListener('click', saveStudent);
    studentForm.addEventListener('submit', saveStudent);

    searchInput.addEventListener('input', handleSearch);
    subjectFilter.addEventListener('change', handleSubjectFilter);

    // Close modal when clicking outside
    addStudentModal.addEventListener('click', (e) => {
        if (e.target === addStudentModal) {
            closeModal();
        }
    });

    // Initialize the dashboard
    initDashboard();
});