/* [final script.js] */
/* [20221787 신민경] */

// ================전역 변수 및 초기 데이터================

let currentThisCharIndex = 1;       
let userNickname = '';             

// ================초기 설정 및 로딩================

function goToCharacterSelect() {
    const nickInput = document.getElementById('nicknameInput');
    const nick = nickInput.value;
    if (!nick.trim()) { alert("닉네임을 입력해주세요!"); return; }
    userNickname = nick; 
    document.getElementById('intro-screen').style.display = 'none';
    document.getElementById('character-screen').style.display = 'flex';
}

function selectInitialChar(idx) {
    currentThisCharIndex = idx;
    document.querySelectorAll('.char-choice').forEach((c, i) => {
        c.classList.toggle('selected', i === idx - 1);
    });
}

function finishSetupAndLoading() {
    document.getElementById('character-screen').style.display = 'none';
    const ls = document.getElementById('loading-screen');
    ls.style.display = 'flex';
    updateAllCharImages();
    setMainTitle();
    const popupInput = document.getElementById('popupNicknameInput');
    if (popupInput) popupInput.value = userNickname;
    setTimeout(() => {
        ls.style.opacity = '0';
        setTimeout(() => {
            ls.style.display = 'none';
            document.getElementById('app-container').style.display = 'block';
            setTimeout(() => document.getElementById('app-container').style.opacity = '1', 50);
        }, 500);
    }, 3000); 
}

function handleEnter(e) { if (e.key === 'Enter') goToCharacterSelect(); }

// ================화면 전환================

function showPostPage() {
    document.getElementById('app-container').style.display = 'none';
    document.getElementById('neighbors-page').style.display = 'none';
    document.getElementById('post-page').style.display = 'flex';
}
function showNeighborsPage() {
    document.getElementById('app-container').style.display = 'none';
    document.getElementById('post-page').style.display = 'none';
    document.getElementById('neighbors-page').style.display = 'flex';
}
function showMain() {
    document.getElementById('post-page').style.display = 'none';
    document.getElementById('neighbors-page').style.display = 'none';
    document.getElementById('app-container').style.display = 'block';
}

// ================데이터 동기화 & 설정 팝업================

function setMainTitle() {
    const el = document.getElementById('mainTitleText');
    if (el) el.textContent = userNickname ? `${userNickname}'s T-log` : "My T-log";
}
function updateNickname(v) { userNickname = v; setMainTitle(); }
function updateAllCharImages() {
    const path = `ch${currentThisCharIndex}.png`;
    const hImg = document.getElementById('headerCharImage'); if(hImg) hImg.src = path;
    const pImg = document.getElementById('popupCharImage'); if(pImg) pImg.src = path;
}
function changeChar(direction) {
    currentThisCharIndex += direction;
    if (currentThisCharIndex < 1) currentThisCharIndex = 4;
    if (currentThisCharIndex > 4) currentThisCharIndex = 1;
    updateAllCharImages(); 
}

// ================Neighbors & Post================

function openAddNeighborModal() {
    document.getElementById('addNeighborModal').style.display = 'flex';
    document.getElementById('search-result-area').style.display = 'none';
    document.getElementById('neighborSearchInput').value = '';
}
function closeAddNeighborModal() { document.getElementById('addNeighborModal').style.display = 'none'; }
function searchNeighbor() {
    const input = document.getElementById('neighborSearchInput').value.trim().toLowerCase();
    const resultArea = document.getElementById('search-result-area');
    if (input === 'jinny') resultArea.style.display = 'block';
    else { alert("일치하는 친구를 찾을 수 없습니다."); resultArea.style.display = 'none'; }
}
function addNeighborToList(name, charImg) {
    const list = document.getElementById('neighbors-list-container');
    const item = document.createElement('div');
    item.className = 'neighbor-item';
    item.innerHTML = `<div class="post-avatar"><img src="${charImg}" alt="${name}"></div><div class="post-user">${name}</div><button class="go-btn">go!</button>`;
    list.appendChild(item);
    alert(name + " 님이 이웃으로 추가되었습니다!");
    closeAddNeighborModal();
}

