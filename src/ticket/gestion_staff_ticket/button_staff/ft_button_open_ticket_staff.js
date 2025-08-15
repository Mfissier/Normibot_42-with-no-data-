const fs = require('fs');
Discord = require('discord.js');

async function ft_button_open_ticket_staff(interaction, id_staff, check_send, id_channel, msgmenu) {
    try {
        BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        let index_staff_config = -1;
        let index_ticket; 
        if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
            index_staff_config = BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id);
            if (BD_CONFIG.config_ticket.index_menu[index_staff_config] >= 0)  
                index_ticket = BD_CONFIG.config_ticket.index_menu[index_staff_config];
            else
                index_ticket = -1;
        }
        if (check_send > -1) {
            for (let i = BD_TICKET.ticket_or_bug.length - 1; i >= 0; i--) {
                if (BD_TICKET.ticket_or_bug[i].close_statut === false && BD_TICKET.ticket_or_bug[i].choix_ticket_statut === true && BD_TICKET.ticket_or_bug[i].ticket_statut === true && BD_TICKET.ticket_or_bug[i].staff_statut === false) {  // !
                    index_ticket = i;
                    break;
                }
            }
        }
        if (index_ticket === -1) {
            interaction.reply({ 
                content: `Il n'y a finalement pas de bug à régler...`,
                ephemeral: true 
            });
            return;
        }
        if (check_send === 1) {
            channel_clone = await interaction.guild.channels.cache.find(elem => elem.name === '『📣』ticket').clone(undefined, true, false, 'Needed a clone');
            if (interaction.member.nickname == null)
                channel_clone.setName("『📣』" + interaction.member.user.username);
            else
                channel_clone.setName("『📣』" + interaction.member.nickname);
            BD_CONFIG.config_ticket.ticket_open_by.push(id_staff);
            BD_CONFIG.config_ticket.index_menu.push(index_ticket);
            BD_TICKET.ticket_or_bug[index_ticket].staff_channel_id = channel_clone.id;
        } else {
            BD_TICKET.ticket_or_bug[index_ticket].staff_channel_id = id_channel;
            BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = msgmenu;
        }
        BD_TICKET.ticket_or_bug[index_ticket].staff_id = id_staff;
        BD_TICKET.ticket_or_bug[index_ticket].staff_statut = true;
        var New = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("BUTTON_OPEN_TICKET_REPONSE")
                .setLabel("OUVRIR LE TICKET !")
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
        let new_msg;
        let statut_msg = undefined;
        if (BD_TICKET.ticket_or_bug[index_ticket].txt.length != 0)
            statut_msg = "Le Ticket est en attente d'être envoyé !";
        else
            statut_msg = "Le Ticket est vide";
        if (check_send === 1) {
            new_msg = await channel_clone.send({content : "\
**__`Aperçu du Ticket` :__**\n\
De : **"+ BD_TICKET.ticket_or_bug[index_ticket].nickname +", le "+ BD_TICKET.ticket_or_bug[index_ticket].date +"**\n\
Sujet : **["+ BD_TICKET.ticket_or_bug[index_ticket].titre +"]**\n\
``` ```\n\
***"+ statut_msg +"***\n\
                        ", components : [New]});
            BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = await new_msg.id;
        }
        else {
            interaction.update({content : "\
**__`Aperçu du Ticket` :__**\n\
De : **"+ BD_TICKET.ticket_or_bug[index_ticket].nickname +", le "+ BD_TICKET.ticket_or_bug[index_ticket].date +"**\n\
Sujet : **["+ BD_TICKET.ticket_or_bug[index_ticket].titre +"]**\n\
``` ```\n\
***"+ statut_msg +"***\n\
                        ", components : [New]});
        }
        fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
        fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
    } catch (error) {
        console.log(error);
    }    
}

