const API="fc7e70d75e98a10dfa5c270f4df76085";
const BASE_URL="https://api.themoviedb.org/3";

let spinner=false;
updateSpinner();

let numbPages=1;
function plusPage(){
    numbPages++;
    getMovies(numbPages);
}
function lessPage(){
    if (numbPages==1){
        alert("cant go back")
    }else{
        numbPages--;
        getMovies(numbPages);
    }                   
}


let allMovies=[];
let morePages=false;

async function getMovies(page=1){
    if(morePages)return;
    morePages=true;

    document.getElementById("leftbtn").style.display="block";
    document.getElementById("leftbtn2").style.display="none";
    document.getElementById("rightbtn").style.display="block";
    document.getElementById("rightbtn2").style.display="none";

    changeBack();
    try{
        const response= await fetch(`${BASE_URL}/movie/popular?api_key=${API}&language=en-US&page=${page}`);
        const data=await response.json();
        console.log(data.results);

        allMovies=data.results;
        showMovies(allMovies);

        if(!data.results||data.results.length==0){
            console.log("no more movies");
            document.getElementById("loading").disabled=true;
        }

       const btn1=document.getElementById("trend1");
       const btn2=document.getElementById("trend2");
       const btn3=document.getElementById("trend3");
       const btn4=document.getElementById("addFavorites");
       btn1.style.color="#2c08ddff";
       btn2.style.color="#ffffffff";
       btn3.style.color="#ffffffff";
       btn4.style.color="#ffffffff";




    }catch(error){
        console.error("Error"+error);
    }finally{
        morePages=false;
    }
}
getMovies(numbPages);


 const Modal2=new bootstrap.Modal(document.getElementById("modal2"));
 const myModal = new bootstrap.Modal(document.getElementById("modal"));

function popLogin() {
    myModal.show();
}

function closeLogin(){
    Modal2.show();
    myModal.hide();

}

function closeAll(){
    myModal.hide();
    Modal2.hide();
}

window.addEventListener("load",()=>{
    popLogin();
    allGenres();
})


let flag=true;

function login() {
  
    flag=false;

    document.getElementById("addFavorites").style.display="block";
    const username = document.getElementById("exampleInputUsername").value.trim().toLowerCase();
    if (!username) return;

    let allUsers = JSON.parse(localStorage.getItem("users")) || [];
    const existUser = allUsers.find(u => u.username === username);

    if (existUser) {
        alert("Αυτό το username υπάρχει ήδη. Κάνε login.");
        return;
    }

    allUsers.push({ username: username, loggedIn: true , favorites:[] });
    localStorage.setItem("users", JSON.stringify(allUsers));
    localStorage.setItem("currentUser", username);
    
    document.getElementById("but3").style.display = "none";

    setTimeout(() => {
        document.getElementById("exampleInputUsername").value = "";
        myModal.hide();
        document.getElementById("profil").style.display = "block";
        document.getElementById("helloUser").textContent = "Welcome, " + username;
        
        getMovies(1);
        
        updateHeartsAfterLogin(username);
        
        userList();

    }, 1000);
}

function login2() {
    flag=false;

    document.getElementById("addFavorites").style.display="block";
    const username = document.getElementById("exampleInputUsername2").value.trim().toLowerCase();
    let allUsers = JSON.parse(localStorage.getItem("users")) || [];
    const existUser = allUsers.find(u => u.username === username);

    if (!existUser) {
        alert("Αυτό το username δεν υπάρχει. Δημιούργησε νέο λογαριασμό.");
        myModal.show();        
        Modal2.hide();         
        return;
    }
   
    document.getElementById("but3").style.display = "none";
    Modal2.hide();

    setTimeout(() => {
        document.getElementById("profil").style.display = "block";
        document.getElementById("helloUser").textContent = "Welcome, " + username;

        allUsers.forEach(u => u.loggedIn = u.username === username);
        localStorage.setItem("users", JSON.stringify(allUsers));
        localStorage.setItem("currentUser", username);
        

        getMovies(1);
        
       
        updateHeartsAfterLogin(username);
        
        userList();

    }, 500); 
}




