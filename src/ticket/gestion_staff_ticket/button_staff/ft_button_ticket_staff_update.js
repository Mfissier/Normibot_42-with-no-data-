const fs = require('fs');
Discord = require('discord.js');
async function ft_fill_data_ticket_staff(BD_TICKET, BD_CONFIG) {
    BD_CONFIG.config_ticket.nbr_ticket = 0;
    BD_CONFIG.config_ticket.nbr_ticket_bug = 0;
    BD_CONFIG.config_ticket.nbr_ticket_other = 0;
    BD_CONFIG.config_ticket.nbr_reponse = 0;
    BD_CONFIG.config_ticket.nbr_ticket_perso = 0;
    BD_CONFIG.config_ticket.nbr_ticket_urgent = 0;
    BD_CONFIG.config_ticket.nbr_ticket_administratif = 0;
    BD_CONFIG.config_ticket.nbr_ticket_pedago = 0;
    BD_CONFIG.config_ticket.nbr_ticket_event = 0;
    for (let i = 0; i < BD_TICKET.ticket_or_bug.length; i++) {
        if (BD_TICKET.ticket_or_bug[i].ticket_statut === true && BD_TICKET.ticket_or_bug[i].close_statut === false && BD_TICKET.ticket_or_bug[i].staff_statut === false) {
            BD_CONFIG.config_ticket.nbr_ticket++;
		console.log(BD_TICKET.ticket_or_bug[i]);
            if (BD_TICKET.ticket_or_bug[i].choix_ticket_statut === true)
                BD_CONFIG.config_ticket.nbr_ticket_other++;
            if (BD_TICKET.ticket_or_bug[i].choix_bug_statut === true)
                BD_CONFIG.config_ticket.nbr_ticket_bug++;
            if (BD_TICKET.ticket_or_bug[i].solve_statue === true)
                BD_CONFIG.config_ticket.nbr_reponse++;
            if (BD_TICKET.ticket_or_bug[i].choix_ticket_perso === true)
                BD_CONFIG.config_ticket.nbr_ticket_perso++;
            if (BD_TICKET.ticket_or_bug[i].choix_ticket_urgent === true)
                BD_CONFIG.config_ticket.nbr_ticket_urgent++;
            if (BD_TICKET.ticket_or_bug[i].choix_ticket_administratif === true)
                BD_CONFIG.config_ticket.nbr_ticket_administratif++;
            if (BD_TICKET.ticket_or_bug[i].choix_ticket_pedago === true)
                BD_CONFIG.config_ticket.nbr_ticket_pedago++;
            if (BD_TICKET.ticket_or_bug[i].choix_ticket_event === true)
                BD_CONFIG.config_ticket.nbr_ticket_event++;         
        }
    }
    fs.writeFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", JSON.stringify(BD_CONFIG, null, '   '), (err) => { if (err)console.log("An error happened");});
}

