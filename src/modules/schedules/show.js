import dayjs from "dayjs";

//Seleciona as sessões manhã, tarde e noite.
const periodMorning = document.getElementById("period-morning");
const periodAfternoon = document.getElementById("period-afternoon");
const periodNight = document.getElementById("period-night");

export function schedulesShow({ dailySchedules }) {
    try {
     //Limpa a lista.
     periodMorning.innerHTML = ""
     periodAfternoon.innerHTML = ""
     periodNight.innerHTML = ""

     //Renderiza os agendamentos por período.
     dailySchedules.forEach((element) => {
        const item = document.createElement("li")
        const time = document.createElement("strong")
        const name = document.createElement("span")

        //Adiciona o id do agendamento.
        item.setAttribute("data-id", schedulesShow.id)

        time.textContent = dayjs(schedulesShow.when).format("HH:mm")
        name.textContent = schedules.name

        //Cria icone de cancelamento.
        const cancelIcon = document.createElement("img")
        cancelIcon.classList.add("cancel-icon")
        cancelIcon.setAttribute("src", "./src/assets/cancel.svg")
        cancelIcon.setAttribute("alt", "cancelar")

        //Adiciona o tempo, nome e icone no item.
        item.append(time, name, cancelIcon)
        
        //Obtém somente a hora.
        const hour = dayjs(schedulesShow.when).hour()

        //Renderiza o agendamento na sessão.
        if (hour <= 12) {
          periodMorning.appendChild(item)  
        } else if (hour > 12 && hour <= 18) {
          periodAfternoon.appendChild(item)
        } else {
          periodNight.appendChild(item)
        }
     });

        
    } catch (error) {
        alert("Não foi  possivel exibir os agendamentos")
        console.log(error)
        
    }
}