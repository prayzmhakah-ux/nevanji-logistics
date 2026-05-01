/**
 * Nevanji Logistics - Main Application Logic
 */

// --- STATE MANAGEMENT ---
const INITIAL_FLEET = [
    // Buses (15 Total)
    { id: 'bus-1', name: 'Luxury 65-Seater Coach', type: 'Bus', price: 450, capacity: 65, image: 'assets/luxury_bus_1777572299524.png', status: 'Available', specs: ['Air Conditioning', 'WiFi', 'Toilet'] },
    { id: 'bus-2', name: 'Standard 75-Seater Bus', type: 'Bus', price: 380, capacity: 75, image: 'assets/luxury_bus_1777572299524.png', status: 'Available', specs: ['Standard Seats', 'Large Cargo'] },
    { id: 'bus-3', name: 'Executive Mini-Bus', type: 'Bus', price: 250, capacity: 25, image: 'assets/luxury_bus_1777572299524.png', status: 'Booked', specs: ['Leather Seats', 'AC'] },
    
    // Trucks (10 Total)
    { id: 'truck-1', name: '30-Ton Logistics Truck', type: 'Truck', price: 600, capacity: '30 Tons', image: 'assets/heavy_duty_truck_1777572387653.png', status: 'Available', specs: ['GPS Tracking', 'Hydraulic Lift'] },
    { id: 'truck-2', name: '10-Ton Delivery Truck', type: 'Truck', price: 350, capacity: '10 Tons', image: 'assets/heavy_duty_truck_1777572387653.png', status: 'Available', specs: ['Refrigerated', 'City Safe'] },
    
    // Combis (30 Total)
    { id: 'combi-1', name: 'Premium 15-Seater Hiace', type: 'Combi', price: 80, capacity: 15, image: 'assets/toyota_hiace_combi_1777572779143.png', status: 'Available', specs: ['Sound System', 'Speed Limiter'] },
    { id: 'combi-2', name: 'Executive 13-Seater Quantum', type: 'Combi', price: 120, capacity: 13, image: 'assets/toyota_hiace_combi_1777572779143.png', status: 'Available', specs: ['Luxury Interior', 'Extra Legroom'] }
];

const INITIAL_DRIVERS = [
    { id: 'd1', name: 'Tinashe Marange', license: 'Class 2 (Heavy)', experience: '8 Years', status: 'On Duty' },
    { id: 'd2', name: 'John Moyo', license: 'Class 4 (Light)', experience: '5 Years', status: 'Resting' }
];

let state = {
    fleet: JSON.parse(localStorage.getItem('nl_fleet')) || INITIAL_FLEET,
    bookings: JSON.parse(localStorage.getItem('nl_bookings')) || [],
    drivers: JSON.parse(localStorage.getItem('nl_drivers')) || INITIAL_DRIVERS,
    isAdmin: sessionStorage.getItem('nl_admin') === 'true',
    currentView: 'home',
    currentUser: null
};

const saveState = () => {
    localStorage.setItem('nl_fleet', JSON.stringify(state.fleet));
    localStorage.setItem('nl_bookings', JSON.stringify(state.bookings));
    localStorage.setItem('nl_drivers', JSON.stringify(state.drivers));
};

// --- ROUTING ---
const router = () => {
    const hash = window.location.hash.replace('#', '') || 'home';
    state.currentView = hash;
    render();
};

window.addEventListener('hashchange', router);
window.addEventListener('load', () => {
    router();
});

// --- UTILS ---
const notify = (msg, type = 'success') => {
    const toastContainer = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.style.cssText = `
        background: ${type === 'success' ? 'var(--success)' : 'var(--error)'};
        color: white;
        padding: 1rem 2rem;
        border-radius: var(--radius-md);
        margin-bottom: 0.5rem;
        box-shadow: var(--shadow-lg);
        animation: slideIn 0.3s ease forwards;
    `;
    toast.innerText = msg;
    toastContainer.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};

// --- COMPONENTS ---

const Navbar = () => `
    <nav class="navbar glass">
        <div class="container nav-content">
            <a href="#home" class="logo">
                <i data-lucide="truck"></i> Nevanji<span>Logistics</span>
            </a>
            <div class="nav-links">
                <a href="#home" class="nav-link ${state.currentView === 'home' ? 'active' : ''}">Home</a>
                <a href="#fleet" class="nav-link ${state.currentView === 'fleet' ? 'active' : ''}">Our Fleet</a>
                <a href="#contact" class="nav-link">Contact</a>
                ${state.isAdmin ? 
                    `<a href="#admin" class="btn btn-primary">Dashboard</a>` : 
                    `<a href="#admin" class="nav-link">Admin Login</a>`
                }
            </div>
        </div>
    </nav>
`;

