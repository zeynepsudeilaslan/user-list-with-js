// ! GLOBAL DEĞİŞKENLER
let allUsers = [];
let currentPage = 1;
let itemPerPage = 5; //sayfada 5 veri göstermesi için

// ! DOM ELEMENTLERİ SEÇİMİ
const userCardsContainer = document.querySelector("#userCards");
const paginationContainer = document.querySelector("#pagination");
const itemsPerPageSelect = document.querySelector("#itemsPerPage");
const clearStorageBtn = document.querySelector("#clearStorage");

// ! SAYFA YÜKLENDİĞİNDE
document.addEventListener("DOMContentLoaded",function(){
    loadFromLocalStorage();

    itemsPerPageSelect.addEventListener("change",(e)=>{
        itemPerPage = parseInt(e.target.value); //selectten hangi sayıyı seçersem o olsun
        currentPage  = 1;
        displayUsers();
    });

    clearStorageBtn.addEventListener("click", ()=>{
        localStorage.removeItem("users");
        fetchUsers();
    });
});

// ! LOCAL STORAGEDEN VERİLERİ YÜKLEMEK İÇİN
function loadFromLocalStorage(){
    const storedUsers = localStorage.getItem("users");

    if(storedUsers){
        allUsers = JSON.parse(storedUsers);
        displayUsers();
    }else{
        fetchUsers();
    }
};


// ! SKELETON GÖSTERİMİ İÇİN
function showSkeletonLoading(){
    userCardsContainer.innerHTML = "";
    for(let i = 0; i < itemPerPage; i++){
        const skeletonCard = `
            <div class = "col-4">
                <div class ="card skeleton-card skeleton"></div>
            </div>
        `;
        userCardsContainer.innerHTML += skeletonCard;
    };
}


// ! FETCH API İLE VERİ ÇEKMEK İÇİN
function fetchUsers(){
    showSkeletonLoading();
    fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then((data)=>{
        console.log(data);
        allUsers = data;

        // Local Storageye kaydetmek için;
        localStorage.setItem("users",JSON.stringify(allUsers));

        // 1 sn beklet
        setTimeout(()=>{
            displayUsers();
        },1000);
    })
};

// ! KULLANICILARI EKRANA BASTIRMAK İÇİN
function displayUsers(){
    const startIndex = (currentPage -1) * itemPerPage;
    const endIndex = startIndex + itemPerPage;
    const userToDisplay = allUsers.slice(startIndex,endIndex);

    userCardsContainer.innerHTML = "";

    userToDisplay.forEach((user)=>{
        const userCard = `
            <div class="col-4">
            <div class="user-card fade-in border border-1 border-secondary rounded-3 py-4">
                <div class="text-center">
                    <div class="user-name">${user.name}</div>
                    <div class="user-email">${user.email}</div>
                    <div class="user-info">
                        <div>Şirket : ${user.company.name}</div>
                        <div>Şehir : ${user.address.city}</div>
                        <div>Telefon : ${user.phone}</div>
                    </div>
                </div>
            </div>
        </div>
        `;

        userCardsContainer.innerHTML += userCard;
    });

    createPagination();
};

// ! PAGİNATİON OLUŞTURMA
function createPagination(){
    const totalPages = Math.ceil(allUsers.length / itemPerPage);
    paginationContainer.innerHTML = "";
    
    // Önceki butonu
    const prevBtn = `
    <li class = "page-item ${currentPage == 1 ? "disabled":""}">
        <a class="page-link" onClick = "changePage(${currentPage - 1})">Önceki</a>
    </li>
    `;

    paginationContainer.innerHTML += prevBtn;


    // Sayfa numaraları için
    for(let i = 1; i <= totalPages; i++){
        const pageBtn = `
        <li class = "page-item ${currentPage == i ? "active":""}">
            <a class="page-link" onClick = "changePage(${i})">${i}</a>
        </li>
        `;
        paginationContainer.innerHTML += pageBtn;
    };

    //sonraki buton
    const nextBtn = `
    <li class = "page-item ${currentPage == totalPages ? "disabled":""}">
        <a class="page-link" onClick = "changePage(${currentPage + 1})">Sonraki</a>
    </li>
    `;

    paginationContainer.innerHTML += nextBtn;
};

// ! SAYFA DEĞİŞTİRME İŞLEMİ İÇİN
function changePage(page){
    const totalPages = Math.ceil(allUsers.length / itemPerPage);

    if(page < 1 || page > totalPages){
        return;
    }
    currentPage = page;
    displayUsers();


    // Sayfayı yukarı kaydırmak için
    window.scrollTo({top : 0, behavior : "smooth"}); 
}

