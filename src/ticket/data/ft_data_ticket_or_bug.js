const editJsonFile = require("edit-json-file");
const fs = require("fs");

async function ft_fill_data(idmember, file)
{
    const date = new Date();
    const dateFr = date.toLocaleDateString('fr-FR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    const heureFr = date.toLocaleTimeString('fr-FR', {
        hour: 'numeric',
        minute: 'numeric'
    });
    let date_msg = "";
    date_msg += dateFr + " à " + heureFr;
    await file.append("ticket_or_bug" , {
            id: idmember,
            idchannel : "",
            idmsgmenu: "",
            nickname: "",
            titre: "",
            txt: "",
            date : date_msg,
            txt_solve : "",
            close_statut: false,
            solve_statue : false,
            ticket_statut: false,
            titre_statut: false,
            txt_statut : false,
            solve_statue : false,
            choix_ticket_statut: false,  
            choix_bug_statut: false,  
            choix_ticket_perso: false, 
            choix_ticket_urgent: false, 
            choix_ticket_administratif: false, 
            choix_ticket_pedago: false, 
            choix_ticket_event: false,  
            staff_to_send : false,  
            staff_statut : false,
            staff_channel_id : "",
            staff_id : ""
        }
    );
    await file.save();
}

async function ft_create_data_ticket_or_bug(id) {
    let path = `${__dirname}/ticket_or_bug.json`;
    file = editJsonFile(path);
    fs.lstat(path , (err) => {
        if(err) {
            console.log("Exit programm, path not good in data users !\n=> [fun_create_data_ticket_or_bug]");
            process.exit(1);
        }
    });
    if (Object.keys(file.data).length === 0) {
        ft_fill_data(member, file);
        return ;
    }
    ft_fill_data(id, file);
    file.save();
}
exports.ft_create_data_ticket_or_bug = ft_create_data_ticket_or_bug;