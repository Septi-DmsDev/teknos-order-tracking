// --- KONFIGURASI ---
const CONFIG_FILE_PATH = 'sheets-config.json';
const STAGES = [
    { id: 'jobMasuk', title: 'Job Masuk', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24"><path fill="currentColor" d="M9 2h9c1.1 0 2 .9 2 2v16c0 1.1-.9 2-2 2H9c-1.1 0-2-.9-2-2v-2h2v2h9V4H9v2H7V4c0-1.1.9-2 2-2"/><path fill="currentColor" d="M10.09 15.59L11.5 17l5-5l-5-5l-1.41 1.41L12.67 11H3v2h9.67z"/></svg>` },
    { id: 'dataMasuk', title: 'Data Masuk', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>` },
    { id: 'accPertama', title: 'ACC Pertama', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24"><path fill="currentColor" d="M13 11a3 3 0 1 0-3-3a3 3 0 0 0 3 3m0-4a1 1 0 1 1-1 1a1 1 0 0 1 1-1m4.11 3.86a5 5 0 0 0 0-5.72A2.9 2.9 0 0 1 18 5a3 3 0 0 1 0 6a2.9 2.9 0 0 1-.89-.14M13 13c-6 0-6 4-6 4v2h12v-2s0-4-6-4m-4 4c0-.29.32-2 4-2c3.5 0 3.94 1.56 4 2m7 0v2h-3v-2a5.6 5.6 0 0 0-1.8-3.94C24 13.55 24 17 24 17M7.34 8.92l1.16 1.41l-4.75 4.75l-2.75-3l1.16-1.16l1.59 1.58z"/></svg>` },
    { id: 'desainFix', title: 'Desain Fix', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 48 48"><g fill="none"><path fill="currentColor" d="M44 22a2 2 0 1 0-4 0zM24 8a2 2 0 1 0 0-4zm15 32H9v4h30zM8 39V9H4v30zm32-17v17h4V22zM9 8h15V4H9zm0 32a1 1 0 0 1-1-1H4a5 5 0 0 0 5 5zm30 4a5 5 0 0 0 5-5h-4a1 1 0 0 1-1 1zM8 9a1 1 0 0 1 1-1V4a5 5 0 0 0-5 5z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="4" d="m6 35l10.693-9.802a2 2 0 0 1 2.653-.044L32 36m-4-5l4.773-4.773a2 2 0 0 1 2.615-.186L42 31"/><path fill="currentColor" d="M31.414 9.586a2 2 0 1 0-2.828 2.828zM34 15l-1.414 1.414a2 2 0 0 0 2.828 0zm9.414-6.586a2 2 0 1 0-2.828-2.828zm-14.828 4l4 4l2.828-2.828l-4-4zm6.828 4l8-8l-2.828-2.828l-8 8z"/></g></svg>` },
    { id: 'masukPrinting', title: 'Masuk Printing', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24"><path fill="currentColor" d="M8 21q-.825 0-1.412-.587T6 19v-2H4q-.825 0-1.412-.587T2 15v-4q0-1.275.875-2.137T5 8h14q1.275 0 2.138.863T22 11v4q0 .825-.587 1.413T20 17h-2v2q0 .825-.587 1.413T16 21zm-4-6h2q0-.825.588-1.412T8 13h8q.825 0 1.413.588T18 15h2v-4q0-.425-.288-.712T19 10H5q-.425 0-.712.288T4 11zm12-7V5H8v3H6V5q0-.825.588-1.412T8 3h8q.825 0 1.413.588T18 5v3zm2 4.5q.425 0 .713-.288T19 11.5t-.288-.712T18 10.5t-.712.288T17 11.5t.288.713t.712.287M16 19v-4H8v4zM4 10h16z"/></svg>` },
    { id: 'cuttingLaminasi', title: 'Cutting / Laminasi', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 512 512"><path fill="currentColor" fill-rule="evenodd" d="M96 42.667H68.07l7.349 26.946l27.559 101.054H42.667V384h42.666v64H128v-64h85.333v64H256v-64h42.667v-21.333H384V448h42.667v-85.333h42.666V320H298.667V170.667h-81.645l27.56-101.054l7.348-26.946zm76.797 128l23.272-85.334h-72.138l23.272 85.334zM85.333 341.333v-128H256v128zm256-149.333H320v106.667h128V192zm21.334 64v-21.333h42.666V256z" clip-rule="evenodd"/></svg>` },
    { id: 'potong', title: 'Potong', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 48 48"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M23 31.1a128 128 0 0 1-5.312-3.075a9 9 0 1 1-10.943-.332c1.187-.969 3.139-2.262 5.505-3.693c-2.366-1.431-4.318-2.724-5.506-3.693a9 9 0 1 1 10.943-.332S32.156 11 38 11c4.312 0 6.486 2.513 7.367 3.926c.305.489.036 1.084-.511 1.263C41.862 17.167 32.666 20.252 24 24a217 217 0 0 0 10.056 4.025M15 13a3 3 0 1 1-6 0a3 3 0 0 1 6 0m0 22a3 3 0 1 0-6 0a3 3 0 0 0 6 0m16-2h-2m9 0h-2m9 0h-2"/></svg>` },
    { id: 'finishing', title: 'Finishing', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M15 6.75h-4.5V3A2.25 2.25 0 0 1 15 3zM4.75 18.25v2l-2 3l-2-3V7.75a2 2 0 1 1 4 0v6m17.05 6.09l1.45 1.91"/><path d="M.75 18.25H6l9-11.5l7.22 10.5a1.89 1.89 0 0 1-3.09 2.18l-6.65-9.32M10.5 6.75l-5.75 7h-4"/></g></svg>` },
    { id: 'chekerPaket', title: 'Checker Paket', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24"><path fill="currentColor" d="M6 3q-.75 0-1.2.6L3.5 5.2c-.3.4-.5.8-.5 1.3V19c0 1.1.9 2 2 2h8.3c-.2-.6-.3-1.3-.3-2c0-3.3 2.7-6 6-6c.7 0 1.4.1 2 .3V6.5c0-.5-.2-.9-.5-1.3l-1.4-1.7c-.2-.3-.6-.5-1.1-.5zm-.1 1h12l.9 1H5.1zM6 15h6v3H6zm15.3.8l-3.6 3.6l-1.6-1.6L15 19l2.8 3l4.8-4.8z"/></svg>`},
    { id: 'packing', title: 'Packing', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24"><path fill="currentColor" d="M10 15.5H7a1.5 1.5 0 0 0 0 3h3a1.5 1.5 0 1 0 0-3M6.5 17a.5.5 0 0 1 .5-.5h3a.5.5 0 1 1 0 1H7a.5.5 0 0 1-.5-.5"/><path fill="currentColor" d="M8.512 3.25c-.5 0-.895 0-1.267.106a2.8 2.8 0 0 0-.907.453c-.309.234-.545.55-.845.95L4.005 6.744c-.204.272-.364.485-.48.726a2.8 2.8 0 0 0-.224.67c-.051.263-.051.53-.051.87v7.822c0 .534 0 .98.03 1.344c.03.38.098.736.27 1.073a2.75 2.75 0 0 0 1.202 1.202c.337.172.693.24 1.073.27c.365.03.81.03 1.345.03h9.66c.535 0 .98 0 1.345-.03c.38-.03.736-.098 1.073-.27a2.75 2.75 0 0 0 1.202-1.201c.172-.338.24-.694.27-1.074c.03-.364.03-.81.03-1.344V9.008c0-.339 0-.606-.051-.869a2.8 2.8 0 0 0-.223-.67c-.117-.24-.277-.454-.481-.726L18.507 4.76c-.3-.401-.536-.717-.845-.95a2.8 2.8 0 0 0-.907-.454c-.372-.107-.766-.106-1.267-.106zm3.826 1.5l.312 2.5h-1.3l.312-2.5zm-3.738 0h1.55l-.312 2.5H5.5l1.14-1.52c.378-.504.485-.635.604-.726a1.3 1.3 0 0 1 .413-.206c.144-.041.313-.048.943-.048m-3.849 4H9.75v3.75c0 .966.784 1.75 1.75 1.75h1a1.75 1.75 0 0 0 1.75-1.75V8.75h4.999l.001.317V16.8c0 .572 0 .957-.025 1.252c-.023.288-.065.425-.111.515a1.25 1.25 0 0 1-.547.547c-.09.046-.227.088-.514.111c-.296.024-.68.025-1.253.025H7.2c-.572 0-.957 0-1.252-.025c-.288-.023-.425-.065-.515-.111a1.25 1.25 0 0 1-.547-.547c-.046-.09-.088-.227-.111-.515c-.024-.295-.025-.68-.025-1.252V9.067zm6.499 0h1.5v3.75a.25.25 0 0 1-.25.25h-1a.25.25 0 0 1-.25-.25zm7.25-1.5h-4.338l-.312-2.5h1.55c.63 0 .799.007.943.048q.227.066.413.206c.12.091.226.222.604.726z"/></svg>` },
    { id: 'kirimAmbil', title: 'Kirim / Ambil', icon: `<svg xmlns="http://www.w3.org/2000/svg" width="38" height="38" viewBox="0 0 24 24"><g fill="none"><path fill="currentColor" d="M7.506 15.265a.75.75 0 0 0 1.446-.4zm-1.43-7.99l.724-.2zM4.705 5.92l-.2.723zM3.2 4.725a.75.75 0 1 0-.402 1.445zm16.988 11a.75.75 0 1 0-.378-1.451zm-9.991 1.834c.31 1.12-.37 2.303-1.574 2.616L9 21.626c1.977-.513 3.185-2.502 2.643-4.467zm-1.574 2.616c-1.212.315-2.428-.389-2.74-1.519l-1.446.4c.54 1.955 2.594 3.082 4.563 2.57zm-2.74-1.519c-.31-1.12.37-2.303 1.574-2.616l-.377-1.45c-1.977.513-3.186 2.502-2.643 4.467zm1.574-2.616c1.212-.315 2.428.389 2.74 1.519l1.446-.4c-.54-1.955-2.594-3.082-4.563-2.57zm1.494-1.175L6.8 7.075l-1.446.4l2.152 7.79zM4.904 5.197l-1.703-.472l-.402 1.445l1.704.473zM6.8 7.075a2.71 2.71 0 0 0-1.896-1.878l-.4 1.446c.425.118.742.44.85.831zm4.31 11.01l9.079-2.36l-.378-1.451l-9.079 2.36z"/><path stroke="currentColor" stroke-width="1.5" d="M9.565 8.73c-.485-1.755-.727-2.633-.315-3.324c.411-.692 1.316-.927 3.126-1.398l1.92-.498c1.81-.47 2.715-.706 3.428-.307c.713.4.956 1.277 1.44 3.033l.515 1.862c.485 1.755.728 2.633.316 3.325c-.412.691-1.317.927-3.127 1.397l-1.92.499c-1.81.47-2.715.705-3.428.306c-.713-.4-.955-1.277-1.44-3.032z"/></g></svg>` }
];

const SEARCH_HISTORY_KEY = 'searchHistory';
const searchView = document.getElementById('searchView');
const resultView = document.getElementById('resultView');
const searchInput = document.getElementById('searchInput');
const statusMessage = document.getElementById('statusMessage');
const historyList = document.getElementById('historyList');
let sheetConfig = null;

const showSearchView = () => {
    searchView.style.display = 'block';
    resultView.style.display = 'none';
    searchInput.value = '';
    statusMessage.textContent = 'Masukkan Kode Job Untuk Melihat Proses Pengerjaan';
    statusMessage.style.color = 'var(--text-subtle)';
    loadHistory();  
    setWhatsappLink();  
};

const showResultView = () => {
    searchView.style.display = 'none';
    resultView.style.display = 'block';
};

function toTitleCase(str) {
    if (!str) return '';
    return str.replace(/\w\S*/g, function(txt) {
        return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
    });
}

function saveToHistory(data) {
    let history = JSON.parse(localStorage.getItem(SEARCH_HISTORY_KEY)) || [];
    const newEntry = {
        jobId: data.jobId,
        customer: data.customer,
        orderNumber: data.orderNumber,
        product: data.product,
        icon: `<svg xmlns="http://www.w3.org/2000/svg" width="52" height="52" viewBox="0 0 24 24"><g fill="currentColor" fill-rule="evenodd" clip-rule="evenodd"><path d="M21.93 3.27c-.75-2-7.8-3.21-10-3.27a13 13 0 0 0-4.92 1.52a6 6 0 0 0-1.75-.12a3.23 3.23 0 0 0-2.89 2.17a4 4 0 0 0 .18 4c.74 1.11 1.71 1.1 2.81.36c.26 2.12 3 1.94 4.57.71a2.44 2.44 0 0 0 3.31 1.46a2.34 2.34 0 0 0 1.11-.83c.1.36.2.68.95 1a2 2 0 0 0 2.06-.16c-.06.28-2.35 11.29-2.74 12.4c0 .13-.41.27-1.35.33c-3.28.25-9.4-1.25-9.55-2.19s.94-7.7 1.17-9.32a.34.34 0 1 0-.67-.13c-.5 2.8-1.58 8.52-1.44 9.58c.3 2.36 10.79 4.29 12.64 2.55a5.1 5.1 0 0 0 2.71-1.65c.38-.54 4.82-15.55 3.8-18.41M8.23 8.21c-.46.15-1.3.27-1.6-.08c-.49-.57.29-3.48.72-4.09a1.26 1.26 0 0 1 .9-.6a.34.34 0 0 0 .34-.34c0-.25-.45-.12 3.1.75a2.46 2.46 0 0 0-1.18.94a2.9 2.9 0 0 0-.38.9a2.56 2.56 0 0 1-1.9 2.52m5.48.36c-.29.27-.43.47-.74.55c-1 .26-1.77 0-2-1A5 5 0 0 1 11.24 6c.61-2.31 1.93-1.75 4.64-1.34c-1.27.95-1.05 2.85-2.17 3.91m1.51.36c-.41-.72.53-3 .89-3.52a1.6 1.6 0 0 1 1-.57l1.22.16c-.13.76-.31 1.73-.53 2.83c-.08.05-1.57 2.86-2.58 1.1m2.26 12.32a3.77 3.77 0 0 1-1.64 1.18C17.01 18.14 19.01 5 19.01 4.8a.33.33 0 0 0-.26-.4a51 51 0 0 0-6.56-1.55C10.08 2.53 8.01 2 6.6 3.4s-.13 2.65-2.14 3.8a.9.9 0 0 1-.54.19a1.12 1.12 0 0 1-.68-.61a3.1 3.1 0 0 1-.09-2.88a2.46 2.46 0 0 1 2.2-1.78c1.15-.16 1.72.28 2-.07A12.7 12.7 0 0 1 11.9.79a24.7 24.7 0 0 1 8.34 2.31c.256.118.472.31.62.55c.72 2.05-3.11 17.17-3.38 17.6"/><path d="M6.43 14.53a.31.31 0 0 0-.35-.14c-.2.06-.31.2-.27 1.52q-.093 1.438 0 2.88c.23.52 1.14.63 1.48.73a24 24 0 0 0 3.35.76c.39.06 1.38.58 1.86-.07a13.7 13.7 0 0 0 1.28-2.59a2.8 2.8 0 0 0 .49-1.6c-.09-.5-.47-.54-.63-.63a4.8 4.8 0 0 0-1.2-.39l.11-.48a2.2 2.2 0 0 0-1.25-2.32a2.6 2.6 0 0 0-1.44-.11a2.35 2.35 0 0 0-1.73 2c-.42-.08-.84-.15-1.23-.24a.35.35 0 0 0-.42.25c-.19.77 1.58.35 6.18 2c.174.05.338.135.48.25a7 7 0 0 1-.41.8c-.24.51-.45 1-.69 1.52c-.68 1.38-.49.6-1.3.5c-1-.11-2.29-.37-3.26-.57c-.19 0-.73-.4-.92-.23c-.09-3.31-.08-3.75-.13-3.84m2.36-.38c.41-1.35 3.09-1.5 2.93.62a25 25 0 0 0-2.93-.62"/><path d="M8.74 15.78c-.22-.06-1 .61-.56 2.1a.34.34 0 0 0 .68 0c.15-.56.39-1.98-.12-2.1m1.86 2.63c.12-.21.5-.38.68-.83a1.6 1.6 0 0 0 .1-1a.3.3 0 0 0-.29-.31a2.4 2.4 0 0 0-1.16 2a.342.342 0 1 0 .67.14"/></g></svg>`
    };
    
    history = history.filter(item => item.jobId && newEntry.jobId && item.jobId.toLowerCase() !== newEntry.jobId.toLowerCase());
    
    history.unshift(newEntry);
    
    if (history.length > 5) {
        history.pop();
    }
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(history));
    loadHistory();
}

function loadHistory() {
    const history = JSON.parse(localStorage.getItem(SEARCH_HISTORY_KEY)) || [];
    historyList.innerHTML = '';
    if (history.length === 0) {
        historyList.innerHTML = '<p class="status-message">Belum ada riwayat pencarian.</p>';
        return;
    }
    history.forEach((item, index) => {
        if (item && item.jobId) {
            const historyItem = document.createElement('div');
            historyItem.className = 'history-item';
            historyItem.innerHTML = `
                <div class="icon">${item.icon}</div>
                <div class="history-item-content">
                    <h4>Job ID: ${toTitleCase(item.jobId)}</h4>
                    <p>Nama: ${toTitleCase(item.customer) || '-'}</p>
                    <p>No. Pesanan : ${item.orderNumber || '-'}</p>
                    <p>Produk : ${toTitleCase(item.product) || '-'}</p>
                </div>
                <button class="close-btn" onclick="removeHistoryItem(event, ${index})">&times;</button>
            `;
            historyItem.onclick = (event) => {
                if (event.target.tagName !== 'BUTTON') {
                    searchInput.value = item.jobId;
                    searchOrder();
                }
            };
            historyList.appendChild(historyItem);
        }
    });
}

function removeHistoryItem(event, index) {
    event.stopPropagation(); 
    let history = JSON.parse(localStorage.getItem(SEARCH_HISTORY_KEY)) || [];
    history.splice(index, 1);
    localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(history));
    loadHistory();
}

document.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch(CONFIG_FILE_PATH);
        if (!response.ok) throw new Error(`File ${CONFIG_FILE_PATH} tidak ditemukan.`);
        sheetConfig = await response.json();
    } catch (error) {
        statusMessage.textContent = `Gagal memuat konfigurasi: ${error.message}`;
        statusMessage.style.color = 'red';
    }
    loadHistory();
    setWhatsappLink();
});

searchInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        searchOrder();
    }
});

function setWhatsappLink(jobId = null) {
    const phoneNumber = '6285746660595';
    let complaintMessage;

    if (jobId) {
        complaintMessage = `Halo, saya ingin melakukan komplain mengenai pesanan saya dengan Job ID: ${jobId}.`;
    } else {
        complaintMessage = `Halo, saya ingin melakukan komplain mengenai pesanan saya.`;
    }

    const encodedMessage = encodeURIComponent(complaintMessage);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    if (whatsappButton) {
        whatsappButton.href = whatsappUrl;
    }
}


async function searchOrder() {
    if (!sheetConfig) {
        statusMessage.textContent = `Konfigurasi belum siap. Mohon tunggu.`;
        statusMessage.style.color = 'red';
        return;
    }
    const query = searchInput.value.trim();
    if (!query) {
        statusMessage.textContent = 'Harap masukkan Job ID Pesanan Anda.';
        statusMessage.style.color = 'red';
        return;
    }
    
    statusMessage.innerHTML = `<div class="loading-wrapper"><div class="loading-dot"></div><div class="loading-dot"></div><div class="loading-dot"></div></div><div>Sedang mencari data pesanan...</div>`;
    statusMessage.style.color = 'var(--primary-blue)';
    
    try {
        const parts = query.split(/(\s+)/).filter(e => e.trim().length > 0);
        if (parts.length < 2 || !isNaN(parts[0])) {
            throw new Error(`Format Job ID tidak valid. Contoh: ST 12345`);
        }
        const prefix = parts[0].toUpperCase();
        const config = sheetConfig[prefix];
        if (!config) {
            throw new Error(`Prefix Job ID "${prefix}" tidak valid.`);
        }
        const webhookUrl = new URL(config.webhook);
        webhookUrl.searchParams.append('jobId', query);
        webhookUrl.searchParams.append('sheetName', config.sheet);
        webhookUrl.searchParams.append('configJson', JSON.stringify(config));
        
        const response = await fetch(webhookUrl);
        if (!response.ok) throw new Error('Gagal menghubungi server.');
        const data = await response.json();
        
        if (data.error) {
            throw new Error(data.error);
        }
        
        saveToHistory(data);
        
        displayResults(data);

        setWhatsappLink(data.jobId);
    } catch (error) {
        statusMessage.textContent = error.message;
        statusMessage.style.color = 'red';
    }
}

