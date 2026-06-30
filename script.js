// --- DATABASE KEBUDAYAAN MELAYU ---
const cultureData = [
    {
        id: 1,
        nama: "Roti Jala & Kuah Kari",
        kategori: "Makanan",
        asal: "Riau & Kepri",
        gambar: "images/roti_jala.png",
        deskripsi: "Roti tipis berbentuk jaring khas Melayu yang gurih, disajikan dengan kuah kari kental berempah.",
        detail: "Roti Jala merupakan kudapan tradisional khas masyarakat Melayu. Adonan tepung terigu, telur, dan santan dicetak menggunakan acuan khusus bermata banyak di atas wajan datar sehingga membentuk jaring ikan yang tipis. Roti jala biasanya dilipat atau digulung dan dinikmati hangat-hangat sebagai menu sarapan atau hidangan saat perayaan adat seperti hari raya atau pesta pernikahan. Pendamping utamanya adalah kari kambing atau ayam kental yang kaya rempah."
    },
    {
        id: 2,
        nama: "Bolu Kemojo",
        kategori: "Makanan",
        asal: "Pekanbaru, Riau",
        gambar: "images/bolu_kemojo.png",
        deskripsi: "Kue panggang tradisional khas Riau berbentuk bunga kamboja dengan aroma wangi pandan kelapa yang harum dan legit.",
        detail: "Bolu Kemojo adalah kue tradisional khas Riau. Nama 'Kemojo' diambil dari bentuk cetakannya yang menyerupai bunga kamboja (kemboja). Kue ini terbuat dari campuran tepung terigu, telur ayam, gula pasir, santan kelapa kental, dan perasan sari daun pandan suji asli yang memberikan warna hijau alami serta aroma harum yang khas. Teksturnya padat, legit, dan manis gurih. Dahulu bolu ini dibuat secara bergotong royong untuk disajikan pada hajatan adat, namun kini telah diproduksi massal sebagai oleh-oleh khas."
    },
    {
        id: 3,
        nama: "Asam Pedas Patin",
        kategori: "Makanan",
        asal: "Riau",
        gambar: "images/asam_pedas_patin.png",
        deskripsi: "Masakan khas Melayu berupa gulai ikan patin berkuah asam pedas merah menyala yang segar dan berempah kuat.",
        detail: "Asam Pedas Patin merupakan kuliner ikonik khas tanah Melayu Riau. Ikan patin yang bertekstur lembut, kenyal, dan kaya lemak dimasak dalam kuah bumbu merah cabai giling, kunyit, jahe, lengkuas, serai, daun jeruk, serta asam kandis yang memberikan rasa asam segar berpadu dengan sensasi pedas menyengat. Hidangan ini melambangkan kesuburan sungai-sungai besar di Riau yang kaya akan ikan air tawar."
    },
    {
        id: 4,
        nama: "Baju Kurung Melayu",
        kategori: "Pakaian",
        asal: "Riau & Kepri",
        gambar: "images/baju_kurung.png",
        deskripsi: "Pakaian adat tradisional wanita Melayu yang longgar dan sopan, dipadukan dengan kain sarung songket indah.",
        detail: "Baju Kurung adalah jenis pakaian adat tertua di Nusantara yang mencerminkan kesopanan Melayu yang kental dengan nuansa Islami. Baju ini bermodel blus panjang longgar hingga lutut dengan lengan panjang, lalu dipadukan dengan kain samping songket bermotif khas (seperti pucuk rebung) di pinggul yang melambangkan status perkawinan atau status sosial. Baju kurung digunakan dalam upacara adat, kenduri perkawinan, dan ibadah keagamaan."
    },
    {
        id: 5,
        nama: "Baju Melayu Cekak Musang",
        kategori: "Pakaian",
        asal: "Kepulauan Riau",
        gambar: "images/cekak_musang.png",
        deskripsi: "Setelan pakaian formal pria Melayu berupa kemeja berkerah tegak, celana panjang, kain samping songket, dan songkok.",
        detail: "Baju Melayu Cekak Musang memiliki kerah tegak melingkar dengan belahan di depan yang dilengkapi lima kancing, melambangkan lima rukun Islam. Setelan baju dan celana panjang berwarna senada ini dipadukan dengan kain samping songket pendek yang dililitkan di pinggang hingga atas lutut. Pria Melayu juga mengenakan tanjak (ikat kepala tradisional) atau songkok hitam sebagai pelengkap kewibawaan."
    },
    {
        id: 6,
        nama: "Tanjak Melayu (Destar)",
        kategori: "Pakaian",
        asal: "Riau",
        gambar: "images/tanjak.png",
        deskripsi: "Ikat kepala atau penutup kepala tradisional pria Melayu yang dibuat dari lipatan kain songket bermakna luhur.",
        detail: "Tanjak (juga disebut destar atau tengkolok) adalah mahkota kain penutup kepala bagi pria dalam adat Melayu. Terbuat dari lembaran kain songket persegi yang dilipat dengan seni khusus hingga membentuk struktur tegak. Setiap jenis lipatan tanjak (seperti Tebing Runtuh, Dendam Tak Sudah, Belah Mumbang) memiliki nama, fungsi sosial, dan filosofi derajat kewibawaan si pemakai dalam struktur kesultanan adat Melayu."
    },
    {
        id: 7,
        nama: "Rumah Selaso Jatuh Kembar",
        kategori: "Arsitektur",
        asal: "Riau",
        gambar: "images/selaso_jatuh_kembar.png",
        deskripsi: "Rumah adat resmi Riau berupa balai pertemuan panggung kayu megah yang dihiasi ornamen selembayung.",
        detail: "Rumah Selaso Jatuh Kembar bukan sekadar tempat tinggal, melainkan balai pertemuan atau tempat musyawarah adat masyarakat Melayu Riau. Memiliki selasar keliling yang lantainya lebih rendah (jatuh) dibanding ruang utama, serta bentuk atapnya yang simetris kembar. Konstruksi panggung kayu ini dihiasi ukiran bermotif flora khas Melayu seperti selembayung pada ujung atap, melambangkan kasih sayang dan kepatuhan hukum adat."
    },
    {
        id: 8,
        nama: "Tari Persembahan (Makan Sirih)",
        kategori: "Kesenian",
        asal: "Riau",
        gambar: "images/tari_persembahan.jpg",
        deskripsi: "Tarian penyambutan resmi khas Riau yang ditarikan sekelompok gadis dengan menyuguhkan tepak sirih kepada tamu agung.",
        detail: "Tari Persembahan (atau Tari Makan Sirih) adalah tarian selamat datang resmi di Riau. Penari wanita mengenakan pakaian adat lengkap dengan sunting hiasan kepala keemasan yang megah. Salah satu penari membawa tepak sirih berisi daun sirih, pinang, gambir, dan kapur sirih, lalu mempersembahkannya kepada tamu kehormatan sebagai simbol persaudaraan, keterbukaan hati, dan kehormatan menyambut kedatangan tamu."
    },
    {
        id: 9,
        nama: "Alat Musik Kompang",
        kategori: "Kesenian",
        asal: "Riau & Kepri",
        gambar: "images/kompang.jpg",
        deskripsi: "Alat musik perkusi tradisional sejenis rebana tipis dari kayu dan kulit kambing yang dimainkan berkelompok.",
        detail: "Kompang adalah alat musik tradisional Melayu sejenis rebana tipis yang terbuat dari kayu mangga/nangka dan kulit kambing betina. Kompang dimainkan secara ansambel (bersama-sama) dengan pukulan ritmis khas untuk mengiringi sholawat keagamaan, menyambut pengantin pria dalam pesta pernikahan, mengiringi pencak silat, atau dalam upacara adat penyambutan resmi."
    }
];

