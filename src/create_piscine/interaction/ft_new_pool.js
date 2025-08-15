const { ft_create_dropdowns_button_for_piscine, ft_button_create_button_mail, ft_button_create_pseudo, ft_button_create_clic } = require("../../Welcome/button_welcome/ft_button_welcome");
const { ft_button_create_piscine } = require("../button/ft_button_create_piscine");
const fs = require('fs');
const { ft_button_menu_pool } = require("../../gestion_pool/button/ft_button_menu_pool");
const { fun_permission_deny_see_channel, fun_permission_allow_see_deny_write_user, fun_permission_allow_default_user } = require("../../utils/ft_permissions_channels");

async function ft_new_pool(interaction) {
    data = JSON.parse(fs.readFileSync(`${__dirname}/../data/create_piscine.json`, "utf-8", (err, data)=>{if (err) return"Error";}));
    let BD_CHANNEL = JSON.parse(fs.readFileSync(__dirname + "/../../../data/serveur/channels.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    let index = 0;
    for (let i = 0; i < data.piscine_create.length; i++) {
        if (data.piscine_create[i].create_statut == true) {
            let date = new Date();
            let year = date.getFullYear();
            console.log(interaction.customId);
            if (interaction.customId[5] == '1') {
                data.piscine_create[i].Year = year;
            } else 
                data.piscine_create[i].Year = year + 1;
            data.piscine_create[i].valide_statut = true;
            data.piscine_create[i].create_statut = false;
            index = i;
            fs.writeFileSync(__dirname + "/../data/create_piscine.json", JSON.stringify(data, null, '   '), (err) => { if (err)console.log("An error happened");});
            break;
        }
    }
    interaction.reply({ 
        content: `La piscine a bien été créé !`,
        ephemeral: true 
    });
            let month = ["", "Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
            try {
                let category = await interaction.guild.channels.cache.find(elem => elem.name == "piscine check candidat");
                let staff = await interaction.guild.roles.cache.find(elem => elem.name == "staff");
                console.log(staff);
                let channel = await interaction.guild.channels.create("" + month[data.piscine_create[index].Month] +"-"+ data.piscine_create[index].Year , { 
                    type: 'text',
                    parent: category.id,
                    permissionOverwrites: [
                        {
                            id: staff.id,
                            allow: [
                                'VIEW_CHANNEL', 
                                'SEND_MESSAGES',
                                'READ_MESSAGE_HISTORY',
                                'ADD_REACTIONS',
                                'ATTACH_FILES',
                                'USE_EXTERNAL_EMOJIS'
                            ],
                        }
                    ]
                });
                let tmp_chan_piscine = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』piscine');
                let tmp_chan_mail = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』mail');
                let tmp_chan_pseudo = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』pseudo');
                let tmp_chan_clic_ici = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』clic-ici');
                

                let channel_clone_piscine = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』piscine').clone(undefined, true, false, 'Needed a clone');
                let channel_mail_clone = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』mail').clone(undefined, true, false, 'Needed a clone');
                let channel_pseudo_clone = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』pseudo').clone(undefined, true, false, 'Needed a clone');
                let channel_clic_ici_clone = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』clic-ici').clone(undefined, true, false, 'Needed a clone');
                
                let role_create = await interaction.guild.roles.create({name : month[data.piscine_create[index].Month] + " " + data.piscine_create[index].Year});
                let channel_permission;
                channel_permission = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』clic-ici')
                    await fun_permission_deny_see_channel(channel_permission, role_create);
                // channel_permission = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』piscine-start')
                    // await fun_permission_deny_see_channel(channel_permission, role_create);
                channel_permission = await interaction.guild.channels.cache.find(elem => elem.name === '『📢』annonces')
                    await fun_permission_allow_see_deny_write_user(channel_permission, role_create);
                channel_permission = await interaction.guild.channels.cache.find(elem => elem.name === '『📋』ressources')
                    await fun_permission_allow_see_deny_write_user(channel_permission, role_create);
                interaction.guild.channels.fetch().then(() => { 
                    channel_permission = interaction.guild.channels.cache.find(elem => elem.name === '『❗』charte')
                    fun_permission_allow_see_deny_write_user(channel_permission, role_create);
                });
                channel_permission = await interaction.guild.channels.cache.find(elem => elem.name === '『🏘』logement')
                    await fun_permission_allow_default_user(channel_permission, role_create);
                for (let i = 0; i < BD_CHANNEL.channels.length; i++) {
                    if (BD_CHANNEL.channels[i].name === '『👋』clic-ici') {
                        BD_CHANNEL.channels[i].id = channel_clic_ici_clone.id;
                        break;
                    }
                }
                for (let i = 0; i < BD_CHANNEL.channels.length; i++) {
                if (BD_CHANNEL.channels[i].name === '『👋』piscine') {
                    BD_CHANNEL.channels[i].id = channel_clone_piscine.id;
                    break;
                }
                }
                for (let i = 0; i < BD_CHANNEL.channels.length; i++) {
                    if (BD_CHANNEL.channels[i].name === '『👋』mail') {
                        BD_CHANNEL.channels[i].id = channel_mail_clone.id;
                        break;
                    }
                }
                for (let i = 0; i < BD_CHANNEL.channels.length; i++) {
                    if (BD_CHANNEL.channels[i].name === '『👋』pseudo') {
                        BD_CHANNEL.channels[i].id = channel_pseudo_clone.id;
                        break;
                    }
                }
                await   tmp_chan_piscine.delete();
                await   tmp_chan_mail.delete();
                await   tmp_chan_pseudo.delete();
                await   tmp_chan_clic_ici.delete();
                data.piscine_create[index].id_channels = await channel.id;
                data.piscine_create[index].date_piscine_start = new Date(data.piscine_create[index].Year, data.piscine_create[index].Month - 1, data.piscine_create[index].Day, data.piscine_create[index].Hours, data.piscine_create[index].Minutes);
                data.piscine_create[index].id_role = role_create.id;
                fs.writeFileSync(__dirname + "/../../../data/serveur/channels.json", JSON.stringify(BD_CHANNEL, null, '   '), (err) => { if (err)console.log("An error happened");});
                fs.writeFileSync(__dirname + "/../data/create_piscine.json", JSON.stringify(data, null, '   '), (err) => { if (err)console.log("An error happened");});
                
                await ft_create_dropdowns_button_for_piscine(channel_clone_piscine);
                await ft_button_create_button_mail(channel_mail_clone);
                await ft_button_menu_pool(channel);
                await ft_button_create_pseudo(channel_pseudo_clone);
                await ft_button_create_clic(channel_clic_ici_clone);
                // await channel_clic_ici_clone.send("Vous serez prévenu lorsque le Normibot sera prêt !\nMerci de votre patience ! :thumbsup:");
            } catch (error) {
                console.log(error);
            }
    interaction.message.delete();
    ft_button_create_piscine(interaction.message.channel);    
} 
exports.ft_new_pool = ft_new_pool;
