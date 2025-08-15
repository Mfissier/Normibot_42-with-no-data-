const fs = require('fs');
Discord = require('discord.js');

async function ft_message_reponse_register_staff(message) {
	try {
		BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
		BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));    
		let index_ticket = -1;
		if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(message.member.id) > -1) {
			index_ticket = BD_CONFIG.config_ticket.index_menu[BD_CONFIG.config_ticket.ticket_open_by.indexOf(message.member.id)]; 
		} else
			return ;
		if (index_ticket === -1)
			return;
		if (BD_TICKET.ticket_or_bug[index_ticket].staff_channel_id != message.channel.id)
			return ;
		if (message.content.length > 1500 && BD_CONFIG.config_ticket.ticket_open_by.indexOf(message.member.id) > -1) {
			message.channel.send("**Ton message dépasse de "+ (message.content.length - 50) + " caractères !**").then((msg) => {
				setTimeout(() => msg.delete(), 5000);
			});
			return (message.delete());
		}
		if (BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_pedago == false) {
			var New = new Discord.MessageActionRow()
			.addComponents(
				new Discord.MessageButton()
				.setCustomId("BUTTON_OPEN_TICKET_REPVALID")
				.setLabel("ENVOYER LA REPONSE !")
				.setStyle("SUCCESS")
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
				.setLabel("ENVOYER LA REPONSE !")
				.setStyle("SUCCESS")
				.setEmoji("📩"),
				new Discord.MessageButton()
				.setCustomId("BUTTON_OPEN_TICKET_FAQ")
				.setLabel("FAQ !")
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

		if (BD_TICKET.ticket_or_bug[index_ticket].staff_to_send === true) {
			takemsg = await message.channel.messages.cache.find(elem => elem.id === BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu);
			if (takemsg)
			{
			takemsg.edit({content :"\
De : **"+ BD_TICKET.ticket_or_bug[index_ticket].nickname +"**\n\
**"+ BD_TICKET.ticket_or_bug[index_ticket].titre +"**\n\
**"+ BD_TICKET.ticket_or_bug[index_ticket].txt +"**\n\
__Réponse :__\n\
"+ message.content +"\n\
``` ```\n\
*Ecris le de nouveau si tu veux le changer !*\n\
> 『📩』Envoie un message dans ce canal et clique sur ce bouton !\n\
> 『↩』Revenir au menu précédent !\n\
", components : [New]});

			}
		BD_TICKET.ticket_or_bug[index_ticket].txt_solve = ""; 
		BD_TICKET.ticket_or_bug[index_ticket].txt_solve += message.content;
		fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
			}
		message.delete();
	} catch (error) {
		console.log(error);
	}
}
exports.ft_message_reponse_register_staff = ft_message_reponse_register_staff;
