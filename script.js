// ตัวแปรควบคุมระบบหน้าหลัก
function switchView(viewId) {
    const sections = document.querySelectorAll('.view-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    const targetSection = document.getElementById(viewId);
    if (targetSection) {
        targetSection.classList.add('active');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-theme');
}

function triggerAlert(actionType) {
    if(actionType === 'credits') {
        alert('ผู้พัฒนาโครงการ: Anonymous Consulting Space Team\nขอบคุณที่แวะเข้ามาใช้งานพื้นที่ปลอดภัยของเราครับ');
    }
}

// ================= คลังข้อมูลเวกเตอร์ SVG น้องก้อนเมฆปรับปรุงใหม่ เห็นชัดในโหมดสว่าง =================

const cloudSVG = {
    // จังหวะหายใจเข้า: ตาโต ปากกลมสูดลม (ปรับสีพื้นให้ชัดขึ้น + ใส่ Drop Shadow ด้านหลัง)
    inhale: `<svg viewBox="0 0 100 100" width="100%" height="100%">
        <path d="M25,65 C12,65 8,52 18,42 C12,25 30,12 48,22 C58,8 82,14 85,32 C96,36 98,52 86,65 Z" fill="#e0f2fe" filter="drop-shadow(0 4px 6px rgba(186, 230, 253, 0.5))" stroke="#bae6fd" stroke-width="1.5"/>
        <circle cx="38" cy="46" r="4" fill="#2d3748"/>
        <circle cx="62" cy="46" r="4" fill="#2d3748"/>
        <circle cx="32" cy="52" r="5" fill="#fca5a5" opacity="0.7"/>
        <circle cx="68" cy="52" r="5" fill="#fca5a5" opacity="0.7"/>
        <circle cx="50" cy="52" r="4" fill="#2d3748"/>
    </svg>`,
    // จังหวะหายใจออก: ตาสระอิหลับพริ้ม ปากอมยิ้มผ่อนคลาย (ปรับสีพื้นให้ชัดขึ้น + ใส่ Drop Shadow ด้านหลัง)
    exhale: `<svg viewBox="0 0 100 100" width="100%" height="100%">
        <path d="M25,65 C12,65 8,52 18,42 C12,25 30,12 48,22 C58,8 82,14 85,32 C96,36 98,52 86,65 Z" fill="#e0f2fe" filter="drop-shadow(0 4px 6px rgba(186, 230, 253, 0.5))" stroke="#bae6fd" stroke-width="1.5"/>
        <path d="M34,46 Q38,42 42,46" stroke="#2d3748" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M58,46 Q62,42 66,46" stroke="#2d3748" stroke-width="3" fill="none" stroke-linecap="round"/>
        <circle cx="32" cy="52" r="5" fill="#fca5a5" opacity="0.7"/>
        <circle cx="68" cy="52" r="5" fill="#fca5a5" opacity="0.7"/>
        <path d="M44,53 Q50,59 56,53" stroke="#2d3748" stroke-width="3" fill="none" stroke-linecap="round"/>
    </svg>`
};

// ================= ระบบจัดการเวลาคิวและแอนิเมชันหายใจ =================

let queueInterval = null;
let breathingInterval = null;
let countdownSeconds = 45;

function startMatching(roleName) {
    document.getElementById('role-selection').style.display = 'none';
    document.getElementById('role-instruction').innerText = `คุณกำลังรอในฐานะ: ${roleName}`;
    document.getElementById('breathing-companion').style.display = 'flex';
    
    // โหลดร่างน้องก้อนเมฆเริ่มต้นแบบเห็นชัดเจน
    document.getElementById('cloud-mascot-container').innerHTML = cloudSVG.inhale;

    initQueueTimer();
    initBreathingGuide();
}

function cancelMatching() {
    clearInterval(queueInterval);
    clearInterval(breathingInterval);
    
    document.getElementById('cloud-mascot-container').innerHTML = "";
    document.getElementById('role-selection').style.display = 'flex';
    document.getElementById('breathing-companion').style.display = 'none';
    document.getElementById('role-instruction').innerText = 'ยินดีต้อนรับทุกท่าน เข้าสู่การปรึกษาแบบไม่เปิดเผยตัวตน คุณสามารถเลือกได้ว่าวันนี้จะทำอะไร';
    
    switchView('home-page');
}

function initQueueTimer() {
    countdownSeconds = 45;
    document.getElementById('queue-timer').innerText = `คาดว่าจะได้คุยภายใน: ${countdownSeconds} วินาที`;
    
    queueInterval = setInterval(() => {
        countdownSeconds--;
        if (countdownSeconds <= 0) {
            clearInterval(queueInterval);
            clearInterval(breathingInterval);
            document.getElementById('queue-timer').innerText = "จับคู่สำเร็จแล้ว!";
            document.getElementById('breathing-text').innerText = "กำลังเข้าสู่ห้องคุยสด...";
            setTimeout(() => {
                alert("ระบบทำการเปิดห้องสนทนาสดให้คุณเรียบร้อยแล้ว!");
                cancelMatching();
            }, 800);
        } else {
            document.getElementById('queue-timer').innerText = `คาดว่าจะได้คุยภายใน: ${countdownSeconds} วินาที`;
        }
    }, 1000);
}

function initBreathingGuide() {
    const textElement = document.getElementById('breathing-text');
    const container = document.getElementById('cloud-mascot-container');
    
    textElement.innerText = "หายใจเข้าช้าๆ... 🧘";
    container.innerHTML = cloudSVG.inhale;
    
    let isInhaling = true;
    
    breathingInterval = setInterval(() => {
        isInhaling = !isInhaling;
        if (isInhaling) {
            textElement.innerText = "หายใจเข้าช้าๆ... 🧘";
            container.innerHTML = cloudSVG.inhale;
        } else {
            textElement.innerText = "ผ่อนลมหายใจออก... 🍃";
            container.innerHTML = cloudSVG.exhale;
        }
    }, 4000); // ทำงานสลับสถานะทุกๆ 4 วินาที ให้เข้าจังหวะพอง-ยุบอย่างราบรื่น
}