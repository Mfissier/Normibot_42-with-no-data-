const editJsonFile = require("edit-json-file");
const fs = require("fs");

async function ft_fill_data(file)
{
    await file.append("roles" , {
            piscineux : "",
            frilleux : "",
            deserteur : "",
            staff : "",
            soutien : ""
        }
    );
    await file.save();
}

async function ft_create_data_roles() {
    let path = `${__dirname}/../../data/serveur/roles.json`;
    file = editJsonFile(path);
    fs.lstat(path , (err) => {
        if(err) {
            console.log("Exit programm, path not good in data users !\n=> [ft_create_data_roles]");
            process.exit(1);
        }
    });
    if (Object.keys(file.data).length === 0) {
        ft_fill_data(file);
        return ;
    }
}
exports.ft_create_data_roles = ft_create_data_roles;