let time = 25 * 60;

let timer;

const quotes = [

"✨ Focus on progress, not perfection.",

"📖 Every study session gets you closer to success.",

"🚀 Small steps every day lead to big achievements.",

"💡 Consistency is more important than intensity.",

"🌸 Keep going, your future self will thank you."

];

function updateDisplay(){

    let minutes = Math.floor(time / 60);

    let seconds = time % 60;

    seconds = seconds < 10
    ? '0' + seconds
    : seconds;

    document.getElementById('timer')
    .innerText =
    `${minutes}:${seconds}`;
}

function startTimer(){

    clearInterval(timer);

    timer = setInterval(() => {

        if(time > 0){

            time--;

            updateDisplay();

        }else{

            clearInterval(timer);

            alert("🎉 Study session complete!");

            randomQuote();
        }

    },1000);
}

function pauseTimer(){
    clearInterval(timer);
}

function resetTimer(){

    clearInterval(timer);

    time = 25 * 60;

    updateDisplay();
}

function toggleTheme(){

    document.body.classList.toggle('dark');
}

function randomQuote(){

    const random =
    Math.floor(Math.random() * quotes.length);

    document.getElementById('quote')
    .innerText = quotes[random];
}

updateDisplay();