const HomeView = () => `
    <section class="hero">
        <div class="hero-bg"></div>
        <div class="container">
            <span class="vehicle-tag">Top-Rated Logistics</span>
            <h1>Hire Buses, Trucks & <br><span class="text-gradient">Combis</span></h1>
            <p>Reliable transportation solutions for events, logistics, and group travel. Professional drivers and well-maintained fleet.</p>
            <div style="display: flex; gap: 1rem; justify-content: center;">
                <a href="#fleet" class="btn btn-primary">Book Now <i data-lucide="arrow-right"></i></a>
                <a href="#fleet" class="btn btn-outline">View Fleet</a>
            </div>
        </div>
    </section>

    <section class="container" style="padding: 4rem 0;">
        <h2 style="text-align: center; font-size: 2.5rem; margin-bottom: 3rem;">How It Works</h2>
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 3rem;">
            <div style="text-align: center;">
                <div style="width: 80px; height: 80px; background: var(--primary-light); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <i data-lucide="search" style="color: var(--primary); width: 32px; height: 32px;"></i>
                </div>
                <h3>Choose Vehicle</h3>
                <p style="color: var(--text-muted);">Select from our wide range of premium vehicles.</p>
            </div>
            <div style="text-align: center;">
                <div style="width: 80px; height: 80px; background: var(--primary-light); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <i data-lucide="calendar-check" style="color: var(--primary); width: 32px; height: 32px;"></i>
                </div>
                <h3>Book Instantly</h3>
                <p style="color: var(--text-muted);">Fill in your details and select your dates.</p>
            </div>
            <div style="text-align: center;">
                <div style="width: 80px; height: 80px; background: var(--primary-light); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <i data-lucide="credit-card" style="color: var(--primary); width: 32px; height: 32px;"></i>
                </div>
                <h3>Secure Payment</h3>
                <p style="color: var(--text-muted);">Pay via EcoCash or Innbucks to confirm.</p>
            </div>
        </div>
    </section>

    <section style="background: var(--bg); padding: 6rem 0;">
        <div class="container">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center;">
                <div>
                    <h2 style="font-size: 2.5rem; margin-bottom: 1.5rem;">Why Choose Nevanji Logistics?</h2>
                    <p style="color: var(--text-muted); margin-bottom: 2.5rem;">We pride ourselves on providing the most reliable and professional vehicle hiring service in the region.</p>
                    
                    <div style="display: grid; gap: 2rem;">
                        <div style="display: flex; gap: 1.5rem;">
                            <div style="flex-shrink: 0; width: 48px; height: 48px; background: white; border-radius: 12px; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-md); animation: float 3s ease-in-out infinite;">
                                <i data-lucide="shield-check" style="color: var(--primary);"></i>
                            </div>
                            <div>
                                <h4>Fully Insured</h4>
                                <p style="color: var(--text-muted); font-size: 0.875rem;">All our vehicles come with comprehensive insurance coverage for your peace of mind.</p>
                            </div>
                        </div>
                        <div style="display: flex; gap: 1.5rem;">
                            <div style="flex-shrink: 0; width: 48px; height: 48px; background: white; border-radius: 12px; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-md); animation: float 3s ease-in-out infinite; animation-delay: 0.5s;">
                                <i data-lucide="clock" style="color: var(--secondary);"></i>
                            </div>
                            <div>
                                <h4>24/7 Support</h4>
                                <p style="color: var(--text-muted); font-size: 0.875rem;">Our dedicated support team is always ready to assist you at any time of the day or night.</p>
                            </div>
                        </div>
                        <div style="display: flex; gap: 1.5rem;">
                            <div style="flex-shrink: 0; width: 48px; height: 48px; background: white; border-radius: 12px; display: flex; align-items: center; justify-content: center; box-shadow: var(--shadow-md); animation: float 3s ease-in-out infinite; animation-delay: 1s;">
                                <i data-lucide="user-check" style="color: var(--accent);"></i>
                            </div>
                            <div>
                                <h4>Expert Drivers</h4>
                                <p style="color: var(--text-muted); font-size: 0.875rem;">Need a driver? Our professional chauffeurs are highly trained and experienced.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div style="position: relative;">
                    <img src="assets/luxury_bus_1777572299524.png" style="width: 100%; border-radius: var(--radius-lg); box-shadow: var(--shadow-lg); transform: rotate(2deg);">
                    <div class="glass" style="position: absolute; bottom: -2rem; left: -2rem; padding: 2rem; border-radius: var(--radius-md); box-shadow: var(--shadow-lg); max-width: 200px; animation: fadeInUp 1s ease;">
                        <div style="font-size: 2rem; font-weight: 800; color: var(--primary);">500+</div>
                        <div style="font-weight: 600;">Successful Trips</div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section style="background: white; padding: 6rem 0;">
        <div class="container">
            <h2 style="text-align: center; font-size: 2.5rem; margin-bottom: 4rem;">What Our Clients Say</h2>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
                <div class="stat-card" style="border: 1px solid var(--border);">
                    <div style="display: flex; gap: 0.5rem; color: #FBBF24; margin-bottom: 1rem;">
                        <i data-lucide="star" fill="#FBBF24"></i><i data-lucide="star" fill="#FBBF24"></i><i data-lucide="star" fill="#FBBF24"></i><i data-lucide="star" fill="#FBBF24"></i><i data-lucide="star" fill="#FBBF24"></i>
                    </div>
                    <p style="font-style: italic; margin-bottom: 1.5rem;">"The booking process was seamless. We hired a 65-seater bus for our corporate retreat, and everything from payment to arrival was perfect."</p>
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <div style="width: 40px; height: 40px; background: var(--primary-light); border-radius: 50%;"></div>
                        <div><strong>Farai M.</strong><br><small style="color: var(--text-muted);">HR Manager</small></div>
                    </div>
                </div>
                <div class="stat-card" style="border: 1px solid var(--border);">
                    <div style="display: flex; gap: 0.5rem; color: #FBBF24; margin-bottom: 1rem;">
                        <i data-lucide="star" fill="#FBBF24"></i><i data-lucide="star" fill="#FBBF24"></i><i data-lucide="star" fill="#FBBF24"></i><i data-lucide="star" fill="#FBBF24"></i><i data-lucide="star" fill="#FBBF24"></i>
                    </div>
                    <p style="font-style: italic; margin-bottom: 1.5rem;">"Excellent logistics partner. Their 30-ton trucks are always in top condition and the drivers are very professional."</p>
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <div style="width: 40px; height: 40px; background: var(--primary-light); border-radius: 50%;"></div>
                        <div><strong>Sarah T.</strong><br><small style="color: var(--text-muted);">Logistics Director</small></div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <section id="contact" style="padding: 6rem 0;">
        <div class="container" style="display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center;">
            <div>
                <h2 style="font-size: 2.5rem; margin-bottom: 1.5rem;">Get in Touch</h2>
                <p style="color: var(--text-muted); margin-bottom: 2rem;">Have specific requirements? Our team is available 24/7 to assist with your booking.</p>
                <div style="display: flex; flex-direction: column; gap: 1rem;">
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <i data-lucide="phone" style="color: var(--primary);"></i> +263 777 703 559
                    </div>
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <i data-lucide="mail" style="color: var(--primary);"></i> info@nevanjilogistics.com
                    </div>
                    <div style="display: flex; align-items: center; gap: 1rem;">
                        <i data-lucide="map-pin" style="color: var(--primary);"></i> Harare, Zimbabwe
                    </div>
                </div>
            </div>
            <div class="stat-card">
                <form onsubmit="event.preventDefault(); notify('Message sent successfully!')">
                    <div class="form-group">
                        <label>Your Name</label>
                        <input type="text" class="form-control" placeholder="Name">
                    </div>
                    <div class="form-group">
                        <label>Email</label>
                        <input type="email" class="form-control" placeholder="Email">
                    </div>
                    <div class="form-group">
                        <label>Message</label>
                        <textarea class="form-control" rows="4" placeholder="How can we help?"></textarea>
                    </div>
                    <button class="btn btn-primary" style="width: 100%;">Send Message</button>
                </form>
            </div>
        </div>
    </section>
`;

