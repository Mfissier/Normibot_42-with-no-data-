const editJsonFile = require("edit-json-file")
const fs = require("fs");

async function ft_fill_data(file)
{
    // ADD TIME EVENT !
    // Livre d'or apres exam !
    await file.append("" , 
        {
            date_piscine_start : "",
            date_livret_or : "",
            date_exam_00 : "",
            date_exam_01 : "",
            date_exam_02 : "",
            date_rush00 : "",
            date_rush01 : "",
            date_rush02 : "",
            date_bsq : "",
            id_channels : "",
            id_roles : "",
            nbr_candidat : 0,
            valide_statut : false,
            create_statut : true,
            edit_statut : false,
            Day : "",
            Month : "",
            Hours : 8,
            Minutes : 42,
            Year : "",
            id_candidat_inscrit : [],   
            name_candidat_inscrit : [],
            id_candidat_valide : [],
            name_candidat_valide : []
        }
    );
    await file.save();
}

async function ft_data_create_piscine() {

    file = editJsonFile(`${__dirname}/../../data/users/staff/candidat_piscine_select.json`);
    let path = `${__dirname}/../../data/users/staff/candidat_piscine_select.json`;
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