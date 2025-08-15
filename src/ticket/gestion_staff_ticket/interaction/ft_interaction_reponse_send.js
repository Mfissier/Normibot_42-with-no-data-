const fs = require('fs');
const { ft_button_open_ticket_staff, ft_button_open_ticket_bug_staff } = require('../button_staff/ft_button_open_ticket_staff');
Discord = require('discord.js');

async function ft_button_reponse_ticket_staff_send(interaction, index_ticket, BD_TICKET, BD_CONFIG, check_close, check_faq) {
	BD_TICKET.ticket_or_bug[index_ticket].close_statut = true;
	BD_TICKET.ticket_or_bug[index_ticket].solve_statue = true;
	BD_TICKET.ticket_or_bug[index_ticket].staff_to_send = false;
	//
	let channel_log_ticket = await interaction.guild.channels.cache.find(elem => elem.id === "978412930586517504");
	if (check_close)
		BD_TICKET.ticket_or_bug[index_ticket].txt_solve = "L'équipe a bien pris en compte ton message !"
	if (channel_log_ticket) {
		if (check_faq) {
			let channel_faq = await interaction.guild.channels.cache.find(elem => elem.id === "1058745589816373258");
			if (channel_faq) {
				channel_faq.send('『📌』__**'+ BD_TICKET.ticket_or_bug[index_ticket].titre +'**__\n\
> '+ BD_TICKET.ticket_or_bug[index_ticket].txt +'\n\
').then((msg) => {
				channel_faq.send('『📩』`Réponse :`\n\
'+ BD_TICKET.ticket_or_bug[index_ticket].txt_solve +'');
				}).catch(error => { 
					console.log(error);
				});
			}
	

		} else {
			channel_log_ticket.send('『📌』`ticket` <@!'+ BD_TICKET.ticket_or_bug[index_ticket].id + '> le '+ BD_TICKET.ticket_or_bug[index_ticket].date +'`:`\n\
> **'+ BD_TICKET.ticket_or_bug[index_ticket].titre +'**\n\
'+ BD_TICKET.ticket_or_bug[index_ticket].txt +'\n\
').then((msg) => {
			channel_log_ticket.send('『📩』`Réponse du Staff :`\n\
'+ BD_TICKET.ticket_or_bug[index_ticket].txt_solve +'');
}).catch(error => { 
					console.log(error);
				});	
				let member_send = await interaction.guild.members.cache.find(elem => elem.id === BD_TICKET.ticket_or_bug[index_ticket].id);
				if (member_send) {
					member_send.send('『📌』`Ton ticket du '+ BD_TICKET.ticket_or_bug[index_ticket].date +':`\n\
> **'+ BD_TICKET.ticket_or_bug[index_ticket].titre +'**\n\
'+ BD_TICKET.ticket_or_bug[index_ticket].txt +'\n\
').then((msg) => {
					member_send.send('『📩』`Réponse du Staff :`\n\
'+ BD_TICKET.ticket_or_bug[index_ticket].txt_solve +'');
					}).catch(error => { 
						console.log(error);
					});
				}
		}
		BD_TICKET.ticket_or_bug[index_ticket].choix_bug_statut = false;
		BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_perso = false;
		BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_urgent = false;
		BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_administratif = false;
		BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_pedago = false;
		BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_event = false;
}

try {

	BD_USER = await JSON.parse(fs.readFileSync(__dirname + "/../../../../data/users/users.json", "utf-8", (err, data)=>{if (err) return"Error";}));    
	let index_user = -1;
	for (let i = 0; i < BD_USER.users.length; i++) {
		if (BD_USER.users[i].id === BD_TICKET.ticket_or_bug[index_ticket].id) {
			index_user = i;
			break ;
		}
	}
	BD_USER.users[index_user].ticket_resolve_statut = true;
	BD_USER.users[index_user].ticket_statut = false;
	

	let check_statut_ticket = false;
	let check_statut_bug = false;
	let check_statut_perso = false;
	let check_statut_urgent = false;
	let check_statut_administratif = false;
	let check_statut_pedago = false;
	let check_statut_event = false;

	let nbr_bug = 0;
	let nbr_ticket = 0;
	let nbr_ticket_perso = 0;
	let nbr_ticket_urgent = 0;
	let nbr_ticket_administratif = 0;
	let nbr_ticket_pedago = 0;
	let nbr_ticket_event = 0;

	if (BD_TICKET.ticket_or_bug[index_ticket].choix_bug_statut === true) {
		check_statut_bug = true;
	} else if (BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_statut === true) {
		check_statut_ticket = true;
	}
	else if (BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_perso) {
		check_statut_perso = true;
	}
	else if (BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_urgent) {
		check_statut_urgent = true;
	}
	else if (BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_administratif) {
		check_statut_administratif = true;
	}
	else if (BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_pedago) {
		check_statut_pedago = true;
	}
	else if (BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_event) {
		check_statut_event = true;
	}

	for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
		if (BD_TICKET.ticket_or_bug[i].choix_bug_statut === true && BD_TICKET.ticket_or_bug[i].close_statut === false && BD_TICKET.ticket_or_bug[i].staff_statut === false) {
			nbr_bug++;
		} else if (BD_TICKET.ticket_or_bug[i].choix_ticket_statut === true && BD_TICKET.ticket_or_bug[i].close_statut === false && BD_TICKET.ticket_or_bug[i].staff_statut === false){
			nbr_ticket++;
		}
		else if (BD_TICKET.ticket_or_bug[i].choix_ticket_perso == true && BD_TICKET.ticket_or_bug[i].close_statut === false && BD_TICKET.ticket_or_bug[i].staff_statut === false) {
			nbr_ticket_perso++;
		}
		else if (BD_TICKET.ticket_or_bug[i].choix_ticket_urgent == true && BD_TICKET.ticket_or_bug[i].close_statut === false && BD_TICKET.ticket_or_bug[i].staff_statut === false) {
			nbr_ticket_urgent++;
		}
		else if (BD_TICKET.ticket_or_bug[i].choix_ticket_administratif == true && BD_TICKET.ticket_or_bug[i].close_statut === false && BD_TICKET.ticket_or_bug[i].staff_statut === false) {
			nbr_ticket_administratif++;
		}
		else if (BD_TICKET.ticket_or_bug[i].choix_ticket_pedago == true && BD_TICKET.ticket_or_bug[i].close_statut === false && BD_TICKET.ticket_or_bug[i].staff_statut === false) {
			nbr_ticket_pedago++;
		}
		else if (BD_TICKET.ticket_or_bug[i].choix_ticket_event == true && BD_TICKET.ticket_or_bug[i].close_statut === false && BD_TICKET.ticket_or_bug[i].staff_statut === false) {
			nbr_ticket_event++;
		}
	}
	let index_staff = -1;
	index_staff = BD_CONFIG.config_ticket.ticket_open_by.indexOf(BD_TICKET.ticket_or_bug[index_ticket].staff_id)
	BD_CONFIG.config_ticket.nbr_reponse++;
	fs.writeFileSync(__dirname + "/../../../../data/users/users.json", JSON.stringify(BD_USER, null, '   '), (err) => { if (err)console.log("An error happened");});
	fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
	if (index_staff === -1) {
		BD_CONFIG.config_ticket.ticket_open_by = [].concat();    
	}
	if (check_statut_bug === true && nbr_bug === 0) {
		interaction.channel.delete();
		if (index_staff > -1)
			BD_CONFIG.config_ticket.ticket_open_by.splice(index_staff, 1);
		BD_CONFIG.config_ticket.index_menu.splice(index_staff, 1);
	} 
	else if (check_statut_ticket === true && nbr_ticket === 0) {
		interaction.channel.delete();
		if (index_staff > -1)
			BD_CONFIG.config_ticket.ticket_open_by.splice(index_staff, 1);
		BD_CONFIG.config_ticket.index_menu.splice(index_staff, 1);
	} 
	else if (check_statut_perso == true && nbr_ticket_perso == 0) {
		interaction.channel.delete();
		if (index_staff > -1) {
			BD_CONFIG.config_ticket.ticket_open_by.splice(index_staff, 1);
		}
		BD_CONFIG.config_ticket.index_menu.splice(index_staff, 1);
	}
	else if (check_statut_urgent == true && nbr_ticket_urgent == 0) {
		interaction.channel.delete();
		if (index_staff > -1) {
			BD_CONFIG.config_ticket.ticket_open_by.splice(index_staff, 1);
		}
		BD_CONFIG.config_ticket.index_menu.splice(index_staff, 1);
	}
	else if (check_statut_administratif == true && nbr_ticket_administratif == 0) {
		interaction.channel.delete();
		if (index_staff > -1) {
			BD_CONFIG.config_ticket.ticket_open_by.splice(index_staff, 1);
		}
		BD_CONFIG.config_ticket.index_menu.splice(index_staff, 1);
	}
	else if (check_statut_pedago == true && nbr_ticket_pedago == 0) {
		interaction.channel.delete();
		if (index_staff > -1) {
			BD_CONFIG.config_ticket.ticket_open_by.splice(index_staff, 1);
		}
		BD_CONFIG.config_ticket.index_menu.splice(index_staff, 1);
	}
	else if (check_statut_event == true && nbr_ticket_event == 0) {
		interaction.channel.delete();
		if (index_staff > -1) {
			BD_CONFIG.config_ticket.ticket_open_by.splice(index_staff, 1);
		}
		BD_CONFIG.config_ticket.index_menu.splice(index_staff, 1);
	}
	else {
		BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
		BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));    
		let next_statut = false;
		let index_staff_config = -1;
		if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
			index_staff_config = BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id); 
		} else
			return ;
		let index_list_next = 0;
		if ((BD_CONFIG.config_ticket.index_menu[index_staff_config] - 1) < 0)
			index_list_next = BD_TICKET.ticket_or_bug.length - 1;
		else
			index_list_next = BD_CONFIG.config_ticket.index_menu[index_staff_config] - 1;
		for (let i = index_list_next; i >= 0; i--) {
			if (BD_TICKET.ticket_or_bug[i].choix_bug_statut === true 
				&& BD_TICKET.ticket_or_bug[i].staff_statut === false 
				&& BD_TICKET.ticket_or_bug[i].close_statut === false) {
				next_statut = true;
				BD_TICKET.ticket_or_bug[i].staff_id = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_id
				BD_TICKET.ticket_or_bug[i].staff_channel_id = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_channel_id
				BD_TICKET.ticket_or_bug[i].staff_statut = true;
				BD_TICKET.ticket_or_bug[i].idmsgmenu = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].idmsgmenu
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_statut = false; 
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_id = "";        
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_channel_id = "";
				BD_CONFIG.config_ticket.index_menu[index_staff_config] = i;
				fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
				fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
				ft_button_open_ticket_bug_staff(interaction, interaction.user.id, -1, BD_TICKET.ticket_or_bug[i].staff_channel_id, BD_TICKET.ticket_or_bug[i].staff_channel_id, BD_TICKET.ticket_or_bug[i].idmsgmenu);
				return ;
			}
			else if (BD_TICKET.ticket_or_bug[i].choix_ticket_statut === true 
				&& BD_TICKET.ticket_or_bug[i].staff_statut === false 
				&& BD_TICKET.ticket_or_bug[i].close_statut === false) {
				next_statut = true;
				BD_TICKET.ticket_or_bug[i].staff_id = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_id
				BD_TICKET.ticket_or_bug[i].staff_channel_id = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_channel_id
				BD_TICKET.ticket_or_bug[i].staff_statut = true;
				BD_TICKET.ticket_or_bug[i].idmsgmenu = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].idmsgmenu
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_statut = false; 
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_id = "";        
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_channel_id = "";
				BD_CONFIG.config_ticket.index_menu[index_staff_config] = i;
				fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
				fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
				ft_button_open_ticket_staff(interaction, interaction.user.id, -1, BD_TICKET.ticket_or_bug[i].staff_channel_id, BD_TICKET.ticket_or_bug[i].idmsgmenu);
				return ;
			}
			else if (BD_TICKET.ticket_or_bug[i].choix_ticket_perso === true 
				&& BD_TICKET.ticket_or_bug[i].staff_statut === false 
				&& BD_TICKET.ticket_or_bug[i].close_statut === false) {
				next_statut = true;
				BD_TICKET.ticket_or_bug[i].staff_id = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_id
				BD_TICKET.ticket_or_bug[i].staff_channel_id = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_channel_id
				BD_TICKET.ticket_or_bug[i].staff_statut = true;
				BD_TICKET.ticket_or_bug[i].idmsgmenu = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].idmsgmenu
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_statut = false; 
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_id = "";        
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_channel_id = "";
				BD_CONFIG.config_ticket.index_menu[index_staff_config] = i;
				fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
				fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
				ft_button_open_ticket_staff(interaction, interaction.user.id, -1, BD_TICKET.ticket_or_bug[i].staff_channel_id, BD_TICKET.ticket_or_bug[i].idmsgmenu);
				return ;
			}
			else if (BD_TICKET.ticket_or_bug[i].choix_ticket_urgent === true 
				&& BD_TICKET.ticket_or_bug[i].staff_statut === false 
				&& BD_TICKET.ticket_or_bug[i].close_statut === false) {
				next_statut = true;
				BD_TICKET.ticket_or_bug[i].staff_id = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_id
				BD_TICKET.ticket_or_bug[i].staff_channel_id = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_channel_id
				BD_TICKET.ticket_or_bug[i].staff_statut = true;
				BD_TICKET.ticket_or_bug[i].idmsgmenu = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].idmsgmenu
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_statut = false; 
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_id = "";        
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_channel_id = "";
				BD_CONFIG.config_ticket.index_menu[index_staff_config] = i;
				fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
				fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
				ft_button_open_ticket_staff(interaction, interaction.user.id, -1, BD_TICKET.ticket_or_bug[i].staff_channel_id, BD_TICKET.ticket_or_bug[i].idmsgmenu);
				return ;
			}
			else if (BD_TICKET.ticket_or_bug[i].choix_ticket_administratif === true 
				&& BD_TICKET.ticket_or_bug[i].staff_statut === false 
				&& BD_TICKET.ticket_or_bug[i].close_statut === false) {
				next_statut = true;
				BD_TICKET.ticket_or_bug[i].staff_id = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_id
				BD_TICKET.ticket_or_bug[i].staff_channel_id = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_channel_id
				BD_TICKET.ticket_or_bug[i].staff_statut = true;
				BD_TICKET.ticket_or_bug[i].idmsgmenu = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].idmsgmenu
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_statut = false; 
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_id = "";        
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_channel_id = "";
				BD_CONFIG.config_ticket.index_menu[index_staff_config] = i;
				fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
				fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
				ft_button_open_ticket_staff(interaction, interaction.user.id, -1, BD_TICKET.ticket_or_bug[i].staff_channel_id, BD_TICKET.ticket_or_bug[i].idmsgmenu);
				return ;
			}
			else if (BD_TICKET.ticket_or_bug[i].choix_ticket_pedago === true 
				&& BD_TICKET.ticket_or_bug[i].staff_statut === false 
				&& BD_TICKET.ticket_or_bug[i].close_statut === false) {
				next_statut = true;
				BD_TICKET.ticket_or_bug[i].staff_id = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_id
				BD_TICKET.ticket_or_bug[i].staff_channel_id = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_channel_id
				BD_TICKET.ticket_or_bug[i].staff_statut = true;
				BD_TICKET.ticket_or_bug[i].idmsgmenu = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].idmsgmenu
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_statut = false; 
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_id = "";        
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_channel_id = "";
				BD_CONFIG.config_ticket.index_menu[index_staff_config] = i;
				fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
				fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
				ft_button_open_ticket_staff(interaction, interaction.user.id, -1, BD_TICKET.ticket_or_bug[i].staff_channel_id, BD_TICKET.ticket_or_bug[i].idmsgmenu);
				return ;
			}
			else if (BD_TICKET.ticket_or_bug[i].choix_ticket_event === true 
				&& BD_TICKET.ticket_or_bug[i].staff_statut === false 
				&& BD_TICKET.ticket_or_bug[i].close_statut === false) {
				next_statut = true;
				BD_TICKET.ticket_or_bug[i].staff_id = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_id
				BD_TICKET.ticket_or_bug[i].staff_channel_id = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_channel_id
				BD_TICKET.ticket_or_bug[i].staff_statut = true;
				BD_TICKET.ticket_or_bug[i].idmsgmenu = BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].idmsgmenu
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_statut = false; 
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_id = "";        
				BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[index_staff_config]].staff_channel_id = "";
				BD_CONFIG.config_ticket.index_menu[index_staff_config] = i;
				fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
				fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
				ft_button_open_ticket_staff(interaction, interaction.user.id, -1, BD_TICKET.ticket_or_bug[i].staff_channel_id, BD_TICKET.ticket_or_bug[i].idmsgmenu);
				return ;
			}
			if (i == 0)
				i = BD_TICKET.ticket_or_bug.length;
			if (i == BD_CONFIG.config_ticket.index_menu[index_staff_config])
				break ;
		}
		if (next_statut === false) {
			interaction.reply({ 
				content: `Il n'y a pas d'autres ticket à lire !`,
				ephemeral: true 
			});
		}
		return ;
