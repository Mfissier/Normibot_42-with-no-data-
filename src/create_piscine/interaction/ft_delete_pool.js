const fs = require('fs');
const { ft_button_create_button_mail, ft_create_dropdowns_button_for_piscine, ft_redirection_to_mail_channel, ft_button_create_pseudo, ft_button_create_clic } = require('../../Welcome/button_welcome/ft_button_welcome');
const { ft_delete_data_piscine } = require('../data/ft_data_delete_piscine');

async function ft_delete_piscine(interaction, nbr) {
    try {
        let month = ["", "Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
        let BD_POOL =  JSON.parse(fs.readFileSync(__dirname + "/../data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        let BD_CHANNEL =  JSON.parse(fs.readFileSync(__dirname + "/../../../data/serveur/channels.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        await interaction.guild.channels.cache.find(elem => elem.id == BD_POOL.piscine_create[nbr].id_channels).delete();
        
        let tmp_chan_piscine = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』piscine');
        let tmp_chan_mail = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』mail');
        let tmp_chan_pseudo = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』pseudo');
        let tmp_chan_clic_ici = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』clic-ici');

        channel_piscine_clone = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』piscine').clone(undefined, true, false, 'Needed a clone');
        channel_mail_clone = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』mail').clone(undefined, true, false, 'Needed a clone');
        channel_mail_pseudo = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』pseudo').clone(undefined, true, false, 'Needed a clone');
        channel_clic_ici = await interaction.guild.channels.cache.find(elem => elem.name === '『👋』clic-ici').clone(undefined, true, false, 'Needed a clone');
        for (let i = 0; i < BD_CHANNEL.channels.length; i++) {
            if (BD_CHANNEL.channels[i].name === '『👋』clic-ici') {
                BD_CHANNEL.channels[i].id = channel_piscine_clone.id;
                break;
            }
        }
        for (let i = 0; i < BD_CHANNEL.channels.length; i++) {
            if (BD_CHANNEL.channels[i].name === '『👋』piscine') {
                BD_CHANNEL.channels[i].id = channel_piscine_clone.id;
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
                BD_CHANNEL.channels[i].id = channel_mail_pseudo.id;
                break;
            }
        }
        await interaction.guild.channels.cache.find(elem => elem.id === tmp_chan_mail.id).delete();
        await interaction.guild.channels.cache.find(elem => elem.id === tmp_chan_piscine.id).delete();
        await interaction.guild.channels.cache.find(elem => elem.id === tmp_chan_pseudo.id).delete();
        await interaction.guild.channels.cache.find(elem => elem.id === tmp_chan_clic_ici.id).delete();
        
        let role_delete = await interaction.guild.roles.cache.find(elem => elem.name === month[BD_POOL.piscine_create[nbr].Month] + " " + BD_POOL.piscine_create[nbr].Year); //roles delete
        if (role_delete)
            role_delete.delete();
        fs.writeFileSync(__dirname + "/../../../data/serveur/channels.json", JSON.stringify(BD_CHANNEL, null, '   '), (err) => { if (err)console.log("An error happened");});
        ft_delete_data_piscine(data, nbr);
        await ft_button_create_button_mail(channel_mail_clone);
        await ft_create_dropdowns_button_for_piscine(channel_piscine_clone);
        await ft_button_create_pseudo(channel_mail_pseudo);
        await ft_button_create_clic(channel_clic_ici);
    } catch (error) {
        console.log(error);      
    }
}
exports.ft_delete_piscine = ft_delete_piscine;