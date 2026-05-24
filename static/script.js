const input = document.querySelector("#input");
const result = document.querySelector("#result");
const button = document.querySelector("#translate");
const swapBtn = document.querySelector("#swap-btn")
const sourceLang =
    document.querySelector("#source-lang")
const targetLang =
    document.querySelector("#target-lang")
const copyBtn =
    document.querySelector("#copy-btn")
const clearBtn =
    document.querySelector("#clear-btn")

const menuBtn =
    document.querySelector("#menu-btn");
const sidebar =
    document.querySelector("#sidebar");
const overlay =
    document.querySelector("#overlay");
const closeSidebar =
    document.querySelector("#close-sidebar");

let sourceCode = "ru";
let targetCode = "en";

button.addEventListener("click", async () => {
    const text = input.value.trim();

    if (!text) {
        result.value = "Enter text";
        return;
    }

    result.value = "Translating...";

    const response = await fetch("/translate", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            text: text,
            source: sourceCode,
            target: targetCode
        })
    });

    const data = await response.json();

    if (data.error) {
        result.value = data.error;
        return;
    }

    result.value = data.translated_text;
});

swapBtn.addEventListener("click", () => {

    const tempText = sourceLang.innerText;
    sourceLang.innerText = targetLang.innerText;
    targetLang.innerText = tempText;

    const tempCode = sourceCode;
    sourceCode = targetCode;
    targetCode = tempCode;

    const tempValue = input.value;
    input.value = result.value;
    result.value = tempValue;
})

copyBtn.addEventListener("click", async () =>{

    if(!result.value.trim()) {
        return;
    }

    await navigator.clipboard.writeText(result.value);

    copyBtn.innerText = "Copied!";

    setTimeout(() =>{
        copyBtn.innerText = "Copy";
    }, 1500);
})

clearBtn.addEventListener("click", () => {

    input.value = "";
    result.value = "";

});

menuBtn.addEventListener("click", () => {
    sidebar.classList.add("active");
    overlay.classList.add("active");
});

closeSidebar.addEventListener("click", () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
});

overlay.addEventListener("click", () => {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
});