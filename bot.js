const { Client, Intents, Message, MessageActionRow, MessageSelectMenu, ModalSubmitFieldsResolver } = require('discord.js');
const client = new Client({ intents: 32767 });
const editJsonFile = require("edit-json-file");
const fs = require("fs");
const envToken = require("./env.json");
const { ft_data_create_channels } = require('./data/data_management_src/ft_data_channels');
const { ft_data_create_piscine } = require('./data/data_management_src/ft_data_create_piscine');
const { ft_create_data_roles } = require('./data/data_management_src/ft_data_roles');
const { ft_create_data_staff } = require('./data/data_management_src/ft_data_staff');
const { ft_create_data_ticket_or_bug } = require('./src/ticket/data/ft_data_ticket_or_bug');
const { ft_create_data_users } = require('./data/data_management_src/ft_data_users');
const { ft_test } = require('./src/commands/commands_maintenance/ft_test');
const { ft_button_create_piscine } = require('./src/create_piscine/button/ft_button_create_piscine');
const { ft_response_buton_create_piscine_start } = require('./src/create_piscine/interaction/ft_check_choice');
const { ft_agenda_event } = require('./src/event/ft_agenda_event');
const { ft_button_menu_pool } = require('./src/gestion_pool/button/ft_button_menu_pool');
const { ft_check_gestion_interaction_pool } = require('./src/gestion_pool/interaction/ft_check_gestion_interaction_pool');
const { fun_valid_user } = require('./src/user_entry_requirement/ft_entry_server');
const { ft_button_create_clic, ft_redirection_to_pseudo_channel, ft_button_create_pseudo, ft_redirection_to_mail_channel, ft_button_create_button_mail, ft_redirection_to_piscine, ft_create_dropdowns_button_for_piscine, ft_redirection_to_wait } = require('./src/Welcome/button_welcome/ft_button_welcome');
const { ft_check_mail_user } = require('./src/Welcome/button_welcome/ft_check_mail');
const { ft_button_menu_ticket_create } = require('./src/ticket/button/ft_button_menu_ticket_create');
const { ft_check_menu_ticket } = require('./src/ticket/interaction/ft_check_menu_ticket');
const { ft_message_register_title } = require('./src/ticket/interaction/ft_message_register_title');
const { ft_check_menu_ticket_staff } = require('./src/ticket/gestion_staff_ticket/interaction/ft_check_menu_ticket_staff');
const { ft_message_reponse_register_staff } = require('./src/ticket/gestion_staff_ticket/interaction/ft_message_reponse_register_staff');
const { ft_button_menu_ticket_staff } = require('./src/ticket/gestion_staff_ticket/button_staff/ft_button_ticket_staff');
const { ft_button_menu_access } = require('./src/Welcome/acces/button/ft_button_menu_access');
const { ft_interaction_check_access } = require('./src/Welcome/acces/interaction/ft_interaction_check_access');
const { ft_check_menu_reset_pool } = require('./src/reset_piscine/interaction/check_interaction_reset_pool');
const { menu_admin_piscine_channel } = require('./src/reset_piscine/button/menu_admin_piscine_channell');
const { ft_create_select_menu_roles_choice } = require('./src/roles_add_progress_pool/interaction/ft_create_select_menu_roles_choice');
const { ft_interaction_check_menu_roles_delock } = require('./src/roles_add_progress_pool/interaction/ft_interaction_check_menu_roles_delock');
const { Update_Button } = require('./src/update_button/update_button');

module.exports = log = require('./data/log/log.json');
module.exports = delock = require('./src/roles_add_progress_pool/data/roles_delock.json');

