const editJsonFile = require("edit-json-file");
const fs = require("fs");

async function ft_fill_data(member, file)
{
	let pseudo;
        if (member.nickname === null)
       		pseudo = member.user.username;
  	else
       		pseudo = member.nickname;
    await file.append("users" , {
//PROFIL__________
            id : member.id,
            name : "" + member.user.username,
            nickname : "" + pseudo,
            mail : "",
            date_register : new Date(),
//CHECK_FOR_INTRA____
            intra_check_profil_statut : false,
//FORTUTO____
            check_mail_tuto : false,
//FORENDTUTO____
            check_mail_staff : false,
//IFUSERNEEDHELP___
            ticket_statut : false,
            ticket_resolve_statut : false,
            ticket_bug_statut : false,
//IF USER PISCINE NO CHOICE___
            frileux_statut: false,
//IF USER piscine don't start piscine___
            deserteur_statut : false,
//IF USER OFFICIEL PISCINE___
            piscineux_statut_offi : false,
//PISCINE CHOICE
            piscine_choice : -1
        }
    );
    await file.save();
}

async function ft_create_data_users(member) {
    file = editJsonFile(`${__dirname}/../../data/users/users.json`);
    let path = `${__dirname}/../../data/users/users.json`;
    fs.lstat(path , (err) => {
        if(err) {
            console.log("Exit programm, path not good in data users !\n=> [fun_create_data_users]");
            process.exit(1);
        }
    });
    if (Object.keys(file.data).length === 0) {
        ft_fill_data(member, file);
        return ;
    }
    if (file.data.users.find(element => element.id == member.id)) //-> Second pool in Angouleme, message ?
    {
        return ;
    }
        
    ft_fill_data(member, file);
    file.save();
}
exports.ft_create_data_users = ft_create_data_users;