function closeMovie(){
    document.getElementById("form").value="";
}



async function searchMovie(){
    const movie=document.getElementById("form").value.trim().toLowerCase();
    document.getElementById("leftbtn").style.display="none";
    document.getElementById("leftbtn2").style.display="none";
    document.getElementById("rightbtn").style.display="none";
    document.getElementById("rightbtn2").style.display="none";


    if(!movie){
        alert("Please type a movie")
        return;
    } 

    try{
        const response = await fetch( `${BASE_URL}/search/movie?api_key=${API}&query=${encodeURIComponent(movie)}&include_adult=false&language=en-US&page=1`);
        const data=await response.json();
        console.log(data.results);

        if (!data.results || data.results.length === 0) {
            alert("No movies found. Please try another name");
        return;
        }

            const movieData=data.results[0];
            showMovies([movieData]);

    }
    catch(error){
        console.error("Error"+error);
    }
    closeMovie();
}


let listGenres=[];
async function allGenres(){
    try{
        const responce=await fetch(`${BASE_URL}/genre/movie/list?api_key=${API}&language=en-US`);
        const data=await responce.json();
        console.log(data.genres);
        listGenres=data.genres;
    }
     catch(error){
        console.error("Error"+error);
    }
}

function nextPage2() {
    pages++;
    typeMovies(currentGenre, pages);
}

function prevPage2() {
    if (pages > 1) {
        pages--;
        typeMovies(currentGenre, pages);
    }
}

let pages=1;
let currentGenre=null;

async function typeMovies(genre,page=1){
    currentGenre = genre; 
    pages = page; 
    console.log('type',genre);
    const genreObject = listGenres.find(g => g.name === genre);
    changeMovieGenre(genreObject);

    document.getElementById("leftbtn").style.display="none";
    document.getElementById("leftbtn2").style.display="block";
    document.getElementById("rightbtn").style.display="none";
    document.getElementById("rightbtn2").style.display="block";
    

    try{
        const responce=await fetch(`${BASE_URL}/discover/movie?api_key=${API}&with_genres=${genreObject.id}&language=en-US&page=${page}`);
        const data=await responce.json();
        console.log(data.results);
         
        allMovies=data.results;
        showMovies(allMovies);

       const btn1=document.getElementById("trend1");
       const btn2=document.getElementById("trend2");
       const btn4=document.getElementById("addFavorites");
       const btn3=document.getElementById("trend3");
       btn1.style.color="#ffffffff";
       btn2.style.color="#ffffffff";
       btn3.style.color="#ffffffff";
       btn4.style.color="#ffffffff";


    }
    catch(error){
        console.error("Error"+error);
    }
    
}

function changeMovieGenre(_genre1){
    const movies2 = document.getElementById("movies2");
    movies2.textContent = _genre1.name+":";   
    movies2.style.display = "block";      
    document.getElementById("movies1").style.display = "none";
    document.getElementById("movies3").style.display="none";
}

function changeBack(){
    document.getElementById("movies1").style.display="block";
    document.getElementById("movies2").style.display="none";
    document.getElementById("movies3").style.display="none";
}
function movies3(title){
    const movies3 = document.getElementById("movies3");
    movies3.textContent = title;
    movies3.style.display = "block";
    document.getElementById("movies1").style.display = "none";
    document.getElementById("movies2").style.display = "none";
}


