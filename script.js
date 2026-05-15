const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const sourceLang = document.getElementById("sourceLang");
const targetLang = document.getElementById("targetLang");
const loading = document.getElementById("loading");
const count = document.getElementById("count");
const swapBtn = document.getElementById("swapBtn");


// Character Counter
inputText.addEventListener("input", () => {

    count.innerText = inputText.value.length;

});


// Translate Function
async function translateText(){

    let text = inputText.value.trim();

    if(text === ""){

        alert("Please enter text");

        return;
    }

    loading.style.display = "block";

    outputText.value = "";

    try{

        let url =
`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang.value}|${targetLang.value}`;

        let response = await fetch(url);

        if(!response.ok){

            throw new Error("API Failed");
        }

        let data = await response.json();

        console.log(data);

        if(data.responseData){

            outputText.value =
            data.responseData.translatedText;

        }
        else{

            outputText.value =
            "Translation not available";
        }

    }
    catch(error){

        console.log(error);

        alert("Translation failed");
    }

    loading.style.display = "none";
}


// Copy Function
function copyText(){

    if(outputText.value === ""){

        alert("No translated text");

        return;
    }

    navigator.clipboard.writeText(outputText.value);

    alert("Copied Successfully");
}


// Speak Function
function speakText(){

    let text = outputText.value;

    if(text.trim() === ""){

        alert("No translated text");

        return;
    }

    // Stop previous speech
    speechSynthesis.cancel();

    let speech =
    new SpeechSynthesisUtterance(text);

    let lang = targetLang.value;

    // Language codes
    if(lang === "te"){

        speech.lang = "te-IN";
    }

    else if(lang === "hi"){

        speech.lang = "hi-IN";
    }

    else if(lang === "fr"){

        speech.lang = "fr-FR";
    }

    else if(lang === "de"){

        speech.lang = "de-DE";
    }

    else if(lang === "es"){

        speech.lang = "es-ES";
    }

    else{

        speech.lang = "en-US";
    }

    // Better pronunciation settings
    speech.rate = 0.85;

    speech.pitch = 1;

    speech.volume = 1;

    // Get available voices
    let voices = speechSynthesis.getVoices();

    // Try to select matching voice
    let selectedVoice = voices.find(voice =>
        voice.lang.toLowerCase().includes(
            speech.lang.toLowerCase().split("-")[0]
        )
    );

    // Use matched voice
    if(selectedVoice){

        speech.voice = selectedVoice;
    }

    // Speak
    speechSynthesis.speak(speech);
}

// Clear Function
function clearText(){

    inputText.value = "";

    outputText.value = "";

    count.innerText = 0;
}


// Swap Languages
swapBtn.addEventListener("click", () => {

    let temp = sourceLang.value;

    sourceLang.value = targetLang.value;

    targetLang.value = temp;
});


// Load voices properly
window.speechSynthesis.onvoiceschanged = () => {

    speechSynthesis.getVoices();
};