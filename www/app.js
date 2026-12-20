let goals = JSON.parse(localStorage.getItem('savingGoals')) || [];

function saveGoals() {
    localStorage.setItem('savingGoals', JSON.stringify(goals));
}

function addGoal() {
    const name = document.getElementById('goalName').value.trim();
    const target = parseFloat(document.getElementById('goalTarget').value);
    const days = parseInt(document.getElementById('goalDays').value);

    if (!name || isNaN(target) || target <= 0 || isNaN(days) || days <= 0) {
        alert('กรุณากรอกข้อมูลให้ครบและถูกต้อง');
        return;
    }

    goals.push({
        id: Date.now(),
        name: name,
        target: target,
        saved: 0,
        days: days
    });

    document.getElementById('goalName').value = '';
    document.getElementById('goalTarget').value = '';
    document.getElementById('goalDays').value = '';

    saveGoals();
    renderGoals();
}

function deposit(id) {
    const input = document.getElementById(`deposit-${id}`);
    const amount = parseFloat(input.value);
    if (isNaN(amount) || amount <= 0) return;

    const goal = goals.find(g => g.id === id);
    if (goal) {
        goal.saved += amount;
        saveGoals();
        renderGoals();
    }
}

function deleteGoal(id) {
    if (confirm('ต้องการลบเป้าหมายนี้ใช่ไหม?')) {
        goals = goals.filter(g => g.id !== id);
        saveGoals();
        renderGoals();
    }
}

function renderGoals() {
    const list = document.getElementById('goalsList');
    if (goals.length === 0) {
        list.innerHTML = '<div class="card" style="text-align:center;color:#9ca3af;">ยังไม่มีเป้าหมายการออม เริ่มเพิ่มได้เลย!</div>';
        return;
    }

    list.innerHTML = goals.map(g => {
        const percent = Math.min(100, (g.saved / g.target) * 100).toFixed(1);
        const remaining = Math.max(0, g.target - g.saved);
        const perDay = (g.target / g.days).toFixed(0);

        return `
            <div class="goal-item">
                <div class="goal-header">
                    <span class="goal-title">${g.name}</span>
                    <button class="btn-delete" onclick="deleteGoal(${g.id})">ลบ</button>
                </div>
                <div class="goal-stats">
                    ออมแล้ว: <b>${g.saved.toLocaleString()}</b> / ${g.target.toLocaleString()} บาท (${percent}%)<br>
                    คงเหลือ: ${remaining.toLocaleString()} บาท | ต้องออมวันละ: <b>~${Number(perDay).toLocaleString()}</b> บาท (${g.days} วัน)
                </div>
                <div class="progress-bg">
                    <div class="progress-fill" style="width: ${percent}%"></div>
                </div>
                <div class="add-money-row">
                    <input type="number" id="deposit-${g.id}" placeholder="จำนวนเงินที่ออมเพิ่ม">
                    <button onclick="deposit(${g.id})">+ ออม</button>
                </div>
            </div>
        `;
    }).join('');
}

renderGoals();