client.on('ready', async () => {
    let args_id = client.channels.cache.map(elem => elem.id);
    // for (let i = 0; i < args_id.length; i++) 
    //   ft_data_create_channels(client.channels.cache.find(elem => elem.id == args_id[i]));
    //console.log("bot successfully fired");
    try {
        Update_Button(client)
        // one_msg = await client.channels.cache.find(elem => elem.id == '1049363422703276102');
        // one_msg = await client.channels.cache.find(elem => elem.id == '1049657743704866876');
        // if (one_msg)
        //     await one_msg.send("Vous serez prévenu lorsque le Normibot sera prêt !\nMerci de votre patience ! :thumbsup: ");
        // let BD_CHANNEL =  JSON.parse(fs.readFileSync(__dirname + "/../bot-discord-piscine/data/serveur/channels.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        // console.log(BD_CHANNEL);
        // let channel_create_pisince = client.channels.cache.find(elem => elem.name == '『⚙』create_piscine');
        // let new_channel_create_pisince;
        // if (channel_create_pisince)
        //     new_channel_create_pisince = await channel_create_pisince.clone(undefined, true, false, 'Needed a clone');
        // else
        //     return;
        // for (let i = 0; i < BD_CHANNEL.channels.length; i++) {
        //     if (BD_CHANNEL.channels[i].name === '『⚙』create_piscine') {
        //         BD_CHANNEL.channels[i].id = new_channel_create_pisince.id;
        //         break;
        //     }
        // }
        // await channel_create_pisince.delete();
        // await ft_button_create_piscine(new_channel_create_pisince);
        // await menu_admin_piscine_channel(new_channel_create_pisince);


        // let channel_pseudo = client.channels.cache.find(elem => elem.name == '『👋』pseudo');
        // let new_channel_pseudo;
        // if (channel_pseudo)
        //     new_channel_pseudo = await channel_pseudo.clone(undefined, true, false, 'Needed a clone');
        // else
        //     return;
        // for (let i = 0; i < BD_CHANNEL.channels.length; i++) {
        //     if (BD_CHANNEL.channels[i].name === '『👋』pseudo') {
        //         BD_CHANNEL.channels[i].id = new_channel_pseudo.id;
        //         break;
        //     }
        // }
        // channel_pseudo.delete();
        // ft_button_create_pseudo(new_channel_pseudo);
        // console.log(channel_pseudo.messages.cache.find(elem => elem.id == '1041125368708464660'));
    } catch (error) {
        console.log(error);        
    }
    setInterval(ft_agenda_event, 60000, client);
});
function myAtoi(str)
{
        let new_string;

        new_string = "";
        for (let i = 0; i < str.length; ++i)
            if (str[i] >= '0' && str[i] <= '9')
                new_string += str[i];
        return (new_string);
}
  
client.on('messageCreate', async message => {
    // let emoji = client.emojis;
    // if (message.channel.id == '959012910573690900') {
    //   if (message.content.length > Math.round(Math.random() * 300)) {
    //     message.react(client.emojis.cache.find(emoji => emoji.name === "joy42"))
    //     .then(console.log)
    //     .catch(console.error);
    //   }
    // }
    console.log(message.content);
// CHECK -----------------------
    if (message.author.bot === true)
        return;

    // CHECK -----------------------

// TODO ADD FUN FOR REGISTER MSG USERS
//---------------------------
/*        const date = new Date();
        const dateFr = date.toLocaleDateString('fr-FR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        const heureFr = date.toLocaleTimeString('fr-FR', {
            hour: 'numeric',
            minute: 'numeric'
        });
    let msg_save = "";
    msg_save += dateFr + " à " + heureFr + "\n";
    msg_save += "Canal : " + message.channel.name + "\n";
    console.log(message);
    console.log();

    if (message.member.hasOwnProperty('nickname')) {
        if (message.member.nickname == null)
            msg_save += "Ecris par :" + message.member.user.username + "\n";    
        else
            msg_save += "Ecris par :" + message.member.nickname + "\n"; 
    }
    else {
        if (message.member.user.hasOwnProperty('username'))
            msg_save += "Ecris par :" + message.member.user.username + "\n";
    }
            
    msg_save += "[" + message.content + "]\n\n";
    if (msg_save) {
        fs.writeFile(__dirname + "/data/msg_save/msg_save.txt", msg_save, { flag: 'a' }, (err) => {
            if (err) throw (console.log(err));
        });
    }   
*/
    //console.log(msg_save);
    // TODO --------------------- END
       //---------------------------

//------------ COMMANDE ADMIN ----------------
    const args = message.content.split(/ +/g);
    //------------ WHEN ROLE STAFF IS LOST [ADMIN] ----------------
    // message.member.roles.add("943469088024432670");
    // ----------------
    try {
        if (args[0].toUpperCase() === '!PRIVATE') {
            //------------ CHECK IF USER IS [ADMIN] ----------------
            if (message.member._roles.find(elem => elem === '943469088024432670')) {
            //------------ 
                //console.log("Lancement de la commande !PRIVATE")
                let id_channel;
                id_channel = myAtoi(args[1]);
                // id_channel.slice(id_channel.length, 1);
                // console.log("==>" + id_channel);
                id_channel = await message.guild.channels.cache.find(elem => elem.id === id_channel);
                if (id_channel) {
                    let txt = "";
                    if (args.length > 2) {
                        for (let i = 2; i < args.length; i++) {
                            txt += " " + args[i];
                        }
                    } else return;
                    id_channel.send(txt);
                } else return;
                message.delete();
                return;
            }
        }    
    } catch (error) {
        console.log(error);   
    }
    if (message.member._roles.find(elem => elem === '943469088024432670')) {

        if (args[0] === '!test')
            ft_test(message);
        if (message.content === '!entry')
            fun_valid_user(message);
        if (message.content === '!button')
            ft_button_create_clic(message.channel);
        if (message.content === '!pseudo')
            ft_button_create_pseudo(message.channel);
        if (message.content === '!mail')
            ft_button_create_button_mail(message.channel);
        if (message.content === '!piscine')
            ft_create_dropdowns_button_for_piscine(message.channel);
        if (message.content === '!create_piscine')
            ft_button_create_piscine(message.channel);
        if (message.content === '!gestion_piscine')
            ft_button_menu_pool(message.channel);
        if (message.content === '!ticket')
            ft_button_menu_ticket_create(message.channel);
        if (message.content === '!menu_ticket_staff')
            ft_button_menu_ticket_staff(message.channel);
        if (message.content === '!button_access')
            ft_button_menu_access(message.channel);
        if (message.content === '!data_channel')
            ft_data_architecture(message.channel);
        if (message.content === '!menu_gestion_piscine')
            menu_admin_piscine_channel(message.channel);
        if (message.content === '!menu_choice_roles_pool')
            ft_create_select_menu_roles_choice(message.channel);
    }
//------------ COMMANDE ADMIN ----------------
    console.log(message.member._roles);
    if (message.member._roles.indexOf("1101800095315402815") > -1) {
        let moderation =  JSON.parse(fs.readFileSync(__dirname + "/../bot-discord-piscine/data/moderation/moderation.json", "utf-8", (err, data)=>{if (err) return"Error";}));
	let index_users = -1;
	if ((index_users = moderation.mute.id_users.indexOf(message.member.id)) == -1) {
		moderation.mute.id_users.push(message.member.id);
		moderation.mute.nbr_msg.push(1);
		fs.writeFileSync(__dirname + "/../bot-discord-piscine/data/moderation/moderation.json", JSON.stringify(moderation, null, '   '), (err) => { if (err)console.log("An error happened");});
		return ;
	}
	if (index_users != -1) {
		moderation.mute.nbr_msg[index_users]++;
		if (moderation.mute.nbr_msg[index_users] > 2)
   			message.delete();
		fs.writeFileSync(__dirname + "/../bot-discord-piscine/data/moderation/moderation.json", JSON.stringify(moderation, null, '   '), (err) => { if (err)console.log("An error happened");});
		return ;
	}
    }
    ft_check_mail_user(message);
    ft_message_register_title(message);
    ft_message_reponse_register_staff(message);
});

