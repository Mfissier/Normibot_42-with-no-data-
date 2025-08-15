const fs = require('fs');
Discord = require('discord.js');

async function ft_button_reponse_ticket_staff(interaction, index_ticket, check_question) {

    BD_TICKET.ticket_or_bug[index_ticket].staff_to_send = true;
    let txt_boutton_reponse = "";
    let color_button_reponse = "";
    let solvetxt = "";
    if (BD_TICKET.ticket_or_bug[index_ticket].txt_solve.length === 0) {
        txt_boutton_reponse = "Aucun message enregistré !"
        color_button_reponse = "PRIMARY";
        solvetxt = "> Votre message...";
    } else {
        txt_boutton_reponse = "Répondre à " + BD_TICKET.ticket_or_bug[index_ticket].nickname;
        color_button_reponse = "SUCCESS";
        solvetxt = BD_TICKET.ticket_or_bug[index_ticket].txt_solve;
    }
    if (!check_question) {
        var New = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("BUTTON_OPEN_TICKET_REPVALID")
                .setLabel(txt_boutton_reponse)
                .setStyle(color_button_reponse)
                .setEmoji("📩"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_OPEN_TICKET_REPAUTO")
                .setLabel("Fermer le ticket")
                .setStyle("SUCCESS")
                .setEmoji("🔒"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_OPEN_TICKET_NEXT")
                .setLabel("NEXT")
                .setStyle("PRIMARY")
                .setEmoji("↪"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_OPEN_TICKET_BACK")
                .setLabel("BACK !")
                .setStyle("PRIMARY")
                .setEmoji("↩"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_OPEN_TICKET_LEAVE")
                .setLabel("Quitter le menu !")
                .setStyle("DANGER")
                .setEmoji("❌"),
        );
    } else {
        var New = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("BUTTON_OPEN_TICKET_REPVALID")
                .setLabel(txt_boutton_reponse)
                .setStyle(color_button_reponse)
                .setEmoji("📩"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_OPEN_TICKET_FAQ")
                .setLabel("[FAQ] ?")
                .setStyle("SUCCESS")
                .setEmoji("📩"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_OPEN_TICKET_NEXT")
                .setLabel("NEXT")
                .setStyle("PRIMARY")
                .setEmoji("↪"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_OPEN_TICKET_BACK")
                .setLabel("BACK !")
                .setStyle("PRIMARY")
                .setEmoji("↩"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_OPEN_TICKET_LEAVE")
                .setLabel("Quitter le menu !")
                .setStyle("DANGER")
                .setEmoji("❌"),
        );
    }

    interaction.update({content : "\
De : **"+ BD_TICKET.ticket_or_bug[index_ticket].nickname +"**\n\
**"+ BD_TICKET.ticket_or_bug[index_ticket].titre +"**\n\
**"+ BD_TICKET.ticket_or_bug[index_ticket].txt +"**\n\
__Réponse :__\n\
"+ solvetxt +"\n\
``` ```\n\
> 『📩』Envoyer un message dans ce canal et cliquez sur ce bouton !\n\
> 『↩』Revenir au menu précédent !\n\
                ", components : [New]});
    fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
}
exports.ft_button_reponse_ticket_staff = ft_button_reponse_ticket_staff;