const FleetView = () => {
    const filteredFleet = state.fleet.filter(v => {
        if (!state.fleetFilter || state.fleetFilter === 'All Types') return true;
        return v.type === state.fleetFilter;
    });

    const cards = filteredFleet.map(v => `
        <div class="vehicle-card" style="animation: fadeInUp 0.5s ease forwards;">
            <img src="${v.image}" alt="${v.name}" class="vehicle-img">
            <div class="vehicle-info">
                <span class="vehicle-tag">${v.type}</span>
                <h3>${v.name}</h3>
                <div class="vehicle-specs">
                    <span><i data-lucide="users"></i> ${v.capacity}</span>
                    <span><i data-lucide="check-circle"></i> ${v.status}</span>
                </div>
                <div class="vehicle-price">$${v.price} <span style="font-size: 0.875rem; color: var(--text-muted); font-weight: 400;">/ day</span></div>
                <button class="btn btn-primary" style="width: 100%;" onclick="openBookingModal('${v.id}')">Book Now</button>
            </div>
        </div>
    `).join('');

    return `
        <section class="container" style="padding: 6rem 0;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 3rem;">
                <div>
                    <h2 style="font-size: 2.5rem;">Our Fleet</h2>
                    <p style="color: var(--text-muted);">Choose the perfect ride for your needs.</p>
                </div>
                <div class="filters" style="display: flex; gap: 1rem;">
                    <select class="form-control" style="width: auto;" onchange="filterFleet(this.value)">
                        <option ${state.fleetFilter === 'All Types' ? 'selected' : ''}>All Types</option>
                        <option ${state.fleetFilter === 'Bus' ? 'selected' : ''}>Bus</option>
                        <option ${state.fleetFilter === 'Truck' ? 'selected' : ''}>Truck</option>
                        <option ${state.fleetFilter === 'Combi' ? 'selected' : ''}>Combi</option>
                    </select>
                </div>
            </div>
            <div class="fleet-grid">
                ${cards.length > 0 ? cards : '<div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-muted);">No vehicles found matching your criteria.</div>'}
            </div>
        </section>
    `;
};

