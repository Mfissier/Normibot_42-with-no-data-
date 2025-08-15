const fs = require('fs');
const { ft_button_menu_ticket_new_choix_annulation, ft_button_menu_ticket_new_choix_user, ft_button_menu_ticket_new_choix_autre, ft_button_menu_ticket_new_choix_bug, ft_button_menu_ticket_titre_user, ft_button_menu_ticket_envoi_staff, ft_button_menu_ticket_choix_perso, ft_button_menu_ticket_choix_administratif, ft_button_menu_ticket_choix_pedago, ft_button_menu_ticket_choix_urgent, ft_button_menu_choix_ticketautre, ft_button_menu_ticket_choix_event } = require('../button/ft_button_menu_ticket_new_choix_user');
const { ft_interactin_reponse_ticket } = require('./ft_interaction_reponse_ticket');
Discord = require('discord.js');

async function ft_check_menu_ticket(interaction) {
    
    try {
        let index_user = -1
        if (interaction.isButton()) {
            if (interaction.customId === 'BUTTON_OPEN_TICKET') {
                BD_USERS = JSON.parse(fs.readFileSync(__dirname + "/../../../data/users/users.json", "utf-8", (err, data)=>{if (err) return"Error";}));
                BD_TICKET = JSON.parse(fs.readFileSync(__dirname + "/../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
                msg = await interaction.member.send('Ouverture de ton ticket !\n> **Les messages envoyés en messages privés au bot ne seront pas relayés !**').then(msg => {
                    for (let i = 0; i < BD_USERS.users.length; i++) {
                        if (BD_USERS.users[i].id === interaction.user.id) {
                            index_user = i;
                            break ;
                        }
                    }
                    if (index_user === -1)
                        return ;
                    ft_button_menu_ticket_new_choix_user(interaction, index_user,BD_USERS, BD_TICKET);
                }).catch(error => {
                    interaction.reply({ 
                        content : "** Tu n'as pas accepté que l'on puisse t'envoyer de message privé !**\n\
> Vérifie tes [`paramètres de confidentialité`]",
                        ephemeral : true
                    })
                    return ;
                });
                return ;
            }
            else if (interaction.customId === 'BUTTON_TICKET_INFO') {
                try {
                    BD_USERS = JSON.parse(fs.readFileSync(__dirname + "/../../../data/users/users.json", "utf-8", (err, data)=>{if (err) return"Error";}));
                    BD_TICKET = JSON.parse(fs.readFileSync(__dirname + "/../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
                    for (let i = 0; i < BD_USERS.users.length; i++) {
                        if (BD_USERS.users[i].id === interaction.user.id) {
                            index_user = i;
                            break ;
                        }
                    }
                    if (index_user === -1)
                        return ;
                    ft_interactin_reponse_ticket(interaction, index_user, BD_USERS, BD_TICKET);
                } catch (error) {
                    console.log(error)    
                }
                return ;
            } else if (interaction.customId.indexOf('BUTTON_MENU_TICKET_USER') > -1) {
                try {
                    BD_USERS = JSON.parse(fs.readFileSync(__dirname + "/../../../data/users/users.json", "utf-8", (err, data)=>{if (err) return"Error";}));
                    BD_TICKET = JSON.parse(fs.readFileSync(__dirname + "/../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
                    for (let i = 0; i < BD_USERS.users.length; i++) {
                        if (BD_USERS.users[i].id === interaction.user.id) {
                            index_user = i;
                            break ;
                        }
                    }
                    if (index_user === -1)
                        return ;
                    if (interaction.customId.indexOf('CHOIXBUG') > -1) {
                        ft_button_menu_ticket_new_choix_bug(interaction, index_user, BD_USERS, BD_TICKET);
                        return ;
                    } else if (interaction.customId.indexOf('CHOIXAUTRE') > -1) {
                        ft_button_menu_choix_ticketautre(interaction, index_user, BD_USERS, BD_TICKET);
                        return ;
                    } else if (interaction.customId.indexOf('CHOIXPERSO') > -1) {
                        ft_button_menu_ticket_choix_perso(interaction, index_user, BD_USERS, BD_TICKET);
                        return ;
                    } else if (interaction.customId.indexOf('CHOIXADMINISTRATIF') > -1) {
                        ft_button_menu_ticket_choix_administratif(interaction, index_user, BD_USERS, BD_TICKET);
                        return ;
                    } else if (interaction.customId.indexOf('CHOIXPEDAGO') > -1) {
                        ft_button_menu_ticket_choix_pedago(interaction, index_user, BD_USERS, BD_TICKET);
                        // ft_button_menu_ticket_new_choix_autre(interaction, index_user, BD_USERS, BD_TICKET);
                        return ;
                    } else if (interaction.customId.indexOf('CHOIXURGENT') > -1) {
                        ft_button_menu_ticket_choix_urgent(interaction, index_user, BD_USERS, BD_TICKET);
                        // ft_button_menu_ticket_new_choix_autre(interaction, index_user, BD_USERS, BD_TICKET);
                        return ;
                    } else if (interaction.customId.indexOf('CHOIXEVENT') > -1) {
                        ft_button_menu_ticket_choix_event(interaction, index_user, BD_USERS, BD_TICKET);
                        return ;
                    } else if (interaction.customId.indexOf('ANNULER') > -1) {
                        ft_button_menu_ticket_new_choix_annulation(interaction,BD_USERS, BD_TICKET);
                        return ;
                    } else if (interaction.customId.indexOf('TITRE') > -1) {
                        ft_button_menu_ticket_titre_user(interaction, index_user, BD_USERS, BD_TICKET);
                        return ;
                    } else if (interaction.customId.indexOf('TEXTE') > -1) {
                        ft_button_menu_ticket_envoi_staff(interaction, index_user, BD_USERS, BD_TICKET);
                        return ;
                    }
                    
                } catch (error) {
                    console.log(error)    
                }
            }
        }        
    } catch (error) {
        console.log(error);
    }
}
exports.ft_check_menu_ticket = ft_check_menu_ticket;