// 		if (check_statut_bug === true) {
// 			BD_TICKET.ticket_or_bug[i].staff_id = interaction.user.id;
// 			BD_TICKET.ticket_or_bug[i].staff_channel_id = interaction.channel.id 
// 			BD_TICKET.ticket_or_bug[i].staff_statut = true;
// 			BD_CONFIG.config_ticket.index_menu[index_staff] = i;
// 			fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
// 			fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
// 			await ft_button_open_ticket_bug_staff(interaction, interaction.user.id, -1, BD_TICKET.ticket_or_bug[i].staff_channel_id, i);
// 			return ;
// 		}
// 		else if (check_statut_ticket === true){
// 			for (let i = BD_TICKET.ticket_or_bug.length - 1; i >= 0; i--) {
// 				if (BD_TICKET.ticket_or_bug[i].choix_ticket_statut === true 
// 				&& BD_TICKET.ticket_or_bug[i].choix_ticket_statut === true
// 				&& BD_TICKET.ticket_or_bug[i].staff_statut === false 
// 				&& BD_TICKET.ticket_or_bug[i].close_statut === false) {
// 					BD_TICKET.ticket_or_bug[i].staff_id = interaction.user.id;
// 					BD_TICKET.ticket_or_bug[i].staff_channel_id = interaction.channel.id 
// 					BD_TICKET.ticket_or_bug[i].staff_statut = true;
// 					BD_CONFIG.config_ticket.index_menu[index_staff] = i;
// 					fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
// 					fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
// 					await ft_button_open_ticket_bug_staff(interaction, interaction.user.id, -1, BD_TICKET.ticket_or_bug[i].staff_channel_id, i);
// 					return ;
// 				}

