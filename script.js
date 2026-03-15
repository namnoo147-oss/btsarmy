const students = [
    { id: 1, name: "สมชาย รักเรียน", status: "present" },
    { id: 2, name: "สมหญิง ใจดี", status: "present" },
    { id: 3, name: "มานะ ขยันหมั่นเพียร", status: "late" },
    { id: 4, name: "ปิติ ร่าเริง", status: "absent" },
    { id: 5, name: "ชูใจ มุ่งมั่น", status: "present" },
    { id: 6, name: "วีระ แกล้วกล้า", status: "present" },
    { id: 7, name: "ดวงพร มีสุข", status: "late" },
    { id: 8, name: "ศักดิ์ศรี รักชาติ", status: "present" },
];

const studentTableBody = document.getElementById('studentTableBody');
const searchInput = document.getElementById('search');
const currentDateInput = document.getElementById('currentDate');

// Set today's date
currentDateInput.valueAsDate = new Date();

function updateStats() {
    const total = students.length;
    const present = students.filter(s => s.status === 'present').length;
    const absent = students.filter(s => s.status === 'absent').length;
    const late = students.filter(s => s.status === 'late').length;

    document.getElementById('totalCount').innerText = total;
    document.getElementById('presentCount').innerText = present;
    document.getElementById('absentCount').innerText = absent;
    document.getElementById('lateCount').innerText = late;
}

function renderStudents(filter = "") {
    studentTableBody.innerHTML = "";
    
    const filteredStudents = students.filter(s => 
        s.name.toLowerCase().includes(filter.toLowerCase())
    );

    filteredStudents.forEach(student => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="student-info">
                    <div class="avatar">${student.name.charAt(0)}</div>
                    <div>
                        <div style="font-weight: 600;">${student.name}</div>
                        <div style="font-size: 0.8rem; color: var(--text-muted);">เลขที่ ${student.id}</div>
                    </div>
                </div>
            </td>
            <td>
                <div class="status-pills">
                    <div class="pill present ${student.status === 'present' ? 'active' : ''}" onclick="setStatus(${student.id}, 'present')">มา</div>
                    <div class="pill absent ${student.status === 'absent' ? 'active' : ''}" onclick="setStatus(${student.id}, 'absent')">ขาด</div>
                    <div class="pill late ${student.status === 'late' ? 'active' : ''}" onclick="setStatus(${student.id}, 'late')">สาย</div>
                </div>
            </td>
        `;
        studentTableBody.appendChild(row);
    });
}

window.setStatus = (id, status) => {
    const student = students.find(s => s.id === id);
    if (student) {
        student.status = status;
        renderStudents(searchInput.value);
        updateStats();
    }
};

searchInput.addEventListener('input', (e) => {
    renderStudents(e.target.value);
});

// Initial render
renderStudents();
updateStats();
