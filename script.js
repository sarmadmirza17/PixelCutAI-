// Elements
const imageInput = document.getElementById("imageInput");
const beforeImage = document.getElementById("beforeImage");
const afterImage = document.getElementById("afterImage");
const removeBtn = document.getElementById("removeBtn");
const downloadBtn = document.getElementById("downloadBtn");

let uploadedImage = "";

// Upload Preview
imageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        uploadedImage = e.target.result;

        beforeImage.src = uploadedImage;

        afterImage.src = "";

    };

    reader.readAsDataURL(file);

});

// Fake AI Remove Button (Placeholder)
removeBtn.addEventListener("click", function () {

    if (!uploadedImage) {

        alert("Please upload an image first.");

        return;

    }

    removeBtn.disabled = true;
    removeBtn.innerHTML = "Removing Background...";

    setTimeout(() => {

        // Temporary placeholder
        afterImage.src = uploadedImage;

        removeBtn.disabled = false;
        removeBtn.innerHTML = "Remove Background";

        alert("AI integration will be added in the next step.");

    }, 2000);

});

// Download Image
downloadBtn.addEventListener("click", function () {

    if (!afterImage.src) {

        alert("No processed image found.");

        return;

    }

    const link = document.createElement("a");

    link.href = afterImage.src;

    link.download = "PixelCutAI.png";

    link.click();

});