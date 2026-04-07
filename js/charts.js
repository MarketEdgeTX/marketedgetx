document.addEventListener('DOMContentLoaded', () => {

    const ctx = document.getElementById('marketChart');
    if (!ctx) return;

    let myChart = null;

    // Standard styling variables
    const colors = {
        emerald: '#10b981',
        amber: '#f59e0b',
        darkGrid: 'rgba(255,255,255,0.05)',
        lightGrid: 'rgba(0,0,0,0.05)',
        darkText: '#f8fafc',
        lightText: '#1e293b'
    };

    function renderChart(theme) {
        const isDark = theme === 'dark';
        const gridColor = isDark ? colors.darkGrid : colors.lightGrid;
        const textColor = isDark ? colors.darkText : colors.lightText;

        if (myChart) {
            myChart.destroy();
        }

        // Demo data representing 12 months of housing trends
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const values = [400000, 405000, 408000, 412000, 420000, 425000, 430000, 432000, 438000, 442000, 448000, 450000];

        myChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: months,
                datasets: [{
                    label: 'Median Home Value (ZHVI)',
                    data: values,
                    borderColor: colors.emerald,
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    borderWidth: 3,
                    pointBackgroundColor: colors.amber,
                    pointBorderColor: '#fff',
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    fill: true,
                    tension: 0.4 // curve
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: textColor,
                            font: { family: "'Outfit', sans-serif", size: 14 }
                        }
                    },
                    tooltip: {
                        backgroundColor: isDark ? '#1a1d2e' : '#fff',
                        titleColor: isDark ? '#fff' : '#000',
                        bodyColor: isDark ? '#94a3b8' : '#475569',
                        borderColor: colors.emerald,
                        borderWidth: 1,
                        padding: 12,
                        callbacks: {
                            label: function(context) {
                                let label = context.dataset.label || '';
                                if (label) label += ': ';
                                if (context.parsed.y !== null) {
                                    label += new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumSignificantDigits: 3 }).format(context.parsed.y);
                                }
                                return label;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        grid: { color: gridColor },
                        ticks: {
                            color: textColor,
                            callback: function(value, index, values) {
                                return '$' + value / 1000 + 'k';
                            }
                        }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: textColor }
                    }
                }
            }
        });
    }

    // Initialize
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    renderChart(currentTheme);

    // Listen for theme changes from app.js to redraw chart
    window.addEventListener('themeChanged', () => {
        const newTheme = document.documentElement.getAttribute('data-theme') || 'dark';
        renderChart(newTheme);
    });

});
