document.addEventListener('DOMContentLoaded', () => {

    // --- THEME TOGGLE ---
    const themeToggleBtn = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    const sunIcon = document.querySelector('.sun-icon');
    const moonIcon = document.querySelector('.moon-icon');

    // Check local storage for theme preference
    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);
    updateToggleIcons(savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateToggleIcons(newTheme);

        // Dispatch event for Chart.js to listen to
        window.dispatchEvent(new Event('themeChanged'));
    });

    function updateToggleIcons(theme) {
        if (theme === 'light') {
            sunIcon.style.display = 'none';
            moonIcon.style.display = 'block';
        } else {
            sunIcon.style.display = 'block';
            moonIcon.style.display = 'none';
        }
    }

    // --- LIVE DATA FETCHING ---
    // In production this fetches from /reports/generated/market_report_latest.json
    // For demo purposes on the site, we load a sample payload if the fetch fails
    async function loadLatestReport() {
        try {
            // Attempt to fetch from the local python output
            const response = await fetch('../reports/generated/market_report_latest.json');
            if (response.ok) {
                const data = await response.json();
                updateUIWithData(data);
                return;
            }
        } catch (e) {
            console.log("No live local report found. Using fallback demo stats.");
        }

        // Fallback Demo Data for GH Pages before a cron run
        const demoData = {
            zip_code: "75201",
            market_heat_score: 80,
            market_summary: "Hot Market — Move Fast. High appreciation and strong demographics.",
            current_zhvi: { value: 450000 },
            zillow_insight: { one_year_appreciation_pct: 6.5 }
        };
        updateUIWithData(demoData);
    }

    function updateUIWithData(data) {
        // Ticker
        document.getElementById('ticker-zip').textContent = `Tracking ZIP: ${data.zip_code}`;
        document.getElementById('ticker-score').textContent = `Heat Score: ${data.market_heat_score}/100`;
        
        if (data.current_zhvi && data.current_zhvi.value) {
            document.getElementById('ticker-zhvi').textContent = `Median Value: $${data.current_zhvi.value.toLocaleString()}`;
        }
        if (data.zillow_insight && data.zillow_insight.one_year_appreciation_pct) {
            let change = data.zillow_insight.one_year_appreciation_pct;
            let arrow = change >= 0 ? "↑" : "↓";
            document.getElementById('ticker-appr').textContent = `1-Yr Trend: ${arrow}${Math.abs(change)}%`;
        }

        // Hero Card
        const heatEl = document.querySelector('.id-heat-score');
        if (heatEl) heatEl.innerHTML = `${data.market_heat_score}<span class="small">/100</span>`;
        
        const summaryEl = document.querySelector('.id-market-summary');
        if (summaryEl) summaryEl.textContent = data.market_summary;
    }

    loadLatestReport();
});
