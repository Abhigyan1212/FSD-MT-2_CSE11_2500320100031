const API = "/api";
const $ = (id) => document.getElementById(id);
let rooms = [];
let customers = [];

function message(text, error = false) {
    $("message").textContent = text;
    $("message").style.color = error ? "#b42318" : "#16804a";
}

async function request(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {"Content-Type": "application/json", ...(options.headers || {})}
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || "Request failed");
    return data;
}

function formData(form) {
    return Object.fromEntries(new FormData(form).entries());
}

async function loadRooms() {
    const result = await request(API + "/rooms?limit=100");
    rooms = result.data;
    $("roomCount").textContent = result.totalRooms;
    $("roomsTable").innerHTML = rooms.map(r => `
        <tr><td>${r.roomNumber}</td><td>${r.roomType}</td>
        <td>₹${r.pricePerNight}</td><td>${r.capacity}</td><td>${r.status}</td></tr>
    `).join("") || '<tr><td colspan="5">No rooms found</td></tr>';

    $("roomSelect").innerHTML = '<option value="">Select available room</option>' +
        rooms.filter(r => r.status === "available").map(r =>
            `<option value="${r._id}">${r.roomNumber} - ${r.roomType} (₹${r.pricePerNight}/night, capacity ${r.capacity})</option>`
        ).join("");
}

async function loadCustomers() {
    const result = await request(API + "/customers?limit=100");
    customers = result.data;
    $("customerCount").textContent = result.totalCustomers;
    $("customersTable").innerHTML = customers.map(c => `
        <tr><td>${c.customerName}</td><td>${c.email}</td><td>${c.phone}</td>
        <td>${c.address}</td><td>${c.idProofType}</td></tr>
    `).join("") || '<tr><td colspan="5">No customers found</td></tr>';

    $("customerSelect").innerHTML = '<option value="">Select customer</option>' +
        customers.map(c => `<option value="${c._id}">${c.customerName} (${c.email})</option>`).join("");
}

async function loadBookings() {
    const result = await request(API + "/bookings?limit=100");
    $("bookingCount").textContent = result.totalBookings;
    $("bookingsTable").innerHTML = result.data.map(b => `
        <tr>
        <td>${b.customerId?.customerName || "Customer unavailable"}</td>
        <td>${b.roomId?.roomNumber || "Room unavailable"}</td>
        <td>${new Date(b.checkInDate).toLocaleDateString()}</td>
        <td>${new Date(b.checkOutDate).toLocaleDateString()}</td>
        <td>${b.numberOfGuests}</td><td>₹${b.totalAmount}</td>
        <td>${b.bookingStatus}</td>
        <td><button class="cancel" data-id="${b._id}" ${b.bookingStatus === "cancelled" ? "disabled" : ""}>Cancel</button></td>
        </tr>
    `).join("") || '<tr><td colspan="8">No bookings found</td></tr>';
}

async function refresh() {
    try {
        await Promise.all([loadRooms(), loadCustomers(), loadBookings()]);
        $("apiStatus").textContent = "API Connected";
    } catch (error) {
        $("apiStatus").textContent = "API Error";
        message(error.message, true);
    }
}

document.querySelectorAll(".tab").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
        document.querySelectorAll(".panel").forEach(p => p.classList.add("hidden"));
        button.classList.add("active");
        $(button.dataset.section).classList.remove("hidden");
    });
});

$("roomForm").addEventListener("submit", async e => {
    e.preventDefault();
    const data = formData(e.target);
    data.pricePerNight = Number(data.pricePerNight);
    data.capacity = Number(data.capacity);
    data.amenities = data.amenities.split(",").map(x => x.trim()).filter(Boolean);
    try {
        await request(API + "/rooms", {method: "POST", body: JSON.stringify(data)});
        e.target.reset();
        message("Room added successfully");
        await refresh();
    } catch (error) { message(error.message, true); }
});

$("customerForm").addEventListener("submit", async e => {
    e.preventDefault();
    try {
        await request(API + "/customers", {
            method: "POST",
            body: JSON.stringify(formData(e.target))
        });
        e.target.reset();
        message("Customer registered successfully");
        await refresh();
    } catch (error) { message(error.message, true); }
});

$("bookingForm").addEventListener("submit", async e => {
    e.preventDefault();
    const data = formData(e.target);
    data.numberOfGuests = Number(data.numberOfGuests);
    try {
        const result = await request(API + "/bookings", {
            method: "POST",
            body: JSON.stringify(data)
        });
        e.target.reset();
        message("Booking created. Total amount: ₹" + result.data.totalAmount);
        await refresh();
    } catch (error) { message(error.message, true); }
});

$("bookingsTable").addEventListener("click", async e => {
    if (!e.target.matches(".cancel") || e.target.disabled) return;
    if (!confirm("Are you sure you want to cancel this booking?")) return;
    try {
        await request(API + "/bookings/" + e.target.dataset.id + "/cancel", {method: "PUT"});
        message("Booking cancelled successfully");
        await refresh();
    } catch (error) { message(error.message, true); }
});

$("checkInDate")?.setAttribute("min", new Date().toISOString().slice(0,10));
refresh();