function switchPostTab(t) {

    document.getElementById('inbox-list').style.display = t === 'send' ? 'none' : 'block';
    document.getElementById('sent-list').style.display = t === 'send' ? 'block' : 'none';

    const inboxBtn = document.getElementById('tab-inbox');
    const sendBtn = document.getElementById('tab-send');

    if (t === 'send') {
        sendBtn.classList.add('active');
        sendBtn.style.backgroundColor = '#666'; 
        sendBtn.style.color = 'white';
        
        inboxBtn.classList.remove('active');
        inboxBtn.style.backgroundColor = '#d0d0d0';
        inboxBtn.style.color = '#666';
    } else {
        inboxBtn.classList.add('active');
        inboxBtn.style.backgroundColor = '#666';
        inboxBtn.style.color = 'white';
        
        sendBtn.classList.remove('active');
        sendBtn.style.backgroundColor = '#d0d0d0';
        sendBtn.style.color = '#666';
    }
}
function openPostcard(sender) {
    const pcModal = document.getElementById('postcardModal');
    const av = pcModal.querySelector('.header-avatar');
    const nm = pcModal.querySelector('.user-name');
    const msg = pcModal.querySelector('.postcard-msg-box p');
    const img = pcModal.querySelector('.postcard-img');
    const rb = pcModal.querySelector('.reply-btn');
    if(sender === 'me') {
        av.src = `ch${currentThisCharIndex}.png`; nm.textContent = userNickname;
        msg.textContent = "Hi! I'm in the UK right now too!!!"; img.src = "uk_trip2.jpg"; 
        if(rb) rb.style.display = 'none';
    } else {
        av.src = "ch3.png"; nm.textContent = "nicholas";
        msg.textContent = "Hi from the UK! It's amazing here."; img.src = "uk_trip.jpg";
        if(rb) rb.style.display = 'block';
    }
    pcModal.style.display = 'flex';
}
function closePostcard() { document.getElementById('postcardModal').style.display = 'none'; }