// --- DATA SOAL KUIS BUDAYA ---
const quizData = [
    {
        question: "Apa nama pakaian adat pria Melayu berupa kemeja berkerah tegak dengan lima buah kancing?",
        options: [
            "Baju Melayu Teluk Belanga",
            "Baju Melayu Cekak Musang",
            "Baju Kurung Kedah",
            "Kebaya Labuh"
        ],
        answer: 1 // Baju Melayu Cekak Musang
    },
    {
        question: "Kue tradisional khas Riau bermotif kamboja berwarna hijau beraroma pandan yang legit adalah...",
        options: [
            "Bolu Kemojo",
            "Roti Jala",
            "Lopek Bugi",
            "Kue Bangkit"
        ],
        answer: 0 // Bolu Kemojo
    },
    {
        question: "Ikan air tawar apa yang menjadi bahan utama kuliner legendaris Asam Pedas khas Riau?",
        options: [
            "Ikan Gurame",
            "Ikan Patin",
            "Ikan Mas",
            "Ikan Lele"
        ],
        answer: 1 // Ikan Patin
    },
    {
        question: "Apakah nama rumah adat resmi Provinsi Riau yang berfungsi sebagai balai pertemuan adat?",
        options: [
            "Rumah Limas",
            "Rumah Gadang",
            "Rumah Selaso Jatuh Kembar",
            "Rumah Bubungan Lima"
        ],
        answer: 2 // Rumah Selaso Jatuh Kembar
    },
    {
        question: "Kain penutup kepala/ikat kepala tradisional pria Melayu dari kain songket disebut...",
        options: [
            "Tanjak",
            "Sorban",
            "Kopiah",
            "Blangkon"
        ],
        answer: 0 // Tanjak
    }
];

