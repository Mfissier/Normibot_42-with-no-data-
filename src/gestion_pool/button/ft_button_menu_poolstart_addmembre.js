const fs = require('fs');
const { ft_button_menu_poolstart } = require('./ft_button_menu_poolstart');
const { ft_button_menu_poolstart_validfrileux } = require('./ft_button_menu_poolstart_validfrileux');
Discord = require('discord.js');

async function ft_data_gestion_users_in_piscine_create(interaction, BD_USERS, BD_POOL, index_pool) {
    let list_nickname = [];
    for(let i = 0; i < BD_USERS.users.length; i++) {
        list_nickname.push(BD_USERS.users[i].nickname);
    }
    BD_POOL.piscine_create[index_pool].menu_gestion_liste_name_frileux = [].concat();
    BD_POOL.piscine_create[index_pool].menu_gestion_liste_id_frileux = [].concat();
    BD_POOL.piscine_create[index_pool].menu_gestion_liste_mail_frileux = [].concat();
    list_nickname = list_nickname.sort();
    for (let y = 0; y < list_nickname.length; y++) {
        for(let i = 0; i < BD_USERS.users.length; i++) {
            if (list_nickname[y].toLowerCase() === BD_USERS.users[i].nickname.toLowerCase()) {
                if (BD_USERS.users[i].frileux_statut === true) {
                    //console.log(BD_USERS.users[i].nickname);
                    BD_POOL.piscine_create[index_pool].menu_gestion_liste_name_frileux.push(BD_USERS.users[i].nickname);
                    BD_POOL.piscine_create[index_pool].menu_gestion_liste_id_frileux.push(BD_USERS.users[i].id);
                    BD_POOL.piscine_create[index_pool].menu_gestion_liste_mail_frileux.push(BD_USERS.users[i].mail);
                }
            }
        }
    }
    fs.writeFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", JSON.stringify(BD_POOL, null, '   '), (err) => { if (err)console.log("An error happened");});
}