async function ft_button_open_ticketperso_staff(interaction, id_staff, check_send, id_channel, msgmenu) {
    try {
        BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        let index_staff_config = -1;
        let index_ticket; 
        if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
            index_staff_config = BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id);
            if (BD_CONFIG.config_ticket.index_menu[index_staff_config] >= 0)  
                index_ticket = BD_CONFIG.config_ticket.index_menu[index_staff_config];
            else
                index_ticket = -1;
        }
        if (check_send > -1) {
            for (let i = BD_TICKET.ticket_or_bug.length - 1; i >= 0; i--) {
                if (BD_TICKET.ticket_or_bug[i].close_statut === false && BD_TICKET.ticket_or_bug[i].choix_ticket_perso === true && BD_TICKET.ticket_or_bug[i].ticket_statut === true && BD_TICKET.ticket_or_bug[i].staff_statut === false) {  // !
                    index_ticket = i;
                    break;
                }
            }
        }
        if (index_ticket === -1) {
            interaction.reply({ 
                content: `Il n'y a finalement pas de bug à régler...`,
                ephemeral: true 
            });
            return;
        }
        if (check_send === 1) {
            channel_clone = await interaction.guild.channels.cache.find(elem => elem.name === '『📣』ticket').clone(undefined, true, false, 'Needed a clone');
            if (interaction.member.nickname == null)
                channel_clone.setName("『📣』" + interaction.member.user.username);
            else
                channel_clone.setName("『📣』" + interaction.member.nickname);
            BD_CONFIG.config_ticket.ticket_open_by.push(id_staff);
            BD_CONFIG.config_ticket.index_menu.push(index_ticket);
            BD_TICKET.ticket_or_bug[index_ticket].staff_channel_id = channel_clone.id;
        } else {
            BD_TICKET.ticket_or_bug[index_ticket].staff_channel_id = id_channel;
            BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = msgmenu;
        }
        BD_TICKET.ticket_or_bug[index_ticket].staff_id = id_staff;
        BD_TICKET.ticket_or_bug[index_ticket].staff_statut = true;
        var New = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("BUTTON_OPEN_TICKET_REPONSE")
                .setLabel("OUVRIR LE TICKET !")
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
        let new_msg;
        let statut_msg = undefined;
        if (BD_TICKET.ticket_or_bug[index_ticket].txt.length != 0)
            statut_msg = "Le Ticket est en attente d'être envoyé !";
        else
            statut_msg = "Le Ticket est vide";
        if (check_send === 1) {
            new_msg = await channel_clone.send({content : "\
**__`Aperçu du Ticket Perso` :__**\n\
De : **"+ BD_TICKET.ticket_or_bug[index_ticket].nickname +", le "+ BD_TICKET.ticket_or_bug[index_ticket].date +"**\n\
Sujet : **["+ BD_TICKET.ticket_or_bug[index_ticket].titre +"]**\n\
``` ```\n\
***"+ statut_msg +"***\n\
                        ", components : [New]});
            BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = await new_msg.id;
        }
        else {
            interaction.update({content : "\
**__`Aperçu du Ticket Perso` :__**\n\
De : **"+ BD_TICKET.ticket_or_bug[index_ticket].nickname +", le "+ BD_TICKET.ticket_or_bug[index_ticket].date +"**\n\
Sujet : **["+ BD_TICKET.ticket_or_bug[index_ticket].titre +"]**\n\
``` ```\n\
***"+ statut_msg +"***\n\
                        ", components : [New]});
        }
        fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
        fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
    } catch (error) {
        console.log(error);
    }    
}