// State & UI Selectors
let activeCategory = "all";
let searchQuery = "";

document.addEventListener("DOMContentLoaded", () => {
    // Initial Render
    renderCards(cultureData);
    initTheme();
    loadTodos();
    loadGuestbook();
    
    // Search Listener
    const searchInput = document.getElementById("culture-search");
    searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        filterAndSearch();
    });

    // Category Filter Listener
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            filterButtons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            activeCategory = btn.getAttribute("data-filter");
            filterAndSearch();
        });
    });

    // Theme Toggle Listener
    const themeBtn = document.getElementById("theme-toggle");
    themeBtn.addEventListener("click", toggleTheme);
});

// Render Culture Grid Cards
function renderCards(data) {
    const grid = document.getElementById("culture-grid");
    grid.innerHTML = "";
    
    if (data.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">
                <i class="fa-solid fa-folder-open" style="font-size: 3rem; margin-bottom: 12px; color: var(--primary);"></i>
                <p>Tidak ada warisan budaya yang sesuai dengan pencarian Anda.</p>
            </div>
        `;
        return;
    }

    data.forEach(item => {
        const card = document.createElement("div");
        card.className = "budaya-card";
        card.setAttribute("onclick", `openModal(${item.id})`);
        
        card.innerHTML = `
            <div class="card-image-wrapper">
                <img src="${item.gambar}" alt="${item.nama}" class="card-image" loading="lazy">
                <span class="card-category">${item.kategori}</span>
            </div>
            <div class="card-content">
                <div class="card-header-row">
                    <h4>${item.nama}</h4>
                    <span class="asal-tag"><i class="fa-solid fa-location-dot"></i> ${item.asal}</span>
                </div>
                <p>${item.deskripsi}</p>
                <div class="card-footer">
                    <span class="card-readmore">Baca Selengkapnya <i class="fa-solid fa-arrow-right"></i></span>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Combined Search & Category Filter logic
function filterAndSearch() {
    const filtered = cultureData.filter(item => {
        const matchesCategory = (activeCategory === "all" || item.kategori === activeCategory);
        const matchesSearch = item.nama.toLowerCase().includes(searchQuery) || 
                              item.deskripsi.toLowerCase().includes(searchQuery) ||
                              item.kategori.toLowerCase().includes(searchQuery) ||
                              item.asal.toLowerCase().includes(searchQuery);
        return matchesCategory && matchesSearch;
    });
    renderCards(filtered);
}

// Modal Detail Handlers
function openModal(id) {
    const item = cultureData.find(d => d.id === id);
    if (!item) return;

    document.getElementById("modal-title").innerText = item.nama;
    document.getElementById("modal-img").src = item.gambar;
    document.getElementById("modal-img").alt = item.nama;
    document.getElementById("modal-category").innerText = item.kategori;
    document.getElementById("modal-origin").innerText = item.asal;
    document.getElementById("modal-desc").innerText = item.deskripsi;
    document.getElementById("modal-detail-info").innerText = item.detail;

    document.getElementById("detail-modal").classList.add("active");
}

function closeModal() {
    document.getElementById("detail-modal").classList.remove("active");
}

// Close Modal on Esc key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeModal();
    }
});

