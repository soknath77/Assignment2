let col_btn = document.querySelectorAll(".btn-col");
let col_item = document.querySelectorAll(".collection-item");

col_btn.forEach((btn,index) => {
   btn.addEventListener("click",(e) => {
      col_btn.forEach((col_bt,ind) => {
         col_bt.classList.remove("btn");
      })
      e.target.classList.add("btn");
      let data_btn = btn.getAttribute("data-btn");
      col_item.forEach((col,inde) => {
         if (col.getAttribute("data-item") == data_btn || data_btn == "all") {
            col.classList.remove("hide")
         } else {
            col.classList.add("hide");
         }
      })
   })
})

// Nav Bar
let ul = document.querySelector("ul");
let burger_icon = document.querySelector(".burger_icon");

burger_icon.addEventListener("click", () => {
   if (burger_icon.classList.contains("fa-bars")) {
      burger_icon.classList.add("fa-xmark");
      burger_icon.classList.remove("fa-bars");
      ul.classList.add("active");
   } else {
      burger_icon.classList.remove("fa-xmark");
      burger_icon.classList.add("fa-bars");
      ul.classList.remove("active");
   }
})

const buyBtns = document.querySelectorAll(".show-btn");
const modal = document.getElementById("buyModal");
const closeModal = document.getElementById("closeModal");

const modalImg = document.getElementById("modalImg");
const modalTitle = document.getElementById("modalTitle");
const modalSubtitle = document.getElementById("modalSubtitle");
const modalPrice = document.getElementById("modalPrice");

buyBtns.forEach(btn => {
   btn.addEventListener("click", () => {
      const card = btn.closest(".col");

      modalImg.src = card.querySelector("img").src;
      modalTitle.innerText = card.querySelector(".heading-three").innerText;
      modalSubtitle.innerText = card.querySelector(".sub-heading").innerText;
      modalPrice.innerText = card.querySelector(".show-price").innerText;

      modal.classList.add("active");
   });
});

closeModal.addEventListener("click", () => {
   modal.classList.remove("active");
});

modal.addEventListener("click", (e) => {
   if(e.target === modal){
      modal.classList.remove("active");
   }
});

const confirmBtn = document.getElementById("confirmBtn");
const productStep = document.querySelector(".step-product");
const payStep = document.querySelector(".step-pay");

confirmBtn.addEventListener("click", () => {
   productStep.classList.remove("active");
   payStep.classList.add("active");
});
