Discord = require('discord.js');
const fs = require('fs');
const { menu_admin_kick_check_pool } = require('../button/menu_admin_kick_check_pool');
const { menu_admin_piscine_channel_check_canaux } = require('../button/menu_admin_piscine_check');
const { menu_admin_piscine_update } = require('../button/menu_admin_piscine_update');

async function ft_check_menu_reset_pool(interaction) {
    try {
        if (interaction.isButton()) {
            if (interaction.customId == 'RESET_PISCINE_CANAUX') {
               	/* if (interaction.member.user.id != '898449092122902528' ) {
                    interaction.reply({ 
                        content: `Seul le propriétaire du serveur peux utiliser ce menu !`,
                        ephemeral: true 
                    });            
                    return ;
                }
		*/
                menu_admin_piscine_channel_check_canaux(interaction);
                return ;
            } 
            else if (interaction.customId == 'RESET_PISCINE_KICK')
            {
                /*
		if (interaction.member.user.id != '898449092122902528') {
                    interaction.reply({ 
                        content: `Seul le propriétaire du serveur peux utiliser ce menu !`,
                        ephemeral: true 
                    });            
                    return ;
                }
		*/
                menu_admin_kick_check_pool(interaction);
                return ;
            } 
            else if (interaction.customId == 'RESET_PISCINE_CANAUX_CHECK_YES')
            {
               /*
		if (interaction.member.user.id != '898449092122902528') {
                    interaction.reply({ 
                        content: `Seul le propriétaire du serveur peux utiliser ce menu !`,
                        ephemeral: true
                    });            
                    return ;
                }
		*/
                tab_channels_all_id = await interaction.guild.channels.cache.map(elem => elem.id);
                tab_channels_all_name = await interaction.guild.channels.cache.map(elem => elem.name);
                try {
                    menu_admin_piscine_update(interaction);
                    /*for (let i = 0; i < tab_channels_all_id.length; i++) {
                        if (interaction.guild.channels.cache.find(elem => elem.id == tab_channels_all_id[i]).parentId == '959012304249290803') {
                            await interaction.guild.channels.cache.find(elem => elem.id == tab_channels_all_id[i]).clone(undefined, true, false, 'Needed a clone');
                            await interaction.guild.channels.cache.find(elem => elem.id == tab_channels_all_id[i]).delete();
                        }
                    } */   
                    for (let i = 0; i < tab_channels_all_id.length; i++) {
                        if (interaction.guild.channels.cache.find(elem => elem.id == tab_channels_all_id[i]).parentId == '959012685746417755' || interaction.guild.channels.cache.find(elem => elem.id == tab_channels_all_id[i]).parentId == '959012304249290803') {
                            await interaction.guild.channels.cache.find(elem => elem.id == tab_channels_all_id[i]).clone(undefined, true, false, 'Needed a clone');
                            await interaction.guild.channels.cache.find(elem => elem.id == tab_channels_all_id[i]).delete();
                        }
                    }
                    interaction.guild.channels.cache.find(elem => elem.id === '959013314816532501').send("Les canaux des piscines ont été réinitialisés !").then(msg => {
                            setTimeout(() => {
                                msg.delete();
                            }, 5000);
                        }
                    );
                    return ;
                } catch (error) {
                    console.log(error);
                }
                return ;
            }
            else if (interaction.customId == 'RESET_PISCINE_KICK_CHECK_YES')
            {
		    /*
                if (interaction.member.user.id != '898449092122902528') {
                    interaction.reply({ 
                        content: `Seul le propriétaire du serveur peux utiliser ce menu !`,
                        ephemeral: true 
                    });            
                    return ;
                }
		*/
                let list_members_id = interaction.guild.members.cache.map(elem => elem.user.id);
                try {
                    menu_admin_piscine_update(interaction);
                    for (let i = 0; i < list_members_id.length; i++) {
                        if (interaction.guild.members.cache.find(elem => elem.id === list_members_id[i])) {
                            if (interaction.guild.members.cache.find(elem => elem.id === list_members_id[i])._roles.find(elem => elem === '959011420152934442')) {
                                await interaction.guild.members.cache.find(elem => elem.id === list_members_id[i]).kick();
                            }
                        }
                    }
                    interaction.guild.channels.cache.find(elem => elem.id === '959013314816532501').send("Les personnes ayant le rôle piscineux.se ont été kick du serveur !").then(msg => {
                        setTimeout(() => {
                            msg.delete();
                        }, 8000);
                    }
                );
                } catch (error) {
                    console.log(error);
                }

                return ;
            }
            else if (interaction.customId == 'RESET_PISCINE_ANNULER')
            {
                menu_admin_piscine_update(interaction);
                return ;
            }
        }
    } catch (error) {
        console.log(error);
    }
}
module.exports = {ft_check_menu_reset_pool};
