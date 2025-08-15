const fs = require('fs');
Discord = require('discord.js');

async function ft_button_menu_ticket_create(channel) {
    var New = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("BUTTON_OPEN_TICKET")
            .setLabel("OUVRIR UN TICKET !")
            .setStyle("SUCCESS")
            .setEmoji("✅"),
        new Discord.MessageButton()
            .setCustomId("BUTTON_TICKET_INFO")
            .setLabel("INFOS ?")
            .setStyle("PRIMARY")
            .setEmoji("⁉")
    );
    channel.send({content : "\
⚠ Pour activer cette fonctionnalité, assure-toi que tu peux recevoir des messages privés de normibot ⚠\n\
> 1️⃣ **Clique droit sur l'icône du serveur**\n\
> 2️⃣ **Onglet [__Paramètres de confidentialité__]**\n\
> 3️⃣ **Permettre aux membres du serveur de vous envoyer des messages privés**\n\
``` ```\n\
> 『✅』Permet de lancer un ticket\n\
> 『⁉』Si tu as une question sur l'avancement de ton ticket, clique ici !\n\
*Une fois ton ticket actif, tu seras redirigé vers un autre canal*\n\
*Tu recevras la réponse du staff en message privé lorsqu'il l'aura traité (cela ne devrait pas prendre plus de quelques jours)*\n\
        ", components : [New]})
}
exports.ft_button_menu_ticket_create = ft_button_menu_ticket_create;