function openSelectNeighbor(e) {
    const modal = document.getElementById('selectNeighborModal');
    const listContainer = document.getElementById('neighbor-selection-list');
    const content = modal.querySelector('.modal-content'); 
    listContainer.innerHTML = ""; 
    const neighbors = document.querySelectorAll('#neighbors-list-container .neighbor-item');
    if (neighbors.length === 0) listContainer.innerHTML = "<p>이웃이 없습니다.</p>";
    else {
        neighbors.forEach(item => {
            const name = item.querySelector('.post-user').textContent;
            const imgSrc = item.querySelector('img').src;
            const btn = document.createElement('div');
            btn.className = 'select-neighbor-item';
            btn.innerHTML = `<img src="${imgSrc}" class="select-neighbor-img"><span class="select-neighbor-name">${name}</span>`;
            btn.onclick = () => {
                if (typeof isSelectingCompanion !== 'undefined' && isSelectingCompanion) addCompanionToTrip(name, imgSrc);
                else openWritePost(name, imgSrc);
            };
            listContainer.appendChild(btn);
        });
    }
    modal.style.display = 'block'; 
    if (e && e.target) {
        const btn = e.target.closest('button') || e.target;
        const rect = btn.getBoundingClientRect(); 
        content.style.position = 'absolute'; content.style.margin = '0'; content.style.right = 'auto'; 
        let topPos = rect.bottom + window.scrollY + 10;
        let leftPos = rect.left + window.scrollX;
        if (leftPos + 300 > window.innerWidth) leftPos = (rect.right + window.scrollX) - 300; 
        content.style.top = `${topPos}px`; content.style.left = `${leftPos}px`;
    }
}
function closeSelectNeighbor() { document.getElementById('selectNeighborModal').style.display = 'none'; }
function openWritePost(name, imgSrc) {
    closeSelectNeighbor(); 
    const writeModal = document.getElementById('writePostModal');
    document.getElementById('writeTargetName').textContent = name;
    document.getElementById('writeTargetImg').src = imgSrc;
    document.querySelector('.write-location-input').value = "";
    document.querySelector('.write-textarea').value = "";
    document.getElementById('fileInput').value = ""; 
    document.getElementById('previewImage').style.display = 'none';
    document.getElementById('uploadPlaceholder').style.display = 'block';
    writeModal.style.display = 'flex';
}
function closeWritePost() { document.getElementById('writePostModal').style.display = 'none'; }
function triggerFileUpload() { document.getElementById('fileInput').click(); }
function handleFileSelect(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const preview = document.getElementById('previewImage');
            preview.src = e.target.result; preview.style.display = 'block';
            document.getElementById('uploadPlaceholder').style.display = 'none';
        }
        reader.readAsDataURL(file);
    }
}
function submitPostcard() {
    const targetName = document.getElementById('writeTargetName').textContent;
    const targetImgSrc = document.getElementById('writeTargetImg').src;
    const message = document.querySelector('.write-textarea').value;
    const previewImg = document.getElementById('previewImage');
    const sentImageSrc = (previewImg.style.display === 'block') ? previewImg.src : 'uk_trip2.jpg';
    if (message.trim() === "") { alert("메세지를 작성해주세요!"); return; }
    const sentList = document.getElementById('sent-list');
    const newItem = document.createElement('div');
    newItem.className = 'post-item';
    newItem.innerHTML = `<div class="post-avatar"><img src="${targetImgSrc}" alt="${targetName}"></div><div class="post-content"><div class="post-user">To. ${targetName}</div><div class="post-message">${message}</div></div>`;
    newItem.onclick = function() { openDynamicSentCard(targetName, message, sentImageSrc); };
    sentList.insertBefore(newItem, sentList.firstChild);
    alert(`Successfully sent to ${targetName}!`);
    closeWritePost();
    switchPostTab('send');
}
function openDynamicSentCard(toName, msg, photoSrc) {
    const pcModal = document.getElementById('postcardModal');
    pcModal.querySelector('.header-avatar').src = `ch${currentThisCharIndex}.png`;
    pcModal.querySelector('.user-name').textContent = userNickname;
    pcModal.querySelector('.trip-info').textContent = `-> ${toName}`; 
    pcModal.querySelector('.postcard-msg-box p').textContent = msg;
    pcModal.querySelector('.postcard-img').src = photoSrc;
    const rb = pcModal.querySelector('.reply-btn');
    if(rb) rb.style.display = 'none';
    pcModal.style.display = 'flex';
}

window.onclick = function(e) {
    if(e.target.id === 'popupModal') e.target.style.display = 'none';
    if(e.target.id === 'postcardModal') e.target.style.display = 'none';
    if(e.target.id === 'addNeighborModal') e.target.style.display = 'none';
    if(e.target.id === 'selectNeighborModal') e.target.style.display = 'none';
    if(e.target.id === 'writePostModal') e.target.style.display = 'none';
    if(e.target.id === 'bagSelectPopup') e.target.style.display = 'none';
}
const profileBtn = document.getElementById('profileBtn');
if(profileBtn) {
    profileBtn.onclick = () => {
        const m = document.getElementById('popupModal');
        const popupInput = document.getElementById('popupNicknameInput');
        if(popupInput) popupInput.value = userNickname;
        m.style.display = 'block'; updateAllCharImages();
    }
}
function closeModal() { document.getElementById('popupModal').style.display = 'none'; }

//================Trip Detail Full Logic================

let tripsData = {
    "1": {
        tripTitle: "My Trip", 
        destination: 'Paris, France',
        dates: { start: {y:'2025', m:'05', d:'01'}, end: {y:'2025', m:'05', d:'10'} },
        companions: [],
        checklist: [],
        budget: { transportation: [], accommodation: [], others: [] },
        records: []
    }
};
let currentCabinetId = null; 
let cabinetIdCounter = 2;
let isSelectingCompanion = false; 
let currentBagTarget = null; 

function openSelectCompanion(e) {
    isSelectingCompanion = true; 
    openSelectNeighbor(e); 
}