// 			}
// 			interaction.channel.delete();
// 			if (index_staff > -1)
// 				BD_CONFIG.config_ticket.ticket_open_by.splice(index_staff, 1);
// 			BD_CONFIG.config_ticket.index_menu.splice(index_staff, 1);
// 			return ;
// 		}
// // COPY
// 		else if (check_statut_perso === true){
// 			for (let i = BD_TICKET.ticket_or_bug.length - 1; i >= 0; i--) {
// 				if (BD_TICKET.ticket_or_bug[i].choix_ticket_statut === true 
// 				&& BD_TICKET.ticket_or_bug[i].choix_ticket_statut === true
// 				&& BD_TICKET.ticket_or_bug[i].staff_statut === false 
// 				&& BD_TICKET.ticket_or_bug[i].close_statut === false) {
// 					BD_TICKET.ticket_or_bug[i].staff_id = interaction.user.id;
// 					BD_TICKET.ticket_or_bug[i].staff_channel_id = interaction.channel.id 
// 					BD_TICKET.ticket_or_bug[i].staff_statut = true;
// 					BD_CONFIG.config_ticket.index_menu[index_staff] = i;
// 					fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
// 					fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
// 					await ft_button_open_ticket_bug_staff(interaction, interaction.user.id, -1, BD_TICKET.ticket_or_bug[i].staff_channel_id, i);
// 					return ;
// 				}

