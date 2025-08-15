Discord = require('discord.js');
const fs = require('fs');


async function ft_edit_txt_menu_access(msg)
{

    try {    
        BD_PISCINE = await JSON.parse(fs.readFileSync(__dirname + "/../../../create_piscine/data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        BD_ACCESS = await JSON.parse(fs.readFileSync(__dirname + "/../data/menu_user_access.json", "utf-8", (err, data)=>{if (err) return"Error";}));    
        //console.log(BD_ACCESS);
        let month = ["", "Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
        let txt = "```Il n'y a personne pour le moment !```";
        let choix_piscine = "";
        let bouton_display_menu = "";

        if (BD_ACCESS.index + 1 >= BD_ACCESS.access_server.length) {
            BD_ACCESS.index = 0;
        }
        if (BD_ACCESS.access_server.length != 0) {
            if (!BD_ACCESS.access_server[BD_ACCESS.index].piscine_choice)
                choix_piscine = "Frileux";
            else {
                if (BD_ACCESS.access_server[BD_ACCESS.index].piscine_choice) {
                    for (let i = 0; i < BD_PISCINE.piscine_create.length; i++) {
                        if (BD_PISCINE.piscine_create[i].date_piscine_start === BD_ACCESS.access_server[BD_ACCESS.index].piscine_choice)
                        {
                            choix_piscine = "Piscine de " + month[BD_PISCINE.piscine_create[i].Month];
                            break ;
                        }
                    }
                }
            }
            txt = "```" +BD_ACCESS.access_server[BD_ACCESS.index].name + "";
            txt += " (" +BD_ACCESS.access_server[BD_ACCESS.index].mail + " -> " + choix_piscine + " ) veut rentrer sur le serveur !```\n"
        }
        if (BD_ACCESS.access_server.length != 0) {
            bouton_display_menu = "" + (BD_ACCESS.index + 1) + "/" + BD_ACCESS.access_server.length;
        }

        var New = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("BUTTON_ACCESS_ADD_MEMBER")
                .setLabel("OK " + bouton_display_menu)
                .setStyle("SUCCESS")
                .setEmoji("✅"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_ACCESS_RELOAD")
                .setLabel("Restart")
                .setStyle("PRIMARY")
                .setEmoji("↩"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_ACCESS_UPLOAD")
                .setLabel("Update")
                .setStyle("PRIMARY")
                .setEmoji("💿"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_ACCESS_KICK")
                .setLabel("Kick")
                .setStyle("DANGER")
                .setEmoji("🥊"),
        );
        var New1 = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("BUTTON_ACCESS_NEXT")
            	.setLabel("NEXT")
            	.setStyle("PRIMARY")
       	     	.setEmoji("↪"),
            new Discord.MessageButton()
            	.setCustomId("BUTTON_ACCESS_BACK")
            	.setLabel("BACK")
            	.setStyle("PRIMARY")
            	.setEmoji("↩")
        );
        msg.edit({content : "\
"+txt+"\n\
> 『✅』Fait rentrer cette utilisateur dans le serveur !\n\
> 『↩』Fait en sorte que l'utilisateur doivent remplir de nouveau ses informations !\n\
> 『💿』Met à jour le menu !\n\
> 『🥊』Expulse l'utilisateur !\n\
        ", components : [New, New1]});   
    } catch (error) {
        //console.log(error);
    }
}
exports.ft_edit_txt_menu_access = ft_edit_txt_menu_access;
