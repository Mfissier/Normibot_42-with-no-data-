const fs = require('fs');
Discord = require('discord.js');

async function menu_admin_piscine_update(interaction) {
    try {
    BD_POOL = JSON.parse(fs.readFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));

    var New = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("RESET_PISCINE_CANAUX")
            .setLabel("Reset")
            .setStyle("SUCCESS")
            .setEmoji("🗑"),
        new Discord.MessageButton()
            .setCustomId("RESET_PISCINE_KICK")
            .setLabel("Kick")
            .setStyle("DANGER")
            .setEmoji("🥊")
    );
    await interaction.update({content : "\
**MENU GESTION FIN DE PISCINE**\n\
\n\
> 『🗑』Permet de remettre à zero les canaux des piscines !\n\
> 『🥊』Permet de kick tout les membres ayant le roles piscineux.se !\n\
", components : [New]});
    } catch (error) {
        console.log(error);
    }
    
}
module.exports = { menu_admin_piscine_update };