function showMovies(movies){

    const movieCont=document.getElementById("movies");
    const template = document.getElementById("movie-template");
    movieCont.innerHTML = "";


    movies.forEach(movie => {
    const card = template.content.cloneNode(true);

    if (flag==true){
    const hearts = card.querySelector(".bi.bi-heart");
    hearts.style.display = "none";
    }else{
        const hearts = card.querySelector(".bi.bi-heart");
        hearts.style.display = "block";
    }


    card.querySelector("img").src = "https://image.tmdb.org/t/p/w500" + movie.poster_path;
    card.querySelector(".card-title").textContent = movie.title;
    card.querySelector(".rating").textContent = " ★ ★ ★ : " + movie.vote_average;

    
    card.querySelector(".card").addEventListener("click", () => {
        sumUp(movie);
    });

    const popoverBtn = card.querySelector("button[data-bs-toggle='popover']");
    popoverBtn.addEventListener("click",(l)=> l.stopPropagation());
    popoverBtn.setAttribute("data-bs-html", "true"); 
    popoverBtn.setAttribute("data-bs-content", "Popularity: " + movie.popularity + "<br>Release date: " + movie.release_date);
    new bootstrap.Popover(popoverBtn);

    const heart = card.querySelector(".bi-heart");
    const currentUser = localStorage.getItem("currentUser");
    
    

    let allUsers = JSON.parse(localStorage.getItem("users")) || [];
    let user = allUsers.find(u => u.username === currentUser);

    if (user && user.favorites && user.favorites.find(fav => fav.id === movie.id)) {
        heart.style.fill = "red";
    } else {
        heart.style.fill = "";
    }

    heart.addEventListener("click",(e)=>{
        e.stopPropagation();

        const currentUser = localStorage.getItem("currentUser");
        let allUsers = JSON.parse(localStorage.getItem("users")) || [];
        let user = allUsers.find(u => u.username === currentUser);

       if (user) {
        if (!user.favorites) user.favorites = [];

        const exists = user.favorites.find(fav => fav.id === movie.id);
        if (!exists) {
            heart.style.fill = "red";
            user.favorites.push({ id: movie.id, title: movie.title });
        } else {
            heart.style.fill = "";
            user.favorites = user.favorites.filter(fav => fav.id !== movie.id);
        }

        localStorage.setItem("users", JSON.stringify(allUsers));
    }
});

    movieCont.appendChild(card);
});
}




let topMovies=[];

async function topRated(){
    movies3("Top Rated:");

    spinner=true;
    updateSpinner();

    
    document.getElementById("leftbtn").style.display="none";
    document.getElementById("leftbtn2").style.display="none";
    document.getElementById("rightbtn").style.display="none";
    document.getElementById("rightbtn2").style.display="none";

    try{
        const responce=await fetch(`${BASE_URL}/movie/top_rated?api_key=${API}&language=en-US&page=1`);
        const data=await responce.json();
        console.log(data.results);

       const btn1=document.getElementById("trend1");
       const btn2=document.getElementById("trend2");
       const btn3=document.getElementById("trend3");
       const btn4=document.getElementById("addFavorites");
       btn1.style.color="#ffffffff";
       btn2.style.color="#2c08ddff";
       btn3.style.color="#ffffffff";
       btn4.style.color="#ffffffff";


        topMovies=data.results;
        showMovies(topMovies);
    }catch(error){
        console.log("error"+error);
    }finally{
        spinner=false;
        updateSpinner();
    }
}

let upcoming=[];
async function upcomingMovies(){
    movies3("Upcoming Movies:");

    spinner=true;
    updateSpinner();

    document.getElementById("leftbtn").style.display="none";
    document.getElementById("leftbtn2").style.display="none";
    document.getElementById("rightbtn").style.display="none";
    document.getElementById("rightbtn2").style.display="none";

    try{
        const responce=await fetch(`${BASE_URL}/movie/upcoming?api_key=${API}&language=en-US&page=1`);
        const data=await responce.json();
        console.log(data.results);

       const btn1=document.getElementById("trend1");
       const btn2=document.getElementById("trend2");
       const btn3=document.getElementById("trend3");
       const btn4=document.getElementById("addFavorites");
       btn1.style.color="#ffffffff";
       btn2.style.color="#ffffffff";
       btn3.style.color="#2c08ddff";
       btn4.style.color="#ffffffff";

        upcoming=data.results;
        showUpcoming();

    }catch(error){
        console.log("error"+ error);
    }finally{
        spinner=false;
        updateSpinner();
    }
}

