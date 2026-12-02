import { schedulesDay } from "./load.js"
import { scheduleCancel } from "../../services/schedule-cancel"

const periods = document.querySelectorAll(".period")

//Gera evento de clique para cada periodo.
periods.forEach((period) => {
    //Captura o evento de clique no icon.
    period.addEventListener("click", async(event) => {
      if (event.target.classList.contains("cancel-icon")){
        //Obtem a li pai do elemento clicado.
        const item = event.target.closest("li")

        //Pega o id do agendamento para remover.
        const { id } = item.dataset
        
        //Confirmar que o id foi selecionado.
        if ( id ) {
            //Confirma se deseja cancelar.
          const isConfirm = confirm(
             "Tem certeza que deseja cancelar o agendamento ??"
            )
           
          
          if (isConfirm) {
             //Faz requisição na API.
             await scheduleCancel({ id })

             //Recarrega os agendamentos.
             schedulesDay()
            }
          
        }
      }
    })
})