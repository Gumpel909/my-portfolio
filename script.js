let count = 0;
const counterButton = document.getElementById("counterBtn");
const result = document.getElementById("result");

counterButton.addEventListener("click", function () {
    count++;
    console.log(count);
    result.textContent = count;
});