// 			}
// 			interaction.channel.delete();
// 			if (index_staff > -1)
// 				BD_CONFIG.config_ticket.ticket_open_by.splice(index_staff, 1);
// 			BD_CONFIG.config_ticket.index_menu.splice(index_staff, 1);
// 			return ;
// 		}
// // COPY
// 		else if (check_statut_urgent === true){
// 			for (let i = BD_TICKET.ticket_or_bug.length - 1; i >= 0; i--) {
// 				if (BD_TICKET.ticket_or_bug[i].choix_ticket_statut === true 
// 				&& BD_TICKET.ticket_or_bug[i].choix_ticket_statut === true
// 				&& BD_TICKET.ticket_or_bug[i].staff_statut === false 
// 				&& BD_TICKET.ticket_or_bug[i].close_statut === false) {
// 					BD_TICKET.ticket_or_bug[i].staff_id = interaction.user.id;
// 					BD_TICKET.ticket_or_bug[i].staff_channel_id = interaction.channel.id 
// 					BD_TICKET.ticket_or_bug[i].staff_statut = true;
// 					BD_CONFIG.config_ticket.index_menu[index_staff] = i;
// 					fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
// 					fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
// 					await ft_button_open_ticket_bug_staff(interaction, interaction.user.id, -1, BD_TICKET.ticket_or_bug[i].staff_channel_id, i);
// 					return ;
// 				}