window.filterFleet = (type) => {
    state.fleetFilter = type;
    render();
};

const AdminView = () => {
    if (!state.isAdmin) return AdminLogin();

    const revenue = state.bookings.reduce((acc, b) => b.paymentStatus === 'Paid' ? acc + b.totalPrice : acc, 0);
    const pending = state.bookings.filter(b => b.status === 'Pending').length;

    let content = '';

    if (state.currentView === 'admin' || state.currentView === 'admin-dashboard') {
        content = `
            <header style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h1>Dashboard Overview</h1>
                <div style="color: var(--text-muted);">${new Date().toDateString()}</div>
            </header>

            <div class="stats-grid" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));">
                <div class="stat-card">
                    <div style="color: var(--text-muted); font-size: 0.875rem;">Total Revenue</div>
                    <div class="stat-val">$${revenue.toLocaleString()}</div>
                    <div style="color: var(--success); font-size: 0.75rem;">+12.5% from last month</div>
                </div>
                <div class="stat-card">
                    <div style="color: var(--text-muted); font-size: 0.875rem;">Total Fleet</div>
                    <div class="stat-val">55</div>
                    <div style="color: var(--text-muted); font-size: 0.75rem;">15 Buses, 10 Trucks, 30 Combis</div>
                </div>
                <div class="stat-card">
                    <div style="color: var(--text-muted); font-size: 0.875rem;">Active Bookings</div>
                    <div class="stat-val">${state.bookings.length}</div>
                    <div style="color: var(--text-muted); font-size: 0.75rem;">${pending} pending approval</div>
                </div>
                <div class="stat-card">
                    <div style="color: var(--text-muted); font-size: 0.875rem;">Fleet Utilization</div>
                    <div class="stat-val">84%</div>
                    <div style="height: 4px; background: #E2E8F0; border-radius: 2px; margin-top: 1rem;">
                        <div style="width: 84%; height: 100%; background: var(--primary); border-radius: 2px;"></div>
                    </div>
                </div>
            </div>

            <div class="stat-card" style="margin-bottom: 2rem; padding: 1.5rem;">
                <h3 style="margin-bottom: 1.5rem;">Revenue Analytics</h3>
                <canvas id="revenueChart" height="100"></canvas>
            </div>

            <div class="data-table-container">
                <div style="padding: 1.5rem; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
                    <h3 style="margin: 0;">Recent Bookings</h3>
                    <button class="btn btn-primary btn-sm" style="padding: 0.5rem 1rem; font-size: 0.75rem;">Export CSV</button>
                </div>
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Customer</th>
                            <th>Vehicle</th>
                            <th>Date</th>
                            <th>Payment</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${state.bookings.length === 0 ? '<tr><td colspan="6" style="text-align: center; padding: 3rem; color: var(--text-muted);">No bookings found</td></tr>' : ''}
                        ${state.bookings.slice(0, 10).map(b => `
                            <tr>
                                <td><strong>${b.customerName}</strong><br><small>${b.phone}</small></td>
                                <td>${b.vehicleName}</td>
                                <td>${b.date}</td>
                                <td><span class="status-badge status-${b.paymentStatus.toLowerCase()}">${b.paymentStatus}</span></td>
                                <td><span class="status-badge status-${b.status.toLowerCase()}">${b.status}</span></td>
                                <td><button class="btn btn-outline btn-sm" style="padding: 0.25rem 0.5rem;"><i data-lucide="edit-2" style="width:14px;"></i></button></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    } else if (state.currentView === 'admin-fleet') {
        content = `
            <header style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h1>Fleet Management</h1>
                <button class="btn btn-primary" onclick="openAddVehicleModal()">+ Add New Vehicle</button>
            </header>
            <div class="data-table-container">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Vehicle</th>
                            <th>Type</th>
                            <th>Price / Day</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${state.fleet.map(v => `
                            <tr>
                                <td>
                                    <div style="display: flex; align-items: center; gap: 1rem;">
                                        <img src="${v.image}" style="width: 40px; height: 30px; object-fit: cover; border-radius: 4px;">
                                        <strong>${v.name}</strong>
                                    </div>
                                </td>
                                <td>${v.type}</td>
                                <td>$${v.price}</td>
                                <td><span class="status-badge status-${v.status.toLowerCase() === 'available' ? 'paid' : 'pending'}">${v.status}</span></td>
                                <td>
                                    <button class="btn btn-outline btn-sm" onclick="notify('Edit ${v.name}')">Edit</button>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    } else if (state.currentView === 'admin-drivers') {
        content = `
            <header style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                <h1>Driver Management</h1>
                <button class="btn btn-primary" onclick="openAddDriverModal()">+ Add Driver</button>
            </header>
            <div class="data-table-container">
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>Driver Name</th>
                            <th>License Type</th>
                            <th>Experience</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${state.drivers.map(d => `
                            <tr>
                                <td><strong>${d.name}</strong></td>
                                <td>${d.license}</td>
                                <td>${d.experience}</td>
                                <td><span class="status-badge status-${d.status === 'On Duty' ? 'paid' : 'pending'}">${d.status}</span></td>
                                <td><button class="btn btn-outline btn-sm" onclick="openEditDriverModal('${d.id}')">Edit</button></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `;
    }

    return `
        <div class="admin-layout">
            <aside class="sidebar">
                <div class="sidebar-logo"><i data-lucide="shield-check"></i> Nevanji <span>Logistics</span></div>
                <nav class="sidebar-nav">
                    <a href="#admin" class="sidebar-link ${state.currentView === 'admin' ? 'active' : ''}"><i data-lucide="layout-dashboard"></i> Dashboard</a>
                    <a href="#admin-fleet" class="sidebar-link ${state.currentView === 'admin-fleet' ? 'active' : ''}"><i data-lucide="truck"></i> Fleet Management</a>
                    <a href="#admin-drivers" class="sidebar-link ${state.currentView === 'admin-drivers' ? 'active' : ''}"><i data-lucide="users"></i> Drivers</a>
                    <a href="#home" class="sidebar-link"><i data-lucide="external-link"></i> Back to Site</a>
                </nav>
                <button class="btn btn-outline" style="margin-top: auto; color: white; border-color: rgba(255,255,255,0.3);" onclick="logout()">Logout</button>
            </aside>
            <main class="admin-main">
                ${content}
            </main>
        </div>
    `;
};

const AdminLogin = () => `
    <div style="height: 80vh; display: flex; align-items: center; justify-content: center;">
        <div class="modal-content" style="max-width: 400px; box-shadow: var(--shadow-lg);">
            <div style="text-align: center; margin-bottom: 2rem;">
                <div style="width: 64px; height: 64px; background: var(--primary-light); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                    <i data-lucide="lock" style="color: var(--primary); width: 32px; height: 32px;"></i>
                </div>
                <h2>Admin Login</h2>
                <p style="color: var(--text-muted);">Enter credentials to access the SaaS panel</p>
            </div>
            <form id="admin-login-form">
                <div class="form-group">
                    <label>Username</label>
                    <input type="text" class="form-control" value="admin" id="admin-user">
                </div>
                <div class="form-group">
                    <label>Password</label>
                    <input type="password" class="form-control" value="password" id="admin-pass">
                </div>
                <button type="submit" class="btn btn-primary" style="width: 100%;">Access Dashboard</button>
            </form>
        </div>
    </div>
`;

// --- ACTIONS ---

window.openBookingModal = (vehicleId) => {
    const vehicle = state.fleet.find(v => v.id === vehicleId);
    const modalRoot = document.getElementById('modal-root');
    modalRoot.innerHTML = `
        <div class="modal-overlay" onclick="closeModal()">
            <div class="modal-content" onclick="event.stopPropagation()">
                <button style="position: absolute; top: 1rem; right: 1rem; background: none; font-size: 1.5rem;" onclick="closeModal()">&times;</button>
                <h2 style="margin-bottom: 1.5rem;">Book ${vehicle.name}</h2>
                <div style="display: flex; gap: 1rem; background: var(--bg); padding: 1rem; border-radius: var(--radius-md); margin-bottom: 2rem;">
                    <img src="${vehicle.image}" style="width: 80px; height: 60px; object-fit: cover; border-radius: 4px;">
                    <div>
                        <div style="font-weight: 700;">$${vehicle.price} / day</div>
                        <div style="font-size: 0.875rem; color: var(--text-muted);">Capacity: ${vehicle.capacity}</div>
                    </div>
                </div>
                <form id="booking-form">
                    <input type="hidden" name="vehicleId" value="${vehicle.id}">
                    <div class="form-group">
                        <label>Full Name</label>
                        <input type="text" name="customerName" class="form-control" required placeholder="John Doe">
                    </div>
                    <div class="form-group">
                        <label>Phone Number (EcoCash/Innbucks)</label>
                        <input type="tel" name="phone" class="form-control" required placeholder="+263 ...">
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div class="form-group">
                            <label>Pickup Date</label>
                            <input type="date" name="date" class="form-control" required>
                        </div>
                        <div class="form-group">
                            <label>Duration (Days)</label>
                            <input type="number" name="days" class="form-control" value="1" min="1" id="booking-days">
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Hire Type</label>
                        <select name="hireType" class="form-control">
                            <option value="Self-drive">Self-drive</option>
                            <option value="With driver">With Professional Driver</option>
                        </select>
                    </div>
                    <div style="margin: 1.5rem 0; padding: 1rem; background: var(--primary-light); border-radius: var(--radius-md); display: flex; justify-content: space-between; align-items: center;">
                        <span style="font-weight: 600;">Total Amount:</span>
                        <span style="font-size: 1.5rem; font-weight: 800; color: var(--primary);" id="total-price-display">$${vehicle.price}</span>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%;">Proceed to Payment</button>
                </form>
            </div>
        </div>
    `;

    document.getElementById('booking-days').addEventListener('input', (e) => {
        const days = e.target.value || 1;
        document.getElementById('total-price-display').innerText = `$${vehicle.price * days}`;
    });

    document.getElementById('booking-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        data.totalPrice = vehicle.price * (data.days || 1);
        data.vehicleName = vehicle.name;
        openPaymentModal(data);
    });

    lucide.createIcons();
};

window.openPaymentModal = (bookingData) => {
    const modalRoot = document.getElementById('modal-root');
    modalRoot.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content" style="max-width: 400px; text-align: center;">
                <h2 style="margin-bottom: 0.5rem;">Secure Payment</h2>
                <p style="color: var(--text-muted); margin-bottom: 2rem;">Pay for ${bookingData.vehicleName}</p>
                
                <div style="display: grid; gap: 1rem; margin-bottom: 2rem;">
                    <button class="btn btn-outline" style="justify-content: center;" onclick="simulatePayment('EcoCash', ${JSON.stringify(bookingData).replace(/"/g, '&quot;')})">
                         EcoCash (Mobile Money)
                    </button>
                    <button class="btn btn-outline" style="justify-content: center;" onclick="simulatePayment('Innbucks', ${JSON.stringify(bookingData).replace(/"/g, '&quot;')})">
                         Innbucks Wallet
                    </button>
                </div>
                
                <div style="font-size: 0.875rem; color: var(--text-muted); background: var(--bg); padding: 1rem; border-radius: 4px;">
                    <strong>Deposit Option:</strong> You can pay 30% ($${(bookingData.totalPrice * 0.3).toFixed(2)}) now and balance on pickup.
                </div>
            </div>
        </div>
    `;
    lucide.createIcons();
};

window.simulatePayment = (method, data) => {
    const modalRoot = document.getElementById('modal-root');
    modalRoot.innerHTML = `
        <div class="modal-overlay">
            <div class="modal-content" style="max-width: 400px; text-align: center;">
                <div class="spinner" style="margin: 0 auto 2rem;"></div>
                <h2>Verifying Payment...</h2>
                <p style="color: var(--text-muted);">Please check your device for the <strong>${method}</strong> USSD prompt.</p>
                <div style="margin-top: 2rem; font-weight: 700; color: var(--primary);">Authenticating Transaction...</div>
            </div>
        </div>
    `;

    setTimeout(() => {
        data.paymentStatus = 'Paid';
        data.status = 'Confirmed';
        data.id = 'B-' + Math.random().toString(36).substr(2, 9).toUpperCase();
        state.bookings.unshift(data);
        saveState();
        
        modalRoot.innerHTML = `
            <div class="modal-overlay">
                <div class="modal-content" style="max-width: 400px; text-align: center;">
                    <div style="width: 80px; height: 80px; background: #DCFCE7; color: #166534; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 1.5rem;">
                        <i data-lucide="check" style="width: 48px; height: 48px;"></i>
                    </div>
                    <h2>Booking Success!</h2>
                    <p style="color: var(--text-muted); margin-bottom: 2rem;">Your reference is <strong>${data.id}</strong>. We've sent a confirmation to ${data.phone}.</p>
                    <button class="btn btn-primary" style="width: 100%;" onclick="closeModal()">Return to Fleet</button>
                </div>
            </div>
        `;
        lucide.createIcons();
    }, 3000);
};

window.closeModal = () => {
    document.getElementById('modal-root').innerHTML = '';
    render();
};

window.openAddVehicleModal = () => {
    const modalRoot = document.getElementById('modal-root');
    modalRoot.innerHTML = `
        <div class="modal-overlay" onclick="closeModal()">
            <div class="modal-content" onclick="event.stopPropagation()">
                <button style="position: absolute; top: 1rem; right: 1rem; background: none; font-size: 1.5rem;" onclick="closeModal()">&times;</button>
                <h2 style="margin-bottom: 1.5rem;">Add New Vehicle</h2>
                <form id="add-vehicle-form">
                    <div class="form-group">
                        <label>Vehicle Name</label>
                        <input type="text" name="name" class="form-control" required placeholder="e.g. Mercedes Sprinter">
                    </div>
                    <div class="form-group">
                        <label>Type</label>
                        <select name="type" class="form-control">
                            <option value="Bus">Bus</option>
                            <option value="Truck">Truck</option>
                            <option value="Combi">Combi</option>
                        </select>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem;">
                        <div class="form-group">
                            <label>Price / Day ($)</label>
                            <input type="number" name="price" class="form-control" required>
                        </div>
                        <div class="form-group">
                            <label>Capacity</label>
                            <input type="text" name="capacity" class="form-control" required placeholder="e.g. 15 Seats">
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Image URL (or placeholder)</label>
                        <input type="text" name="image" class="form-control" value="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400" required>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%;">Add to Fleet</button>
                </form>
            </div>
        </div>
    `;

    document.getElementById('add-vehicle-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        data.id = Date.now().toString();
        data.status = 'Available';
        data.specs = ['Standard'];
        data.price = parseFloat(data.price);
        
        state.fleet.push(data);
        saveState();
        closeModal();
        notify('Vehicle added successfully!');
    });

    lucide.createIcons();
};

