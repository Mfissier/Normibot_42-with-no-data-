Discord = require('discord.js');
const fs = require('fs');

async function ft_button_menu_access_update(interaction, index_menu)
{
    try {
        BD_ACCESS = await JSON.parse(fs.readFileSync(__dirname + "/../data/menu_user_access.json", "utf-8", (err, data)=>{if (err) return"Error";}));    
        BD_PISCINE = await JSON.parse(fs.readFileSync(__dirname + "/../../../create_piscine/data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        let month = ["", "Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
        let txt = "```Il n'y a personne pour le moment !```";
        let choix_piscine = "";
        let bouton_display_menu = "";

        if (BD_ACCESS.access_server.length != 0) {
            if (!BD_ACCESS.access_server[index_menu].piscine_choice)
                choix_piscine = "Frileux";
            else {
                for (let i = 0; i < BD_PISCINE.piscine_create.length; i++) {
                    if (BD_PISCINE.piscine_create[i].date_piscine_start === BD_ACCESS.access_server[index_menu].piscine_choice)
                    {
                        choix_piscine = "Piscine de " + month[BD_PISCINE.piscine_create[i].Month];
                        break ;
                    }
                }
            }
            txt = "```" +BD_ACCESS.access_server[index_menu].name + "";
            txt += " (" + BD_ACCESS.access_server[index_menu].mail + " -> " + choix_piscine + " ) veut rentrer sur le serveur !```\n"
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
        interaction.update({content : "\
    "+txt+"\n\
    > 『✅』Fais entrer cet utilisateur dans le serveur !\n\
    > 『↩』Fais en sorte que l'utilisateur doive remplir de nouveau ses informations !\n\
    > 『💿』Mets à jour le menu !\n\
    > 『🥊』Expulse l'utilisateur !\n\
            ", components : [New, New1]});
        BD_ACCESS.id_menu = interaction.message.id;
        fs.writeFileSync(__dirname + "/../data/menu_user_access.json", JSON.stringify(BD_ACCESS, null, '   '), (err) => { if (err)console.log("An error happened");});    
    } catch (error) {
        console.log(error);
        return ;
    }
    
}
exports.ft_button_menu_access_update = ft_button_menu_access_update;