// 			}
// 			interaction.channel.delete();
// 			if (index_staff > -1)
// 				BD_CONFIG.config_ticket.ticket_open_by.splice(index_staff, 1);
// 			BD_CONFIG.config_ticket.index_menu.splice(index_staff, 1);
// 			return ;
// 		}
// // COPY
// 		else if (check_statut_administratif === true){
// 			for (let i = BD_TICKET.ticket_or_bug.length - 1; i >= 0; i--) {
// 				if (BD_TICKET.ticket_or_bug[i].choix_ticket_statut === true 
// 				&& BD_TICKET.ticket_or_bug[i].choix_ticket_statut === true
// 				&& BD_TICKET.ticket_or_bug[i].staff_statut === false 
// 				&& BD_TICKET.ticket_or_bug[i].close_statut === false) {
// 					BD_TICKET.ticket_or_bug[i].staff_id = interaction.user.id;
// 					BD_TICKET.ticket_or_bug[i].staff_channel_id = interaction.channel.id 
// 					BD_TICKET.ticket_or_bug[i].staff_statut = true;
// 					BD_CONFIG.config_ticket.index_menu[index_staff] = i;
// 					fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
// 					fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
// 					await ft_button_open_ticket_bug_staff(interaction, interaction.user.id, -1, BD_TICKET.ticket_or_bug[i].staff_channel_id, i);
// 					return ;
// 				}