async function ft_button_menu_ticket_staff_update(interaction, check) {
    try {
        BD_TICKET = await JSON.parse(fs.readFileSync(__dirname + "/../../data/ticket_or_bug.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        BD_CONFIG = await JSON.parse(fs.readFileSync(__dirname + "/../data/data_staff_paramettre_ticket.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        ft_fill_data_ticket_staff(BD_TICKET, BD_CONFIG);
        let color_button_ticket_bug = "";
        let color_button_ticket_ticket = "";
        let color_button_perso = "";
        let color_button_urgent = "";
        let color_button_administratif = "";
        let color_button_pedago = "";
        let color_button_event = "";

        if (BD_CONFIG.config_ticket.nbr_ticket_bug == 0)
            color_button_ticket_bug = "PRIMARY";
        else
            color_button_ticket_bug = "SUCCESS";
        if (BD_CONFIG.config_ticket.nbr_ticket_other == 0)
            color_button_ticket_ticket = "PRIMARY";
        else
            color_button_ticket_ticket = "SUCCESS";

        if (BD_CONFIG.config_ticket.nbr_ticket_perso == 0)
            color_button_perso = "PRIMARY";
        else
            color_button_perso = "SUCCESS";

        if (BD_CONFIG.config_ticket.nbr_ticket_urgent == 0)
            color_button_urgent = "PRIMARY";
        else
            color_button_urgent = "DANGER";

        if (BD_CONFIG.config_ticket.nbr_ticket_administratif == 0)
            color_button_administratif = "PRIMARY";
        else
            color_button_administratif = "SUCCESS";
        
        if (BD_CONFIG.config_ticket.nbr_ticket_pedago == 0)
            color_button_pedago = "PRIMARY";
        else
            color_button_pedago = "SUCCESS";

        if (BD_CONFIG.config_ticket.nbr_ticket_event == 0)
            color_button_event = "PRIMARY";
        else
            color_button_event = "SUCCESS";
        let New = [];
        New[0] = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("BUTTON_STAFF_TICKET")
                .setLabel("Ticket [" + BD_CONFIG.config_ticket.nbr_ticket_other + "]")
                .setStyle(color_button_ticket_ticket)
                .setEmoji("1️⃣"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_STAFF_BUG")
                .setLabel("Bug [" + BD_CONFIG.config_ticket.nbr_ticket_bug +"]")
                .setStyle(color_button_ticket_bug)
                .setEmoji("2️⃣"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_STAFF_CHOIXADMINISTRATIF") 
                .setLabel("ADMINISTRATIF [" + BD_CONFIG.config_ticket.nbr_ticket_administratif +"]")
                .setStyle(color_button_administratif)
                .setEmoji("3️⃣"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_STAFF_CHOIXPEDAGO") 
                .setLabel("QUESTION PEDAGOGIQUE [" + BD_CONFIG.config_ticket.nbr_ticket_pedago +"]")
                .setStyle(color_button_pedago)
                .setEmoji("4️⃣"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_STAFF_CHOIXPERSO") 
                .setLabel("PERSONNEL [" + BD_CONFIG.config_ticket.nbr_ticket_perso +"]")
                .setStyle(color_button_perso)
                .setEmoji("5️⃣"),
        );

        New[1] = new Discord.MessageActionRow()
        .addComponents(new Discord.MessageButton()
                .setCustomId("BUTTON_STAFF_CHOIXEVENT") 
                .setLabel("EVENT [" + BD_CONFIG.config_ticket.nbr_ticket_event +"]")
                .setStyle(color_button_event)
                .setEmoji("6️⃣"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_STAFF_CHOIXURGENT") 
                .setLabel("URGENCE [" + BD_CONFIG.config_ticket.nbr_ticket_urgent +"]")
                .setStyle(color_button_urgent)
                .setEmoji("🆘"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_STAFF_UPDATE")
                .setLabel("Update")
                .setStyle("PRIMARY")
                .setEmoji("💿"),
            new Discord.MessageButton()
                .setCustomId("BUTTON_STAFF_PING")
                .setLabel("PING")
                .setStyle("DANGER")
                .setEmoji("📣"),
        );
        // Save id message and channel id for update button latter
            interaction.guild.channels.fetch().then(() => {
                let channel_ticket = undefined;
                let message_ticket = undefined;

                channel_ticket = interaction.message.guild.channels.cache.find(elem => elem.name == "『📣』ticket");
                if (channel_ticket) {
                    
                    channel_ticket.messages.fetch({ limit: 100 }).then(() => {
                        message_ticket = channel_ticket.messages.cache.get(BD_CONFIG.id_message);
                        if (message_ticket) {
                            console.log("message update");
                            message_ticket.edit({content : "\
> 『💿』Met à jour le menu !\n\
> 『📣』Permet d'activer/desactiver les notifications lorsqu'un nouveau ticket est arrivé !\n\
", components : New});
                        }
                      });
                }
              });
        if (check) {
            interaction.reply({ 
                content: `Menu mise à jour !`,
                ephemeral: true 
            });
        }
	    if (BD_TICKET.channel_id) {
	    	fs.writeFileSync(__dirname + "/../../data/ticket_or_bug.json", JSON.stringify(BD_TICKET, null, '   '), (err) => { if (err)console.log("An error happened");});
	    }
    } catch (error) {
        console.log(error);
    }
    
}
exports.ft_button_menu_ticket_staff_update = ft_button_menu_ticket_staff_update;
