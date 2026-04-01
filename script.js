let btn = document.querySelector("#btn")
let fileInp = document.querySelector("#fileInp")


btn.addEventListener('click', function() {
        fileInp.click()
})

fileInp.addEventListener("change", (dets) => {
//      btn.textContent = dets.target.files[0].name
         const file = dets.target.files[0]
         if (file) {
                btn.textContent = file.name
         }
}) 