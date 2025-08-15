const fs = require('fs');
Discord = require('discord.js');

async function ft_button_start_menu_gestion_pool_warning(interaction) {

    var New = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("START_PISCINE")
            .setLabel("LANCEMENT ?")
            .setStyle("SUCCESS")
            .setEmoji("✅"),
        new Discord.MessageButton()
            .setCustomId("MENU")
            .setLabel("ANNULER")
            .setStyle("DANGER")
    );
    interaction.update({content : "\
`**ATTENTION** ! Cette action sera définitive... !`\n\
", components : [New]});

}


exports.ft_button_start_menu_gestion_pool_warning = ft_button_start_menu_gestion_pool_warning;