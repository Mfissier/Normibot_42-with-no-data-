const fs = require('fs');
Discord = require('discord.js');

async function ft_message_register_title(message) {
    try {
        BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        let index_ticket = -1;
        for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
            if (BD_TICKET.ticket_or_bug[i].idchannel === message.channel.id) {
                index_ticket = i;
                break ;
            }
        }
        if (index_ticket === -1)
            return;

        if (BD_TICKET.ticket_or_bug[index_ticket].titre_statut === false && BD_TICKET.ticket_or_bug[index_ticket].txt_statut === false) {
             try {
                console.log("MESSAGE DELETE");
                message.delete();    
            } catch (error) {
                console.log(error);
            }
            return ;
         }

        if (BD_TICKET.ticket_or_bug[index_ticket].titre_statut === true || BD_TICKET.ticket_or_bug[index_ticket].txt_statut === true) {
                takemsg = await message.channel.messages.cache.find(elem => elem.id === BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu);
            let New;
            if (BD_TICKET.ticket_or_bug[index_ticket].titre_statut == true) {
		if (message.content.length > 50) {
                	message.channel.send("**Ton message dépasse de "+ (message.content.length - 50) + " caractères !**").then((msg) => {
                	    setTimeout(() => msg.delete(), 5000);
                	});;;
                	return (message.delete());
            	}
                BD_TICKET.ticket_or_bug[index_ticket].titre = message.content;
                New = new Discord.MessageActionRow()
                .addComponents(
                    new Discord.MessageButton()
                        .setCustomId("BUTTON_MENU_TICKET_USER_TITRE " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                        .setLabel("ENREGISTRER !")
                        .setStyle("PRIMARY")
                        .setEmoji("💾"),
                    new Discord.MessageButton()
                        .setCustomId("BUTTON_MENU_TICKET_USER_ANNULER " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                        .setLabel("ANNULER")
                        .setStyle("DANGER")
                        .setEmoji("❌")
                );
                if (!takemsg)
                console.error("Collection message empty !", takemsg); // ! ERROR
            takemsg.edit({content : "\
```\n\
"+ message.content +"\n\
```\n\
> Clique sur le bouton 💾 ENREGISTRER !\n\
*Ecris ton titre de nouveau si tu veux le changer !*", components : [New]});        
            }
            else {
		if (message.content.length > 1400) {
                	message.channel.send("**Ton message dépasse de "+ (message.content.length - 1400) + " caractères !**").then((msg) => {
                	    setTimeout(() => msg.delete(), 5000);
                	});;;
                	return (message.delete());
        	    }
                BD_TICKET.ticket_or_bug[index_ticket].txt = message.content;
                New = new Discord.MessageActionRow()
                .addComponents(
                    new Discord.MessageButton()
                        .setCustomId("BUTTON_MENU_TICKET_USER_TEXTE " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                        .setLabel("ENVOYER !")
                        .setStyle("PRIMARY")
                        .setEmoji("✅"),
                    new Discord.MessageButton()
                        .setCustomId("BUTTON_MENU_TICKET_USER_ANNULER " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                        .setLabel("ANNULER")
                        .setStyle("DANGER")
                        .setEmoji("❌")
                );
                if (!takemsg)
                console.error("Collection message empty !", takemsg); // ! ERROR
            takemsg.edit({content : "\
```\n\
"+ message.content +"\n\
```\n\
> Clique sur le bouton ✅ ENVOYER !\n\
*Ecris le de nouveau si tu veux le changer !*", components : [New]});
            }
        }
                
                

        fs.writeFileSync(__dirname + "/../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
    } catch (error) {
        console.log(error);
    }
} 
exports.ft_message_register_title = ft_message_register_title;
