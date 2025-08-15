const fs = require('fs');
Discord = require('discord.js');

async function menu_admin_piscine_channel_check_canaux(interaction) {
    try {
    BD_POOL = JSON.parse(fs.readFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));

    var New = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("RESET_PISCINE_CANAUX_CHECK_YES")
            .setLabel("OUI")
            .setStyle("SUCCESS")
            .setEmoji("✅"),
        new Discord.MessageButton()
            .setCustomId("RESET_PISCINE_ANNULER")
            .setLabel("ANNULER")
            .setStyle("DANGER")
    );
    await interaction.update({content : "\
**ETES VOUS VRAIMENT SUR DE VOULOIR REMETTRE A ZERO LES CANAUX ?**\n\
", components : [New]});
    } catch (error) {
        console.log(error);
    }
}
module.exports = { menu_admin_piscine_channel_check_canaux };