// Close Modal on clicking outside the modal content card
document.getElementById("detail-modal").addEventListener("click", (e) => {
    if (e.target === document.getElementById("detail-modal")) {
        closeModal();
    }
});

// --- THEME / MODE LOGIC ---
function initTheme() {
    const body = document.body;
    const themeBtn = document.getElementById("theme-toggle");
    const savedTheme = localStorage.getItem("theme") || "dark";
    
    if (savedTheme === "light") {
        body.classList.add("light");
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        body.classList.remove("light");
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
}

function toggleTheme() {
    const body = document.body;
    const themeBtn = document.getElementById("theme-toggle");
    body.classList.toggle("light");
    
    const isLight = body.classList.contains("light");
    localStorage.setItem("theme", isLight ? "light" : "dark");
    themeBtn.innerHTML = isLight ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
}

// --- INTERACTIVE QUIZ GAME LOGIC ---
let currentQuestionIndex = 0;
let quizScore = 0;
let answerSelected = false;

function startQuiz() {
    currentQuestionIndex = 0;
    quizScore = 0;
    answerSelected = false;
    
    document.getElementById("quiz-start-view").style.display = "none";
    document.getElementById("quiz-result-view").style.display = "none";
    document.getElementById("quiz-play-view").style.display = "block";
    
    loadQuestion();
}

function loadQuestion() {
    answerSelected = false;
    document.getElementById("quiz-next-btn").style.display = "none";
    document.getElementById("quiz-feedback").innerText = "";
    document.getElementById("quiz-feedback").className = "quiz-feedback";
    
    const currentQ = quizData[currentQuestionIndex];
    document.getElementById("quiz-q-num").innerText = `Pertanyaan ${currentQuestionIndex + 1} dari ${quizData.length}`;
    document.getElementById("quiz-q-text").innerText = currentQ.question;
    
    const optionsContainer = document.getElementById("quiz-options-container");
    optionsContainer.innerHTML = "";
    
    currentQ.options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.className = "quiz-opt-btn";
        btn.innerHTML = `<span class="opt-letter" style="color: var(--primary); font-weight: 800; border-right: 1px solid var(--border-color); padding-right: 10px; margin-right: 5px;">${String.fromCharCode(65 + idx)}</span> ${opt}`;
        btn.onclick = () => selectOption(idx, btn);
        optionsContainer.appendChild(btn);
    });
    
    // Update progress bar
    const progressFill = document.getElementById("quiz-progress-fill");
    const progressPct = ((currentQuestionIndex) / quizData.length) * 100;
    progressFill.style.width = `${progressPct}%`;
}