window.openAddDriverModal = () => {
    const modalRoot = document.getElementById('modal-root');
    modalRoot.innerHTML = `
        <div class="modal-overlay" onclick="closeModal()">
            <div class="modal-content" onclick="event.stopPropagation()">
                <button style="position: absolute; top: 1rem; right: 1rem; background: none; font-size: 1.5rem;" onclick="closeModal()">&times;</button>
                <h2 style="margin-bottom: 1.5rem;">Add New Driver</h2>
                <form id="add-driver-form">
                    <div class="form-group">
                        <label>Driver Full Name</label>
                        <input type="text" name="name" class="form-control" required placeholder="e.g. David Zhou">
                    </div>
                    <div class="form-group">
                        <label>License Type</label>
                        <select name="license" class="form-control">
                            <option value="Class 2 (Heavy)">Class 2 (Heavy)</option>
                            <option value="Class 4 (Light)">Class 4 (Light)</option>
                            <option value="Class 1 (Passenger)">Class 1 (Passenger)</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Experience (Years)</label>
                        <input type="number" name="experience" class="form-control" required placeholder="e.g. 10">
                    </div>
                    <div class="form-group">
                        <label>Status</label>
                        <select name="status" class="form-control">
                            <option value="Resting">Resting</option>
                            <option value="On Duty">On Duty</option>
                        </select>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%;">Add Driver</button>
                </form>
            </div>
        </div>
    `;

    document.getElementById('add-driver-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        data.id = 'd' + Date.now();
        data.experience = data.experience + ' Years';
        
        state.drivers.push(data);
        saveState();
        closeModal();
        notify('Driver added successfully!');
    });

    lucide.createIcons();
};

