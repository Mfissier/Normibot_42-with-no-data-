const editJsonFile = require("edit-json-file");
const fs = require("fs");
const { ft_create_data_users } = require("../../data/data_management_src/ft_data_users");

async function fun_data_register_user(member)
{
    await ft_create_data_users(member).then(() => {
        let file = editJsonFile(`${__dirname}/../../data/users/users.json`);
            if (member.nickname === null)
        	file.data.users.find(elem => elem.id == member.id).nickname = member.user.username;
  	    else
        	file.data.users.find(elem => elem.id == member.id).nickname = member.nickname;
        file.save();
    });
}

async function fun_valid_user(member)
{
    file = editJsonFile(`${__dirname}/../../data/users/users.json`);
    let path = `${__dirname}/../../data/users/users.json`;
    let pseudo;
    if (member.nickname === null)
       	pseudo = member.user.username;
    else
        pseudo = member.nickname;
    fs.lstat(path , (err) => {
        if(err) {
            console.log("Exit programm, path not good in data users !\n=> [fun_create_data_users]");
            process.exit(1);
        }
    });
    if (Object.keys(file.data).length === 0) 
        return (fun_data_register_user(member));
    if (file.data.users.find(elem => elem.id == member.id) == undefined) {
        fun_data_register_user(member);
    } else {
        file.data.users.find(elem => elem.id == member.id).nickname = pseudo;
        file.save();
    }
}
exports.fun_valid_user = fun_valid_user;
