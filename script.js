const movies = [
  {
    title: "Inception",
    genre: "Sci-Fi",
    rating: 9,
    year: 2010,
    poster: "1.png",
    description: "A thief steals secrets through dream-sharing. Mind-bending adventure.",
    reviews: []
  },
  {
    title: "Avengers: Endgame",
    genre: "Action",
    rating: 8.5,
    year: 2019,
    poster:"2.png",
    description: "The Avengers assemble to undo Thanos' actions. Epic battles.",
    reviews: []
  },
  {
    title: "The Dark Knight",
    genre: "Action",
    rating: 9.1,
    year: 2008,
    poster: "3.png",
    description: "Batman faces the Joker. Chaos in Gotham.",
    reviews: []
  },
  {
    title: "Joker",
    genre: "Drama",
    rating: 8.4,
    year: 2019,
    poster: "4.png",
    description: "A troubled comedian descends into chaos. Society and trauma.",
    reviews: []
  },
  {
    title: "Parasite",
    genre: "Drama",
    rating: 8.6,
    year: 2019,
    poster: "5.png",
    description: "A poor family schemes to infiltrate a wealthy household. Class struggle.",
    reviews: []
  },
  {
    title: "The Hangover",
    genre: "Comedy",
    rating: 7.7,
    year: 2009,
    poster: "6.png",
    description: "Three friends wake after a Vegas party. Hilarious misadventures.",
    reviews: []
  },
  {
    title: "Get Out",
    genre: "Horror",
    rating: 7.7,
    year: 2017,
    poster: "7.png",
    description: "A young man visits his girlfriend's family. Disturbing secrets unfold.",
    reviews: []
  },
  {
    title: "Interstellar",
    genre: "Sci-Fi",
    rating: 8.6,
    year: 2014,
    poster: "8.png",
    description: "Explorers travel through a wormhole. Humanity's survival.",
    reviews: []
  },
  {
    title: "The Notebook",
    genre: "Romance",
    rating: 7.8,
    year: 2004,
    poster: "9.png",
    description: "Young couple fall in love but face separation. Heartfelt story.",
    reviews: []
  },
  {
    title: "Pride & Prejudice",
    genre: "Romance",
    rating: 8.2,
    year: 2005,
    poster: "10.png",
    description: "Elizabeth Bennet meets Mr. Darcy. Sparks fly.",
    reviews: []
  },
  {
    title: "La La Land",
    genre: "Romance",
    rating: 8,
    year: 2016,
    poster: "11.png",
    description: "A jazz musician and actress fall in love. Dreams vs love.",
    reviews: []
  },
  {
    title: "Gladiator",
    genre: "Action",
    rating: 8.5,
    year: 2000,
    poster: "12.png",
    description: "A Roman general seeks revenge. Epic battles and honor.",
    reviews: []
  }
];

const moviesContainer = document.getElementById("movies-container");
const searchInput = document.getElementById("search");
const genreFilter = document.getElementById("genre-filter");
const yearFilter = document.getElementById("year-filter");
const sortFilter = document.getElementById("sort-filter");
const modal = document.getElementById("movie-modal");
const modalTitle = document.getElementById("modal-title");
const modalGenreYear = document.getElementById("modal-genre-year");
const modalDescription = document.getElementById("modal-description");
const modalRating = document.getElementById("modal-rating");
const modalPoster = document.getElementById("modal-poster");
const reviewList = document.getElementById("review-list");
const newReview = document.getElementById("new-review");
const userRatingInput = document.getElementById("user-rating");
const infoPopup = document.getElementById("info-popup");
const updatesPopup = document.getElementById("updates-popup");

let currentMovieIndex = null;
let wishlist = [];

const years = [...new Set(movies.map(m=>m.year))].sort((a,b)=>b-a);
years.forEach(y=>{
  const option = document.createElement("option");
  option.value = y;
  option.textContent = y;
  yearFilter.appendChild(option);
});

