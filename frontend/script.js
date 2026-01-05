// 実際のGASデプロイURLに置き換えてください
const API_URL = 'http://localhost:3000/api/scores';

document.addEventListener('DOMContentLoaded', () => {
    fetchScores();
});

async function fetchScores() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        const data = await response.json();
        renderRanking(data);
        renderChart(data);
    } catch (error) {
        console.error('Error fetching scores:', error);
        document.getElementById('ranking-container').innerHTML =
            '<p style="color:red">データの読み込みに失敗しました。</p>';
    }
}

function renderRanking(data) {
    const container = document.getElementById('ranking-container');
    container.innerHTML = ''; // Loading削除

    data.forEach((item, index) => {
        const rank = index + 1;
        const card = document.createElement('div');
        card.className = `rank-card top-${rank}`;

        card.innerHTML = `
            <div class="rank-badge">${rank}</div>
            <div class="uni-info">
                <div class="uni-name">${item.university}</div>
                <div class="uni-participants">参加者: ${item.participantCount}名</div>
            </div>
            <div class="score-rate">${item.rate}%</div>
        `;

        container.appendChild(card);
    });
}

function renderChart(data) {
    const ctx = document.getElementById('scoreChart').getContext('2d');

    // データ抽出
    const labels = data.map(item => item.university);
    const rates = data.map(item => item.rate);

    // パステルカラーのパレット
    const colors = [
        'rgba(255, 154, 158, 0.7)',
        'rgba(250, 208, 196, 0.7)',
        'rgba(255, 236, 210, 0.7)',
        'rgba(202, 235, 242, 0.7)',
        'rgba(168, 230, 207, 0.7)',
        'rgba(220, 220, 255, 0.7)'
    ];

    const borderColors = [
        'rgba(255, 154, 158, 1)',
        'rgba(250, 208, 196, 1)',
        'rgba(255, 236, 210, 1)',
        'rgba(202, 235, 242, 1)',
        'rgba(168, 230, 207, 1)',
        'rgba(220, 220, 255, 1)'
    ];

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: '得点率 (%)',
                data: rates,
                backgroundColor: colors.slice(0, data.length),
                borderColor: borderColors.slice(0, data.length),
                borderWidth: 2,
                borderRadius: 10,
                barPercentage: 0.6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.05)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}
