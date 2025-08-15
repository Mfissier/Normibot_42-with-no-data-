const fs = require('fs');
const { ft_interaction_update_menu_gestion_pool } = require('./ft_interaction_update_menu_gestion_pool');
Discord = require('discord.js');

async function ft_data_gestion_users_in_piscine_create(interaction, BD_USERS, BD_POOL, index_pool) {
    let list_nickname = [];
    for(let i = 0; i < BD_USERS.users.length; i++) {
	if (typeof BD_USERS.users[i].nickname === 'string') {
            if (BD_USERS.users[i].nickname.length > 0)
            	list_nickname.push(BD_USERS.users[i].nickname);
	}
    }
    BD_POOL.piscine_create[index_pool].name_candidat_inscrit = [].concat();
    BD_POOL.piscine_create[index_pool].id_candidat_inscrit = [].concat();
    BD_POOL.piscine_create[index_pool].mail_candidat_inscrit = [].concat();
    list_nickname = list_nickname.sort();

    for (let y = 0; y < list_nickname.length; y++) {
        for(let i = 0; i < BD_USERS.users.length; i++) {
	    if (typeof list_nickname[y] === 'string' && typeof BD_USERS.users[i].nickname === 'string' && BD_USERS.users[i].nickname != null)
	    {
	   	 if (list_nickname[y].toLowerCase() === BD_USERS.users[i].nickname.toLowerCase()) {
                	if (BD_POOL.piscine_create[index_pool].date_piscine_start === BD_USERS.users[i].piscine_choice) {
                	    BD_POOL.piscine_create[index_pool].name_candidat_inscrit.push(BD_USERS.users[i].nickname);
                	    BD_POOL.piscine_create[index_pool].id_candidat_inscrit.push(BD_USERS.users[i].id);
                	    BD_POOL.piscine_create[index_pool].mail_candidat_inscrit.push(BD_USERS.users[i].mail);
                	    break ;
                	} 
	    	}
            }
        }
    }
    fs.writeFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", JSON.stringify(BD_POOL, null, '   '), (err) => { if (err)console.log("An error happened");});
}

async function ft_interaction_candidats_listes_alpha(interaction, index_pool) {
    try {
        let tab_alpha = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"]
        let tab_button = [];
        let tab_button_color = [];
        if (index_pool == -1)
            return ;
        BD_POOL = JSON.parse(fs.readFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        BD_USERS = JSON.parse(fs.readFileSync(__dirname + "/../../../data/users/users.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        ft_data_gestion_users_in_piscine_create(interaction, BD_USERS, BD_POOL, index_pool);
        let label_start = "";
        for (let y = 0; y < tab_alpha.length; y++) {
            for (let i = 0; i < BD_POOL.piscine_create[index_pool].name_candidat_inscrit.length; i++) {         
		    if (typeof BD_POOL.piscine_create[index_pool].name_candidat_inscrit[i] === 'string' && typeof tab_alpha[y] === 'string') {
		    	if (BD_POOL.piscine_create[index_pool].name_candidat_inscrit[i][0].toUpperCase() == tab_alpha[y]) {
				tab_button_color.push("");
				tab_button_color[tab_button_color.length - 1] = "SUCCESS";
				for (let z = 0; z < BD_POOL.piscine_create[index_pool].name_candidat_inscrit.length; z++) {
		    			if (BD_POOL.piscine_create[index_pool].name_candidat_inscrit[z][0].toUpperCase() == tab_alpha[y]) {
						if (BD_POOL.piscine_create[index_pool].name_candidat_valide.indexOf(BD_POOL.piscine_create[index_pool].name_candidat_inscrit[z]) < 0)
						{
							//console.log(BD_POOL.piscine_create[index_pool].name_candidat_inscrit[z]);
							tab_button_color[tab_button_color.length - 1] = "PRIMARY";
							break;
						}
					}
				}
                       	 	tab_button.push(tab_alpha[y]);
                       		break;
                    	}
		    }
            }
        }
        if (tab_button.length === 0) {
                interaction.reply({ 
                    content: `Il n'y a personne d'inscrit à cette piscine !`,
                    ephemeral: true 
                })
            return;
        }
        let New = [];
        let index_new = 0;
        for (let i = 0; i < tab_button.length; i++)
            tab_button[i] += "ALPHA";
        tab_button.push("MENU");
	tab_button_color.push("DANGER");
        for (let i = 0; i < tab_button.length; i++) {
            if (i === 0){
                New[index_new] = new Discord.MessageActionRow()
                .addComponents(
                    new Discord.MessageButton()
                        .setCustomId(tab_button[i])
                        .setLabel(tab_button[i][0])
                        .setStyle(tab_button_color[i])
                );
            } else if ((i + 1) % 5 == 0) {
                index_new++;
                if (tab_button[i] != "MENU") {
                New[index_new] = new Discord.MessageActionRow()
                .addComponents(
                    new Discord.MessageButton()
                        .setCustomId(tab_button[i])
                        .setLabel(tab_button[i][0])
                        .setStyle(tab_button_color[i])
                );
                } else {
                    New[index_new] = new Discord.MessageActionRow()
                    .addComponents(
                        new Discord.MessageButton()
                            .setCustomId(tab_button[i])
                            .setLabel(tab_button[i])
                            .setStyle("DANGER")
                    );  
                }
            } else {
                if (tab_button[i] != "MENU") {
                    New[index_new].components.push(new Discord.MessageButton()
                    .setCustomId(tab_button[i])
                    .setLabel(tab_button[i][0])
                    .setStyle(tab_button_color[i]));
                } else {
                    New[index_new].components.push(new Discord.MessageButton()
                    .setCustomId(tab_button[i])
                    .setLabel(tab_button[i])
                    .setStyle("DANGER"));
                }
            }
        }
        interaction.update({content : "**Lexique alphabétique des candidats :**", components : New});
    } catch (error) {
        console.log(error);
    }
}
exports.ft_interaction_candidats_listes_alpha = ft_interaction_candidats_listes_alpha;
