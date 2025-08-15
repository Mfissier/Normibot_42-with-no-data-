const { ft_date_Add } = require('../../utils/ft_add_times');
Discord = require('discord.js');
const fs = require('fs');

async function ft_button_create_choice_years(channel) {
    let date = new Date()
    let years = date.getFullYear();
    let years2 = ft_date_Add(date, 'YEAR', 1).getFullYear();

    var Byear = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("YEARS1") // CPY1
            .setLabel((years).toString())
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("YEARS2") //CPY2
            .setLabel((years2).toString())
            .setStyle("PRIMARY")
    );
    channel.send({content : "\
    **`CHOISIS L'ANNEE !`**\n", components : [Byear]})
}
exports.ft_button_create_choice_years = ft_button_create_choice_years;