function selectOption(selectedIndex, buttonEl) {
    if (answerSelected) return; // Prevent multiple selection clicks
    answerSelected = true;
    
    const currentQ = quizData[currentQuestionIndex];
    const correctIndex = currentQ.answer;
    
    const allOptionButtons = document.querySelectorAll(".quiz-opt-btn");
    
    if (selectedIndex === correctIndex) {
        // Correct answer selection
        buttonEl.classList.add("correct");
        buttonEl.querySelector("span").style.color = "var(--success)";
        quizScore += 20; // 5 questions total, max score 100
        
        const feedback = document.getElementById("quiz-feedback");
        feedback.innerText = "Luar Biasa! Jawaban Anda Benar.";
        feedback.className = "quiz-feedback correct";
    } else {
        // Incorrect answer selection
        buttonEl.classList.add("wrong");
        buttonEl.querySelector("span").style.color = "var(--danger)";
        
        // highlight correct answer in green
        allOptionButtons[correctIndex].classList.add("correct");
        allOptionButtons[correctIndex].querySelector("span").style.color = "var(--success)";
        
        const feedback = document.getElementById("quiz-feedback");
        feedback.innerText = `Jawaban Kurang Tepat. Jawaban yang benar adalah: ${currentQ.options[correctIndex]}`;
        feedback.className = "quiz-feedback wrong";
    }
    
    // Disable option buttons hover and clicks
    allOptionButtons.forEach(btn => {
        btn.style.cursor = "default";
    });
    
    document.getElementById("quiz-next-btn").style.display = "inline-flex";
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        // Finished last question
        showQuizResults();
    }
}

function showQuizResults() {
    document.getElementById("quiz-play-view").style.display = "none";
    document.getElementById("quiz-result-view").style.display = "block";
    
    const scoreDisplay = document.getElementById("quiz-score-display");
    scoreDisplay.innerText = `${quizScore} / 100`;
    
    const evalMsg = document.getElementById("quiz-evaluation-msg");
    if (quizScore === 100) {
        evalMsg.innerText = "Tahniah! Anda memahami budaya Melayu dengan sempurna!";
        evalMsg.style.color = "var(--success)";
    } else if (quizScore >= 60) {
        evalMsg.innerText = "Bagus sekali! Wawasan Anda tentang adat Melayu sudah cukup kuat.";
        evalMsg.style.color = "var(--primary)";
    } else {
        evalMsg.innerText = "Jangan berkecil hati. Mari terus belajar dan jelajahi galeri budaya di atas!";
        evalMsg.style.color = "var(--text-secondary)";
    }
}

function restartQuiz() {
    document.getElementById("quiz-result-view").style.display = "none";
    startQuiz();
}

// --- TODO LIST / STUDY CHECKLIST LOGIC (LocalStorage) ---
function loadTodos() {
    const listContainer = document.getElementById("todo-list-el");
    listContainer.innerHTML = "";
    
    const defaultTodos = [
        { id: 1, text: "Membaca sejarah Rumah Selaso Jatuh Kembar", completed: true },
        { id: 2, text: "Belajar membuat Roti Jala khas Riau", completed: false },
        { id: 3, text: "Menonton tari persembahan tradisional Makan Sirih", completed: false }
    ];
    
    let todos = JSON.parse(localStorage.getItem("studyTodos"));
    if (!todos) {
        todos = defaultTodos;
        localStorage.setItem("studyTodos", JSON.stringify(todos));
    }
    
    if (todos.length === 0) {
        listContainer.innerHTML = `
            <li style="text-align: center; color: var(--text-muted); font-size: 0.88rem; padding: 20px; list-style:none;">
                Belum ada rencana studi. Tuliskan satu tugas di atas!
            </li>
        `;
        return;
    }
    
    todos.forEach(todo => {
        const li = document.createElement("li");
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        
        li.innerHTML = `
            <div class="todo-text-wrapper" onclick="toggleTodoCompleted(${todo.id})">
                <i class="${todo.completed ? 'fa-solid fa-circle-check' : 'fa-regular fa-circle'}"></i>
                <span class="todo-text">${todo.text}</span>
            </div>
            <button class="todo-delete-btn" onclick="deleteTodoItem(${todo.id})" title="Hapus Tugas">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        `;
        listContainer.appendChild(li);
    });
}

function addTodoItem(event) {
    event.preventDefault();
    const input = document.getElementById("todo-input");
    const taskText = input.value.trim();
    if (!taskText) return;
    
    let todos = JSON.parse(localStorage.getItem("studyTodos")) || [];
    const newTodo = {
        id: Date.now(),
        text: taskText,
        completed: false
    };
    
    todos.push(newTodo);
    localStorage.setItem("studyTodos", JSON.stringify(todos));
    input.value = "";
    loadTodos();
}

