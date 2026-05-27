// FILTER GALLERY

const filterButtons = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active class
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active class
        button.classList.add("active");

        const filterValue = button.getAttribute("data-filter");

        galleryItems.forEach(item => {

            if(filterValue === "all"){

                item.style.display = "block";

            }
            else if(item.classList.contains(filterValue)){

                item.style.display = "block";

            }
            else{

                item.style.display = "none";

            }

        });

    });

});


// POPUP MODAL

const modal = document.querySelector(".modal");
const modalImg = document.querySelector(".modal-img");
const closeBtn = document.querySelector(".close-btn");

galleryItems.forEach(item => {

    const image = item.querySelector("img");

    image.addEventListener("click", () => {

        modal.style.display = "flex";

        modalImg.src = image.src;

    });

});


// CLOSE BUTTON

closeBtn.addEventListener("click", () => {

    modal.style.display = "none";

});


// CLOSE MODAL WHEN CLICKING OUTSIDE IMAGE

modal.addEventListener("click", (e) => {

    if(e.target !== modalImg){

        modal.style.display = "none";

    }

});