window.openEditDriverModal = (driverId) => {
    const driver = state.drivers.find(d => d.id === driverId);
    if (!driver) return;

    const modalRoot = document.getElementById('modal-root');
    modalRoot.innerHTML = `
        <div class="modal-overlay" onclick="closeModal()">
            <div class="modal-content" onclick="event.stopPropagation()">
                <button style="position: absolute; top: 1rem; right: 1rem; background: none; font-size: 1.5rem;" onclick="closeModal()">&times;</button>
                <h2 style="margin-bottom: 1.5rem;">Edit Driver: ${driver.name}</h2>
                <form id="edit-driver-form">
                    <div class="form-group">
                        <label>Status</label>
                        <select name="status" class="form-control">
                            <option value="On Duty" ${driver.status === 'On Duty' ? 'selected' : ''}>On Duty</option>
                            <option value="Resting" ${driver.status === 'Resting' ? 'selected' : ''}>Resting</option>
                            <option value="On Leave" ${driver.status === 'On Leave' ? 'selected' : ''}>On Leave</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Experience</label>
                        <input type="text" name="experience" class="form-control" value="${driver.experience}" required>
                    </div>
                    <button type="submit" class="btn btn-primary" style="width: 100%;">Save Changes</button>
                    <button type="button" class="btn btn-outline" style="width: 100%; margin-top: 0.5rem; color: var(--error); border-color: var(--error);" onclick="deleteDriver('${driver.id}')">Delete Driver</button>
                </form>
            </div>
        </div>
    `;

    document.getElementById('edit-driver-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());
        
        driver.status = data.status;
        driver.experience = data.experience;
        
        saveState();
        closeModal();
        notify('Driver updated successfully!');
    });

    lucide.createIcons();
};

