// ============ COUNTER ANIMATION ============
function animateCounters() {
    document.querySelectorAll('.stat-num').forEach(el => {
        const target = parseInt(el.dataset.target);
        const duration = 2000;
        const start = performance.now();
        function update(now) {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = Math.floor(target * eased).toLocaleString();
            if (progress < 1) requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    });
}
setTimeout(animateCounters, 800);

// ============ SCROLL ANIMATIONS ============
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
    });
}, { threshold: 0.1 });
document.querySelectorAll('.section').forEach(el => { el.classList.add('fade-in'); observer.observe(el); });

// ============ CATEGORIES CHART ============
const catCtx = document.getElementById('categoriesChart').getContext('2d');
new Chart(catCtx, {
    type: 'bar',
    data: {
        labels: ['Risk', 'Account', 'Responsible Gaming', 'Casino Promos', 'GWG Request', 'Sports', 'Withdrawal', 'Deposit', 'RG UK', 'Casino Ops', 'KYC', 'Sports Promos'],
        datasets: [{
            label: 'Tickets',
            data: [11823, 9858, 9659, 8274, 4992, 4850, 4622, 4148, 4066, 2987, 2895, 2804],
            backgroundColor: ['#E00000','#ff3333','#cc0000','#B00000','#990000','#ff4d4d','#ff6666','#e63939','#cc3333','#b33333','#993333','#804040'],
            borderRadius: 6,
            borderSkipped: false
        }]
    },
    options: {
        responsive: true,
        indexAxis: 'y',
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8892b0' } },
            y: { grid: { display: false }, ticks: { color: '#e0e0e0', font: { size: 11 } } }
        }
    }
});


// ============ CHANNEL CHART ============
const chCtx = document.getElementById('channelChart').getContext('2d');
new Chart(chCtx, {
    type: 'doughnut',
    data: {
        labels: ['Chat (52%)', 'Email (19%)', 'Outbound Email (15%)', 'Phone (8%)', 'Social (2%)', 'Other (4%)'],
        datasets: [{
            data: [42806, 15878, 12221, 6255, 2002, 3646],
            backgroundColor: ['#E00000','#ff3333','#cc0000','#990000','#660000','#444'],
            borderWidth: 0
        }]
    },
    options: {
        responsive: true,
        plugins: { legend: { position: 'bottom', labels: { color: '#8892b0', padding: 15 } } }
    }
});

// ============ TREND CHART ============
const trCtx = document.getElementById('trendChart').getContext('2d');
new Chart(trCtx, {
    type: 'line',
    data: {
        labels: ['Jan 1','Jan 2','Jan 3','Jan 4','Jan 5','Jan 6','Jan 7','Jan 8','Jan 9','Jan 10','Jan 11','Jan 12','Jan 13','Jan 14','Jan 15'],
        datasets: [{
            label: 'Daily Tickets',
            data: [5235,5948,6403,5614,5466,5033,5818,5496,5670,5637,5179,4949,4901,5367,6092],
            borderColor: '#E00000',
            backgroundColor: 'rgba(224,0,0,0.1)',
            fill: true,
            tension: 0.4,
            pointBackgroundColor: '#E00000',
            pointRadius: 5
        }]
    },
    options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8892b0' } },
            y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#8892b0' }, min: 4000 }
        }
    }
});

// ============ RESOLUTION CHART ============
const resCtx = document.getElementById('resolutionChart').getContext('2d');
new Chart(resCtx, {
    type: 'doughnut',
    data: {
        labels: ['Resolved (32%)','Resolution Provided (26%)','Customer Abandoned (18%)','Duplicate (1.4%)','Other (22.6%)'],
        datasets: [{
            data: [26508, 21531, 15206, 1170, 18393],
            backgroundColor: ['#2ecc71','#3498db','#E00000','#444','#990000'],
            borderWidth: 0
        }]
    },
    options: {
        responsive: true,
        plugins: { legend: { position: 'bottom', labels: { color: '#8892b0', padding: 15 } } }
    }
});


