// Check if user is logged in
let currentUser = JSON.parse(localStorage.getItem('currentUser'));
if(!currentUser){
    window.location.href = "login.html";
}

// Logout button
document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.removeItem('currentUser');
    window.location.href = "login.html";
});

// Fetch data from backend
async function fetchDashboardData() {
    try {
        const res = await fetch('http://localhost:5000/api/dashboard'); // Backend API
        const data = await res.json();

        // Cards
        document.getElementById('totalUsers').innerText = data.totalUsers;
        document.getElementById('totalPatients').innerText = data.totalPatients;
        document.getElementById('activeAppointments').innerText = data.activeAppointments;

        // Recent signups
        const tableBody = document.getElementById('usersTable');
        tableBody.innerHTML = '';
        data.recentUsers.forEach(u => {
            let row = document.createElement('tr');
            row.innerHTML = `<td>${u.name}</td><td>${u.email}</td><td>${u.phone}</td>`;
            tableBody.appendChild(row);
        });

    } catch (err) {
        console.error('Error fetching dashboard data:', err);
        alert('Failed to fetch dashboard data!');
    }
}

// Initial fetch
fetchDashboardData();
