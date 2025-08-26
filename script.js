const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const spinBtn = document.getElementById('spinBtn');
const addBtn = document.getElementById('addBtn');
const optionInput = document.getElementById('optionInput');
const optionsList = document.getElementById('optionsList');
const resultText = document.getElementById('result-text');

let options = ['커피 사기', '노래 부르기', '박수 받기', '다음 기회에'];
const colors = ['#ff4757', '#ffa502', '#ff6b81', '#feca57', '#48dbfb', '#1dd1a1', '#5f27cd', '#341f97'];

let currentAngle = 0;
let spinAngleStart = 0;
let spinTime = 0;
let spinTimeTotal = 0;
let isSpinning = false;

function drawRouletteWheel() {
    if (!canvas.getContext) return;
    const arcSize = 2 * Math.PI / options.length;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.font = 'bold 16px Segoe UI';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let i = 0; i < options.length; i++) {
        const angle = currentAngle + i * arcSize;
        ctx.fillStyle = colors[i % colors.length];

        ctx.beginPath();
        ctx.arc(250, 250, 240, angle, angle + arcSize, false);
        ctx.arc(250, 250, 0, angle + arcSize, angle, true);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.save();
        ctx.fillStyle = 'white';
        ctx.translate(
            250 + 160 * Math.cos(angle + arcSize / 2),
            250 + 160 * Math.sin(angle + arcSize / 2)
        );
        ctx.rotate(angle + arcSize / 2 + Math.PI / 2);
        ctx.fillText(options[i], 0, 0);
        ctx.restore();
    }
}

function updateOptionsList() {
    optionsList.innerHTML = '';
    options.forEach((option, index) => {
        const li = document.createElement('li');
        li.textContent = option;
        const removeBtn = document.createElement('button');
        removeBtn.textContent = '삭제';
        removeBtn.onclick = () => removeOption(index);
        li.appendChild(removeBtn);
        optionsList.appendChild(li);
    });
}

function addOption() {
    const newOption = optionInput.value.trim();
    if (newOption && !isSpinning) {
        options.push(newOption);
        optionInput.value = '';
        updateOptionsList();
        drawRouletteWheel();
    }
}

function removeOption(index) {
    if (isSpinning || options.length <= 1) {
        alert('룰렛이 비어있거나 스핀 중에는 삭제할 수 없습니다.');
        return;
    }
    options.splice(index, 1);
    updateOptionsList();
    drawRouletteWheel();
}

function spin() {
    if (isSpinning || options.length === 0) return;
    isSpinning = true;
    resultText.textContent = '';
    spinAngleStart = Math.random() * 10 + 10;
    spinTime = 0;
    spinTimeTotal = Math.random() * 4000 + 5000;
    rotateWheel();
}

function rotateWheel() {
    spinTime += 30;
    if (spinTime >= spinTimeTotal) {
        stopRotateWheel();
        return;
    }
    const spinAngle = spinAngleStart - easeOut(spinTime, 0, spinAngleStart, spinTimeTotal);
    currentAngle += (spinAngle * Math.PI / 180);
    drawRouletteWheel();
    requestAnimationFrame(rotateWheel);
}

function stopRotateWheel() {
    isSpinning = false;
    const arcSizeDegrees = 360 / options.length;
    const finalAngle = currentAngle * 180 / Math.PI;
    const relativeAngle = (360 - finalAngle % 360 + 270) % 360;
    const index = Math.floor(relativeAngle / arcSizeDegrees);
    const winningOption = options[index];

    resultText.textContent = winningOption;
}

function easeOut(t, b, c, d) {
    const ts = (t /= d) * t;
    const tc = ts * t;
    return b + c * (tc + -3 * ts + 3 * t);
}

// Event Listeners
addBtn.addEventListener('click', addOption);
optionInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addOption();
    }
});
spinBtn.addEventListener('click', spin);

// Initialize
updateOptionsList();
drawRouletteWheel();