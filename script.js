// Sample data
const salesData = [
    { month: 'Jan', sales: 12000, users: 1500 },
    { month: 'Feb', sales: 15000, users: 1800 },
    { month: 'Mar', sales: 10000, users: 1200 },
    { month: 'Apr', sales: 18000, users: 2200 },
    { month: 'May', sales: 14000, users: 1700 },
    { month: 'Jun', sales: 20000, users: 2500 },
];

// Calculate metrics
const totalSales = salesData.reduce((sum, item) => sum + item.sales, 0);
const totalUsers = salesData.reduce((sum, item) => sum + item.users, 0);
const averageUsers = Math.round(totalUsers / salesData.length);
const growthRate = salesData.length > 1 ? 
    Math.round(((salesData[salesData.length - 1].sales - salesData[0].sales) / salesData[0].sales) * 100) : 0;

// Update metrics
document.getElementById('total-sales').textContent = '$' + totalSales.toLocaleString();
document.getElementById('active-users').textContent = averageUsers.toLocaleString();
document.getElementById('growth-rate').textContent = growthRate + '%';

// Populate table
const tbody = document.querySelector('#data-table tbody');
salesData.forEach(item => {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td>${item.month}</td>
        <td>$${item.sales.toLocaleString()}</td>
        <td>${item.users.toLocaleString()}</td>
    `;
    tbody.appendChild(row);
});

// Draw chart
function drawChart() {
    const canvas = document.getElementById('sales-chart');
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const padding = 40;
    const chartWidth = width - 2 * padding;
    const chartHeight = height - 2 * padding;

    const maxSales = Math.max(...salesData.map(d => d.sales));
    const minSales = Math.min(...salesData.map(d => d.sales));

    // Clear canvas
    ctx.clearRect(0, 0, width, height);

    // Draw axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();

    // Draw grid lines
    ctx.strokeStyle = '#e0e0e0';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
        
        const value = maxSales - (maxSales - minSales) * (i / 5);
        ctx.fillStyle = '#666';
        ctx.font = '12px Arial';
        ctx.fillText('$' + Math.round(value / 1000) + 'k', 5, y + 4);
    }

    // Draw line
    ctx.strokeStyle = '#667eea';
    ctx.lineWidth = 3;
    ctx.beginPath();
    salesData.forEach((item, index) => {
        const x = padding + (index / (salesData.length - 1)) * chartWidth;
        const y = padding + ((maxSales - item.sales) / (maxSales - minSales)) * chartHeight;
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    ctx.stroke();

    // Draw points
    ctx.fillStyle = '#667eea';
    salesData.forEach((item, index) => {
        const x = padding + (index / (salesData.length - 1)) * chartWidth;
        const y = padding + ((maxSales - item.sales) / (maxSales - minSales)) * chartHeight;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, 2 * Math.PI);
        ctx.fill();
    });

    // Add labels
    ctx.fillStyle = '#333';
    ctx.font = '14px Arial';
    salesData.forEach((item, index) => {
        const x = padding + (index / (salesData.length - 1)) * chartWidth;
        ctx.fillText(item.month, x - 10, height - 10);
    });
}

// Draw the chart on load
drawChart();

// Add some interactivity - update data on click (for demo)
document.getElementById('sales-chart').addEventListener('click', () => {
    // Simulate data update
    salesData.forEach(item => {
        item.sales += Math.floor(Math.random() * 2000) - 1000;
    });
    drawChart();
    // Update metrics
    const newTotal = salesData.reduce((sum, item) => sum + item.sales, 0);
    document.getElementById('total-sales').textContent = '$' + newTotal.toLocaleString();
});