// 			}
// 			interaction.channel.delete();
// 			if (index_staff > -1)
// 				BD_CONFIG.config_ticket.ticket_open_by.splice(index_staff, 1);
// 			BD_CONFIG.config_ticket.index_menu.splice(index_staff, 1);
// 			return ;
// 		}
// // COPY
// 		else if (check_statut_pedago === true){
// 			for (let i = BD_TICKET.ticket_or_bug.length - 1; i >= 0; i--) {
// 				if (BD_TICKET.ticket_or_bug[i].choix_ticket_statut === true 
// 				&& BD_TICKET.ticket_or_bug[i].choix_ticket_statut === true
// 				&& BD_TICKET.ticket_or_bug[i].staff_statut === false 
// 				&& BD_TICKET.ticket_or_bug[i].close_statut === false) {
// 					BD_TICKET.ticket_or_bug[i].staff_id = interaction.user.id;
// 					BD_TICKET.ticket_or_bug[i].staff_channel_id = interaction.channel.id 
// 					BD_TICKET.ticket_or_bug[i].staff_statut = true;
// 					BD_CONFIG.config_ticket.index_menu[index_staff] = i;
// 					fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
// 					fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
// 					await ft_button_open_ticket_bug_staff(interaction, interaction.user.id, -1, BD_TICKET.ticket_or_bug[i].staff_channel_id, i);
// 					return ;
// 				}

// 			}
// 			interaction.channel.delete();
// 			if (index_staff > -1)
// 				BD_CONFIG.config_ticket.ticket_open_by.splice(index_staff, 1);
// 			BD_CONFIG.config_ticket.index_menu.splice(index_staff, 1);
// 			return ;
// 		}
// // COPY
// 		else if (check_statut_event === true){
// 			for (let i = BD_TICKET.ticket_or_bug.length - 1; i >= 0; i--) {
// 				if (BD_TICKET.ticket_or_bug[i].choix_ticket_statut === true 
// 				&& BD_TICKET.ticket_or_bug[i].choix_ticket_statut === true
// 				&& BD_TICKET.ticket_or_bug[i].staff_statut === false 
// 				&& BD_TICKET.ticket_or_bug[i].close_statut === false) {
// 					BD_TICKET.ticket_or_bug[i].staff_id = interaction.user.id;
// 					BD_TICKET.ticket_or_bug[i].staff_channel_id = interaction.channel.id 
// 					BD_TICKET.ticket_or_bug[i].staff_statut = true;
// 					BD_CONFIG.config_ticket.index_menu[index_staff] = i;
// 					fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
// 					fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
// 					await ft_button_open_ticket_bug_staff(interaction, interaction.user.id, -1, BD_TICKET.ticket_or_bug[i].staff_channel_id, i);
// 					return ;
// 				}

// 			}
// 			interaction.channel.delete();
// 			if (index_staff > -1)
// 				BD_CONFIG.config_ticket.ticket_open_by.splice(index_staff, 1);
// 			BD_CONFIG.config_ticket.index_menu.splice(index_staff, 1);
// 			return ;
// 		}
	}
	fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
} catch (error) {
	console.log(error);
}
}
exports.ft_button_reponse_ticket_staff_send = ft_button_reponse_ticket_staff_send;