// ============ INTENT BARS ============
const intents = [
    { label: "Didn't receive free spins", value: 3467 },
    { label: "Unblock account", value: 2810 },
    { label: "Request offer", value: 2570 },
    { label: "Account verification status", value: 2432 },
    { label: "Didn't receive free bet", value: 2301 },
    { label: "Close / delete account", value: 2285 },
    { label: "Unable to login", value: 2263 },
    { label: "Recover account", value: 1844 },
    { label: "Unable to top up card", value: 1758 },
    { label: "Unable to withdraw funds", value: 1545 },
    { label: "Missing winnings / payout", value: 1493 },
    { label: "Verify offer eligibility", value: 1437 },
    { label: "Unable to claim offer", value: 1325 },
    { label: "Sending proof of ID", value: 1264 },
    { label: "Incorrect bet outcome", value: 1104 }
];
const maxIntent = intents[0].value;
const intentContainer = document.getElementById('intent-bars');
intents.forEach((item, i) => {
    const bar = document.createElement('div');
    bar.className = 'intent-bar';
    bar.innerHTML = `
        <div class="intent-label">${item.label}</div>
        <div class="intent-bar-fill" style="width: 0%; max-width: ${(item.value / maxIntent * 100)}%"><span>${item.value.toLocaleString()}</span></div>
    `;
    intentContainer.appendChild(bar);
    setTimeout(() => {
        bar.querySelector('.intent-bar-fill').style.width = `${(item.value / maxIntent * 100)}%`;
    }, 300 + i * 100);
});

