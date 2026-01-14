import dayjs from "dayjs"

import { scheduleNew } from "../../services/schedule-new"
const form = document.querySelector("form")
const clientName = document.getElementById("client")
const selectedDate = document.getElementById("date")


const inputToday = dayjs(new Date()).format("YYYY-MM-DD")

// Carrega a data atual

selectedDate.value = inputToday

//Define a data minima sendo a data atual

selectedDate.min = inputToday

form.onsubmit = async (event) => {
  event.preventDefault()

  try {
    const name = clientName.value.trim()
    
    if(!name){
      return alert("Informe o nome do cliente!")
    }

    const hourSelected = document.querySelector(".hour-selected")
    
    if(!hourSelected) {
      return alert("Selecione a hora.")
    }

    const [hour] = hourSelected.innerText.split(":")
    console.log(hour)

    const when = dayjs(selectedDate.value).add(hour, "hour")
    console.log(when)

    const id = new Date().getTime()

    await scheduleNew({
      id,
      name,
      when,
    })

  } catch (error) {
    alert("Não foi possivel realizar o pagamento.")
    console.log(error)
  }
}