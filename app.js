const btn = document.querySelector("#generate-btn");

btn.addEventListener("click", function() {
  fetch("https://randomuser.me/api/")
    .then(function(response) {
      return response.json();
    })
    .then(function(data) {
      const user = data.results[0];

      document.querySelector("img").src = user.picture.large;
      document.querySelector("h2").textContent = user.name.first + " " + user.name.last;
      document.querySelector("#email").textContent = user.email;
      document.querySelector("#phone").textContent = user.phone;
      document.querySelector("#location").textContent = user.location.city + "," + user.location.state;
    });
});