// ============ TAB CONTENT ============
const tabData = {
    risk: `<h4>Account Restricted (8,543 tickets)</h4>
<ul>
<li>Reason not listed — 3,288 (customers don't know WHY they're blocked)</li>
<li>Under investigation — 1,712 (no timeline given)</li>
<li>Misuse of personal details / Denial of charges — 1,270</li>
<li>Unauthorized access (hacked account) — 825</li>
<li>Linked Account — 744</li>
</ul>
<h4>Additional Verification Checks (3,280 tickets)</h4>
<ul>
<li>Documents rejected/missing — need to resubmit — 2,174</li>
<li>How to / Requested by Risk — 388</li>
<li>Documents being reviewed (24-36hr wait) — 343</li>
<li>Document required for withdrawal — 168</li>
</ul>
<h4>💡 Key Insight</h4>
<ul><li>Customers are stuck in verification loops: submit → reject → resubmit → wait 36hrs → repeat. The #1 frustration is not knowing why documents fail.</li></ul>`,

    account: `<h4>Account Details (3,971 tickets)</h4>
<ul>
<li>Account history / logs — 1,901</li>
<li>Update account details — 1,704</li>
<li>Account settings — 260</li>
</ul>
<h4>Login Issues (2,261 tickets)</h4>
<ul>
<li>Password reset/forgotten — 1,240</li>
<li>Email issues — 628</li>
<li>2FA problems — 202</li>
<li>Username forgotten — 163</li>
</ul>
<h4>Re-open Request (1,601 tickets)</h4>
<ul><li>Re-opening Account — 1,431</li></ul>
<h4>Close Request (1,248 tickets)</h4>
<ul><li>Closure Account Request — 1,196</li></ul>
<h4>💡 Key Insight</h4>
<ul><li>Password resets and account history requests could be self-service. 3,144 tickets (32%) are solvable without an agent.</li></ul>`,

    rg: `<h4>RG Proactive Intervention (5,937 tickets)</h4>
<ul>
<li>Interim customer contact — 4,981 (outbound safety checks)</li>
<li>SG Interaction Completed — 939</li>
</ul>
<h4>Account Reopening (RG) (2,179 tickets)</h4>
<ul>
<li>Reopening after Self-exclusion — 1,724</li>
<li>Reopening denied — 169</li>
<li>Reopening after Cool-off — 96</li>
</ul>
<h4>Other RG Categories</h4>
<ul>
<li>Affordability checks — 209</li>
<li>Company-enforced closures — 185</li>
<li>RG Tools (Deposit limits, Play breaks) — 160</li>
<li>Self-exclusion / Cool-off requests — 105</li>
<li>Source of funds — 90</li>
<li>RG refund denied — 65</li>
</ul>
<h4>💡 Key Insight</h4>
<ul><li>84% of RG tickets are proactive (outbound by us) or reopening requests. The self-exclusion reopening flow (1,724 tickets) is a high-emotion, high-compliance process that needs careful UX.</li></ul>`,

    promo: `<h4>Main Headline Offers (4,317 tickets)</h4>
<ul>
<li>Instant Rewards — 1,991</li>
<li>LadBucks — 1,273</li>
<li>Other Promos — 899</li>
</ul>
<h4>New Customer Offers (2,765 tickets)</h4>
<ul>
<li>Casino/Slots NCO — 1,475</li>
<li>Sports NCO — related</li>
</ul>
<h4>CRM Offers (1,139 tickets)</h4>
<ul><li>Email/SMS promotional offers not working or not received</li></ul>
<h4>💡 Key Insight</h4>
<ul><li>"Where are my free spins?" is the single most common customer contact reason across all categories. Instant Rewards and LadBucks mechanics are generating massive support volume. This directly relates to CMS content accuracy and promo page clarity.</li></ul>`,

    sports: `<h4>Bet Settlement (2,442 tickets)</h4>
<ul>
<li>Settled correctly but customer disagrees — 804</li>
<li>Missing winnings — 823</li>
<li>Settlement delay — related</li>
</ul>
<h4>Bet Placement (1,034 tickets)</h4>
<ul>
<li>Risk block / rule preventing bet — 1,577</li>
<li>Technical issues placing bets</li>
</ul>
<h4>💡 Key Insight</h4>
<ul><li>Bet settlement disputes are subjective — customers believe they should have won. Better T&C presentation on bet slips and promo pages could reduce disputes.</li></ul>`,

    withdrawal: `<h4>Not Processed (1,329 tickets)</h4>
<ul><li>Withdrawals stuck in processing, no timeline given</li></ul>
<h4>Unable to Withdraw (1,245 tickets)</h4>
<ul><li>System errors, verification blocks, or bonus wagering requirements not met</li></ul>
<h4>Failed Withdrawal (745 tickets)</h4>
<ul><li>Withdrawal attempted but failed — funds returned to account</li></ul>
<h4>💡 Key Insight</h4>
<ul><li>Money-out issues are the highest-emotion complaints. Customers with trapped funds are the most likely to churn and leave negative reviews.</li></ul>`,

    deposit: `<h4>Unable to Deposit (2,289 tickets)</h4>
<ul>
<li>Card declined — 4,510 (across all brands, top LEVEL3)</li>
<li>Payment method not accepted</li>
<li>Amount limits hit</li>
</ul>
<h4>Missing Deposit (1,167 tickets)</h4>
<ul><li>Money left bank but not credited to account</li></ul>
<h4>💡 Key Insight</h4>
<ul><li>Customers WANT to give us money but can't. Every failed deposit is immediate lost revenue. Declined transactions need better error messaging and alternative payment suggestions.</li></ul>`
};

// Tab switching
document.querySelectorAll('.tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById('tab-content').innerHTML = tabData[tab.dataset.tab];
    });
});
// Load default tab
document.getElementById('tab-content').innerHTML = tabData.risk;


// ============ BLOCKED REVENUE COUNTERS ============
const blockedObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            document.querySelectorAll('.blocked-num[data-target]').forEach(el => {
                const target = parseInt(el.dataset.target);
                const duration = 2000;
                const start = performance.now();
                function update(now) {
                    const progress = Math.min((now - start) / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    el.textContent = Math.floor(target * eased).toLocaleString();
                    if (progress < 1) requestAnimationFrame(update);
                }
                requestAnimationFrame(update);
            });
            blockedObserver.disconnect();
        }
    });
}, { threshold: 0.3 });
const blockedSection = document.getElementById('blocked-revenue');
if (blockedSection) blockedObserver.observe(blockedSection);