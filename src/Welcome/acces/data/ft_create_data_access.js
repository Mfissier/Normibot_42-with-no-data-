const editJsonFile = require("edit-json-file")
const fs = require("fs");

async function ft_fill_data(file, data_user)
{
    //console.log(data_user)
    await file.append("access_server" , 
        {
            id : data_user.id,
            name : data_user.nickname,
            mail : data_user.mail,
            frileux_statut : data_user.frileux_statut,
            piscine_choice : data_user.piscine_choice
        }
    );
    await file.save();
}

async function ft_create_data_access(data_user) {
    file = editJsonFile(`${__dirname}/menu_user_access.json`);
    let path = `${__dirname}/menu_user_access.json`;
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
        ft_fill_data(file, data_user);
}
exports.ft_create_data_access = ft_create_data_access;