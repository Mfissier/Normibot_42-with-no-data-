const { ft_date_Add } = require('../../utils/ft_add_times');
Discord = require('discord.js');
const fs = require('fs');

async function ft_button_choice_month(channel)
{
    var Bmonth1 = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("MONTH1")
            .setLabel("Janvier")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("MONTH2")
            .setLabel("Fevrier")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("MONTH3")
            .setLabel("Mars")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("MONTH4")
            .setLabel("Avril")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("MONTH5")
            .setLabel("Mai")
            .setStyle("PRIMARY"),
    );
    var Bmonth2 = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("MONTH6")
            .setLabel("Juin")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("MONTH7")
            .setLabel("Juillet")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("MONTH8")
            .setLabel("Aout")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("MONTH9")
            .setLabel("Septembre")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("MONTH10")
            .setLabel("Octrobre")
            .setStyle("PRIMARY")
    );
    var Bmonth3 = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("MONTH11")
            .setLabel("Novembre")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("MONTH12") 
            .setLabel("Decembre")
            .setStyle("PRIMARY")
    );
    channel.send({content : "\
**`CHOISIS LE MOIS !`**!!!\n\
        ", components : [Bmonth1, Bmonth2, Bmonth3]})
}
exports.ft_button_choice_month = ft_button_choice_month;