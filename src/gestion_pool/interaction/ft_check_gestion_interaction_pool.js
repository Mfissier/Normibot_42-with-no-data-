const fs = require('fs');
const { ft_button_menu_poolstart } = require('../button/ft_button_menu_poolstart');
const { ft_button_menu_poolstart_addmembre_alpha, ft_button_menu_poolstart_addmembre_validation } = require('../button/ft_button_menu_poolstart_addmembre');
const { ft_button_start_menu_gestion_pool_warning } = require('../button/ft_button_start_menu_gestion_pool');
const { ft_interaction_add_frileux } = require('./ft_interaction_add_frileux');
const { ft_interaction_candidats_listes_alpha } = require('./ft_interaction_candidats_listes_alpha');
const { ft_interaction_start_piscine } = require('./ft_interaction_start_piscine');
const { ft_interaction_update_menu_gestion_pool } = require('./ft_interaction_update_menu_gestion_pool');
const { ft_interaction_candidats_validation_candidats } = require('./ft_interaction_validation_candidat');
Discord = require('discord.js');

async function ft_check_gestion_interaction_pool(interaction) {
    try {

        if (interaction.isButton()) {
            BD_POOL = JSON.parse(fs.readFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));
            let index_pool = -1;

            for (let i = 0; i < BD_POOL.piscine_create.length; i++) {
                if (BD_POOL.piscine_create[i].id_channels === interaction.channel.id) {
                    index_pool = i;
                }
            }
            if (index_pool === -1)
                return;
            const idbutton_candidats = "candidats" + BD_POOL.piscine_create[index_pool].id_channels;
            const idbutton_update = "update" + BD_POOL.piscine_create[index_pool].id_channels;
            const idbutton_start = "start" + BD_POOL.piscine_create[index_pool].id_channels;
            if (interaction.customId == idbutton_candidats) {
                ft_interaction_candidats_listes_alpha(interaction, index_pool);
                return;
            } else if (interaction.customId == idbutton_update) {
                ft_interaction_update_menu_gestion_pool(interaction, index_pool);
                return;
            } else if (interaction.customId == idbutton_start) {
                ft_button_start_menu_gestion_pool_warning(interaction);
                return;
            } else if (interaction.customId == 'MENU') {
                ft_interaction_update_menu_gestion_pool(interaction, index_pool);
                return;
            } else if (interaction.customId.indexOf("ALPHA") > -1 
                || interaction.customId.indexOf("BACKALPHA") > -1
                || interaction.customId.indexOf("NEXTALPHA") > -1
                || interaction.customId.indexOf("MENUALPHA") > -1 ) 
            {
                ft_interaction_candidats_validation_candidats(interaction, index_pool);
                return;
            } else if (interaction.customId === 'START_PISCINE') {
                ft_interaction_start_piscine(interaction, index_pool);
                ft_button_menu_poolstart(interaction, index_pool);
                return ;
            } else if (interaction.customId === 'MENU_FRILEUX_ADD') {
                ft_button_menu_poolstart_addmembre_alpha(interaction, index_pool);
                return;
            } else if (interaction.customId === 'MENU_LIVREDOR') {
                // Delete
            } else if (interaction.customId === 'MENU_END_PISCINE') {
                // Delete
            } else if (interaction.customId === 'MENU_POOLSTART') {
                ft_button_menu_poolstart(interaction, index_pool);
                return;
            } else if (interaction.customId.indexOf("ALPH_") > -1 
            || interaction.customId.indexOf("BACKALPH_") > -1
            || interaction.customId.indexOf("NEXTALPH_") > -1
            || interaction.customId.indexOf("MENU_POOLSTART") > -1 ) 
            {
                ft_button_menu_poolstart_addmembre_validation(interaction, index_pool);
                return;
            } else if (interaction.customId === 'MENU_ADD_FRILEUX') {
                try {
                    ft_interaction_add_frileux(interaction, index_pool);
                    ft_button_menu_poolstart(interaction, index_pool);   
                } catch (error) {
                    console.log(error);
                }
            }
        }        
    } catch (error) {
        console.log(error);
    }
}
exports.ft_check_gestion_interaction_pool = ft_check_gestion_interaction_pool;