async function ft_button_menu_poolstart_addmembre_alpha(interaction, index_pool) {
    try {
        let tab_alpha = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"]
        let tab_button = [];
        if (index_pool == -1)
            return ;
        BD_POOL = JSON.parse(fs.readFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        BD_USERS = JSON.parse(fs.readFileSync(__dirname + "/../../../data/users/users.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        ft_data_gestion_users_in_piscine_create(interaction, BD_USERS, BD_POOL, index_pool);
        let label_start = "";
        for (let y = 0; y < tab_alpha.length; y++) {
            for (let i = 0; i < BD_POOL.piscine_create[index_pool].menu_gestion_liste_name_frileux.length; i++) {
                    if (BD_POOL.piscine_create[index_pool].menu_gestion_liste_name_frileux[i][0].toUpperCase() == tab_alpha[y]) {
                        tab_button.push(tab_alpha[y]);
                        break;
                    }
            }
        }
        if (tab_button.length === 0) {

                interaction.reply({ 
                    content: `Il n'y a personne de frileux sur ce discord !`,
                    ephemeral: true 
                })
            return;
        }
        let New = [];
        let index_new = 0;
        for (let i = 0; i < tab_button.length; i++)
            tab_button[i] += "ALPH_FRILEUX";
        tab_button.push("MENU_POOLSTART");
        for (let i = 0; i < tab_button.length; i++) {
            if (i === 0){
                New[index_new] = new Discord.MessageActionRow()
                .addComponents(
                    new Discord.MessageButton()
                        .setCustomId(tab_button[i])
                        .setLabel(tab_button[i][0])
                        .setStyle("PRIMARY")
                );
            } else if ((i + 1) % 5 == 0) {
                index_new++;
                if (tab_button[i] != "MENU_POOLSTART") {
                New[index_new] = new Discord.MessageActionRow()
                .addComponents(
                    new Discord.MessageButton()
                        .setCustomId(tab_button[i])
                        .setLabel(tab_button[i][0])
                        .setStyle("PRIMARY")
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
                if (tab_button[i] != "MENU_POOLSTART") {
                    New[index_new].components.push(new Discord.MessageButton()
                    .setCustomId(tab_button[i])
                    .setLabel(tab_button[i][0])
                    .setStyle("PRIMARY"));
                } else {
                    New[index_new].components.push(new Discord.MessageButton()
                    .setCustomId(tab_button[i])
                    .setLabel(tab_button[i])
                    .setStyle("DANGER"));
                }
            }
        }
        interaction.update({content : "**Lexique alphabétique des frileux :**", components : New});
    } catch (error) {
        console.log(error);
    }
}

async function ft_button_menu_poolstart_addmembre_validation(interaction, index_pool) {
    BD_POOL = JSON.parse(fs.readFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    let alpha_search = interaction.customId[0];
    let New = [];
    let liste_candidats = [];
    let color_candidats_button = [];
    let idbutton_candidats = [];
    let button_color_green = "SUCCESS";
    let button_color_blue = "PRIMARY";
    let max_button = 21;
    if (interaction.customId === 'MENU_POOLSTART') {
        ft_button_menu_poolstart(interaction, index_pool);
        BD_POOL.piscine_create[index_pool].menu_gestion_index_frileux_menu_name = 0;
        fs.writeFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", JSON.stringify(BD_POOL, null, '   '), (err) => { if (err)console.log("An error happened");});
        return;
    } else if (interaction.customId.indexOf('BACKALPH_') > -1) {
        if (BD_POOL.piscine_create[index_pool].menu_gestion_index_frileux_menu_name !== 0)
            BD_POOL.piscine_create[index_pool].menu_gestion_index_frileux_menu_name -= 1;
    } else if (interaction.customId.indexOf('NEXTALPH_') > -1) {
        let nbr_candidats_for_check_next = 0;
        for (let i = 0; i < BD_POOL.piscine_create[index_pool].menu_gestion_liste_name_frileux.length; i++) {
            if (BD_POOL.piscine_create[index_pool].menu_gestion_liste_name_frileux[i][0].toUpperCase() === alpha_search)
                nbr_candidats_for_check_next++;
        }
        if (((BD_POOL.piscine_create[index_pool].menu_gestion_index_frileux_menu_name + 1) * max_button) <= nbr_candidats_for_check_next)
            BD_POOL.piscine_create[index_pool].menu_gestion_index_frileux_menu_name += 1;
        else
            BD_POOL.piscine_create[index_pool].menu_gestion_index_frileux_menu_name = 0;
    } else if (interaction.customId.indexOf('LISTENAMEALPH_') > -1) {
        let id_users = interaction.customId.split(/ +/g);;
        let roledelete;
        for (let i = 0; i < BD_POOL.piscine_create[index_pool].menu_gestion_liste_id_frileux.length; i++) {
            if (BD_POOL.piscine_create[index_pool].menu_gestion_liste_id_frileux[i] === id_users[1]) {
                let index_register_user = i;
                BD_POOL.piscine_create[index_pool].menu_gestion_liste_id_frileux = [].concat();
                BD_POOL.piscine_create[index_pool].menu_gestion_liste_id_frileux.push(id_users[1]);
                fs.writeFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", JSON.stringify(BD_POOL, null, '   '), (err) => { if (err)console.log("An error happened");});
                ft_button_menu_poolstart_validfrileux(interaction, BD_POOL.piscine_create[index_pool].menu_gestion_liste_name_frileux[i]);
                return;
            }
        }
    }
    BD_POOL.piscine_create[index_pool].menu_gestion_name_button_click = [].concat();
    for (let i = BD_POOL.piscine_create[index_pool].menu_gestion_index_frileux_menu_name * 21; i < BD_POOL.piscine_create[index_pool].menu_gestion_liste_name_frileux.length; i++) {
        if (i === max_button + BD_POOL.piscine_create[index_pool].menu_gestion_index_frileux_menu_name * 21)
            break;
        if (BD_POOL.piscine_create[index_pool].menu_gestion_liste_name_frileux[i][0].toUpperCase() === alpha_search) {
            console.log(BD_POOL.piscine_create[index_pool].menu_gestion_liste_id_frileux[i]);
            idbutton_candidats.push(alpha_search + "LISTENAMEALPH_ " + BD_POOL.piscine_create[index_pool].menu_gestion_liste_id_frileux[i]);
            liste_candidats.push(BD_POOL.piscine_create[index_pool].menu_gestion_liste_name_frileux[i] + " "  + BD_POOL.piscine_create[index_pool].menu_gestion_liste_mail_frileux[i]);
            BD_POOL.piscine_create[index_pool].menu_gestion_name_button_click.push("LISTENAME " + BD_POOL.piscine_create[index_pool].menu_gestion_liste_id_frileux[i]);
            color_candidats_button.push(button_color_blue);
        }
    }
    idbutton_candidats.push(alpha_search + 'BACKALPH_');
    idbutton_candidats.push(alpha_search + 'NEXTALPH_');
    idbutton_candidats.push('MENU_POOLSTART');
    liste_candidats.push('BACK');
    liste_candidats.push('NEXT');
    liste_candidats.push('MENU');
    color_candidats_button.push('PRIMARY');
    color_candidats_button.push('SUCCESS');
    color_candidats_button.push('DANGER');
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
            if (idbutton_candidats[i] != "MENU_POOLSTART" 
                &&  idbutton_candidats[i] != "NEXTALPH_" 
                &&  idbutton_candidats[i] != "MENU_POOLSTART") 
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
            if (idbutton_candidats[i] != "MENU_POOLSTART" 
                &&  idbutton_candidats[i] != "NEXTALPH_" 
                &&  idbutton_candidats[i] != "MENU_POOLSTART") 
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
    interaction.update({content : "**Liste des noms des frileux :**\n> `Cliquez pour choisir l'utilisateur à transférer dans cette piscine !`", components : New});
    fs.writeFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", JSON.stringify(BD_POOL, null, '   '), (err) => { if (err)console.log("An error happened");});
}
exports.ft_button_menu_poolstart_addmembre_validation = ft_button_menu_poolstart_addmembre_validation;
exports.ft_button_menu_poolstart_addmembre_alpha = ft_button_menu_poolstart_addmembre_alpha;