async function ft_button_open_ticketurgent_staff(interaction, id_staff, check_send, id_channel, msgmenu) {
    try {
        BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        let index_staff_config = -1;
        let index_ticket; 
        if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
            index_staff_config = BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id);
            if (BD_CONFIG.config_ticket.index_menu[index_staff_config] >= 0)  
                index_ticket = BD_CONFIG.config_ticket.index_menu[index_staff_config];
            else
                index_ticket = -1;
        }
        if (check_send > -1) {
            for (let i = BD_TICKET.ticket_or_bug.length - 1; i >= 0; i--) {
                if (BD_TICKET.ticket_or_bug[i].close_statut === false && BD_TICKET.ticket_or_bug[i].choix_ticket_urgent === true && BD_TICKET.ticket_or_bug[i].ticket_statut === true && BD_TICKET.ticket_or_bug[i].staff_statut === false) {  // !
                    index_ticket = i;
                    break;
                }
            }
        }
        if (index_ticket === -1) {
            interaction.reply({ 
                content: `Il n'y a finalement pas de bug à régler...`,
                ephemeral: true 
            });
            return;
        }
        if (check_send === 1) {
            channel_clone = await interaction.guild.channels.cache.find(elem => elem.name === '『📣』ticket').clone(undefined, true, false, 'Needed a clone');
            if (interaction.member.nickname == null)
                channel_clone.setName("『📣』" + interaction.member.user.username);
            else
                channel_clone.setName("『📣』" + interaction.member.nickname);
            BD_CONFIG.config_ticket.ticket_open_by.push(id_staff);
            BD_CONFIG.config_ticket.index_menu.push(index_ticket);
            BD_TICKET.ticket_or_bug[index_ticket].staff_channel_id = channel_clone.id;
        } else {
            BD_TICKET.ticket_or_bug[index_ticket].staff_channel_id = id_channel;
            BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = msgmenu;
        }
        BD_TICKET.ticket_or_bug[index_ticket].staff_id = id_staff;
        BD_TICKET.ticket_or_bug[index_ticket].staff_statut = true;
        var New = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("BUTTON_OPEN_TICKET_REPONSE")
                .setLabel("OUVRIR LE TICKET !")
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
        let new_msg;
        let statut_msg = undefined;
        if (BD_TICKET.ticket_or_bug[index_ticket].txt.length != 0)
            statut_msg = "Le Ticket est en attente d'être envoyé !";
        else
            statut_msg = "Le Ticket est vide";
        if (check_send === 1) {
            new_msg = await channel_clone.send({content : "\
**__`Aperçu du Ticket (URGENT)` :__**\n\
De : **"+ BD_TICKET.ticket_or_bug[index_ticket].nickname +", le "+ BD_TICKET.ticket_or_bug[index_ticket].date +"**\n\
Sujet : **["+ BD_TICKET.ticket_or_bug[index_ticket].titre +"]**\n\
``` ```\n\
***"+ statut_msg +"***\n\
                        ", components : [New]});
            BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = await new_msg.id;
        }
        else {
            interaction.update({content : "\
**__`Aperçu du Ticket (URGENT)` :__**\n\
De : **"+ BD_TICKET.ticket_or_bug[index_ticket].nickname +", le "+ BD_TICKET.ticket_or_bug[index_ticket].date +"**\n\
Sujet : **["+ BD_TICKET.ticket_or_bug[index_ticket].titre +"]**\n\
``` ```\n\
***"+ statut_msg +"***\n\
                        ", components : [New]});
        }
        fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
        fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
    } catch (error) {
        console.log(error);
    }    
}