client.on("interactionCreate", interaction => {

    // put it back to force maintenance mode
    /*
    if (interaction.channel.id == '959011465631768576') {
     interaction.reply({ 
       content: `Le Normibot est actuellement en maintenance`,
       ephemeral: true 
     });
     //console.log("Quelqu'un a voulu rentrer");
     return ;
   }
   */
// /-------------#EVENT :
  /* if (interaction.member.user != '340426105892634626' && interaction.member.user != '271624394319593472') {
     interaction.reply({ 
       content: `Le Normibot est actuellement en maintenance`,
       ephemeral: true 
     });
     return ;
   }*/
    //console.log(interaction);

    ft_response_buton_create_piscine_start(interaction);
    ft_redirection_to_pseudo_channel(interaction);
    ft_redirection_to_mail_channel(interaction);
    ft_redirection_to_piscine(interaction);
    ft_redirection_to_wait(interaction);
    ft_check_gestion_interaction_pool(interaction);
    ft_check_menu_ticket(interaction);
    ft_check_menu_ticket_staff(interaction);
    ft_interaction_check_access(interaction);
    ft_check_menu_reset_pool(interaction);
    ft_interaction_check_menu_roles_delock(interaction);
});

client.on('channelCreate', channel => {
        //console.log(channel.name);
    }
    //Envoyer ca dans une fun pour save dans la data
);

client.on('channelDelete', channel => {
        //console.log(channel.name);
    }
    //Envoyer ca dans une fun pour save dans la data
);

client.on('guildMemberAdd', member => {
    ft_create_data_users(member);
    log.logs += `🤖 ${member} vient de rentrer sur le serveur\n`;
    //console.log("Member came in the server !");
});

client.on('guildMemberUpdate', member => {

});
client.on('guildMemberRemove', member => {
    //console.log("Member left the server !");
    if (member.user.username != undefined) {
        log.logs += `🤖 ${member.user.username} vient de sortir du serveur\n`;
    } else {
        log.logs += `🤖 ${member.nickname} vient de sortir du serveur\n`;
    }

});
client.login(envToken.token);