function showUpcoming(){
    const movieCont=document.getElementById("movies");
    const template2=document.getElementById("movie-template");
    movieCont.innerHTML="";

  
    const currentUser = localStorage.getItem("currentUser");
    
    upcoming.forEach(movie=>{
        const list=template2.content.cloneNode(true);
        list.querySelector("img").src="https://image.tmdb.org/t/p/w500" + movie.poster_path;
        list.querySelector(".card-title").textContent=movie.title;
        list.querySelector(".overview").textContent = movie.overview; 
        list.querySelector(".rating").textContent = "Release date: " + movie.release_date;

        movieCont.appendChild(list);
    });
}

function sumUp(movie) {
    const modal3 = document.getElementById("overview");
    console.log(movie);
    modal3.querySelector(".modal-title").textContent=movie.title;
    modal3.querySelector(".modal-body p").textContent = movie.overview;

    const modal = new bootstrap.Modal(modal3);
    modal.show();
}



function saveUsersLogin(username){ 
    let allUsers = JSON.parse(localStorage.getItem("users")) || [];
    const existUser=allUsers.find(u=>u.username==username);
    if(!existUser){
        alert("no username found");
        return;
    }
    localStorage.setItem("currentUser",username);
    alert("you have been logged in");
    userList();
}

function saveUserCreateAccount(username) {
    username = username.trim().toLowerCase();
    if (!username) {
        alert("Πληκτρολόγησε ένα όνομα χρήστη!");
        return false;
    }

    let allUsers = JSON.parse(localStorage.getItem("users")) || [];
    const existUser = allUsers.find(u => u.username === username);

    if (existUser) {
        existUser.loggedIn = true;
    } else {
        allUsers.push({ username: username, loggedIn: true });
    }

    localStorage.setItem("users", JSON.stringify(allUsers));
    userList(); 
    alert("Ο χρήστης συνδέθηκε επιτυχώς!");
    return true;
}


function userList() {
    const usersList = document.getElementById("usersList");
    usersList.innerHTML = "";

    const allUsers = JSON.parse(localStorage.getItem("users")) || [];

    if (allUsers.length === 0) {
        const li = document.createElement("li");
        li.className = "list-group-item"; 
        li.textContent = "no people found.";
        usersList.appendChild(li);
        return;
    }

    allUsers.forEach((user, index) => {
        if (!user.username) return; 

        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";

        const nameSpan = document.createElement("span");
        nameSpan.textContent = user.username;

        if (user.loggedIn) {
            const onlineSpan = document.createElement("span");
            onlineSpan.style.color = "green";
            onlineSpan.textContent = " (online)";
            nameSpan.appendChild(onlineSpan);
        }

        const checkbox = document.createElement("input");
        checkbox.className = "form-check-input";
        checkbox.type = "checkbox";
        checkbox.id = "checkDefault" + index;

        nameSpan.style.cursor = "pointer";
        nameSpan.addEventListener("click", () => {
            switchUser(user.username);
        });

        li.appendChild(nameSpan);
        li.appendChild(checkbox);
        usersList.appendChild(li);
    });
}



function deleteLogin() {
    const usersList = document.getElementById("usersList");
    let users = JSON.parse(localStorage.getItem("users")) || [];

    const checkedBoxes = usersList.querySelectorAll("input[type='checkbox']:checked");

    checkedBoxes.forEach(box => {
        const nameSpan = box.previousElementSibling; 
        if (nameSpan) {
            const name = nameSpan.textContent.trim();
            users = users.filter(u => u.username !== name);
        }
    });

    localStorage.setItem("users", JSON.stringify(users));
    userList();
}