async function ft_button_open_ticketadministratif_staff(interaction, id_staff, check_send, id_channel, msgmenu) {
    try {
        BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        let index_staff_config = -1;
        let index_ticket; 
        if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
            index_staff_config = BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id);
            if (BD_CONFIG.config_ticket.index_menu[index_staff_config] >= 0)  
                index_ticket = BD_CONFIG.config_ticket.index_menu[index_staff_config];
            else
                index_ticket = -1;
        }
        if (check_send > -1) {
            for (let i = BD_TICKET.ticket_or_bug.length - 1; i >= 0; i--) {
                if (BD_TICKET.ticket_or_bug[i].close_statut === false && BD_TICKET.ticket_or_bug[i].choix_ticket_administratif === true && BD_TICKET.ticket_or_bug[i].ticket_statut === true && BD_TICKET.ticket_or_bug[i].staff_statut === false) {  // !
                    index_ticket = i;
                    break;
                }
            }
        }
        if (index_ticket === -1) {
            interaction.reply({ 
                content: `Il n'y a finalement pas de bug à régler...`,
                ephemeral: true 
            });
            return;
        }
        if (check_send === 1) {
            channel_clone = await interaction.guild.channels.cache.find(elem => elem.name === '『📣』ticket').clone(undefined, true, false, 'Needed a clone');
            if (interaction.member.nickname == null)
                channel_clone.setName("『📣』" + interaction.member.user.username);
            else
                channel_clone.setName("『📣』" + interaction.member.nickname);
            BD_CONFIG.config_ticket.ticket_open_by.push(id_staff);
            BD_CONFIG.config_ticket.index_menu.push(index_ticket);
            console.log(BD_TICKET.ticket_or_bug[index_ticket]);
            BD_TICKET.ticket_or_bug[index_ticket].staff_channel_id = channel_clone.id;
        } else {
            BD_TICKET.ticket_or_bug[index_ticket].staff_channel_id = id_channel;
            BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = msgmenu;
        }
        BD_TICKET.ticket_or_bug[index_ticket].staff_id = id_staff;
        BD_TICKET.ticket_or_bug[index_ticket].staff_statut = true;
        var New = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("BUTTON_OPEN_TICKET_REPONSE")
                .setLabel("OUVRIR LE TICKET !")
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
        let new_msg;
        let statut_msg = undefined;
        if (BD_TICKET.ticket_or_bug[index_ticket].txt.length != 0)
            statut_msg = "Le Ticket est en attente d'être envoyé !";
        else
            statut_msg = "Le Ticket est vide";
        if (check_send === 1) {
            new_msg = await channel_clone.send({content : "\
**__`Aperçu du Ticket (Administratif)` :__**\n\
De : **"+ BD_TICKET.ticket_or_bug[index_ticket].nickname +", le "+ BD_TICKET.ticket_or_bug[index_ticket].date +"**\n\
Sujet : **["+ BD_TICKET.ticket_or_bug[index_ticket].titre +"]**\n\
``` ```\n\
***"+ statut_msg +"***\n\
                        ", components : [New]});
            BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = await new_msg.id;
        }
        else {
            interaction.update({content : "\
**__`Aperçu du Ticket (Administratif)` :__**\n\
De : **"+ BD_TICKET.ticket_or_bug[index_ticket].nickname +", le "+ BD_TICKET.ticket_or_bug[index_ticket].date +"**\n\
Sujet : **["+ BD_TICKET.ticket_or_bug[index_ticket].titre +"]**\n\
``` ```\n\
***"+ statut_msg +"***\n\
                        ", components : [New]});
        }
        fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
        fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
    } catch (error) {
        console.log(error);
    }    
}
async function ft_button_open_ticketpedago_staff(interaction, id_staff, check_send, id_channel, msgmenu) {
    try {
        BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        let index_staff_config = -1;
        let index_ticket; 
        if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
            index_staff_config = BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id);
            if (BD_CONFIG.config_ticket.index_menu[index_staff_config] >= 0)  
                index_ticket = BD_CONFIG.config_ticket.index_menu[index_staff_config];
            else
                index_ticket = -1;
        }
        if (check_send > -1) {
            for (let i = BD_TICKET.ticket_or_bug.length - 1; i >= 0; i--) {
                if (BD_TICKET.ticket_or_bug[i].close_statut === false && BD_TICKET.ticket_or_bug[i].choix_ticket_pedago === true && BD_TICKET.ticket_or_bug[i].ticket_statut === true && BD_TICKET.ticket_or_bug[i].staff_statut === false) {  // !
                    index_ticket = i;
                    break;
                }
            }
        }
        if (index_ticket === -1) {
            interaction.reply({ 
                content: `Il n'y a finalement pas de bug à régler...`,
                ephemeral: true 
            });
            return;
        }
        if (check_send === 1) {
            channel_clone = await interaction.guild.channels.cache.find(elem => elem.name === '『📣』ticket').clone(undefined, true, false, 'Needed a clone');
            if (interaction.member.nickname == null)
                channel_clone.setName("『📣』" + interaction.member.user.username);
            else
                channel_clone.setName("『📣』" + interaction.member.nickname);
            BD_CONFIG.config_ticket.ticket_open_by.push(id_staff);
            BD_CONFIG.config_ticket.index_menu.push(index_ticket);
            BD_TICKET.ticket_or_bug[index_ticket].staff_channel_id = channel_clone.id;
        } else {
            BD_TICKET.ticket_or_bug[index_ticket].staff_channel_id = id_channel;
            BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = msgmenu;
        }
        BD_TICKET.ticket_or_bug[index_ticket].staff_id = id_staff;
        BD_TICKET.ticket_or_bug[index_ticket].staff_statut = true;
        var New = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("BUTTON_OPEN_TICKET_REPONSE")
                .setLabel("OUVRIR LE TICKET !")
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
        let new_msg;
        let statut_msg = undefined;
        if (BD_TICKET.ticket_or_bug[index_ticket].txt.length != 0)
            statut_msg = "Le Ticket est en attente d'être envoyé !";
        else
            statut_msg = "Le Ticket est vide";
        if (check_send === 1) {
            new_msg = await channel_clone.send({content : "\
**__`Aperçu du Ticket (Question Pedago)` :__**\n\
De : **"+ BD_TICKET.ticket_or_bug[index_ticket].nickname +", le "+ BD_TICKET.ticket_or_bug[index_ticket].date +"**\n\
Sujet : **["+ BD_TICKET.ticket_or_bug[index_ticket].titre +"]**\n\
``` ```\n\
***"+ statut_msg +"***\n\
                        ", components : [New]});
            BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = await new_msg.id;
        }
        else {
            interaction.update({content : "\
**__`Aperçu du Ticket (Question Pedago)` :__**\n\
De : **"+ BD_TICKET.ticket_or_bug[index_ticket].nickname +", le "+ BD_TICKET.ticket_or_bug[index_ticket].date +"**\n\
Sujet : **["+ BD_TICKET.ticket_or_bug[index_ticket].titre +"]**\n\
``` ```\n\
***"+ statut_msg +"***\n\
                        ", components : [New]});
        }
        fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
        fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
    } catch (error) {
        console.log(error);
    }    
}
async function ft_button_open_ticketevent_staff(interaction, id_staff, check_send, id_channel, msgmenu) {
    try {
        BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        let index_staff_config = -1;
        let index_ticket; 
        if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
            index_staff_config = BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id);
            if (BD_CONFIG.config_ticket.index_menu[index_staff_config] >= 0)  
                index_ticket = BD_CONFIG.config_ticket.index_menu[index_staff_config];
            else
                index_ticket = -1;
        }
        if (check_send > -1) {
            for (let i = BD_TICKET.ticket_or_bug.length - 1; i >= 0; i--) {
                if (BD_TICKET.ticket_or_bug[i].close_statut === false && BD_TICKET.ticket_or_bug[i].choix_ticket_event === true && BD_TICKET.ticket_or_bug[i].ticket_statut === true && BD_TICKET.ticket_or_bug[i].staff_statut === false) {  // !
                    index_ticket = i;
                    break;
                }
            }
        }
        if (index_ticket === -1) {
            interaction.reply({ 
                content: `Il n'y a finalement pas de bug à régler...`,
                ephemeral: true 
            });
            return;
        }
        if (check_send === 1) {
            channel_clone = await interaction.guild.channels.cache.find(elem => elem.name === '『📣』ticket').clone(undefined, true, false, 'Needed a clone');
            if (interaction.member.nickname == null)
                channel_clone.setName("『📣』" + interaction.member.user.username);
            else
                channel_clone.setName("『📣』" + interaction.member.nickname);
            BD_CONFIG.config_ticket.ticket_open_by.push(id_staff);
            BD_CONFIG.config_ticket.index_menu.push(index_ticket);
            BD_TICKET.ticket_or_bug[index_ticket].staff_channel_id = channel_clone.id;
        } else {
            BD_TICKET.ticket_or_bug[index_ticket].staff_channel_id = id_channel;
            BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = msgmenu;
        }
        BD_TICKET.ticket_or_bug[index_ticket].staff_id = id_staff;
        BD_TICKET.ticket_or_bug[index_ticket].staff_statut = true;
        var New = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("BUTTON_OPEN_TICKET_REPONSE")
                .setLabel("OUVRIR LE TICKET !")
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
        let new_msg;
        let statut_msg = undefined;
        if (BD_TICKET.ticket_or_bug[index_ticket].txt.length != 0)
            statut_msg = "Le Ticket est en attente d'être envoyé !";
        else
            statut_msg = "Le Ticket est vide";
        if (check_send === 1) {
            new_msg = await channel_clone.send({content : "\
**__`Aperçu du Ticket (EVENT)` :__**\n\
De : **"+ BD_TICKET.ticket_or_bug[index_ticket].nickname +", le "+ BD_TICKET.ticket_or_bug[index_ticket].date +"**\n\
Sujet : **["+ BD_TICKET.ticket_or_bug[index_ticket].titre +"]**\n\
``` ```\n\
***"+ statut_msg +"***\n\
                        ", components : [New]});
            BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = await new_msg.id;
        }
        else {
            interaction.update({content : "\
**__`Aperçu du Ticket (EVENT)` :__**\n\
De : **"+ BD_TICKET.ticket_or_bug[index_ticket].nickname +", le "+ BD_TICKET.ticket_or_bug[index_ticket].date +"**\n\
Sujet : **["+ BD_TICKET.ticket_or_bug[index_ticket].titre +"]**\n\
``` ```\n\
***"+ statut_msg +"***\n\
                        ", components : [New]});
        }
        fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
        fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
    } catch (error) {
        console.log(error);
    }    
}
async function ft_button_open_ticket_bug_staff(interaction, id_staff, check_send, id_channel, msgmenu) {
    try {
        BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        let index_staff_config = -1;
        let index_ticket;
        if (BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id) > -1) {
            index_staff_config = BD_CONFIG.config_ticket.ticket_open_by.indexOf(interaction.user.id);
            if (BD_CONFIG.config_ticket.index_menu[index_staff_config] > 0) 
                index_ticket = BD_CONFIG.config_ticket.index_menu[index_staff_config];
            else
                index_ticket = -1;
        }
        if (check_send > -1) {
            for (let i = BD_TICKET.ticket_or_bug.length - 1; i >= 0; i--) {
                if (BD_TICKET.ticket_or_bug[i].close_statut === false && BD_TICKET.ticket_or_bug[i].ticket_statut === true && BD_TICKET.ticket_or_bug[i].choix_bug_statut === true && BD_TICKET.ticket_or_bug[i].staff_statut === false) { 
                    index_ticket = i;
                    break;
                }
            }
        }
        if (index_ticket === -1) {
            interaction.reply({ 
                content: `Il n'y a finalement pas de bug à régler...`,
                ephemeral: true 
            });
            return;
        }
        var New = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("BUTTON_OPEN_TICKET_REPONSE")
                .setLabel("OUVRIR LE TICKET !")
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
        if (check_send === 1) {
            channel_clone = await interaction.guild.channels.cache.find(elem => elem.name === '『📣』ticket').clone(undefined, true, false, 'Needed a clone');
            if (interaction.member.nickname == null)
                channel_clone.setName("『📣』" + interaction.member.user.username);
            else
                channel_clone.setName("『📣』" + interaction.member.nickname);
            BD_TICKET.ticket_or_bug[index_ticket].staff_channel_id = channel_clone.id;
            BD_CONFIG.config_ticket.ticket_open_by.push(id_staff);
            BD_CONFIG.config_ticket.index_menu.push(index_ticket);
        }else {
            BD_TICKET.ticket_or_bug[index_ticket].staff_channel_id = id_channel;
            BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = msgmenu;
        }
        BD_TICKET.ticket_or_bug[index_ticket].staff_id = id_staff;
        BD_TICKET.ticket_or_bug[index_ticket].staff_statut = true;
        let new_msg;
        let statut_msg = undefined;
        if (BD_TICKET.ticket_or_bug[index_ticket].txt.length != 0)
            statut_msg = "Le Ticket est en attente d'être envoyé !";
        else
            statut_msg = "Le Ticket est vide";
        if (check_send === 1) {
            new_msg = await channel_clone.send({content : "\
**__`Aperçu du Ticket (BUG)` :__**\n\
De : **"+ BD_TICKET.ticket_or_bug[index_ticket].nickname +", le "+ BD_TICKET.ticket_or_bug[index_ticket].date +"**\n\
Sujet : **["+ BD_TICKET.ticket_or_bug[index_ticket].titre +"]**\n\
***"+ statut_msg +"***\n\
``` ```\n\
                        ", components : [New]});
            BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = await new_msg.id;
        }
        else {
            interaction.update({content : "\
**__`Aperçu du (BUG)` :__**\n\
De : **"+ BD_TICKET.ticket_or_bug[index_ticket].nickname +", le "+ BD_TICKET.ticket_or_bug[index_ticket].date +"**\n\
Sujet : **["+ BD_TICKET.ticket_or_bug[index_ticket].titre +"]**\n\
"+ BD_TICKET.ticket_or_bug[index_ticket].txt +"\n\
``` ```\n\
", components : [New]});
        }
        fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
        fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
    } catch (error) {
        console.log(error);
    }    
}


exports.ft_button_open_ticket_staff = ft_button_open_ticket_staff;
exports.ft_button_open_ticket_bug_staff = ft_button_open_ticket_bug_staff;
exports.ft_button_open_ticketperso_staff = ft_button_open_ticketperso_staff;
exports.ft_button_open_ticketurgent_staff = ft_button_open_ticketurgent_staff;
exports.ft_button_open_ticketadministratif_staff = ft_button_open_ticketadministratif_staff;
exports.ft_button_open_ticketpedago_staff = ft_button_open_ticketpedago_staff;
exports.ft_button_open_ticketevent_staff = ft_button_open_ticketevent_staff;