function getStageText(statusValue) {
    if (statusValue === null || typeof statusValue === 'undefined') {
        return 'Sedang Diproses';
    }
    if (typeof statusValue === 'string' && statusValue.includes('/')) {
        return statusValue;
    }
    if (statusValue === 'Selesai') {
        return 'Selesai Diproses';
    }
    return statusValue;
}

function displayResults(data) {
    showResultView();
    document.getElementById('jobId').textContent = data.jobId || '-';
    document.getElementById('customer').textContent = data.customer || '-';
    document.getElementById('orderNumber').textContent = data.orderNumber || '-';
    document.getElementById('product').textContent = data.product || '-';
    document.getElementById('expedisi').textContent = data.expedisi || '-';
    const progressTracker = document.getElementById('progressTracker');
    progressTracker.innerHTML = '';
    STAGES.forEach(stage => {
        const status = data.progress[stage.id];
        const isDone = status !== null;
        const statusText = getStageText(status);
        const item = document.createElement('div');
        item.className = 'progress-item' + (isDone ? ' done' : '');
        const checkmark = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
        item.innerHTML = `
            <div class="progress-marker">${isDone ? checkmark : ''}</div>
            <div class="timeline"></div>
            <div class="progress-icon">${stage.icon}</div>
            <div class="progress-content">
                <h4>${stage.title}</h4>
                <p>${statusText}</p>
            </div>
        `;
        progressTracker.appendChild(item);
    });
}
