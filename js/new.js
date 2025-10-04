// vedio
jarallax(document.querySelectorAll('.jarallax'), {
    speed: 0.5
});

const video = document.querySelector('.jarallax video');
if (video) {
    video.playbackRate = 0.5; // Half speed
}
// about


    document.addEventListener("DOMContentLoaded", function () {
            const buttons = document.querySelectorAll('#pills-tab button');
    const imageContainer = document.querySelector('.image-container');

            buttons.forEach(btn => {
        btn.addEventListener('shown.bs.tab', function () {
            let newImage = btn.getAttribute('data-image');
            imageContainer.style.backgroundImage = `url(${newImage})`;
            imageContainer.style.backgroundPosition = "center";
            imageContainer.style.backgroundSize = "cover";
        });
            });
        });



const profilePic = document.getElementById("profile-pic");
const uploadInput = document.getElementById("upload-profile");
const changeBtn = document.getElementById("change-btn");

// Open file dialog when ✎ button is clicked
changeBtn.addEventListener("click", () => {
    uploadInput.click();
});

// Preview selected image + upload to PHP
uploadInput.addEventListener("change", function() {
    const file = this.files[0];
    if (file) {
        // Preview immediately
        const reader = new FileReader();
        reader.onload = function(e) {
            profilePic.src = e.target.result;
        };
        reader.readAsDataURL(file);

        // Send file to server (upload.php)
        const formData = new FormData();
        formData.append("profileImage", file);

        fetch("upload.php", {
            method: "POST",
            body: formData
        })
        .then(res => res.text())
        .then(data => {
            console.log("Server Response:", data);
        })
        .catch(err => console.error("Upload Error:", err));
    }
});

// corousel image
  var myCarousel = document.querySelector('#imageCarousel');
  var carousel = new bootstrap.Carousel(myCarousel, {
    interval: 3000,   // 3 seconds
    ride: 'carousel'
  });

// car thumbnail
