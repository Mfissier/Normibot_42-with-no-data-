const editJsonFile = require("edit-json-file");
const fs = require("fs");

async function ft_check_mail_user(message)
{
    const regex = new RegExp(/(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])/);
    if (message.channel.name != '『👋』mail')
        return;
    let fileuser = editJsonFile(`${__dirname}/../../../data/users/users.json`);
    const args = message.content.split(/ +/g);
    if(args[0].match(regex) == null) {
        message.channel.send("**Mail invalide**").then((msg) => {
            setTimeout(() => msg.delete(), 5000);
        })
        message.delete();
        return ;
    } else {
        message.channel.send("**Mail valide et enregistré !**").then((msg) => {
            setTimeout(() => msg.delete(), 5000);
        });
        let idmap_user = fileuser.data.users.map(elem => elem.id);
        let index = idmap_user.indexOf(message.member.id);
        if (index == -1) {
            message.channel.send("**Erreur : Je ne t'ai pas trouvé. Tu vas être redirigé dans 5 secondes !**").then((msg) => {
                setTimeout(() => msg.delete(), 5000);
                //redirection !
            });
            return ;
        }
        fileuser.data.users[index].mail = "" + args[0];
        fileuser.data.users[index].check_mail = false;
        fileuser.save();
    }
    message.delete();
    // message.delete();
}

exports.ft_check_mail_user = ft_check_mail_user;