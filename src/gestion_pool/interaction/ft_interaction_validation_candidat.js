const fs = require('fs');
const { ft_interaction_candidats_listes_alpha } = require('./ft_interaction_candidats_listes_alpha');
Discord = require('discord.js');

async function ft_interaction_candidats_validation_candidats(interaction, index_pool) {
    
    BD_POOL = JSON.parse(fs.readFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    let alpha_search = interaction.customId[0];
    let New = [];
    let liste_candidats = [];
    let color_candidats_button = [];
    let idbutton_candidats = [];
    let button_color_green = "SUCCESS";
    let button_color_blue = "PRIMARY";
    let max_button = 21;

    if (interaction.customId === 'MENUALPHA') {
        ft_interaction_candidats_listes_alpha(interaction, index_pool);
        BD_POOL.piscine_create[index_pool].menu_gestion_index_menu_name = 0;
        fs.writeFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", JSON.stringify(BD_POOL, null, '   '), (err) => { if (err)console.log("An error happened");});
        return;
    } else if (interaction.customId.indexOf('BACKALPHA') > -1) {
        if (BD_POOL.piscine_create[index_pool].menu_gestion_index_menu_name !== 0)
            BD_POOL.piscine_create[index_pool].menu_gestion_index_menu_name -= 1;
    } else if (interaction.customId.indexOf('NEXTALPHA') > -1) {
        let nbr_candidats_for_check_next = 0;
        for (let i = 0; i < BD_POOL.piscine_create[index_pool].name_candidat_inscrit.length; i++) {
            if (BD_POOL.piscine_create[index_pool].name_candidat_inscrit[i][0].toUpperCase() === alpha_search)
                nbr_candidats_for_check_next++;
        }
        if (((BD_POOL.piscine_create[index_pool].menu_gestion_index_menu_name + 1) * max_button) <= nbr_candidats_for_check_next)
            BD_POOL.piscine_create[index_pool].menu_gestion_index_menu_name += 1;
        else
            BD_POOL.piscine_create[index_pool].menu_gestion_index_menu_name = 0;
    } else if (interaction.customId.indexOf('LISTENAMEALPHA') > -1) {
        let id_users = interaction.customId.split(/ +/g);;
        let roledelete;
        for (let i = 0; i < BD_POOL.piscine_create[index_pool].id_candidat_inscrit.length; i++) {
            if (BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i] === id_users[1]) {
                let index_register_user = -1;
                if (BD_POOL.piscine_create[index_pool].id_candidat_valide.indexOf(BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i]) > -1) {
                    roledelete = await interaction.guild.roles.cache.find(elem => elem.name === "Piscineux.se");
                    if (roledelete) {
                        if (interaction.guild.members.cache.find(elem => elem.id === BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i])) {
                            interaction.guild.members.cache.find(elem => elem.id === BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i]).roles.remove(roledelete.id);
                            roledelete = await interaction.guild.roles.cache.find(elem => elem.name === "Candidat.e");
                            interaction.guild.members.cache.find(elem => elem.id === BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i]).roles.add(roledelete);
                            
                        }
                    }
                    index_register_user = BD_POOL.piscine_create[index_pool].id_candidat_valide.indexOf(BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i]);
                    BD_POOL.piscine_create[index_pool].id_candidat_valide.splice(index_register_user, 1);
                    BD_POOL.piscine_create[index_pool].name_candidat_valide.splice(index_register_user, 1);
                    BD_POOL.piscine_create[index_pool].mail_candidat_valide.splice(index_register_user, 1);
                    
                } else {
                    roledelete = await  interaction.guild.roles.cache.find(elem => elem.name === "Piscineux.se");
                    if (roledelete) {
                        if (interaction.guild.members.cache.find(elem => elem.id === BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i]))
			    //console.log(interaction.guild.members.cache.find(elem => elem.id === "371609451288985601"));
                            if (interaction.guild.members.cache.find(elem => elem.id === BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i]))
	                            interaction.guild.members.cache.find(elem => elem.id === BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i]).roles.add(roledelete);
                            roledelete = await interaction.guild.roles.cache.find(elem => elem.name === "Candidat.e");
			    if (interaction.guild.members.cache.find(elem => elem.id === BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i]))
			    {
				//console.log(interaction.guild.members.cache.find(elem => elem.id === BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i]));
	                	interaction.guild.members.cache.find(elem => elem.id === BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i]).roles.remove(roledelete);
			    }
                    }
                        
                    BD_POOL.piscine_create[index_pool].id_candidat_valide.push(BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i]);
                    BD_POOL.piscine_create[index_pool].name_candidat_valide.push(BD_POOL.piscine_create[index_pool].name_candidat_inscrit[i]);
                    BD_POOL.piscine_create[index_pool].mail_candidat_valide.push(BD_POOL.piscine_create[index_pool].mail_candidat_inscrit[i]);
                }
            }
        }
    }
    BD_POOL.piscine_create[index_pool].menu_gestion_name_button_click = [].concat();
    // console.log(BD_POOL.piscine_create[index_pool].name_candidat_inscrit);
    // console.log(alpha_search);
    //console.log(BD_POOL.piscine_create[index_pool].name_candidat_inscrit);
    for (let i = 0; i < BD_POOL.piscine_create[index_pool].name_candidat_inscrit.length; i++) {
        if (BD_POOL.piscine_create[index_pool].name_candidat_inscrit[i]) {
            if (BD_POOL.piscine_create[index_pool].name_candidat_inscrit[i][0].toUpperCase() !== alpha_search) {
                BD_POOL.piscine_create[index_pool].name_candidat_inscrit.splice(i, 1);
                BD_POOL.piscine_create[index_pool].id_candidat_inscrit.splice(i, 1);
                BD_POOL.piscine_create[index_pool].mail_candidat_inscrit.splice(i, 1);
            }
        }
    }
    //console.log(BD_POOL.piscine_create[index_pool].name_candidat_inscrit);
    for (let i = BD_POOL.piscine_create[index_pool].menu_gestion_index_menu_name * 21; i < BD_POOL.piscine_create[index_pool].name_candidat_inscrit.length; i++) {
        if (BD_POOL.piscine_create[index_pool].name_candidat_inscrit[i][0].toUpperCase() === alpha_search) {
            if (BD_POOL.piscine_create[index_pool].name_candidat_valide.indexOf(BD_POOL.piscine_create[index_pool].name_candidat_inscrit[i]) > -1) {
		if (interaction.guild.members.cache.find(elem => elem.id === BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i])) {
	                idbutton_candidats.push(alpha_search + "LISTENAMEALPHA " + BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i]);
        	        BD_POOL.piscine_create[index_pool].menu_gestion_name_button_click.push("LISTENAME " + BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i]);
                	liste_candidats.push(BD_POOL.piscine_create[index_pool].name_candidat_inscrit[i] + " " + BD_POOL.piscine_create[index_pool].mail_candidat_inscrit[i]);
                	color_candidats_button.push(button_color_green);
		}
                if (i === max_button + BD_POOL.piscine_create[index_pool].menu_gestion_index_menu_name * 21)
                    break;
            } else {
		if (interaction.guild.members.cache.find(elem => elem.id === BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i])) {
                	idbutton_candidats.push(alpha_search + "LISTENAMEALPHA " + BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i]);
                	liste_candidats.push(BD_POOL.piscine_create[index_pool].name_candidat_inscrit[i] + " "  + BD_POOL.piscine_create[index_pool].mail_candidat_inscrit[i]);
                	BD_POOL.piscine_create[index_pool].menu_gestion_name_button_click.push("LISTENAME " + BD_POOL.piscine_create[index_pool].id_candidat_inscrit[i]);
                	color_candidats_button.push(button_color_blue);
		}
                if (i === max_button + BD_POOL.piscine_create[index_pool].menu_gestion_index_menu_name * 21)
                    break;
            }
        }
    }
    idbutton_candidats.push(alpha_search + 'BACKALPHA');
    idbutton_candidats.push(alpha_search + 'NEXTALPHA');
    idbutton_candidats.push('MENUALPHA');
    liste_candidats.push('BACK');
    liste_candidats.push('NEXT');
    liste_candidats.push('MENU');
    color_candidats_button.push('PRIMARY');
    color_candidats_button.push('SUCCESS');
    color_candidats_button.push('DANGER');
    for (let i = 0; i < idbutton_candidats.length; i++)
    {
    	for (let y = 0; y < idbutton_candidats.length; y++)
	{
		if (y == i)
		{
			y++;
			if (!(y < idbutton_candidats.length))
				break ;
		}
		if (idbutton_candidats[i] == idbutton_candidats[y])
		{
			idbutton_candidats.splice(i, 1);
			liste_candidats.splice(i, 1);
			color_candidats_button.splice(i, 1);
			i = 0;
			y = 0;
			break ;
		}
	}
    }
    //console.log(idbutton_candidats);
    let index_new = 0;
    for (let i = 0; i < idbutton_candidats.length; i++) {
        if (i === 0){
            New[index_new] = new Discord.MessageActionRow()
            .addComponents(
                new Discord.MessageButton()
                    .setCustomId(idbutton_candidats[i])
                    .setLabel(liste_candidats[i])
                    .setStyle(color_candidats_button[i])
            );
        } else if ((i + 1) % 5 == 0) {
            index_new++;
            if (idbutton_candidats[i] != "MENUALPHA" 
                &&  idbutton_candidats[i] != "NEXTALPHA" 
                &&  idbutton_candidats[i] != "MENUALPHA") 
            {
                New[index_new] = new Discord.MessageActionRow()
                .addComponents(
                    new Discord.MessageButton()
                        .setCustomId(idbutton_candidats[i])
                        .setLabel(liste_candidats[i])
                        .setStyle(color_candidats_button[i])
                );
            } else {
                New[index_new] = new Discord.MessageActionRow()
                .addComponents(
                    new Discord.MessageButton()
                        .setCustomId(idbutton_candidats[i])
                        .setLabel(liste_candidats[i])
                        .setStyle(color_candidats_button[i])
                );  
            }
        } else {
            if (idbutton_candidats[i] != "MENUALPHA" 
                &&  idbutton_candidats[i] != "NEXTALPHA" 
                &&  idbutton_candidats[i] != "MENUALPHA") 
            {
                New[index_new].components.push(new Discord.MessageButton()
                .setCustomId(idbutton_candidats[i])
                .setLabel(liste_candidats[i])
                .setStyle(color_candidats_button[i]));
            } else {
                New[index_new].components.push(new Discord.MessageButton()
                .setCustomId(idbutton_candidats[i])
                .setLabel(liste_candidats[i])
                .setStyle(color_candidats_button[i]));
            }
        }
    }
    interaction.update({content : "**Liste des noms des candidats :**\n> :green_square: `Insription, mail valide !`\n> :blue_square: `Candidat pas enregistré !`", components : New});
    fs.writeFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", JSON.stringify(BD_POOL, null, '   '), (err) => { if (err)console.log("An error happened");});
}
exports.ft_interaction_candidats_validation_candidats = ft_interaction_candidats_validation_candidats;
