// Getting the HTML elements
const countdownElement = document.getElementById('countdown')
const daysElement = document.getElementById('days')
const hoursElement = document.getElementById('hours')
const minutesElement = document.getElementById('minutes')
const secondsElement = document.getElementById('seconds')
const inputHoursElement = document.getElementById('inputHours')
const inputMinutesElement = document.getElementById('inputMinutes')
const inputSecondsElement = document.getElementById('inputSeconds')
const startButton = document.getElementById('startButton')

// Variabel countDownInterval
let countdownInterval;

// function to start the timer
function startTimer() {
    let hours = parseInt(inputHours.value) || 0
    let minutes = parseInt(inputMinutes.value) || 0
    let seconds = parseInt(inputSeconds.value) || 0

    // convert setiap angka
    let totalTimeInSeconds = hours * 3600 + minutes * 60 + seconds

    // If no time is input, stop the function
    if (totalTimeInSeconds <= 0) {
        alert("Please enter a valid time.")
        return
    }
    // Clear the input after the timer starts
    inputHours.value = ''
    inputMinutes.value = ''
    inputSeconds.value = ''

    // Function to update time display for a sec
    countdownInterval = setInterval(() => {
        // calculate
        const days = Math.floor(totalTimeInSeconds/86400)
        const hours = Math.floor(totalTimeInSeconds % 86400 / 3600)
        const minutes = Math.floor((totalTimeInSeconds%3600)/60)
        const seconds = Math.floor((totalTimeInSeconds%60))

        // update the display
        daysElement.textContent = days.toString().padStart(2,'0')
        hoursElement.textContent = hours.toString().padStart(2,'0')
        minutesElement.textContent = minutes.toString().padStart(2,'0')
        secondsElement.textContent = seconds.toString().padStart(2,'0')

        // decres
        totalTimeInSeconds--

        // Stop the timer
        if(totalTimeInSeconds < 0){
            clearInterval(countdownInterval)
        alert("Time's up!")
        }
    }, 1000 //milisecond
)
}

// add eventlistener
startButton.addEventListener('click', ()=> {
    // stop any running timer
    clearInterval(countdownInterval)

    // Start new timer
    startTimer()
})