window.deleteDriver = (id) => {
    if (confirm('Are you sure you want to remove this driver?')) {
        state.drivers = state.drivers.filter(d => d.id !== id);
        saveState();
        closeModal();
        notify('Driver removed.', 'error');
    }
};

window.logout = () => {
    sessionStorage.removeItem('nl_admin');
    state.isAdmin = false;
    window.location.hash = 'home';
};

// --- RENDER ENGINE ---
const render = () => {
    const nav = document.getElementById('nav-container');
    const main = document.getElementById('main-content');

    // Handle Admin Background
    if (state.currentView.startsWith('admin') && state.isAdmin) {
        nav.innerHTML = '';
        document.body.style.background = '#F1F5F9';
    } else {
        nav.innerHTML = Navbar();
        document.body.style.background = 'var(--bg)';
    }

    // Route Logic
    const view = state.currentView;
    if (view === 'home') {
        main.innerHTML = HomeView();
    } else if (view === 'fleet') {
        main.innerHTML = FleetView();
    } else if (view.startsWith('admin')) {
        main.innerHTML = AdminView();
        
        // Handle login event
        if (!state.isAdmin) {
            const form = document.getElementById('admin-login-form');
            if (form) {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    sessionStorage.setItem('nl_admin', 'true');
                    state.isAdmin = true;
                    window.location.hash = 'admin';
                    render();
                });
            }
        }
    } else {
        main.innerHTML = HomeView();
    }

    lucide.createIcons();

    // Initialize Chart if on admin dashboard
    if ((state.currentView === 'admin' || state.currentView === 'admin-dashboard') && state.isAdmin) {
        initDashboardChart();
    }
};

const initDashboardChart = () => {
    const ctx = document.getElementById('revenueChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Revenue ($)',
                data: [12000, 19000, 15000, 25000, 22000, 30000],
                borderColor: '#2563EB',
                backgroundColor: 'rgba(37, 99, 235, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 4,
                pointBackgroundColor: '#2563EB'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: 'rgba(0,0,0,0.05)' }
                },
                x: {
                    grid: { display: false }
                }
            }
        }
    });
};

// Initialize
render();
