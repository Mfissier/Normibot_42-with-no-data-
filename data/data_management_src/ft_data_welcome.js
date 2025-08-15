const { Message } = require("discord.js");
const editJsonFile = require("edit-json-file");
const fs = require("fs");

async function ft_fill_data(file)
{
    await file.append("welcome" , {
            id_roles_pseudo : "",
            name_roles_pseudo : "",

            id_roles_mail : "",
            name_roles_mail : "",

            id_roles_validation : "",
            name_roles_validation : "",

            id_roles_a_toi_de_choisir : "",
            name_roles_a_toi_de_choisir : "",

            id_channel_pseudo : "",
            name_channel_pseudo : "",

            id_channel_mail : "",
            name_channel_mail : "",

            id_channel_validation : "",
            name_channel_validation : "",

            id_channel_a_toi_de_choisir : "",
            name_channel_a_toi_de_choisir : ""
        }
    );
    await file.save();
}

async function ft_create_data_welcome(guild) {
    let path = `${__dirname}/../../data/welcome/welcome.json`;
    file = editJsonFile(path);
    fs.lstat(path , (err) => {
        if(err) {
            console.log("Exit programm, path not good in data users !\n=> [ft_create_data_welcome]");
            process.exit(1);
        }
    });
    if (Object.keys(file.data).length === 0) {
        ft_fill_data(file);
        return ;
    }
}
exports.ft_create_data_welcome = ft_create_data_welcome;