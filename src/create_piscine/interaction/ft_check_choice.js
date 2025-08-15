const fs = require('fs');
const { ft_create_dropdowns_button_for_piscine } = require('../../Welcome/button_welcome/ft_button_welcome');

const { ft_button_choice_month } = require("../button/ft_button_choice_month");
const { ft_button_create_choice_day } = require("../button/ft_button_create_choice_day");
const { ft_button_create_choice_years } = require("../button/ft_button_create_choice_years");
const { ft_button_create_piscine } = require('../button/ft_button_create_piscine');
const { ft_button_delete_piscine } = require('../button/ft_button_delete_pool');
const { ft_button_edit_piscine } = require('../button/ft_button_edit_pool');
const { ft_data_create_piscine } = require('../data/ft_data_create_piscine');
const { ft_delete_data_piscine } = require('../data/ft_data_delete_piscine');
const { ft_delete_piscine } = require('./ft_delete_pool');
const { ft_new_pool } = require('./ft_new_pool');

async function ft_response_buton_create_piscine_start(interaction)
{
    let BD_POOL;
    let role_delete;
    let month = ["", "Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
    
    if (interaction.isButton()) {    
        if (interaction.customId == 'CHOICE_CREATE')
        {
            if (interaction.member.user != '898449092122902528') {
                // interaction.reply({ 
                //     content: `Seul le propriétaire du serveur peux utiliser ce menu !`,
                //     ephemeral: true 
                // });            
                // return ;
            }
            BD_POOL = JSON.parse(fs.readFileSync(__dirname + "/../data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));
            if (BD_POOL.piscine_create.length == 3) {
                interaction.reply({ 
                    content: `Il y a déjà trop de piscine créée !`,
                    ephemeral: true 
                });
                return (1);
            }
            interaction.message.delete();
            ft_data_create_piscine();
            ft_button_choice_month(interaction.message.channel);
            return (1);
        }
        else if (interaction.customId == 'CHOICE_EDIT') {
            if (interaction.member.user != '898449092122902528') {
                // interaction.reply({ 
                //     content: `Seul le propriétaire du serveur peux utiliser ce menu !`,
                //     ephemeral: true 
                // });            
                // return ;
            }
            BD_POOL = JSON.parse(fs.readFileSync(__dirname + "/../data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));
            if (BD_POOL.piscine_create.length == 0) {
                interaction.reply({ 
                    content: `Il n'y a aucune piscine de creer actuellement !`,
                    ephemeral: true 
                });
                return (1);
            }
            interaction.message.delete();
            ft_button_edit_piscine(interaction.message.channel);
            return (1);
        }
        else if (interaction.customId == 'CHOICE_DELETE') {
            try {            
                // if (interaction.member.user != '898449092122902528') {
                    // interaction.reply({ 
                    //     content: `Seul le propriétaire du serveur peux utiliser ce menu !`,
                    //     ephemeral: true 
                    // });            
                    // return ;
                // }
                BD_POOL = JSON.parse(fs.readFileSync(__dirname + "/../data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));
                    if (BD_POOL.piscine_create.length == 0) {
                        interaction.reply({ 
                            content: `Il n'y a aucune piscine que l'on peux supprimer actuellement !`,
                            ephemeral: true 
                        });
                        return (1);
                    }
                interaction.message.delete();
                ft_button_delete_piscine(interaction.message.channel);
                return (1);
            } catch (error) {
                console.log(error);
            }
        } else if (interaction.customId == 'EDITPOOL1') {
            try {
                data = JSON.parse(fs.readFileSync(`${__dirname}/../data/create_piscine.json`, "utf-8", (err, data)=>{if (err) return"Error";}));
                await interaction.guild.channels.cache.find(elem => elem.id == data.piscine_create[0].id_channels).delete();
                role_delete = await interaction.guild.roles.cache.find(elem => elem.name === month[data.piscine_create[0].Month] + " " + data.piscine_create[0].Year);
                if (role_delete)
                    role_delete.delete();
                data.piscine_create[0].create_statut = true;
                fs.writeFileSync(__dirname + "/../data/create_piscine.json", JSON.stringify(data, null, '   '), (err) => { if (err)console.log("An error happened");});
                interaction.message.delete();
                ft_button_choice_month(interaction.message.channel);
                return (1);
            } catch (error) {
                console.log(error);
            }
        } else if (interaction.customId == 'EDITPOOL2') {
            try {
                data = JSON.parse(fs.readFileSync(`${__dirname}/../data/create_piscine.json`, "utf-8", (err, data)=>{if (err) return"Error";}));
                await interaction.guild.channels.cache.find(elem => elem.id == data.piscine_create[1].id_channels).delete();
                role_delete = await interaction.guild.roles.cache.find(elem => elem.name === month[data.piscine_create[1].Month] + " " + data.piscine_create[1].Year);
                if (role_delete)
                    role_delete.delete();
                data.piscine_create[1].create_statut = true;
                fs.writeFileSync(__dirname + "/../data/create_piscine.json", JSON.stringify(data, null, '   '), (err) => { if (err)console.log("An error happened");});
                interaction.message.delete();
                ft_button_choice_month(interaction.message.channel);
                return (1);   
            } catch (error) {
                console.log(error);
            }
        } else if (interaction.customId == 'EDITPOOL3') {
            try {
                data = JSON.parse(fs.readFileSync(`${__dirname}/../data/create_piscine.json`, "utf-8", (err, data)=>{if (err) return"Error";}));
                data.piscine_create[2].create_statut = true;
                await interaction.guild.channels.cache.find(elem => elem.id == data.piscine_create[2].id_channels).delete();
                role_delete = await interaction.guild.roles.cache.find(elem => elem.name === month[data.piscine_create[2].Month] + " " + data.piscine_create[2].Year);
                if (role_delete)
                    role_delete.delete();
                fs.writeFileSync(__dirname + "/../data/create_piscine.json", JSON.stringify(data, null, '   '), (err) => { if (err)console.log("An error happened");});
                interaction.message.delete();
                ft_button_choice_month(interaction.message.channel);
                return (1);   
            } catch (error) {
                console.log(error);
            }
        } else if (interaction.customId == 'DELETEPOOL1') {
            data = JSON.parse(fs.readFileSync(`${__dirname}/../data/create_piscine.json`, "utf-8", (err, data)=>{if (err) return"Error";}));
            if (data.piscine_create[0].start_statut === true) {
                interaction.message.delete();
                ft_button_create_piscine(interaction.message.channel);    
                interaction.reply({ 
                    content: `Cette piscine est en cours, vous ne pouvez pas la supprimer... !`,
                    ephemeral: true 
                });
                return (1);
            }
            ft_delete_piscine(interaction, 0);            
            ft_delete_data_piscine(data, );
            interaction.message.delete();
            ft_button_create_piscine(interaction.message.channel);
            return (1);
        } else if (interaction.customId == 'DELETEPOOL2') {
            data = JSON.parse(fs.readFileSync(`${__dirname}/../data/create_piscine.json`, "utf-8", (err, data)=>{if (err) return"Error";}));
            if (data.piscine_create[1].start_statut === true) {
                interaction.message.delete();
                ft_button_create_piscine(interaction.message.channel);    
                interaction.reply({ 
                    content: `Cette piscine est en cours, vous ne pouvez pas la supprimer... !`,
                    ephemeral: true 
                });
                return (1);
            }
            ft_delete_piscine(interaction, 1);  
            ft_delete_data_piscine(data, 1);
            interaction.message.delete();
            ft_button_create_piscine(interaction.message.channel);
            return (1);
        } else if (interaction.customId == 'DELETEPOOL3') {
            data = JSON.parse(fs.readFileSync(`${__dirname}/../data/create_piscine.json`, "utf-8", (err, data)=>{if (err) return"Error";}));
            if (data.piscine_create[2].start_statut === true) {
                interaction.message.delete();
                ft_button_create_piscine(interaction.message.channel);    
                interaction.reply({ 
                    content: `Cette piscine est en cours, vous ne pouvez pas la supprimer... !`,
                    ephemeral: true 
                });
                return (1);
            }
            ft_delete_piscine(interaction, 2); 
            ft_delete_data_piscine(data, 2);
            interaction.message.delete();
            ft_button_create_piscine(interaction.message.channel);
            return (1);
        } else if (interaction.customId.indexOf('MONTH') > -1) {
            data = JSON.parse(fs.readFileSync(`${__dirname}/../data/create_piscine.json`, "utf-8", (err, data)=>{if (err) return"Error";}));
            let month_nbr = 0
            if (interaction.customId.length == 7) {
                month_nbr = 10;
                month_nbr += parseInt(interaction.customId[6], 10); // !!! HEERE FOR TIMER
            } else
                month_nbr += parseInt(interaction.customId[5], 10)
            for (let i = 0; i < data.piscine_create.length; i++) {
                if (data.piscine_create[i].create_statut == true) {
                    data.piscine_create[i].Month = month_nbr;
                    fs.writeFileSync(__dirname + "/../data/create_piscine.json", JSON.stringify(data, null, '   '), (err) => { if (err)console.log("An error happened");});
                    break;
                }
            }
            interaction.message.delete();
            ft_button_create_choice_day(interaction.message.channel);
            return (1);
        }
        else if (interaction.customId == 'DAYNEXT') {
            interaction.message.delete();
            ft_button_create_choice_day_next(interaction.message.channel);
            return (1);
        }
        else if (interaction.customId == 'DAYBACK') {
            interaction.message.delete();
            ft_button_create_choice_day(interaction.message.channel);
            return (1);
        }
        else if (interaction.customId.indexOf('DAY') > -1) {
            let nbr_d = "";
            if (interaction.customId.length == 4)
                nbr_d = parseInt(interaction.customId[3], 10);
            else {
                nbr_d = 10;
                nbr_d += parseInt(interaction.customId[4], 10);
            }
            data = JSON.parse(fs.readFileSync(`${__dirname}/../data/create_piscine.json`, "utf-8", (err, data)=>{if (err) return"Error";}));
            for (let i = 0; i < data.piscine_create.length; i++) {
                if (data.piscine_create[i].create_statut == true) {
                    data.piscine_create[i].Day = nbr_d;
                    fs.writeFileSync(__dirname + "/../data/create_piscine.json", JSON.stringify(data, null, '   '), (err) => { if (err)console.log("An error happened");});
                    break;
                }
            }
            interaction.message.delete();
            ft_button_create_choice_years(interaction.message.channel);
            return (1);
        }
        else if (interaction.customId.indexOf('YEARS') > -1) {
            ft_new_pool(interaction);
            return (1);
        }
    }
    return (0);
}
exports.ft_response_buton_create_piscine_start = ft_response_buton_create_piscine_start;