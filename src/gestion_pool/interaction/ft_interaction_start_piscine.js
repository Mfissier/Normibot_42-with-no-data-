const fs = require('fs');
const { fun_permission_deny_see_channel, fun_permission_allow_see_deny_write_user, fun_permission_allow_default_user } = require('../../utils/ft_permissions_channels');
Discord = require('discord.js');

async function ft_interaction_start_piscine(interaction, index_pool) {
    BD_POOL = JSON.parse(fs.readFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    let role_change = await interaction.guild.roles.cache.find(elem => elem.id === BD_POOL.piscine_create[index_pool].id_role);
    let channel_permission;
    let channel_start_piscine;
    try {
//         channel_start_piscine = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』piscine-start');
//         channel_permission = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』piscine-start');
//         await fun_permission_allow_see_deny_write_user(channel_permission, role_change);
//         channel_permission = await interaction.guild.channels.cache.find(elem => elem.name === '『📢』annonces');
//         channel_permission.send('\
// La piscine de <@&'+ role_change.id +'> vient de commencer !\n\
// Pour les candidats concernés, veuillez vous rendre dans ce canal <#'+ channel_start_piscine+'>\n\
// Bonne piscine !');
        channel_permission = await interaction.guild.channels.cache.find(elem => elem.name === '『📋』ressources');
        await fun_permission_deny_see_channel(channel_permission, role_change);
        channel_permission = await interaction.guild.channels.cache.find(elem => elem.name === '『❗』règlements');
        await fun_permission_deny_see_channel(channel_permission, role_change);
        channel_permission = await interaction.guild.channels.cache.find(elem => elem.name === '『💬』pédiluve');
        await fun_permission_deny_see_channel(channel_permission, role_change);
        channel_permission = await interaction.guild.channels.cache.find(elem => elem.name === '『🏘』logement');
        await fun_permission_deny_see_channel(channel_permission, role_change);
        BD_POOL.piscine_create[index_pool].start_statut = true;
        fs.writeFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", JSON.stringify(BD_POOL, null, '   '), (err) => { if (err)console.log("An error happened");});
    } catch (error) {
        console.log(error);
    }
}
exports.ft_interaction_start_piscine = ft_interaction_start_piscine;