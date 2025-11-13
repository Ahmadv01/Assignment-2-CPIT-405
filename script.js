const generateBtn = document.getElementById("generate-btn");
const userImage = document.getElementById("user-image");
const userName = document.getElementById("user-name");
const userEmail = document.getElementById("user-email");
const userLocation = document.getElementById("user-location");

async function fetchUser() {
  const response = await fetch("https://randomuser.me/api");
  const data = await response.json();
  const user = data.results[0];

  userImage.src = user.picture.large;
  userName.textContent = `${user.name.first} ${user.name.last}`;
  userEmail.textContent = user.email;
  userLocation.textContent = `${user.location.city}, ${user.location.country}`;
}

// Fetch a user when page loads
fetchUser();

// Fetch a new user when button is clicked
generateBtn.addEventListener("click", fetchUser);