function toggleTodoCompleted(id) {
    let todos = JSON.parse(localStorage.getItem("studyTodos")) || [];
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, completed: !todo.completed };
        }
        return todo;
    });
    localStorage.setItem("studyTodos", JSON.stringify(todos));
    loadTodos();
}

function deleteTodoItem(id) {
    let todos = JSON.parse(localStorage.getItem("studyTodos")) || [];
    todos = todos.filter(todo => todo.id !== id);
    localStorage.setItem("studyTodos", JSON.stringify(todos));
    loadTodos();
}

// --- GUESTBOOK / BUKU TAMU LOGIC (LocalStorage) ---
function loadGuestbook() {
    const msgContainer = document.getElementById("guestbook-messages");
    msgContainer.innerHTML = "";
    
    const defaultMsgs = [
        {
            id: 1,
            nama: "Raja Baruna",
            email: "baruna@mail.com",
            pesan: "Situs web portofolio kebudayaan Melayu yang sangat mengagumkan! Estetika royal gold dan forest green sangat terasa khidmat dan premium. Penjelasan sejarah Roti Jala dan Bolu Kemojo sangat detail.",
            time: "30 Juni 2026, 12:45"
        },
        {
            id: 2,
            nama: "Siti Fatimah",
            email: "siti.fatimah@edu.id",
            pesan: "Kuis budaya sangat menantang! Bagus sekali untuk mengenalkan pakaian adat Cekak Musang kepada anak-anak muda saat ini. Sukses terus!",
            time: "30 Juni 2026, 13:10"
        }
    ];
    
    let msgs = JSON.parse(localStorage.getItem("guestbookMsgs"));
    if (!msgs) {
        msgs = defaultMsgs;
        localStorage.setItem("guestbookMsgs", JSON.stringify(msgs));
    }
    
    if (msgs.length === 0) {
        msgContainer.innerHTML = `
            <div style="text-align: center; color: var(--text-muted); font-size: 0.88rem; padding: 20px;">
                Belum ada tanggapan masuk. Jadilah pengirim pesan pertama!
            </div>
        `;
        return;
    }
    
    msgs.forEach(msg => {
        const card = document.createElement("div");
        card.className = "msg-card";
        
        card.innerHTML = `
            <div class="msg-info">
                <h5>${msg.nama}</h5>
                <div class="msg-email">${msg.email}</div>
                <p>${msg.pesan}</p>
                <div class="msg-time"><i class="fa-solid fa-clock"></i> ${msg.time}</div>
            </div>
            <button class="msg-delete-btn" onclick="deleteGuestbookMessage(${msg.id})" title="Hapus Tanggapan">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        `;
        msgContainer.appendChild(card);
    });
}

function submitGuestbook(event) {
    event.preventDefault();
    const nameInput = document.getElementById("visitor-name");
    const emailInput = document.getElementById("visitor-email");
    const msgInput = document.getElementById("visitor-msg");
    
    const nama = nameInput.value.trim();
    const email = emailInput.value.trim();
    const pesan = msgInput.value.trim();
    
    if (!nama || !email || !pesan) return;
    
    let msgs = JSON.parse(localStorage.getItem("guestbookMsgs")) || [];
    
    // Formatting date
    const date = new Date();
    const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
    const formattedDate = `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}, ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
    
    const newMsg = {
        id: Date.now(),
        nama,
        email,
        pesan,
        time: formattedDate
    };
    
    msgs.unshift(newMsg); // Add to beginning of array
    localStorage.setItem("guestbookMsgs", JSON.stringify(msgs));
    
    nameInput.value = "";
    emailInput.value = "";
    msgInput.value = "";
    
    loadGuestbook();
}

function deleteGuestbookMessage(id) {
    if (!confirm("Apakah Anda yakin ingin menghapus pesan tanggapan ini?")) return;
    let msgs = JSON.parse(localStorage.getItem("guestbookMsgs")) || [];
    msgs = msgs.filter(msg => msg.id !== id);
    localStorage.setItem("guestbookMsgs", JSON.stringify(msgs));
    loadGuestbook();
}
