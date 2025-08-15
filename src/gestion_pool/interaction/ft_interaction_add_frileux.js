const fs = require('fs');
Discord = require('discord.js');

async function ft_interaction_add_frileux(interaction, index_pool) {
    BD_POOL = JSON.parse(fs.readFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    BD_USERS = JSON.parse(fs.readFileSync(__dirname + "/../../../data/users/users.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    for (let i = 0; i < BD_USERS.users.length; i++) {
        if (BD_USERS.users[i].id === BD_POOL.piscine_create[index_pool].menu_gestion_liste_id_frileux[0]) {
            try {
                let member_frileux = interaction.guild.members.cache.find(elem => elem.id === BD_USERS.users[i].id);
                roles_frileux = member_frileux._roles;
                //console.log(roles_frileux[0]);
                BD_USERS.users[i].piscineux_statut_offi = true;
                BD_USERS.users[i].frileux_statut = false;
                for (let i = 0; i < roles_frileux.length; i++) {
                    member_frileux.roles.remove(roles_frileux[i]);
                }
                member_frileux.roles.add('Piscineux.se'); 
                fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(BD_USERS, null, '   '), (err) => { if (err)console.log("An error happened");});
            } catch (error) {
                console.log(error);
            }
            break;
        }
    }
}
exports.ft_interaction_add_frileux = ft_interaction_add_frileux;