function addCabinet() {
    const cont = document.querySelector('.grid-container');
    const btn = document.querySelector('.add-cabinet');
    
    const newId = cabinetIdCounter.toString();
    cabinetIdCounter++;

    const item = document.createElement('a'); 
    item.className = 'cabinet-item'; 
    item.href = "#";
    item.setAttribute('data-id', newId);
    item.onclick = function() { openTripDetail(this); };
    
    item.innerHTML = `
        <img src="cabinet.png" class="cabinet-img" alt="travel cabinet">
        <div class="cabinet-title">New Trip</div>
    `;
    
    cont.insertBefore(item, btn);

    tripsData[newId] = {
        tripTitle: "New Trip", 
        destination: '',
        dates: {
            start: {y:'2025', m:'01', d:'01'},
            end: {y:'2025', m:'01', d:'05'}
        },
        companions: [],
        checklist: [],
        budget: { 
            transportation: [],
            accommodation: [],
            others: []
        },
        records: [] 
    };
}

function openTripDetail(element) {
    const id = element.getAttribute('data-id');
    currentCabinetId = id; 

    if (!tripsData[id]) {
        tripsData[id] = {
            tripTitle: "",
            destination: '',
            dates: {
                start: {y:'2025', m:'01', d:'01'},
                end: {y:'2025', m:'01', d:'05'}
            },
            companions: [],
            checklist: [],
            budget: { 
                transportation: [],
                accommodation: [],
                others: []
            },
            records: [] 
        };
    }

    initDateSelects();

    const data = tripsData[id];
    document.getElementById('tripTitleInput').value = data.tripTitle || "My Trip";
    setSelectValue('startYear', data.dates.start.y);
    setSelectValue('startMonth', data.dates.start.m);
    setSelectValue('startDay', data.dates.start.d);
    setSelectValue('endYear', data.dates.end.y);
    setSelectValue('endMonth', data.dates.end.m);
    setSelectValue('endDay', data.dates.end.d);
    document.getElementById('tripDestInput').value = data.destination;

    const list = document.getElementById('companionsList');
    const oldCircles = list.querySelectorAll('.companion-circle');
    oldCircles.forEach(el => el.remove());
    const btn = list.querySelector('.add-companion-btn');
    data.companions.forEach(friend => {
        const circle = document.createElement('div');
        circle.className = 'companion-circle';
        circle.innerHTML = `<img src="${friend.img}" alt="${friend.name}" title="${friend.name}">`;
        list.insertBefore(circle, btn);
    });

    loadChecklist(id);
    loadBudget(id); 
    loadRecords(id);

    document.getElementById('app-container').style.display = 'none';
    document.getElementById('trip-detail-page').style.display = 'flex';
}

function closeTripDetail() {
    if (currentCabinetId && tripsData[currentCabinetId]) {
        const titleInput = document.getElementById('tripTitleInput');
        const newTitle = titleInput.value.trim() || "My Trip"; 

        tripsData[currentCabinetId].tripTitle = newTitle;
        const dest = document.getElementById('tripDestInput').value;
        
        const dates = {
            start: {
                y: document.getElementById('startYear').value,
                m: document.getElementById('startMonth').value,
                d: document.getElementById('startDay').value
            },
            end: {
                y: document.getElementById('endYear').value,
                m: document.getElementById('endMonth').value,
                d: document.getElementById('endDay').value
            }
        };
        
        tripsData[currentCabinetId].destination = dest;
        tripsData[currentCabinetId].dates = dates;

        const cabinetItem = document.querySelector(`.cabinet-item[data-id="${currentCabinetId}"]`);
        if (cabinetItem) {
            let titleEl = cabinetItem.querySelector('.cabinet-title');
            
            if (!titleEl) {
                titleEl = document.createElement('div');
                titleEl.className = 'cabinet-title';
                cabinetItem.appendChild(titleEl);
            }
            
            titleEl.textContent = newTitle;
        }

        saveChecklist();
        saveBudget(); 
        saveRecords();
    }
    
    document.getElementById('trip-detail-page').style.display = 'none';
    document.getElementById('app-container').style.display = 'block';
}