function renderMovies(movieList){
  moviesContainer.innerHTML="";
  movieList.forEach((movie,index)=>{
    const card = document.createElement("div");
    card.className="movie-card";
    card.innerHTML=`
      <img src="${movie.poster}" alt="${movie.title}">
      <div class="movie-info">
        <h3>${movie.title}</h3>
        <p>Genre: ${movie.genre}</p>
        <p>Rating: ${movie.rating}</p>
        <p>Year: ${movie.year}</p>
      </div>
      <button class="wishlist-btn">${wishlist.includes(index)?'Remove from Wishlist':'Add to Wishlist'}</button>
    `;
    card.querySelector(".wishlist-btn").addEventListener("click",(e)=>{
      e.stopPropagation();
      if(wishlist.includes(index)){ wishlist = wishlist.filter(i=>i!==index); }
      else{ wishlist.push(index); }
      renderMovies(filterAndSortMovies(false));
    });
    card.addEventListener("click",()=>openModal(index));
    moviesContainer.appendChild(card);
  });
}

function viewWishlist(){ renderMovies(wishlist.map(i=>movies[i])); }
function openModal(index){
  currentMovieIndex=index;
  const m=movies[index];
  modalTitle.textContent=m.title;
  modalGenreYear.textContent=`${m.genre} | ${m.year}`;
  modalDescription.textContent=m.description;
  modalRating.textContent=m.rating;
  modalPoster.src=m.poster;
  renderReviews();
  modal.style.display="flex";
}
function closeModal(){ modal.style.display="none"; }
function renderReviews(){
  reviewList.innerHTML="";
  const m=movies[currentMovieIndex];
  if(m.reviews.length===0){ reviewList.innerHTML="<p>No reviews yet.</p>"; }
  else{ m.reviews.forEach(r=>{ const d=document.createElement("div"); d.className="review-item"; d.textContent=r; reviewList.appendChild(d); }); }
  newReview.value=""; userRatingInput.value="";
}
function addReview(){
  const t=newReview.value.trim();
  if(t && currentMovieIndex!==null){ movies[currentMovieIndex].reviews.push(t); renderReviews(); }
}
function submitUserRating(){
  const val=parseFloat(userRatingInput.value);
  if(val>=1 && val<=10 && currentMovieIndex!==null){
    movies[currentMovieIndex].rating=val;
    renderMovies(filterAndSortMovies(false));
    modalRating.textContent=val;
  }
}
function filterAndSortMovies(render=true){
  let filtered=movies.filter(m=> (genreFilter.value==="all" || m.genre===genreFilter.value) && (yearFilter.value==="all" || m.year==yearFilter.value) && m.title.toLowerCase().includes(searchInput.value.toLowerCase()));
  if(sortFilter.value==="high") filtered.sort((a,b)=>b.rating-a.rating);
  if(sortFilter.value==="low") filtered.sort((a,b)=>a.rating-b.rating);
  if(render) renderMovies(filtered);
  return filtered;
}
function showInfo(){
  infoPopup.innerHTML="🎉 Offer: 50% OFF Premium Subscription!<br>🍿 Free Popcorn for Top 10 Subscribers!";
  infoPopup.style.display="block";
  setTimeout(()=>{ infoPopup.style.display="none"; },4000);
}
function showUpdates(){
  updatesPopup.innerHTML="🔔 Update: Added 7+ Romance & Sci-Fi Movies!<br>✨ New Trailers Released Today!";
  updatesPopup.style.display="block";
  setTimeout(()=>{ updatesPopup.style.display="none"; },4000);
}

searchInput.addEventListener("input", filterAndSortMovies);
genreFilter.addEventListener("change", filterAndSortMovies);
yearFilter.addEventListener("change", filterAndSortMovies);
sortFilter.addEventListener("change", filterAndSortMovies);
window.onclick=function(e){ if(e.target===modal) closeModal(); }

renderMovies(movies);