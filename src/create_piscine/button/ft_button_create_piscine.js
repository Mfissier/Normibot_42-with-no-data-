const { ft_date_Add } = require('../../utils/ft_add_times');
Discord = require('discord.js');
const fs = require('fs');

async function ft_button_create_piscine(channel)
{
    var New = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("CHOICE_CREATE")//CP1
            .setLabel("New")
            .setStyle("PRIMARY")
            .setEmoji("✅"),
        new Discord.MessageButton()
            .setCustomId("CHOICE_DELETE") // CP3
            .setLabel("Delete")
            .setStyle("DANGER")
            .setEmoji("❌")
    );
    // new Discord.MessageButton()
    // .setCustomId("CHOICE_EDIT") //CP2
    // .setLabel("Edit")
    // .setStyle("PRIMARY")
    // .setEmoji("↩"),
    channel.send({content : "\
**`CREATION DE PISCINE`**!!!\n\
\n\
> 『✅』Permet de creer une piscine !\n\
> 『❌』Permet de supprimer une piscine !\n\
        ", components : [New]}) //> 『↩』Permet d'éditer une piscine !\n\
}
exports.ft_button_create_piscine = ft_button_create_piscine;