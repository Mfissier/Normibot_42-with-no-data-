const fs = require('fs');
Discord = require('discord.js');

async function ft_button_menu_poolstart_validfrileux(interaction, nameuser) {
    BD_POOL = JSON.parse(fs.readFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));

    var New = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("MENU_ADD_FRILEUX")
            .setLabel("VALIDER")
            .setStyle("SUCCESS")
            .setEmoji("✅"),
        new Discord.MessageButton()
            .setCustomId("MENU_POOLSTART")
            .setLabel("ANNULER")
            .setStyle("DANGER")
    );
    interaction.update({content : "\
`Voulez vous vraiment ajouter `**"+ nameuser +"**` dans cette piscine ?`\n\
", components : [New]});

}


exports.ft_button_menu_poolstart_validfrileux = ft_button_menu_poolstart_validfrileux;