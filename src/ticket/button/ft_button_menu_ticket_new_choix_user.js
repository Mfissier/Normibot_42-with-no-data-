const fs = require('fs');
Discord = require('discord.js');
const { ft_create_data_ticket_or_bug } = require('../data/ft_data_ticket_or_bug');
const { ft_button_menu_ticket_staff_update } = require('../gestion_staff_ticket/button_staff/ft_button_ticket_staff_update');

async function ft_button_menu_ticket_new_choix_user(interaction, index_user, BD_USER, BD_TICKET) {
    try {
        if (BD_USER.users[index_user].ticket_statut === true) {
            interaction.reply({ 
                content : "**Un seul ticket à la fois**", 
                ephemeral : true
            })
            return ;
        }
        let index_ticket = -1;
        for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
            if (BD_TICKET.ticket_or_bug[i].id === BD_USER.users[index_user].id) {
                index_ticket = i;
                break;
            }
        }
        const categoryChannels = interaction.guild.channels.cache.find(channel => channel.name === "『🚸』 HELP");
        let count_channel = 0;
        interaction.guild.channels.cache.forEach(element => {
            if (element.parentId === categoryChannels.id)
                count_channel += 1;
        });
        if (count_channel >= 45) {
            interaction.reply({ 
                content : "**Nous sommes très sollicités, reviens plus tard**", 
                ephemeral : true
            })
            return ;
        }
        if (index_ticket === -1) {
            log.logs += `<@${BD_USER.users[index_user].id}> a ouvert un ticket !\n`;
            await ft_create_data_ticket_or_bug(BD_USER.users[index_user].id);
            BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
            for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
                if (BD_TICKET.ticket_or_bug[i].id === BD_USER.users[index_user].id) {
                    index_ticket = i;
                    break;
                }
            }
        } else {
            BD_TICKET.ticket_or_bug[index_ticket].id = BD_USER.users[index_user].id,
            BD_TICKET.ticket_or_bug[index_ticket].idchannel = "",
            BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = "",
            BD_TICKET.ticket_or_bug[index_ticket].nickname = "",
            BD_TICKET.ticket_or_bug[index_ticket].titre = "",
            BD_TICKET.ticket_or_bug[index_ticket].txt = "",
            BD_TICKET.ticket_or_bug[index_ticket].txt_solve = "",
            BD_TICKET.ticket_or_bug[index_ticket].close_statut = false,
            BD_TICKET.ticket_or_bug[index_ticket].solve_statue = false,
            BD_TICKET.ticket_or_bug[index_ticket].ticket_statut = false,
            BD_TICKET.ticket_or_bug[index_ticket].titre_statut = false,
            BD_TICKET.ticket_or_bug[index_ticket].txt_statut = false,
            BD_TICKET.ticket_or_bug[index_ticket].choix_bug_statut = false,
            BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_statut = false,
            BD_TICKET.ticket_or_bug[index_ticket].staff_statut = false,
            BD_TICKET.ticket_or_bug[index_ticket].staff_to_send = false,
            BD_TICKET.ticket_or_bug[index_ticket].staff_channel_id = "",
            BD_TICKET.ticket_or_bug[index_ticket].staff_id = ""
        }
        if (index_ticket === -1) {
            interaction.reply({ 
                content : "**Une erreur c'est produite, peux-tu recommencer ?**", 
                ephemeral : true
            })
            return ;
        }
        member = await interaction.guild.members.cache.find(elem => elem.id === BD_USER.users[index_user].id);
        if (!member) {
            interaction.reply({ 
                content : "**Une erreur c'est produite, peux-tu recommencer ?**", 
                ephemeral : true
            })
            return ;
        }
        BD_USER.users[index_user].ticket_resolve_statut = false;
        const new_channel = await interaction.guild.channels.create("『📩』" +BD_USER.users[index_user].nickname, {
            type : "GUILD_TEXT",
            parent : categoryChannels.id,
        });
        new_channel.permissionOverwrites.create(member, {
            VIEW_CHANNEL : true, SEND_MESSAGES : true, READ_MESSAGE_HISTORY : true, ADD_REACTIONS : true, USE_EXTERNAL_EMOJIS : true
        });
        new_channel.send("<@!"+ BD_USER.users[index_user].id +">").then((msg) => {
            setTimeout(() => msg.delete(), 100);
        });;
        let New = [];
        New[0] = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("BUTTON_MENU_TICKET_USER_CHOIXBUG" + new_channel.id)
                .setLabel("PROBLEME TECHNIQUE !")
                .setStyle("PRIMARY")
                .setEmoji("1️⃣"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_MENU_TICKET_USER_CHOIXADMINISTRATIF" + new_channel.id) 
                .setLabel("ADMINISTRATIF !")
                .setStyle("PRIMARY")
                .setEmoji("2️⃣"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_MENU_TICKET_USER_CHOIXPEDAGO" + new_channel.id) 
                .setLabel("QUESTION PEDAGOGIQUE ?")
                .setStyle("PRIMARY")
                .setEmoji("3️⃣"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_MENU_TICKET_USER_CHOIXPERSO" + new_channel.id) 
                .setLabel("PERSONNEL !")
                .setStyle("PRIMARY")
                .setEmoji("4️⃣"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_MENU_TICKET_USER_CHOIXEVENT" + new_channel.id) 
                .setLabel("CREER UN EVENT !")
                .setStyle("PRIMARY")
                .setEmoji("5️⃣"),
        );
        New[1] = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("BUTTON_MENU_TICKET_USER_CHOIXAUTRE" + new_channel.id) 
                .setLabel("AUTRES SUJETS !")
                .setStyle("PRIMARY")
                .setEmoji("6️⃣"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_MENU_TICKET_USER_CHOIXURGENT" + new_channel.id) 
                .setLabel("URGENCE !")
                .setStyle("DANGER")
                .setEmoji("🆘"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_MENU_TICKET_USER_ANNULER " + new_channel.id)
                .setLabel("ANNULER")
                .setStyle("DANGER")
                .setEmoji("❌")
        );

        interaction.reply({ 
            content : "**Ouverture du ticket, merci de te rendre dans le canal ** <#"+ new_channel.id +"> !", 
            ephemeral : true
        })
        let register_msg = await new_channel.send({content : "\
**Choisis le sujet de ton ticket**\n\
``` ```\n\
Merci de ne pas abuser du bouton **Urgence** (tout le Staff sera ping) !\n",
components : New})

BD_TICKET.ticket_or_bug[index_ticket].nickname = BD_USER.users[index_user].nickname;
        BD_TICKET.ticket_or_bug[index_ticket].idchannel = new_channel.id;
        BD_USER.users[index_user].ticket_statut = true;
        BD_TICKET.ticket_or_bug[index_ticket].idmsgmenu = register_msg.id;
        fs.writeFileSync(__dirname + "/../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
        fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(BD_USER, null, '   '), (err) => { if (err)console.log("An error happened");});
    } catch (error) {
        console.log(error);
    }
}

async function ft_button_menu_ticket_new_choix_bug(interaction, index_user, BD_USER, BD_TICKET) {
    try {
            for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
                if (BD_TICKET.ticket_or_bug[i].id === BD_USER.users[index_user].id) {
                    index_ticket = i;
                    break ;
                }
            }
            if (index_user === -1)
                return ;
            BD_TICKET.ticket_or_bug[index_ticket].choix_bug_statut = true;
            BD_TICKET.ticket_or_bug[index_ticket].titre_statut = true;
            var New = new Discord.MessageActionRow()
            .addComponents(
                new Discord.MessageButton()
                    .setCustomId("BUTTON_MENU_TICKET_USER_TITRE " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                    .setLabel("EN ATENTE D'UN MESSAGE !")
                    .setStyle("PRIMARY")
                    .setEmoji("⌛"),
                new Discord.MessageButton()
                    .setCustomId("BUTTON_MENU_TICKET_USER_ANNULER " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                    .setLabel("ANNULER")
                    .setStyle("DANGER")
                    .setEmoji("❌")
            );
            interaction.update({content : "\
> 『✅』**Envoie un message contenant simplement le titre de ton ticket, et clique sur ce bouton **\n\
**Envoie un message (maximum 50 caractères), puis clique sur le bouton [TITRE !]**\n", components : [New]});
            fs.writeFileSync(__dirname + "/../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
            fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(BD_USER, null, '   '), (err) => { if (err)console.log("An error happened");});
        } catch (error) {
            console.log(error);
        }
}

async function ft_button_menu_choix_ticketautre(interaction, index_user, BD_USER, BD_TICKET) {
    try {
            for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
                if (BD_TICKET.ticket_or_bug[i].id === BD_USER.users[index_user].id) {
                    index_ticket = i;
                    break ;
                }
            }
            if (index_user === -1)
                return ;
            BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_statut = true;
            BD_TICKET.ticket_or_bug[index_ticket].titre_statut = true;
            var New = new Discord.MessageActionRow()
            .addComponents(
                new Discord.MessageButton()
                    .setCustomId("BUTTON_MENU_TICKET_USER_TITRE " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                    .setLabel("EN ATENTE D'UN MESSAGE !")
                    .setStyle("PRIMARY")
                    .setEmoji("⌛"),
                new Discord.MessageButton()
                    .setCustomId("BUTTON_MENU_TICKET_USER_ANNULER " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                    .setLabel("ANNULER")
                    .setStyle("DANGER")
                    .setEmoji("❌")
            );
            interaction.update({content : "\
> 『✅』**Envoie un message contenant simplement le titre de ton ticket, et clique sur ce bouton **\n\
**Envoie un message (maximum 50 caractères), puis clique sur le bouton [TITRE !]**\n", components : [New]});
            fs.writeFileSync(__dirname + "/../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
            fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(BD_USER, null, '   '), (err) => { if (err)console.log("An error happened");});
        } catch (error) {
            console.log(error);
        }
}

async function ft_button_menu_ticket_choix_perso(interaction, index_user, BD_USER, BD_TICKET) {
    try {
            for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
                if (BD_TICKET.ticket_or_bug[i].id === BD_USER.users[index_user].id) {
                    index_ticket = i;
                    break ;
                }
            }
            if (index_user === -1)
                return ;
            BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_perso = true;
            BD_TICKET.ticket_or_bug[index_ticket].titre_statut = true;
            var New = new Discord.MessageActionRow()
            .addComponents(
                new Discord.MessageButton()
                    .setCustomId("BUTTON_MENU_TICKET_USER_TITRE " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                    .setLabel("EN ATENTE D'UN MESSAGE !")
                    .setStyle("PRIMARY")
                    .setEmoji("⌛"),
                new Discord.MessageButton()
                    .setCustomId("BUTTON_MENU_TICKET_USER_ANNULER " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                    .setLabel("ANNULER")
                    .setStyle("DANGER")
                    .setEmoji("❌")
            );
            interaction.update({content : "\
> 『✅』**Envoie un message contenant simplement le titre de ton ticket, et clique sur ce bouton **\n\
**Envoie un message (maximum 50 caractères), puis clique sur le bouton [TITRE !]**\n", components : [New]});
            fs.writeFileSync(__dirname + "/../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
            fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(BD_USER, null, '   '), (err) => { if (err)console.log("An error happened");});
        } catch (error) {
            console.log(error);
        }
}
async function ft_button_menu_ticket_choix_administratif(interaction, index_user, BD_USER, BD_TICKET) {
    try {
            for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
                if (BD_TICKET.ticket_or_bug[i].id === BD_USER.users[index_user].id) {
                    index_ticket = i;
                    break ;
                }
            }
            if (index_user === -1)
                return ;
            BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_administratif = true;
            BD_TICKET.ticket_or_bug[index_ticket].titre_statut = true;
            var New = new Discord.MessageActionRow()
            .addComponents(
                new Discord.MessageButton()
                    .setCustomId("BUTTON_MENU_TICKET_USER_TITRE " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                    .setLabel("EN ATENTE D'UN MESSAGE !")
                    .setStyle("PRIMARY")
                    .setEmoji("⌛"),
                new Discord.MessageButton()
                    .setCustomId("BUTTON_MENU_TICKET_USER_ANNULER " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                    .setLabel("ANNULER")
                    .setStyle("DANGER")
                    .setEmoji("❌")
            );
            interaction.update({content : "\
> 『✅』**Envoie un message contenant simplement le titre de ton ticket, et clique sur ce bouton **\n\
**Envoie un message (maximum 50 caractères), puis clique sur le bouton [TITRE !]**\n", components : [New]});
            fs.writeFileSync(__dirname + "/../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
            fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(BD_USER, null, '   '), (err) => { if (err)console.log("An error happened");});
        } catch (error) {
            console.log(error);
        }
}

async function ft_button_menu_ticket_choix_pedago(interaction, index_user, BD_USER, BD_TICKET) {
    try {
            for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
                if (BD_TICKET.ticket_or_bug[i].id === BD_USER.users[index_user].id) {
                    index_ticket = i;
                    break ;
                }
            }
            if (index_user === -1)
                return ;
            BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_pedago = true;
            BD_TICKET.ticket_or_bug[index_ticket].titre_statut = true;
            var New = new Discord.MessageActionRow()
            .addComponents(
                new Discord.MessageButton()
                    .setCustomId("BUTTON_MENU_TICKET_USER_TITRE " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                    .setLabel("EN ATENTE D'UN MESSAGE !")
                    .setStyle("PRIMARY")
                    .setEmoji("⌛"),
                new Discord.MessageButton()
                    .setCustomId("BUTTON_MENU_TICKET_USER_ANNULER " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                    .setLabel("ANNULER")
                    .setStyle("DANGER")
                    .setEmoji("❌")
            );
            interaction.update({content : "\
> 『✅』**Envoie un message contenant simplement le titre de ton ticket, et clique sur ce bouton **\n\
**Envoie un message (maximum 50 caractères), puis clique sur le bouton [TITRE !]**\n", components : [New]});
            fs.writeFileSync(__dirname + "/../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
            fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(BD_USER, null, '   '), (err) => { if (err)console.log("An error happened");});
        } catch (error) {
            console.log(error);
        }
}

async function ft_button_menu_ticket_choix_urgent(interaction, index_user, BD_USER, BD_TICKET) {
    try {
            for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
                if (BD_TICKET.ticket_or_bug[i].id === BD_USER.users[index_user].id) {
                    index_ticket = i;
                    break ;
                }
            }
            if (index_user === -1)
                return ;
            BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_urgent = true;
            BD_TICKET.ticket_or_bug[index_ticket].titre_statut = true;
            var New = new Discord.MessageActionRow()
            .addComponents(
                new Discord.MessageButton()
                    .setCustomId("BUTTON_MENU_TICKET_USER_TITRE " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                    .setLabel("EN ATENTE D'UN MESSAGE !")
                    .setStyle("PRIMARY")
                    .setEmoji("⌛"),
                new Discord.MessageButton()
                    .setCustomId("BUTTON_MENU_TICKET_USER_ANNULER " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                    .setLabel("ANNULER")
                    .setStyle("DANGER")
                    .setEmoji("❌")
            );
            interaction.update({content : "\
> 『✅』**Envoie un message contenant simplement le titre de ton ticket, et clique sur ce bouton **\n\
**Envoie un message (maximum 50 caractères), puis clique sur le bouton [TITRE !]**\n", components : [New]});
            fs.writeFileSync(__dirname + "/../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
            fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(BD_USER, null, '   '), (err) => { if (err)console.log("An error happened");});
        } catch (error) {
            console.log(error);
        }
}

async function ft_button_menu_ticket_choix_event(interaction, index_user, BD_USER, BD_TICKET) {
    try {
            for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
                if (BD_TICKET.ticket_or_bug[i].id === BD_USER.users[index_user].id) {
                    index_ticket = i;
                    break ;
                }
            }
            if (index_user === -1)
                return ;
            BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_event = true;
            BD_TICKET.ticket_or_bug[index_ticket].titre_statut = true;
            var New = new Discord.MessageActionRow()
            .addComponents(
                new Discord.MessageButton()
                    .setCustomId("BUTTON_MENU_TICKET_USER_TITRE " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                    .setLabel("EN ATENTE D'UN MESSAGE !")
                    .setStyle("PRIMARY")
                    .setEmoji("⌛"),
                new Discord.MessageButton()
                    .setCustomId("BUTTON_MENU_TICKET_USER_ANNULER " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                    .setLabel("ANNULER")
                    .setStyle("DANGER")
                    .setEmoji("❌")
            );
            interaction.update({content : "\
> 『✅』**Envoie un message contenant simplement le titre de ton ticket, et clique sur ce bouton **\n\
**Envoie un message (maximum 50 caractères), puis clique sur le bouton [TITRE !]**\n", components : [New]});
            fs.writeFileSync(__dirname + "/../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
            fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(BD_USER, null, '   '), (err) => { if (err)console.log("An error happened");});
        } catch (error) {
            console.log(error);
        }
}
async function ft_button_menu_ticket_event(interaction, index_user, BD_USER, BD_TICKET) {
    try {
        for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
            if (BD_TICKET.ticket_or_bug[i].id === BD_USER.users[index_user].id) {
                index_ticket = i;
                break ;
            }
        }   
        if (index_user === -1)
            return ;
        BD_TICKET.ticket_or_bug[index_ticket].choix_ticket_event = true;
        BD_TICKET.ticket_or_bug[index_ticket].titre_statut = true;
        var New = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("BUTTON_MENU_TICKET_USER_TITRE " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                .setLabel("EN ATTENTE D'UN MESSAGE !")
                .setStyle("PRIMARY")
                .setEmoji("⌛"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_MENU_TICKET_USER_ANNULER " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                .setLabel("ANNULER")
                .setStyle("DANGER")
                .setEmoji("❌")
        );
        interaction.update({content : "\
> 『✅』**Envoie un message contenant simplement le titre de ton ticket, et clique sur ce bouton **\n\
**Envoie un message (maximum 50 caractères), puis clique sur le bouton [TITRE !]**\n", components : [New]});
        fs.writeFileSync(__dirname + "/../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
        fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(BD_USER, null, '   '), (err) => { if (err)console.log("An error happened");});
            } catch (error) {
                console.log(error);
            }
}

async function ft_button_menu_ticket_new_choix_annulation(interaction, BD_USER, BD_TICKET) {
    let index_ticket = -1;
    let index_user = -1;
    try {
        for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
            if (BD_TICKET.ticket_or_bug[i].idchannel === interaction.message.channel.id) {
                index_ticket = i;
                break ;
            }
        }
        if (index_ticket === -1)
            return ;
        for (let i = 0; i < BD_USER.users.length; i++) {
            if (BD_USER.users[i].id === BD_TICKET.ticket_or_bug[index_ticket].id) {
                index_user = i;
                break ;
            }
        }
        if (index_user === -1)
            return ;
        BD_USER.users[index_user].ticket_statut = false;
        log.logs += `<@${BD_USER.users[index_user].id}> a annuler son ticket !\n`;
        await interaction.guild.channels.cache.find(elem => elem.id === BD_TICKET.ticket_or_bug[index_ticket].idchannel).delete();
        await BD_TICKET.ticket_or_bug.splice(index_ticket, 1);
        fs.writeFileSync(__dirname + "/../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
        fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(BD_USER, null, '   '), (err) => { if (err)console.log("An error happened");});
    } catch (error) {
        console.log(error);
    }
}

async function ft_button_menu_ticket_titre_user(interaction, index_user, BD_USER, BD_TICKET) {
    try {
        for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
            if (BD_TICKET.ticket_or_bug[i].id === BD_USER.users[index_user].id) {
                index_ticket = i;
                break ;
            }
        }   
        if (index_user === -1)
            return ;
        if (BD_TICKET.ticket_or_bug[index_ticket].titre.length === 0) {
            interaction.reply({ 
                content : "**Vous n'avez pas envoyez de message pour définir le titre de votre ticket !**",
                ephemeral : true
            })            
            return ;
        }
        var New = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("BUTTON_MENU_TICKET_USER_TEXTE " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                .setLabel("EN ATTENTE D'UN MESSAGE !")
                .setStyle("PRIMARY")
                .setEmoji("⌛"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_MENU_TICKET_USER_ANNULER " + BD_TICKET.ticket_or_bug[index_ticket].idchannel)
                .setLabel("ANNULER")
                .setStyle("DANGER")
                .setEmoji("❌")
        );
        interaction.update({content : "\
```\n\
"+ BD_TICKET.ticket_or_bug[index_ticket].titre +"\n\
```\n\
> 『✅』**Envoie un message contenant le contenu de ton ticket, et clique sur ce bouton **\n\
**Envoie un message (maximum 1400 caractères), puis clique sur le bouton [ENVOYER !]**\n", components : [New]});
        BD_TICKET.ticket_or_bug[index_ticket].txt_statut = true;
        BD_TICKET.ticket_or_bug[index_ticket].titre_statut = false;
        fs.writeFileSync(__dirname + "/../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
        fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(BD_USER, null, '   '), (err) => { if (err)console.log("An error happened");});
            } catch (error) {
                console.log(error);
            }
}




async function ft_button_menu_ticket_envoi_staff(interaction, index_user, BD_USER, BD_TICKET) {
    try {
        BD_MENU_TICKET_STAFF = JSON.parse(fs.readFileSync(__dirname + "/../gestion_staff_ticket/data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        let index_ticket = -1;
        for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
            if (BD_TICKET.ticket_or_bug[i].id === BD_USER.users[index_user].id) {
                index_ticket = i;
                break ;
            }
        }
        if (index_user === -1)
            return ;
        if (index_ticket === -1)
            return ;
        if (BD_TICKET.ticket_or_bug[index_ticket].txt.length === 0) {
            interaction.reply({ 
                content : "**Tu n'as pas envoyé de message pour définir le titre de ton ticket !**",
                ephemeral : true
            })            
            return ;
        }
        let channel_staff_ticket = await interaction.guild.channels.cache.find(elem => elem.name === '『📣』ticket');
        if (!channel_staff_ticket)
            return ;
        if (BD_MENU_TICKET_STAFF.config_ticket.ping.length > 0) {
            let txt = "";
            for (let i = 0; i < BD_MENU_TICKET_STAFF.config_ticket.ping.length; i++) {
                txt += "<@!" + BD_MENU_TICKET_STAFF.config_ticket.ping[i] + ">\n";
            }
            txt += "New ticket !"
            channel_staff_ticket.send(txt).then(msg => {
                msg.delete();
            })
        } else {
            channel_staff_ticket.send("New ticket !").then(msg => {
                msg.delete();
            });
        }
        BD_TICKET.ticket_or_bug[index_ticket].ticket_statut = true;
        BD_TICKET.ticket_or_bug[index_ticket].txt_statut = false;
        await interaction.member.send('Ton ticket a bien été envoyé !\n\
En voici le contenu :\n\
**`'+BD_TICKET.ticket_or_bug[index_ticket].titre+'`**\n\
'+BD_TICKET.ticket_or_bug[index_ticket].txt+'\n\
').catch(error => {
            console.log(error);
            return ;
        });
        log.logs += `<@${BD_USER.users[index_user].id}> a envoyé son ticket !\n`;
        await interaction.channel.delete();
        fs.writeFileSync(__dirname + "/../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
        await ft_button_menu_ticket_staff_update(interaction);
    } catch (error) {
        console.log(error);
    }
}
exports.ft_button_menu_ticket_new_choix_user = ft_button_menu_ticket_new_choix_user;
exports.ft_button_menu_ticket_new_choix_annulation = ft_button_menu_ticket_new_choix_annulation;
exports.ft_button_menu_ticket_new_choix_bug = ft_button_menu_ticket_new_choix_bug;
exports.ft_button_menu_ticket_new_choix_autre = ft_button_menu_ticket_new_choix_user;
exports.ft_button_menu_ticket_titre_user = ft_button_menu_ticket_titre_user;
exports.ft_button_menu_ticket_envoi_staff = ft_button_menu_ticket_envoi_staff;
exports.ft_button_menu_ticket_choix_perso = ft_button_menu_ticket_choix_perso;
exports.ft_button_menu_ticket_choix_administratif = ft_button_menu_ticket_choix_administratif;
exports.ft_button_menu_ticket_choix_pedago = ft_button_menu_ticket_choix_pedago;
exports.ft_button_menu_ticket_choix_urgent = ft_button_menu_ticket_choix_urgent;
exports.ft_button_menu_ticket_event = ft_button_menu_ticket_event;
exports.ft_button_menu_choix_ticketautre = ft_button_menu_choix_ticketautre;
exports.ft_button_menu_ticket_choix_event = ft_button_menu_ticket_choix_event;

 