window.addEventListener("load", () => {


    let allUsers = JSON.parse(localStorage.getItem("users")) || [];

    if (allUsers.length === 0) {
        allUsers = []; 
    } else {
        allUsers = allUsers.map(u => ({ username: u.username, loggedIn: false, favorites: u.favorites || [] }));
    }

    localStorage.setItem("users", JSON.stringify(allUsers));

 

    allGenres();
    userList();
});



function addFavorites(){
    
    document.getElementById("favoritesContainer").style.display="block";

    const currentUser = localStorage.getItem("currentUser");
    const allUsers = JSON.parse(localStorage.getItem("users")) || [];
    const user = allUsers.find(u => u.username === currentUser);

    const btn1=document.getElementById("trend1");
    const btn2=document.getElementById("trend2");
    const btn3=document.getElementById("trend3");
    const btn4=document.getElementById("addFavorites");
    btn1.style.color="#ffffffff";
    btn2.style.color="#ffffffff";
    btn3.style.color="#ffffffff";
    btn4.style.color="#2c08ddff";

    const container = document.getElementById("favoritesContainer");
    container.innerHTML = "";


    if (!user || !user.favorites || user.favorites.length === 0) {
        const li=document.createElement("li");
        li.className="list-group-item";
        li.textContent = "You haven't added any favorite movies";
        container.appendChild(li);
        return;
    }

    const li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";
    li.style.backgroundColor = "#000000ff";
    li.style.color="#ffffff"
    
    const title = document.createElement("strong");
    title.textContent = "⭐ Your Favorite Movies:";

   
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "btn-close";
    closeBtn.setAttribute("aria-label", "Close");
    closeBtn.onclick = () => {
    document.getElementById("favoritesContainer").style.display = "none";
    };

    
    li.appendChild(title);
    li.appendChild(closeBtn);

    
    container.appendChild(li);

    user.favorites.forEach(movie => {
        const li=document.createElement("li");
        li.className="list-group-item";
        li.textContent=movie.title;
        li.style.backgroundColor = "#000000ff";
        li.style.color="#ffffff"
        container.appendChild(li);
    });
}

function switchUser(username) {
    let allUsers = JSON.parse(localStorage.getItem("users")) || [];
    
    allUsers.forEach(u => u.loggedIn = false);
    
    
    const selectedUser = allUsers.find(u => u.username === username);
    if (selectedUser) {
        selectedUser.loggedIn = true;
        localStorage.setItem("currentUser", username);
        localStorage.setItem("users", JSON.stringify(allUsers));
        
        document.getElementById("helloUser").textContent = "Welcome, " + username;
        document.getElementById("profil").style.display = "block";
             
        getMovies(1);       
        updateHeartsAfterLogin(username);
        
        userList();
    }
}
function updateHeartsAfterLogin(username) {
    const hearts = document.querySelectorAll(".hearts");
    hearts.forEach(h => h.style.display = "block"); 

    const allUsers = JSON.parse(localStorage.getItem("users")) || [];
    const user = allUsers.find(u => u.username === username);
    
    if (!user || !user.favorites) return;
    
    console.log("Updating hearts for user:", username, "Favorites:", user.favorites);

    
    hearts.forEach(heart => {
      
        const card = heart.closest('.card');
        if (card) {
            const movieTitle = card.querySelector('.card-title').textContent;
            const isFavorite = user.favorites.find(fav => fav.title === movieTitle);
            
            if (isFavorite) {
                heart.style.fill = "red";
                console.log("Setting red heart for:", movieTitle);
            } else {
                heart.style.fill = "";
                console.log("Setting empty heart for:", movieTitle);
            }
        }
    });
}

function updateSpinner(){
    const spinner2=document.getElementById("loadingSpinner");
    if(spinner==false){
        spinner2.style.display="none";
    }else{
        spinner2.style.display="block";
    }

}