const { ft_date_Add } = require('../../utils/ft_add_times');
Discord = require('discord.js');
const fs = require('fs');

async function ft_button_create_choice_day(channel) {
    var Bday1 = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("DAY1")
            .setLabel("1")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY2")
            .setLabel("2")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY3")
            .setLabel("3")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY4")
            .setLabel("4")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY5")
            .setLabel("5")
            .setStyle("PRIMARY")
    );
var Bday2 = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("DAY6")
            .setLabel("6")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY7")
            .setLabel("7")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY8")
            .setLabel("8")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY9")
            .setLabel("9")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY10")
            .setLabel("10")
            .setStyle("PRIMARY")
    );
    var Bday3 = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("DAY11")
            .setLabel("11")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY12")
            .setLabel("12")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY13")
            .setLabel("13")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY14")
            .setLabel("14")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY15")
            .setLabel("15")
            .setStyle("PRIMARY")
    );
    var Bday4 = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("DAY16")
            .setLabel("16")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY17")
            .setLabel("17")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY18")
            .setLabel("18")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY19")
            .setLabel("19")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY20")
            .setLabel("20")
            .setStyle("PRIMARY")
    );
    var Bday5 = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("DAY21")
            .setLabel("21")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY22")
            .setLabel("22")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY23")
            .setLabel("23")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY24")
            .setLabel("24")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAYNEXT")
            .setLabel("NEXT")
            .setStyle("SUCCESS")
    );
    channel.send({content : "\
**`CHOISIS LE JOUR !`**\n", components : [Bday1, Bday2, Bday3, Bday4, Bday5]})
}

async function ft_button_create_choice_day_next(channel) {
    var Bday1 = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("DAY25")
            .setLabel("25")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY26")
            .setLabel("26")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY27")
            .setLabel("27")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY28")
            .setLabel("28")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY29")
            .setLabel("29")
            .setStyle("PRIMARY"),
    );
    var Bday2 = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("DAY30")
            .setLabel("30")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAY31")
            .setLabel("31")
            .setStyle("PRIMARY"),
        new Discord.MessageButton()
            .setCustomId("DAYBACK")
            .setLabel("BACK")
            .setStyle("DANGER")
    );
    channel.send({content : "\
    **`CHOISIS LE JOURS !`**\n", components : [Bday1, Bday2]})
}

exports.ft_button_create_choice_day = ft_button_create_choice_day;