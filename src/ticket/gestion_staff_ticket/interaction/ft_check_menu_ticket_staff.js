const fs = require('fs');
const { ft_button_open_ticket_staff, ft_button_open_ticket_bug_staff, ft_button_open_ticketadministratif_staff, ft_button_open_ticketpedago_staff, ft_button_open_ticketperso_staff, ft_button_open_ticketevent_staff, ft_button_open_ticketurgent_staff } = require('../button_staff/ft_button_open_ticket_staff');
const { ft_button_reponse_ticket_staff } = require('../button_staff/ft_button_reponse_ticket_staff');
const { ft_button_menu_ticket_staff_update } = require('../button_staff/ft_button_ticket_staff_update');
const { ft_button_reponse_ticket_staff_send } = require('./ft_interaction_reponse_send');
Discord = require('discord.js');

async function ft_check_menu_ticket_staff(interaction) {    
	try {
		if (interaction.isButton()) {
			if (interaction.customId.indexOf('BUTTON_STAFF') > -1) {
				BD_TICKET.channel_id = interaction.channel.id;
				BD_TICKET.id_message = interaction.message.id;
				BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));
				if (interaction.customId.indexOf('UPDATE') > -1) {
					ft_button_menu_ticket_staff_update(interaction, 1);
					return;
				}
				else if (interaction.customId.indexOf('BUG') > -1) {
					try {
						if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
							interaction.reply({ 
								content: "Vous avez déjà un menu d'ouvert !",
								ephemeral: true 
							});
							return;

						}
						if (BD_CONFIG.config_ticket.nbr_ticket_bug === 0) {
							interaction.reply({ 
								content: "Il n'y a pas de Bug !",
								ephemeral: true 
							});
							return ;
						}
						await ft_button_open_ticket_bug_staff(interaction, interaction.user.id, 1);
						await interaction.reply({ 
							content: "Ouverture de votre menu !",
							ephemeral: true 
						});
						await ft_button_menu_ticket_staff_update(interaction);
					} catch (error) {
						console.log(error);
					}
					
					return;
				} 
				else if (interaction.customId.indexOf('TICKET') > -1) {
					try {
						if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
							interaction.reply({ 
								content: "Vous avez déjà un menu d'ouvert !",
								ephemeral: true 
							});
							return;
						}
						if (BD_CONFIG.config_ticket.nbr_ticket === 0) {
							interaction.reply({ 
								content: "Il n'y a pas de Ticket !",
								ephemeral: true 
							});
							return ;
						}
						await ft_button_open_ticket_staff(interaction, interaction.user.id, 1);
						await ft_button_menu_ticket_staff_update(interaction);
						await interaction.reply({ 
							content: "Ouverture de votre menu !",
							ephemeral: true 
						});
					} catch (error) {
						console.log(error);
					}
					return ;
				} 
				else if (interaction.customId.indexOf('ADMINISTRATIF') > -1) {
					try {
						if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
							interaction.reply({ 
								content: "Vous avez déjà un menu d'ouvert !",
								ephemeral: true 
							});
							return;
						}
						if (BD_CONFIG.config_ticket.nbr_ticket_administratif === 0) {
							interaction.reply({ 
								content: "Il n'y a pas de demande administrative !",
								ephemeral: true 
							});
							return ;
						}
						await ft_button_open_ticketadministratif_staff(interaction, interaction.user.id, 1);
						await interaction.reply({ 
							content: "Ouverture de votre menu !",
							ephemeral: true 
						});
						await ft_button_menu_ticket_staff_update(interaction);
					} catch (error) {
						console.log(error);
					}
					return ;
				}
				else if (interaction.customId.indexOf('PEDAGO') > -1) {
					try {
						if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
							interaction.reply({ 
								content: "Vous avez déjà un menu d'ouvert !",
								ephemeral: true 
							});
							return;
						}
						if (BD_CONFIG.config_ticket.nbr_ticket_pedago === 0) {
							interaction.reply({ 
								content: "Il n'y a pas de ticket pedago !",
								ephemeral: true 
							});
							return ;
						}
						await ft_button_open_ticketpedago_staff(interaction, interaction.user.id, 1);
						await interaction.reply({ 
							content: "Ouverture de votre menu !",
							ephemeral: true 
						});
						await ft_button_menu_ticket_staff_update(interaction);
					} catch (error) {
						console.log(error);
					}
					return ;
				}
				else if (interaction.customId.indexOf('PERSO') > -1) {
					try {
						if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
							interaction.reply({ 
								content: "Vous avez déjà un menu d'ouvert !",
								ephemeral: true 
							});
							return;
						}
						if (BD_CONFIG.config_ticket.nbr_ticket_perso === 0) {
							interaction.reply({ 
								content: "Il n'y a pas de ticket personnel !",
								ephemeral: true 
							});
							return ;
						}
						await ft_button_open_ticketperso_staff(interaction, interaction.user.id, 1);
						await interaction.reply({ 
							content: "Ouverture de votre menu !",
							ephemeral: true 
						});
						await ft_button_menu_ticket_staff_update(interaction);
					} catch (error) {
						console.log(error);
					}
					return ;
				}
				else if (interaction.customId.indexOf('EVENT') > -1) {
					try {
						if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
							interaction.reply({ 
								content: "Vous avez déjà un menu d'ouvert !",
								ephemeral: true 
							});
							return;
						}
						if (BD_CONFIG.config_ticket.nbr_ticket_event === 0) {
							interaction.reply({ 
								content: "Il n'y a pas de demande d'évènement !",
								ephemeral: true 
							});
							return ;
						}
						await ft_button_open_ticketevent_staff(interaction, interaction.user.id, 1);
						await interaction.reply({ 
							content: "Ouverture de votre menu !",
							ephemeral: true 
						});
						await ft_button_menu_ticket_staff_update(interaction);
					} catch (error) {
						console.log(error);
					}
					return ;
				}
				else if (interaction.customId.indexOf('URGENT') > -1) {
					try {
						if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
							interaction.reply({ 
								content: "Vous avez déjà un menu d'ouvert !",
								ephemeral: true 
							});
							return;
						}
						if (BD_CONFIG.config_ticket.nbr_ticket_urgent === 0) {
							interaction.reply({ 
								content: "Il n'y a pas de demande urgente !",
								ephemeral: true 
							});
							return ;
						}
						await ft_button_open_ticketurgent_staff(interaction, interaction.user.id, 1);
						await interaction.reply({ 
							content: "Ouverture de votre menu !",
							ephemeral: true 
						});
						await ft_button_menu_ticket_staff_update(interaction);
					} catch (error) {
						console.log(error);
					}
					return ;
				}
				else if (interaction.customId.indexOf('PING') > -1) {
					if (BD_CONFIG.config_ticket.ping.indexOf(interaction.user.id) > -1) {
						BD_CONFIG.config_ticket.ping.splice(BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id), 1);
						interaction.reply({ 
							content: "Tu ne seras plus ping.",
							ephemeral: true 
						});
					} else {
						BD_CONFIG.config_ticket.ping.push(interaction.user.id);
						interaction.reply({ 
							content: "Tu seras ping si un nouveau ticket est créé.",
							ephemeral: true 
						});
					}
					fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
					return;
				} 
				return ;
			}
			if (interaction.customId.indexOf('BUTTON_OPEN_TICKET') > -1) {
				if (interaction.customId.indexOf('REPONSE') > -1) {
					try {
						BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
						BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));    
						if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
							BD_TICKET.ticket_or_bug[BD_CONFIG.config_ticket.index_menu[BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id)]].idmsgmenu = interaction.message.id;
							fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
							await ft_button_reponse_ticket_staff(interaction, BD_CONFIG.config_ticket.index_menu[BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id)]);	
							await ft_button_menu_ticket_staff_update(interaction);
							return ;
						} else
							return ;
					} catch (error) {
						return (console.log(error));
					}
					return;
				} else if (interaction.customId.indexOf('REPVALID') > -1) {
					try {
						let index_ticket = -1;
						BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
						BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));
						if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
							index_ticket = BD_CONFIG.config_ticket.index_menu[BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id)];
							if (BD_TICKET.ticket_or_bug[index_ticket].close_statut == true || BD_TICKET.ticket_or_bug[index_ticket].solve_statue == true) {
								interaction.reply({ 
									content: `Oups quelqu'un à répondu avant vous !`,
									ephemeral: true 
								});
								return ;
							}
							BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = interaction.message.id;
						} else
							return ;
						if (BD_TICKET.ticket_or_bug[index_ticket].txt_solve.length === 0) {
							interaction.reply({ 
								content: `Réponse vide...`,
								ephemeral: true 
							});
							return ;
						}
						fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
						ft_button_reponse_ticket_staff_send(interaction, index_ticket, BD_TICKET, BD_CONFIG);
						return ;
					} catch (error) {
						return (console.log(error));
					}
				} else if (interaction.customId.indexOf('REPAUTO') > -1) {
					try {
						let index_ticket = -1;
						BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
						BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));
						if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
							index_ticket = BD_CONFIG.config_ticket.index_menu[BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id)];
							if (BD_TICKET.ticket_or_bug[index_ticket].close_statut == true || BD_TICKET.ticket_or_bug[index_ticket].solve_statue == true) {
								interaction.reply({ 
									content: `Oups quelqu'un à répondu avant vous !`,
									ephemeral: true 
								});
								return ;
							}
							BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = interaction.message.id;
						} else
							return ;
						fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
						ft_button_reponse_ticket_staff_send(interaction, index_ticket, BD_TICKET, BD_CONFIG, 1);
						return ;
					} catch (error) {
						return (console.log(error));
					}
				}  else if (interaction.customId.indexOf('FAQ') > -1) {
					try {
						let index_ticket = -1;
						BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
						BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));
						if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
							index_ticket = BD_CONFIG.config_ticket.index_menu[BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id)];
							if (BD_TICKET.ticket_or_bug[index_ticket].close_statut == true || BD_TICKET.ticket_or_bug[index_ticket].solve_statue == true) {
								interaction.reply({ 
									content: `Oups quelqu'un à répondu avant vous !`,
									ephemeral: true 
								});
								return ;
							}
							BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = interaction.message.id;
						} else
							return ;
						fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
						ft_button_reponse_ticket_staff_send(interaction, index_ticket, BD_TICKET, BD_CONFIG, undefined, 1);
						return ;
					} catch (error) {
						return (console.log(error));
					}
				}
				else if (interaction.customId.indexOf('NEXT') > -1) {
					try {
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
					} catch (error) {
						return (console.log(error));
					}
				}
				else if (interaction.customId.indexOf('BACK') > -1) {
					try {
						BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
						BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));    
						let next_statut = false;
						let index_staff_config = -1;
						if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
							index_staff_config = BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id); 
						} else
							return ;
						//console.log("index staff => " +BD_CONFIG.config_ticket.index_menu[index_staff_config]);
						//console.log("BD_TICKET.ticket_or_bug.length => " +BD_TICKET.ticket_or_bug.length);
						console.log(BD_TICKET.ticket_or_bug.length)
						console.log(BD_CONFIG.config_ticket.index_menu[index_staff_config]);
						let index_list_back = 0;
						if (BD_CONFIG.config_ticket.index_menu[index_staff_config] + 1 >= (BD_TICKET.ticket_or_bug.length - 1))
							index_list_back = 0;
						else
							index_list_back = BD_CONFIG.config_ticket.index_menu[index_staff_config] + 1;
						for (let i = index_list_back; i < BD_TICKET.ticket_or_bug.length; i++) {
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
							console.log("BD_CONFIG.config_ticket.index_menu[index_staff_config] : " +BD_CONFIG.config_ticket.index_menu[index_staff_config]);
							console.log("BD_TICKET.ticket_or_bug.length : " +BD_TICKET.ticket_or_bug.length);
							console.log("i : " +i);
							if (i === BD_CONFIG.config_ticket.index_menu[index_staff_config])
								break ;
							if (i === BD_TICKET.ticket_or_bug.length)
								i = 0;
						}
						if (next_statut === false) {
							interaction.reply({ 
								content: `Il n'y a pas d'autres ticket à lire !`,
								ephemeral: true 
							});
						}
						return ;
					} catch (error) {
						return (console.log(error));
					}
				}
				else if (interaction.customId.indexOf('MENU') > -1) {
					try {
						BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
						BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));    
						for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
							if (BD_TICKET.ticket_or_bug[i].staff_channel_id === interaction.channel.id) {
								if (BD_TICKET.ticket_or_bug[i].choix_bug_statut === true) {
									BD_TICKET.ticket_or_bug[i].staff_to_send = false;
									BD_TICKET.ticket_or_bug[i].staff_statut = false;
									fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
									ft_button_open_ticket_bug_staff(interaction, interaction.user.id, -1, BD_TICKET.ticket_or_bug[i].staff_channel_id, BD_TICKET.ticket_or_bug[i].idmsgmenu);
								} else if (BD_TICKET.ticket_or_bug[i].choix_ticket_statut === true) {
									BD_TICKET.ticket_or_bug[i].staff_to_send = false;
									BD_TICKET.ticket_or_bug[i].staff_statut = false;
									fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
									ft_button_open_ticket_staff(interaction, interaction.user.id, -1, BD_TICKET.ticket_or_bug[i].staff_channel_id, BD_TICKET.ticket_or_bug[i].idmsgmenu);
								}
								break;
							}
						}
					} catch (error) {
						return (console.log(error));
					}
				} else if (interaction.customId.indexOf('LEAVE') > -1) {
					try {
						BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
						BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));    
						for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
							if (BD_TICKET.ticket_or_bug[i].staff_channel_id === interaction.channel.id) {
								BD_TICKET.ticket_or_bug[i].staff_to_send = false;
								BD_TICKET.ticket_or_bug[i].staff_statut = false;
								BD_TICKET.ticket_or_bug[i].staff_channel_id = "";
								BD_TICKET.ticket_or_bug[i].staff_id = "";
								BD_CONFIG.config_ticket.index_menu.splice(BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id), 1);
								BD_CONFIG.config_ticket.ticket_open_by.splice(BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id), 1);
								fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
								fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
								await interaction.channel.delete();
								await ft_button_menu_ticket_staff_update(interaction);
								return ;
							}
						}
						await interaction.reply({ 
							content: `Seul le propriétaire de ce canal peux le quitter !`,
							ephemeral: true 
						});
						return ;
					} catch (error) {
						return (console.log(error));
					}
				}
			}
		}        
	} catch (error) {
		console.log(error);
	}
}
exports.ft_check_menu_ticket_staff = ft_check_menu_ticket_staff;
