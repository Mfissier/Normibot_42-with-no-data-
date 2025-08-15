Discord = require('discord.js');
const fs = require('fs');
const { ft_button_menu_access } = require('../Welcome/acces/button/ft_button_menu_access');
const { ft_button_menu_ticket_staff } = require('../ticket/gestion_staff_ticket/button_staff/ft_button_ticket_staff');

async function take_canal_access(Guild_Client) {
    let channel_access = Guild_Client.channels.cache.find(elem => elem.name == '『🚦』accès');
    return(channel_access);
}
async function take_canal_tiket_staff(Guild_Client) {
    let channel_access = Guild_Client.channels.cache.find(elem => elem.name == '『📣』ticket');
    return(channel_access);
}
async function Update_Button(client)  {

    // ---------- VAR GLOBAL //
        let db_access = require("../../src/Welcome/acces/data/menu_user_access.json");
        let db_all_channels = require('../../data/serveur/channels.json');
        Guild_Client = client.guilds.cache.find(elem => elem.id == '943468383343624224');
            // Id server Discord Pool 42Angouleme

    // -- CHECK ERROR --//
        if (!Guild_Client)
            return (console.error("[ERROR] The Guild_Client is empty\n", Guild_Client));
        if (!db_access)
            return (console.error("[ERROR] files access /Welcome/acces/data/menu_user_access.json not found !\n", db_access));
        if (!db_all_channels)
            return (console.error("[ERROR] files access /data/serveur/channels.json not found !\n", db_access));            

    // DISPLAY //
        // console.log(client);
        // console.log(db_access.id_menu);
        // console.log(Guild_Client);

    // ------ CHECK DATA IN DISCORD -----
        let button_access = undefined;
        let channel_access = await take_canal_access(Guild_Client);
        let channel_ticket_staff = await take_canal_tiket_staff(Guild_Client);
        if (!channel_ticket_staff)
            return (console.error("[ERROR] channel_ticket_staff not found", channel_access));
        if (!channel_access)
            return (console.error("[ERROR] channel_access not found", channel_access));
        await channel_access.clone(undefined, true, false, 'Needed a clone').then(channel => {
            db_all_channels.channels.forEach(element => {
                if (element.id == channel_access.id) {
                    element.id = channel.id;
                }
            });
            // channel.send("New Channel : " + channel.id);
            ft_button_menu_access(channel);
            channel_access.delete();
        })
        await channel_ticket_staff.clone(undefined, true, false, 'Needed a clone').then(channel => {
            db_all_channels.channels.forEach(element => {
                if (element.id == channel_ticket_staff.id) {
                    element.id = channel.id;
                }
            });
            // channel.send("New Channel : " + channel.id);
            channel_ticket_staff.delete();
            ft_button_menu_ticket_staff(channel);
        })
        fs.writeFileSync(__dirname + "/../../data/serveur/channels.json", JSON.stringify(db_all_channels , null, '   '), (err) => { if (err)console.log("An error happened");});
        fs.writeFileSync(__dirname + "/../../data/serveur/channels.json", JSON.stringify(db_all_channels , null, '   '), (err) => { if (err)console.log("An error happened");});
}

exports.Update_Button = Update_Button;