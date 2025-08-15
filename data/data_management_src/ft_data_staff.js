const editJsonFile = require("edit-json-file");
const fs = require("fs");

async function ft_fill_data(member, file)
{
    await file.append("staff" , {
            id : "" + member.id,
            name : "" + member.name
        }
    );
    await file.save();
}

async function ft_create_data_staff(member) {
    let path = `${__dirname}/../../data/users/staff/staff.json`;
    file = editJsonFile(path);
    fs.lstat(path , (err) => {
        if(err) {
            console.log("Exit programm, path not good in data users !\n=> [fun_create_data_staff]");
            process.exit(1);
        }
    });
    if (Object.keys(file.data).length === 0) {
        ft_fill_data(member, file);
        return ;
    }
    if (file.data.users.find(element => element.id == member.id)) //-> Second pool in Angouleme, message ?
        return ;
    ft_fill_data(member, file);
    file.save();
}
exports.ft_create_data_staff = ft_create_data_staff;