function deleteCurrentTrip() {
    if (!currentCabinetId) return;
    if (confirm("정말로 이 여행 계획을 삭제하시겠습니까?")) {
        delete tripsData[currentCabinetId];
        const cabinetItem = document.querySelector(`.cabinet-item[data-id="${currentCabinetId}"]`);
        if (cabinetItem) cabinetItem.remove();
        currentCabinetId = null; 
        document.getElementById('trip-detail-page').style.display = 'none';
        document.getElementById('app-container').style.display = 'block';
    }
}
function setSelectValue(id, val) { const el = document.getElementById(id); if(el) el.value = val; }
function addCompanionToTrip(name, imgSrc) {
    const list = document.getElementById('companionsList');
    const btn = list.querySelector('.add-companion-btn');
    const circle = document.createElement('div');
    circle.className = 'companion-circle';
    circle.innerHTML = `<img src="${imgSrc}" alt="${name}" title="${name}">`;
    list.insertBefore(circle, btn);
    if (currentCabinetId && tripsData[currentCabinetId]) {
        tripsData[currentCabinetId].companions.push({ name: name, img: imgSrc });
    }
    closeSelectNeighbor(); isSelectingCompanion = false;
}
function initDateSelects() {
    if(document.getElementById('startYear').options.length > 0) return;
    const years = []; for(let i=2000; i<=2050; i++) years.push(i);
    const months = []; for(let i=1; i<=12; i++) months.push(String(i).padStart(2,'0'));
    const days = []; for(let i=1; i<=31; i++) days.push(String(i).padStart(2,'0'));
    const yearIds = ['startYear', 'endYear']; const monthIds = ['startMonth', 'endMonth']; const dayIds = ['startDay', 'endDay'];
    const today = new Date();
    const curYear = today.getFullYear(); const curMonth = String(today.getMonth()+1).padStart(2,'0'); const curDay = String(today.getDate()).padStart(2,'0');
    fillSelect(yearIds, years, curYear); fillSelect(monthIds, months, curMonth); fillSelect(dayIds, days, curDay);
}
function fillSelect(ids, values, defaultVal) {
    ids.forEach(id => {
        const sel = document.getElementById(id);
        values.forEach(val => {
            const opt = document.createElement('option'); opt.value = val; opt.textContent = val;
            if(val == defaultVal) opt.selected = true; sel.appendChild(opt);
        });
    });
}
function switchTripTab(tabName) {
    document.querySelectorAll('.trip-tab-content').forEach(el => el.style.display = 'none');
    document.querySelectorAll('.vertical-tab-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`content-${tabName}`).style.display = 'block';
    const btns = document.querySelectorAll('.vertical-tab-btn');
    if(tabName === 'checklist') btns[0].classList.add('active');
    if(tabName === 'budget') btns[1].classList.add('active');
    if(tabName === 'record') btns[2].classList.add('active');
}

// ================Checklist================

function loadChecklist(id) {
    const wrapper = document.getElementById('checklist-wrapper'); wrapper.innerHTML = ""; 
    const dataList = tripsData[id].checklist;
    if (!dataList || dataList.length === 0) addNewBagSection(); 
    else dataList.forEach(bagData => createBagSectionDOM(bagData));
}
function saveChecklist() {
    if (!currentCabinetId) return;
    const wrapper = document.getElementById('checklist-wrapper');
    const sections = wrapper.querySelectorAll('.bag-section');
    const newDataList = [];
    sections.forEach(sec => {
        const bagImg = sec.querySelector('.bag-icon-img');
        const bagSrc = (bagImg && bagImg.style.display !== 'none') ? bagImg.getAttribute('src') : '';
        const items = [];
        sec.querySelectorAll('.check-item-row').forEach(row => {
            const text = row.querySelector('.check-input').value;
            const isChecked = row.querySelector('.custom-checkbox').classList.contains('checked');
            items.push({ text: text, checked: isChecked });
        });
        newDataList.push({ bagImage: bagSrc, items: items });
    });
    tripsData[currentCabinetId].checklist = newDataList;
}
function addNewBagSection() {createBagSectionDOM({ bagImage: '', items: [{text:'', checked:false}] }); }
function createBagSectionDOM(data) {
    const wrapper = document.getElementById('checklist-wrapper');
    const section = document.createElement('div'); section.className = 'bag-section';
    const imgDisplay = data.bagImage ? 'block' : 'none'; const bagSrc = data.bagImage || '';
    section.innerHTML = `<div class="bag-icon-area" onclick="openBagPopup(this, event)"><img src="${bagSrc}" class="bag-icon-img" style="display:${imgDisplay}"></div><div class="checklist-items-box"></div>`;
    wrapper.appendChild(section);
    const listContainer = section.querySelector('.checklist-items-box');
    if (data.items && data.items.length > 0) data.items.forEach(item => addCheckItemDOM(listContainer, item.text, item.checked));
    else addCheckItemDOM(listContainer, '', false);
}
function addCheckItemDOM(container, text, isChecked) {
    const row = document.createElement('div'); row.className = 'check-item-row';
    const checkedClass = isChecked ? 'checked' : '';
    row.innerHTML = `<div class="custom-checkbox ${checkedClass}" onclick="toggleCheck(this)"><img src="check.png" class="check-mark-img"></div><input type="text" class="check-input" value="${text}" placeholder="Write item...">`;
    container.appendChild(row);
    const input = row.querySelector('.check-input');
    input.onkeypress = function(e) {
        if (e.key === 'Enter') { e.preventDefault(); addCheckItemDOM(container, '', false); const newInputs = container.querySelectorAll('.check-input'); newInputs[newInputs.length - 1].focus(); }
    };
}
function toggleCheck(el) { el.classList.toggle('checked'); }
function openBagPopup(element, e) {
    currentBagTarget = element.querySelector('.bag-icon-img'); 
    const popup = document.getElementById('bagSelectPopup'); const box = popup.querySelector('.bag-popup-box');
    popup.style.display = 'block';
    const rect = element.getBoundingClientRect(); const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    box.style.top = (rect.bottom + scrollTop + 10) + 'px'; box.style.left = (rect.left + 10) + 'px';
}
function selectBag(imgName) {
    if (currentBagTarget) { currentBagTarget.src = imgName; currentBagTarget.style.display = 'block'; }
    document.getElementById('bagSelectPopup').style.display = 'none';
}

// ================Budget================

function loadBudget(id) {
    if (!tripsData[id].budget || Array.isArray(tripsData[id].budget) || !tripsData[id].budget.transportation) {
        tripsData[id].budget = {
            transportation: [],
            accommodation: [],
            others: []
        };
    }

    const data = tripsData[id].budget;

    renderBudgetSection('transportation', data.transportation);
    renderBudgetSection('accommodation', data.accommodation);
    renderBudgetSection('others', data.others);

    calcAllTotals();
}

function renderBudgetSection(type, rowsData) {
    const container = document.querySelector(`#group-${type} .budget-rows-container`);
    if (!container) return; 

    container.innerHTML = "";

    if (Array.isArray(rowsData) && rowsData.length > 0) {
        rowsData.forEach(rowData => {
            addBudgetRowDOM(type, container, rowData);
        });
    } else {
        addBudgetRowDOM(type, container); 
    }
}

function addBudgetRowDOM(type, container, values = {}) {
    const row = document.createElement('div');
    row.className = 'budget-input-row';

    let inputsHTML = '';

    if (type === 'transportation') {
        inputsHTML = `
            <input type="text" class="budget-input cost" style="flex:1" placeholder="0" value="${values.cost || ''}" onkeyup="handleBudgetInput(this)">
            <input type="text" class="budget-input" style="flex:1" placeholder="Bus" value="${values.mode || ''}" onkeypress="handleEnterRow(event, '${type}')">
            <input type="text" class="budget-input" style="flex:1.5" placeholder="Dep" value="${values.dep || ''}" onkeypress="handleEnterRow(event, '${type}')">
            <input type="text" class="budget-input" style="flex:1.5" placeholder="Arr" value="${values.arr || ''}" onkeypress="handleEnterRow(event, '${type}')">
            <input type="text" class="budget-input" style="flex:2" placeholder="Note" value="${values.note || ''}" onkeypress="handleEnterRow(event, '${type}')">
        `;
    } else if (type === 'accommodation') {
        inputsHTML = `
            <input type="text" class="budget-input cost" style="flex:1" placeholder="0" value="${values.cost || ''}" onkeyup="handleBudgetInput(this)">
            <input type="text" class="budget-input" style="flex:2" placeholder="Hotel" value="${values.loc || ''}" onkeypress="handleEnterRow(event, '${type}')">
            <input type="text" class="budget-input" style="flex:1" placeholder="1" value="${values.night || ''}" onkeypress="handleEnterRow(event, '${type}')">
            <input type="text" class="budget-input" style="flex:3" placeholder="Note" value="${values.note || ''}" onkeypress="handleEnterRow(event, '${type}')">
        `;
    } else if (type === 'others') {
        inputsHTML = `
            <input type="text" class="budget-input cost" style="flex:1" placeholder="0" value="${values.cost || ''}" onkeyup="handleBudgetInput(this)">
            <input type="text" class="budget-input" style="flex:4" placeholder="Item..." value="${values.note || ''}" onkeypress="handleEnterRow(event, '${type}')">
        `;
    }

    row.innerHTML = inputsHTML;
    container.appendChild(row);
}

function handleEnterRow(e, type) {
    if (e.key === 'Enter') {
        e.preventDefault();
        const container = document.querySelector(`#group-${type} .budget-rows-container`);
        addBudgetRowDOM(type, container);
        const newRow = container.lastElementChild;
        const firstInput = newRow.querySelector('input');
        if(firstInput) firstInput.focus();
    }
}

function handleBudgetInput(input) {
    input.value = input.value.replace(/[^0-9]/g, ''); 
    calcAllTotals();
}

function calcAllTotals() {
    let grandTotal = 0;
    ['transportation', 'accommodation', 'others'].forEach(type => {
        const container = document.querySelector(`#group-${type} .budget-rows-container`);
        if(!container) return;

        const costInputs = container.querySelectorAll('.cost');
        let subTotal = 0;

        costInputs.forEach(inp => {
            const val = parseInt(inp.value) || 0;
            subTotal += val;
        });

        const label = document.querySelector(`#group-${type} .total-value`);
        if(label) label.textContent = subTotal.toLocaleString();
        grandTotal += subTotal;
    });

    const grandLabel = document.getElementById('grandTotalDisplay');
    if(grandLabel) grandLabel.textContent = grandTotal.toLocaleString();
}

function saveBudget() {
    if (!currentCabinetId) return;

    const newBudgetData = {
        transportation: scrapeRows('transportation'),
        accommodation: scrapeRows('accommodation'),
        others: scrapeRows('others')
    };
    tripsData[currentCabinetId].budget = newBudgetData;
}

function scrapeRows(type) {
    const container = document.querySelector(`#group-${type} .budget-rows-container`);
    if(!container) return [];
    
    const rows = container.querySelectorAll('.budget-input-row');
    const data = [];

    rows.forEach(row => {
        const inputs = row.querySelectorAll('input');
        let hasValue = false;
        inputs.forEach(i => { if(i.value.trim()) hasValue = true; });

        if (hasValue) {
            if (type === 'transportation') {
                data.push({ cost: inputs[0].value, mode: inputs[1].value, dep: inputs[2].value, arr: inputs[3].value, note: inputs[4].value });
            } else if (type === 'accommodation') {
                data.push({ cost: inputs[0].value, loc: inputs[1].value, night: inputs[2].value, note: inputs[3].value });
            } else {
                data.push({ cost: inputs[0].value, note: inputs[1].value });
            }
        }
    });
    return data;
}

// ================Record================

function loadRecords(id) {
    const grid = document.getElementById('record-grid'); 
    if (!grid) return;

    grid.innerHTML = ""; 

    const data = tripsData[id].records || [];
    
    data.forEach(rec => {
        createRecordCardDOM(rec);
    });

    addPlusButtonCard();
}

function addPlusButtonCard() {
    const grid = document.getElementById('record-grid');
    
    const existingBtn = grid.querySelector('.record-add-card-btn');
    if (existingBtn) existingBtn.remove();

    const btnCard = document.createElement('div');
    btnCard.className = 'record-add-card-btn'; 
    btnCard.onclick = addNewRecord; 
    btnCard.innerHTML = `<div class="plus-mark">+</div>`;
    
    grid.appendChild(btnCard);
}

function addNewRecord() {
    createRecordCardDOM({}); 
    addPlusButtonCard();
}

function createRecordCardDOM(data) {
    const grid = document.getElementById('record-grid');
    const plusBtn = grid.querySelector('.record-add-card-btn'); 

    const card = document.createElement('div');
    card.className = 'record-card';

    let photosHTML = '';
    const hasPhotos = data.photos && data.photos.length > 0;
    
    if (hasPhotos) {
        data.photos.forEach(src => {
            photosHTML += `<img src="${src}" class="uploaded-photo">`;
        });
    }

    const placeholderStyle = hasPhotos ? 'none' : 'block';

    card.innerHTML = `
        <div class="record-photo-area" onclick="triggerRecordUpload(this)">
            <div class="upload-placeholder-text" style="display:${placeholderStyle}">
                Click to Add Photos<br>(Max 5)
            </div>
            ${photosHTML}
            <input type="file" multiple accept="image/*" style="display:none" onchange="handleRecordPhotos(this, event)">
        </div>
        <div class="record-comment-area">
            <input type="text" class="record-title-input" placeholder="Title..." value="${data.title || ''}">
            <textarea class="record-desc-textarea" placeholder="Write your story...">${data.desc || ''}</textarea>
            <button class="card-del-btn" onclick="removeRecordCard(this)">Delete</button>
        </div>
    `;

    if (plusBtn) {
        grid.insertBefore(card, plusBtn);
    } else {
        grid.appendChild(card);
    }
}

function triggerRecordUpload(areaDiv) {
    const input = areaDiv.querySelector('input[type="file"]');
    input.click();
}

function handleRecordPhotos(input, e) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (files.length > 5) {
        alert("최대 5장까지만 업로드할 수 있습니다!");
        return;
    }

    const photoArea = input.parentElement;
    const placeholder = photoArea.querySelector('.upload-placeholder-text');
    const oldImgs = photoArea.querySelectorAll('.uploaded-photo');
    oldImgs.forEach(img => img.remove());

    placeholder.style.display = 'none';

    Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = function(e) {
            const img = document.createElement('img');
            img.src = e.target.result;
            img.className = 'uploaded-photo';
            photoArea.insertBefore(img, input);
        };
        reader.readAsDataURL(file);
    });
}

function removeRecordCard(btn) {
    if (confirm("이 기록을 삭제하시겠습니까?")) {
        const card = btn.closest('.record-card');
        card.remove();
    }
}

function saveRecords() {
    if (!currentCabinetId) return;

    const grid = document.getElementById('record-grid');
    const cards = grid.querySelectorAll('.record-card');
    const newData = [];

    cards.forEach(card => {
        const title = card.querySelector('.record-title-input').value;
        const desc = card.querySelector('.record-desc-textarea').value;
        const photoImgs = card.querySelectorAll('.uploaded-photo');
        const photoSrcs = [];
        photoImgs.forEach(img => photoSrcs.push(img.src));

        if (title || desc || photoSrcs.length > 0) {
            newData.push({
                title: title,
                desc: desc,
                photos: photoSrcs
            });
        }
    });

    tripsData[currentCabinetId].records = newData;
}

function toggleLock() {
    const icon = document.getElementById('lockIcon');
    
    if (icon.src.includes('unlock.png')) {
        icon.src = 'lock.png';
    } else {
        icon.src = 'unlock.png';
    }
}