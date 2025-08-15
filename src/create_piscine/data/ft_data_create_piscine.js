const editJsonFile = require("edit-json-file")
const fs = require("fs");

async function ft_fill_data(file)
{
    await file.append("piscine_create" , 
        {
            date_piscine_start : "",
            id_channels : "",
            id_role : "",
            nbr_candidat_inscrit : 0,
            nbr_candidat : 0,
            valide_statut : false,
            create_statut : true,
            edit_statut : false,
            start_statut : false,
            livre_or_statut : false,
            Day : "",
            Month : "",
            Hours : 8,
            Minutes : 42,
            Year : "",
            id_candidat_inscrit : [],   
            name_candidat_inscrit : [],
            mail_candidat_inscrit : [],
            menu_gestion_liste_name_frileux: [],
            menu_gestion_index_frileux_menu_name : 0,
            menu_gestion_name_frileux_buton_click: [],
            menu_gestion_liste_id_frileux : [],
            menu_gestion_liste_mail_frileux : [],
            menu_gestion_index_menu_name : 0,
            menu_gestion_name_button_click : "",
            id_candidat_valide: [],
            name_candidat_valide: [],
            mail_candidat_valide : [] 
        }
    );
    await file.save();
}

async function ft_data_create_piscine() {

    file = editJsonFile(`${__dirname}/../data/create_piscine.json`);
    let path = `${__dirname}/../data/create_piscine.json`;
    //console.log(file);
    fs.lstat(path , (err) => {
        if(err) {
            console.log("Exit programm, path not good in data users !\n=> [ft_data_create_piscine]");
            process.exit(1);
        }
    });
    if (Object.keys(file.data).length === 0) {
        ft_fill_data(file);
        return ;
    }
    else
        ft_fill_data(file);
}
exports.ft_data_create_piscine = ft_data_create_piscine;