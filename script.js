const days = document.querySelector(".days")
const hours = document.querySelector(".hours")
const minutes = document.querySelector(".minutes")
const secondes = document.querySelector(".secondes")
function timer(){
      const nbDays = days.querySelector(".nbValue")
      const nbHours = hours.querySelector(".nbValue")
      const nbMinutes = minutes.querySelector(".nbValue")
      const nbSecondes = secondes.querySelector(".nbValue")
      console.log(nbSecondes.textContent)
      const interval = setInterval(()=>{
             if(parseInt(nbSecondes.textContent) !== 0){
                nbSecondes.textContent = parseInt(nbSecondes.textContent) - 1
            }else if(parseInt(nbMinutes.textContent)!== 0){
                nbMinutes.textContent = parseInt(nbMinutes.textContent) -1
                nbSecondes.textContent = "59"
            }else if(parseInt(nbHours.textContent)  !== 0){
                nbHours.textContent = parseInt(nbHours.textContent) - 1
                nbSecondes.textContent = "59"
                nbMinutes.textContent = "59"
            }else if(parseInt(nbDays.textContent)  !== 0){
                nbSecondes.textContent = "59"
                nbMinutes.textContent = "59"
                nbHours.textContent = "24"
                nbDays.textContent = parseInt(nbDays.textContent) -1
            }else{
                clearInterval(interval)
            }
        },1000)
}
timer()