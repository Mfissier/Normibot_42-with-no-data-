const fs = require('fs');
Discord = require('discord.js');

async function ft_interactin_reponse_ticket(interaction, index_user, BD_USERS, BD_TICKET) {
	let index_ticket = -1;
	for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
		if (BD_TICKET.ticket_or_bug[i].id === BD_USERS.users[index_user].id) {
			index_ticket = i;
			break ;
		}
	}
	if (index_ticket === -1)
	{
		interaction.reply({ 
			content: "Tu n'as aucun ticket d'ouvert !",
			ephemeral: true 
		});
		return;
	}
	//console.log(BD_USERS.users[index_user]);
	if (BD_USERS.users[index_user].ticket_resolve_statut === true && index_ticket != -1) {
		if (BD_TICKET.ticket_or_bug[index_ticket].txt_solve.length > 0) {
			interaction.member.send('『📌』`Votre ticket :`\n\
				> **'+ BD_TICKET.ticket_or_bug[index_ticket].titre +'**\n\
'+ BD_TICKET.ticket_or_bug[index_ticket].txt +'\n\
').then((msg) => {
				interaction.member.send('『📩』`Reponse du Staff :`\n\
'+ BD_TICKET.ticket_or_bug[index_ticket].txt_solve +'');
		}).catch(error => {     
			interaction.reply({ 
				content: "** Tu n'as pas accepté que l'on puisse t'envoyer ton ticket !**\n\
				> Vérifie tes [`paramètres de confidentialité`]",
				ephemeral: true 
			});
			console.log(error);
			return;    
		});
			await interaction.reply({ 
				content: "Regarde tes messages privés !",
				ephemeral: true 
			});
			BD_USERS.users[index_user].ticket_resolve_statut = false;
			fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(BD_USERS, null, '   '), (err) => { if (err)console.log("An error happened");});
		}
	return ;
}
if (BD_USERS.users[index_user].ticket_resolve_statut === false && BD_USERS.users[index_user].ticket_statut === true) {
	interaction.reply({ 
		content: `**Le Staff n'a pas encore traité ton ticket...**\n\
> **Tu recevras une notification lorsque ton ticket aura été traité.**`,
		ephemeral: true 
	});
	return ;
}
else if (BD_USERS.users[index_user].ticket_statut === false && BD_USERS.users[index_user].ticket_bug_statut === false) {
	interaction.reply({ 
		content: `**Tu n'as aucun ticket en cours.**`,
		ephemeral: true 
	});
	return ;
}
}
exports.ft_interactin_reponse_ticket = ft_interactin_reponse_ticket;
