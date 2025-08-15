Discord = require('discord.js');
const fs = require('fs');
const { ft_button_menu_access_update } = require('../button/ft_button_menu_access_update');

async function ft_interaction_check_access(interaction)
{
    BD_ACCESS = await JSON.parse(fs.readFileSync(__dirname + "/../data/menu_user_access.json", "utf-8", (err, data)=>{if (err) return"Error";}));    
    BD_USERS = await JSON.parse(fs.readFileSync(__dirname + "/../../../../data/users/users.json", "utf-8", (err, data)=>{if (err) return"Error";}));    
    BD_PISCINE = await JSON.parse(fs.readFileSync(__dirname + "/../../../create_piscine/data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));    
    if (interaction.isButton()) {

        let roles_member;
        let role_piscine;
        let member_access;
	if (BD_ACCESS.index < 0)
		BD_ACCESS.index = 0;
        if (interaction.customId === 'BUTTON_ACCESS_ADD_MEMBER') {
            if (BD_ACCESS.access_server.length === 0) {
                interaction.reply({ 
                    content: `Il n'y a personne pour le moment !`,
                    ephemeral: true 
                });
                return;
            }
            try {
                member_access = await interaction.guild.members.cache.find(elem => elem.id === BD_ACCESS.access_server[BD_ACCESS.index].id)
                if (member_access) {
                    if (BD_ACCESS.access_server[BD_ACCESS.index].piscine_choice) {
                        for (let i = 0; i < BD_PISCINE.piscine_create.length; i++) {
                            if (BD_PISCINE.piscine_create[i].date_piscine_start === BD_ACCESS.access_server[BD_ACCESS.index].piscine_choice)
                            {
                                role_piscine = await interaction.guild.roles.cache.find(elem => elem.id === BD_PISCINE.piscine_create[i].id_role);
                                if (role_piscine)
                                    member_access.roles.add(role_piscine);
                                break ;
                            }
                        }
                    }
                    roles_member = await member_access._roles;
                }
                else {
                    BD_ACCESS.access_server.splice(BD_ACCESS.index, 1); //!
                    fs.writeFileSync(__dirname + "/../data/menu_user_access.json", JSON.stringify(BD_ACCESS, null, '   '), (err) => { if (err)console.log("An error happened");});
                    return ;    
                }
                for (let i = 0; i < roles_member.length; i++) {
			    if (roles_member[i] !== '943469088024432670' && roles_member[i] !== '943474883172646952')
                    		member_access.roles.remove(roles_member[i]);
                }
                let roles_add;
                BD_USERS.users.forEach(element => {
                    if (element.id === member_access.id) {
                        if (element.frileux_statut === true) {
                            roles_add = interaction.guild.roles.cache.find(elem => elem.name === 'Frileux.se');
                            if (roles_add)
                                member_access.roles.add(roles_add);
                            else
                                return ;
                        } else {
                            roles_add = interaction.guild.roles.cache.find(elem => elem.name === 'Candidat.e');
                            if (roles_add)
                                member_access.roles.add(roles_add);
                            else
                                return;  
                        }
                        BD_ACCESS.access_server.splice(BD_ACCESS.index, 1);
                        log.logs += `<@${member_access.id}> **a reçu l'autorisation de rentrer sur le serveur !**\n`;
			if (BD_ACCESS.index + 1 >= BD_ACCESS.access_server.length)
			    BD_ACCESS.index = 0;
                        fs.writeFileSync(__dirname + "/../data/menu_user_access.json", JSON.stringify(BD_ACCESS, null, '   '), (err) => { if (err)console.log("An error happened");});
                        ft_button_menu_access_update(interaction, BD_ACCESS.index);
                        return ;                    
                    }
                });
            } catch (error) {
                console.log(error);
                return ;
            }
            return;
        }
        else if (interaction.customId === 'BUTTON_ACCESS_RELOAD') {
            if (BD_ACCESS.access_server.length === 0) { 
                interaction.reply({ 
                    content: `Il n'y a personne pour le moment !`,
                    ephemeral: true 
                });
                return;
            }
            member_access = await interaction.guild.members.cache.find(elem => elem.id === BD_ACCESS.access_server[BD_ACCESS.index].id); // [0] ==> menu
            if (member_access)
                roles_member = await member_access._roles;
            else {
                BD_ACCESS.access_server.splice(BD_ACCESS.index, 1);
                fs.writeFileSync(__dirname + "/../data/menu_user_access.json", JSON.stringify(BD_ACCESS, null, '   '), (err) => { if (err)console.log("An error happened");});    
                return ;    
            }
            for (let i = 0; i < roles_member.length; i++) {
                member_access.roles.remove(roles_member[i]);
            }
            BD_ACCESS.access_server.splice(BD_ACCESS.index, 1);
	    if (BD_ACCESS.index + 1 > BD_ACCESS.access_server.length)
		    BD_ACCESS.index = -1;
            fs.writeFileSync(__dirname + "/../data/menu_user_access.json", JSON.stringify(BD_ACCESS, null, '   '), (err) => { if (err)console.log("An error happened");});
            ft_button_menu_access_update(interaction, BD_ACCESS.index);
            return;
        }
        else if (interaction.customId === 'BUTTON_ACCESS_UPLOAD') {
            ft_button_menu_access_update(interaction, BD_ACCESS.index);
            return;
        }   
        else if (interaction.customId === 'BUTTON_ACCESS_KICK') {
            if (BD_ACCESS.access_server.length === 0) {
                interaction.reply({ 
                    content: `Il n'y a personne pour le moment !`,
                    ephemeral: true 
                });
                return;
            }
            member_access = await interaction.guild.members.cache.find(elem => elem.id === BD_ACCESS.access_server[0].id)
            if (member_access) {
                member_access.kick().catch(error => {
                    console.log(error);
                });
            }
            BD_ACCESS.access_server.splice(BD_ACCESS.index, 1);
            fs.writeFileSync(__dirname + "/../data/menu_user_access.json", JSON.stringify(BD_ACCESS, null, '   '), (err) => { if (err)console.log("An error happened");});    
            return;
        }
        else if (interaction.customId === 'BUTTON_ACCESS_NEXT') {
            if (BD_ACCESS.access_server.length === 0) {
                interaction.reply({ 
                    content: `Il n'y a personne pour le moment !`,
                    ephemeral: true 
                });
                return;
            }
	    if (BD_ACCESS.index + 1 >= BD_ACCESS.access_server.length) {
	    	BD_ACCESS.index = 0;
	    } else {
	    	BD_ACCESS.index++;
	    }
            fs.writeFileSync(__dirname + "/../data/menu_user_access.json", JSON.stringify(BD_ACCESS, null, '   '), (err) => { if (err)console.log("An error happened");});
            ft_button_menu_access_update(interaction, BD_ACCESS.index);
                        return ; 
	}
        else if (interaction.customId === 'BUTTON_ACCESS_BACK') {
            if (BD_ACCESS.access_server.length === 0) {
                interaction.reply({ 
                    content: `Il n'y a personne pour le moment !`,
                    ephemeral: true 
                });
                return;
            }
	    if (BD_ACCESS.index - 1 < 0) {
	    	BD_ACCESS.index = BD_ACCESS.access_server.length - 1;
	    } else {
	    	BD_ACCESS.index--;
	    }
	    BD_ACCESS.access_server[BD_ACCESS.index];
            fs.writeFileSync(__dirname + "/../data/menu_user_access.json", JSON.stringify(BD_ACCESS, null, '   '), (err) => { if (err)console.log("An error happened");});
            ft_button_menu_access_update(interaction, BD_ACCESS.index);
    	    return ;
	}
    }
}
exports.ft_interaction_check_access = ft_interaction_check_access;
