const { fun_valid_user } = require('../../user_entry_requirement/ft_entry_server');
const editJsonFile = require("edit-json-file");
Discord = require('discord.js');
const fs = require('fs');
const { ft_create_data_access } = require('../acces/data/ft_create_data_access');
const { ft_edit_txt_menu_access } = require('../acces/button/ft_edit_txt_menu_access');

async function ft_button_create_clic(channel)
{
    data_channels = JSON.parse(fs.readFileSync(__dirname + "/../../../data/serveur/channels.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    var clic_ici = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("W1")
            .setLabel("Clique ici")
            .setStyle("SUCCESS")
            .setEmoji("🖱")
    );
    let IDchanclic;
    for (let i = 0; i < data_channels.channels.length; i++) {
        console.log(data_channels.channels[i].name);
        if (data_channels.channels[i].name == '『👋』pseudo') {
            IDchanclic = data_channels.channels[i].id
            break;
        }
    }
    if (!IDchanclic)
        return (console.log("Error data in ft_button create_clic"));
    channel.send({content : "Bienvenue sur le discord des piscines 42 Angoulême, jeune recrue !\n\
    Tu es actuellement sans-droits. Pour en obtenir, tu vas devoir suivre le processus suivant :\n\
> 『💡』Clique sur le bouton ci-dessous\n\
> 『💡』Le canal <#"+ IDchanclic +"> va apparaître, nous te prions de t'y rendre !\n\
    ", components : [clic_ici]});
}

async function ft_redirection_to_pseudo_channel(interaction)
{
    data_channels = JSON.parse(fs.readFileSync(__dirname + "/../../../data/serveur/channels.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    
    if (interaction.isButton()) {
        if (interaction.customId == 'W1')
        {
            await interaction.member.roles.add(interaction.guild.roles.cache.find(elem => elem.name === 'pseudo'));
            let IDchanclic;
            for (let i = 0; i < data_channels.channels.length; i++) {
                if (data_channels.channels[i].name == '『👋』pseudo') {
                    IDchanclic = data_channels.channels[i].id
                    break;
                }
            }

    BD_USER = JSON.parse(fs.readFileSync(__dirname + "/../../../data/users/users.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    let index_user = -1;
    idmap_user = BD_USER.users.map(elem => elem.id);
    index_user = idmap_user.indexOf(interaction.member.id);
    if (index_user == -1) {
	interaction.reply({
                content: `Cliquez sur le canal <#${IDchanclic}> !`,
                ephemeral: true
        });
        fun_valid_user(interaction.member, interaction);
        return ;
    }
    BD_USER.users[index_user].check_mail_tuto = false;
    BD_USER.users[index_user].check_mail_staff = false;
    BD_USER.users[index_user].frileux_statut = false;
    BD_USER.users[index_user].deserteur_statut = false;
    BD_USER.users[index_user].piscineux_statut_offi = false;
    BD_USER.users[index_user].check_mail = false;
    BD_USER.users[index_user].piscine_choice = -1;
    fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(BD_USER, null, '   '), (err) => { if (err)console.log("An error happened");});          
            interaction.reply({
                content: `Cliquez sur le canal <#${IDchanclic}> !`,
                ephemeral: true 
            });
        }
    }  
}
async function ft_button_create_pseudo(channel)
{
    data_channels = JSON.parse(fs.readFileSync(__dirname + "/../../../data/serveur/channels.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    var bouton_pseudo = new Discord.MessageActionRow()
    .addComponents(
        new Discord.MessageButton()
            .setCustomId("W2P")
            .setLabel("Pseudo")
            .setStyle("SUCCESS")
            .setEmoji("🖱"),
        new Discord.MessageButton()
            .setLabel("Help !")
            .setStyle("LINK")
            .setURL('https://blogging-techies.com/fr/comment-changer-votre-pseudo-sur-discord/')
    )
    let IDchanclic;
    for (let i = 0; i < data_channels.channels.length; i++) {
        console.log(data_channels.channels[i].name);
        if (data_channels.channels[i].name == '『👋』mail') {
            IDchanclic = data_channels.channels[i].id
            break;
        }
    }
    if (!IDchanclic)
        return (console.log("Error data in ft_button create_clic"));
    channel.send({content : "\
Tu vas devoir changer ton pseudo, de manière à ce qu'il reflète le login qui te sera donné à 42 !\n\
\n\
**`Obligatoire`** :\n\
> Ton pseudo sur ce discord doit être copmposé de :\n\
> Ton login, en minuscule : la première lettre de ton prénom, suivie des 6 premières lettres de ton nom (remplace les espaces apr des tirets (`-`).\n\
> Ton prénom (ou éventuellement un surnom), précédé d'un espace et entre parenthèses.\n\
\n\
exemple :\n\
*John Doe* = `jdoe (Bob)`\n\
\n\
> 『💡』Change ton pseudo et clique sur le bouton **`Pseudo`**\n\
> 『💡』Si tu ne sais pas comment faire, clique sur le bouton **`Help !`**\n\
> 『💡』Ensuite, rends-toi dans le canal <#"+ IDchanclic +">, qui va apparaître.\n\
\n\
> 『⛔️』Le normibot_42 te dira si tu as fait une erreur, dans ce cas, il faudra recommencer !\n\
\n\
        ", components: [bouton_pseudo],
})
}

async function ft_redirection_to_mail_channel(interaction)
{
    data_channels = JSON.parse(fs.readFileSync(__dirname + "/../../../data/serveur/channels.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    if (interaction.isButton()) {
        if (interaction.customId == 'W2P')
        {
	    let args;
        if (interaction.member.nickname === null)
        {
            return(                
                interaction.reply({ 
                    content: `Tu n'as pas changé **ton pseudo sur le serveur** ou tu t'es trompé en changeant le pseudo de ton compte`,
                    ephemeral: true 
                })
            );
        }
	    else
           	args = interaction.member.nickname.split(/ +/g);
            if (args.length > 2) {
                interaction.reply({ 
                    content: `Un seul espace autorisé, juste après ton login`,
                    ephemeral: true 
                });
                return;                
            }
            if (args.length == 1) { 
                interaction.reply({ 
                    content: `Il doit y avoir un espace entre ton login et ton prénom/surnom`,
                    ephemeral: true 
                });
                return;                
            }
            if (args[1][0] === '(' && args[1][0] === ')') {
                interaction.reply({ 
                    content: `Ton prenom/surnom doit être entre parenthèses`,
                    ephemeral: true 
                });
                return;
            }
            if (args[0].indexOf(' ') > - 1) {
                interaction.reply({ 
                    content: `Les espaces dans ton login doivent-être remplacé par des "-". \n\
Essaie encore !`,
                    ephemeral: true 
                });
                return;
            }
            else {
                interaction.member.roles.add(interaction.guild.roles.cache.find(elem => elem.name === 'mail'));
                interaction.member.roles.remove(interaction.guild.roles.cache.find(elem => elem.name === 'pseudo'));
                let IDchanclic;
                for (let i = 0; i < data_channels.channels.length; i++) {
                    if (data_channels.channels[i].name == '『👋』mail') {
                        IDchanclic = data_channels.channels[i].id
                        break;
                    }
                }
                if (!IDchanclic)
                    return (console.log("Error data in ft_button create_clic"));
                interaction.reply({ 
                    content: `Passons à la suite : rend-toi dans le salon <#${IDchanclic}> ! \n`,
                    ephemeral: true 
                });
                fun_valid_user(interaction.member, interaction);
            }
        }
    }
}

async function ft_button_create_button_mail(channel)
{
    data_channels = JSON.parse(fs.readFileSync(__dirname + "/../../../data/serveur/channels.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    var mail = new Discord.MessageActionRow()
    .addComponents(new Discord.MessageButton()
        .setCustomId("Mail")
        .setLabel("Mail")
        .setStyle("SUCCESS")
        .setEmoji("🖱")
    );
    let IDchanclic;
    for (let i = 0; i < data_channels.channels.length; i++) {
        console.log(data_channels.channels[i].name);
        if (data_channels.channels[i].name == '『👋』piscine') {
            IDchanclic = data_channels.channels[i].id
            break;
        }
    }
    if (!IDchanclic)
        return (console.log("Error data in ft_button create_clic"));
    channel.send({content : "\
**`J'ai maintenant besoin de ton email, afin de vérifier que tu es bien inscrit en piscine !`**\n\
\n\
> 『💡』Ecris l'email que tu as utilisé sur le site d'admissions dans ce canal, puis clique sur le bouton **`Mail`**\n\
> 『💡』RDV dans le canal <#"+ IDchanclic +"> pour la suite !\n\
\n\
> 『⛔️』Si tu penses t'être trompé, envoie de nouveau ton adresse mail dans ce canal\n\
> 『⛔️』Il doit s'agir de l'adresse que tu as utilisé pour t'inscrire sur le site d'admissions\n\
> 『⛔️』Il n'est visible que par le staff, et pas utilisé pour d'autres fin que la validation de ton compte.\n\
> 『⛔️』Si tu ne valides pas ton adresse d'ici 15 minutes, tu seras redirigé à l'étape précédente (pseudo) !\n\
\n\
**Ps : Don't panic !**\n\
*On arrive au bout...*\n\
    ", components : [mail]})
}

async function ft_redirection_to_piscine(interaction)
{
    BD_channel = JSON.parse(fs.readFileSync(__dirname + "/../../../data/serveur/channels.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    BD_USER = JSON.parse(fs.readFileSync(__dirname + "/../../../data/users/users.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    let idmap_user;
    let index = -1;
    if (interaction.isButton()) {
        if (interaction.customId == 'Mail')
        {            
            console.log(interaction.user.id);
            for (let i = 0; i < BD_USER.users.length; i++) {
                if (BD_USER.users[i].id === interaction.user.id){
                    index = i;
                    break;
                }
            }
            if (index == -1) {
                return ;
            }
            if (BD_USER.users[index].mail.length == 0)
            {
                interaction.reply({ 
                    content: `J'attends toujours ton mail (dans ce canal), cher candidat !`,
                    ephemeral: true 
                });
                return ;
            } else if (BD_USER.users[index].check_mail_tuto == false) {
                interaction.reply({ 
                    content: `Si **${BD_USER.users[index].mail}** est bon pour toi, clique à nouveau sur le bouton **Mail**\n\
Sinon tu peux l'envoyer à nouveau, dans ce canal !`,
                    ephemeral: true 
                });
                BD_USER.users[index].check_mail_tuto = true;
                fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(BD_USER, null, '   '), (err) => { if (err)console.log("An error happened");});            
                return ;
            } 
            interaction.member.roles.add(interaction.guild.roles.cache.find(elem => elem.name === 'Choisis'));
            interaction.member.roles.remove(interaction.guild.roles.cache.find(elem => elem.name === 'mail'));
            let IDchanclic;
            for (let i = 0; i < BD_channel.channels.length; i++) {
                if (BD_channel.channels[i].name == '『👋』piscine') {
                    IDchanclic = BD_channel.channels[i].id
                    break;
                }
            }
            interaction.reply({ 
                content: `Ton adresse mail a bien été sauvegardée, clique sur le canal <#${IDchanclic}> !`,
                ephemeral: true 
            });
        }
    }
}

async function ft_create_dropdowns_button_for_piscine (channel) {
    data = JSON.parse(fs.readFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    month = ["", "Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
    let tabdes = [];
    let tablabel = [];
    console.log(data.piscine_create.length);
    for (let i = 0; i < 3; i++) {
        if (i < data.piscine_create.length) {
            tabdes.push("" +  month[data.piscine_create[i].Month]);
            tablabel.push("Piscine candidat " + month[data.piscine_create[i].Month] + " " + data.piscine_create[i].Year);
        } else {
            tabdes.push("Invalide !");
            tablabel.push("Invalide ");
        }
    }
    const row = await new Discord.MessageActionRow()
			.addComponents(
				new Discord.MessageSelectMenu()
					.setCustomId('SP1')
					.setPlaceholder('Sélectionne ta piscine !')
					.addOptions([
						{
							label: tablabel[0],
							description: tabdes[0],
							value: '1',
                            emoji: '1️⃣'
						},
						{
							label: tablabel[1],
							description: tabdes[1],
							value: '2',
                            emoji : '2️⃣',
						},
						{
							label: tablabel[2],
							description: tabdes[2],
							value: '3',
                            emoji : '3️⃣',
						},
						{
							label: 'Je ne sais pas !',
							description: 'En attente ? ',
							value: '4',
                            emoji : '4️⃣',
						},
					]),
			);
            var button_ok = new Discord.MessageActionRow()
            .addComponents(new Discord.MessageButton()
                .setCustomId("WS1")
                .setLabel("OK")
                .setStyle("SUCCESS")
                .setEmoji("🖱")
            );
            console.log(row);
            channel.send(({content : "\
**`Quelle piscine souhaites-tu rejoindre ?!`**\n\
\n\
> 『💡』Choisis ta piscine (ou ne fais rien) puis clique sur **`OK`**\n\
\n\
> 『⛔️』Si tu choisis la dernière option, tu pourras revenir ici plus tard !\n\
", components : [row, button_ok]}));
}

async function ft_redirection_to_wait(interaction) {
    data_piscine = JSON.parse(fs.readFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    data_users = JSON.parse(fs.readFileSync(__dirname + "/../../../data/users/users.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    month = ["", "Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
    let index_user;
    let role_fri = interaction.message.guild.roles.cache.find(elem => elem.name === "");
    for (let i = 0; i < data_users.users.length; i++) {
        if (data_users.users[i].id === interaction.user.id) {
            console.log(data_users.users[i].id);
            index_user = i;
            break;
        }
    }
    if (interaction.isSelectMenu()) {
        await interaction.deferUpdate();
        if (interaction.customId == 'SP1') {
            if (interaction.values[0] === '1') {
                if (data_piscine.piscine_create.length >= 1) {
                    data_users.users[index_user].piscine_choice = 1;
                    data_users.users[index_user].frileux_statut = false;
                    fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(data_users, null, '   '), (err) => { if (err)console.log("An error happened");});
                    //console.log("CHOIX 1");
                } else {
                    data_users.users[index_user].piscine_choice = -1;
                    fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(data_users, null, '   '), (err) => { if (err)console.log("An error happened");});
                    return ;
                }
            }
            else if (interaction.values[0] === '2') {
                if (data_piscine.piscine_create.length >= 2) {
                    data_users.users[index_user].piscine_choice = 2;
                    data_users.users[index_user].frileux_statut = false;
                    fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(data_users, null, '   '), (err) => { if (err)console.log("An error happened");});
                    //console.log("CHOIX 2");
                } else {
                    data_users.users[index_user].piscine_choice = -1;
                    fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(data_users, null, '   '), (err) => { if (err)console.log("An error happened");});
                    return ;
                }
            }
            else if (interaction.values[0] === '3') {
                if (data_piscine.piscine_create.length >= 3) {   
                    data_users.users[index_user].frileux_statut = false;
                    data_users.users[index_user].piscine_choice = 3;
                    fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(data_users, null, '   '), (err) => { if (err)console.log("An error happened");});
                    //console.log("CHOIX 3");
                } else {
                    data_users.users[index_user].piscine_choice = -1;
                    fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(data_users, null, '   '), (err) => { if (err)console.log("An error happened");});
                    return ;
                }
            }
            else if (interaction.values[0] == '4') {
                data_users.users[index_user].piscine_choice = 0;
                fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(data_users, null, '   '), (err) => { if (err)console.log("An error happened");});
            }
        }
    }
    if (interaction.isButton()) {
        if (interaction.customId == 'WS1') {
            if (data_users.users[index_user].piscine_choice === -1)
            {
                interaction.reply({ 
                    content: `Vous devez choisir une piscine valide !`,
                    ephemeral: true 
                });
                return ;
            }
            else if (data_users.users[index_user].piscine_choice === 0) {
                data_users.users[index_user].frileux_statut = true;
                interaction.member.roles.remove(interaction.guild.roles.cache.find(elem => elem.name === 'Choisis'));
                interaction.member.roles.remove(interaction.guild.roles.cache.find(elem => elem.name === 'Candidat.e'));
                interaction.member.roles.remove(interaction.guild.roles.cache.find(elem => elem.name === 'Frileux.se'));
                interaction.member.roles.add(interaction.guild.roles.cache.find(elem => elem.name === 'En attente...'));
                let channel_access = await interaction.guild.channels.cache.find(elem => elem.name === '『🚦』accès');
                BD_ACCESS = await JSON.parse(fs.readFileSync(__dirname + "/../acces/data/menu_user_access.json", "utf-8", (err, data)=>{if (err) return"Error";}));
                interaction.guild.channels.cache.find(elem => elem.name === '『🚦』accès').send('『🚦』Un nouveau candidat vient d\'entrer').then(msg => {
                    setTimeout(() => {
                        msg.delete()    
                    }, 5000);
                });
                interaction.reply({ 
                    content: `Tu pourras revenir ici lorsque tu auras fait ton choix ou qu'une nouvelle piscine sera disponible !`,
                    ephemeral: true 
                });
                ft_create_data_access(data_users.users[index_user]);
                let msg_access_edit = await channel_access.messages.cache.find(elem => elem.id === BD_ACCESS.id_menu);
                if (msg_access_edit)
                    ft_edit_txt_menu_access(msg_access_edit);
                fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(data_users, null, '   '), (err) => { if (err)console.log("An error happened");});
                fs.writeFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", JSON.stringify(data_piscine, null, '   '), (err) => { if (err)console.log("An error happened");}); 
                return;
            } else {
                if (data_piscine.piscine_create.length < data_users.users[index_user].piscine_choice - 1)
                    return;
                if (!(data_users.users[index_user].piscine_choice - 1 in data_piscine.piscine_create)) {

                    interaction.reply({ 
                        content: `Une erreur est survenue, pour la régler change juste la sélection, reviens clique sur la piscine que tu veux et clique sur le bouton [OK]!`,
                        ephemeral: true 
                    }); 
                    return ;
                }
                if (data_users.users[index_user].piscine_choice != -1)
                {
                    if (parseInt(data_users.users[index_user].piscine_choice, 10) == NaN)
                    {
                        interaction.reply({ 
                            content: `Je n'ai pas compris ton choix... !`,
                            ephemeral: true 
                        });
                        data_users.users[index_user].piscine_choice = -1;
                        fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(data_users, null, '   '), (err) => { if (err)console.log("An error happened");}); 
                        return ;                        
                    }
                }

                let index_piscine = data_users.users[index_user].piscine_choice - 1;
                data_piscine.piscine_create[data_users.users[index_user].piscine_choice - 1].nbr_candidat += 1;
                data_users.users[index_user].piscine_choice = data_piscine.piscine_create[data_users.users[index_user].piscine_choice - 1].date_piscine_start;
                data_piscine.piscine_create[index_piscine].name_candidat_inscrit.push(data_users.users[index_user].nickname);
                data_piscine.piscine_create[index_piscine].id_candidat_inscrit.push(data_users.users[index_user].id);
                data_piscine.piscine_create[index_piscine].mail_candidat_inscrit.push(data_users.users[index_user].mail);
                interaction.member.roles.remove(interaction.guild.roles.cache.find(elem => elem.name === 'Choisis'));
                interaction.member.roles.remove(interaction.guild.roles.cache.find(elem => elem.name === 'Frileux.se'));
                interaction.member.roles.add(interaction.guild.roles.cache.find(elem => elem.name === 'En attente...'));
                let channel_access = await interaction.guild.channels.cache.find(elem => elem.name === '『🚦』accès');
                BD_ACCESS = await JSON.parse(fs.readFileSync(__dirname + "/../acces/data/menu_user_access.json", "utf-8", (err, data)=>{if (err) return"Error";}));
                channel_access.send('『🚦』Un nouveau candidat vient d\'entrer').then(msg => {
                    setTimeout(() => {
                        msg.delete()
                    }, 5000);
                });
                ft_create_data_access(data_users.users[index_user]);
                let msg_access_edit = await channel_access.messages.cache.find(elem => elem.id === BD_ACCESS.id_menu);
                if (msg_access_edit)
                    ft_edit_txt_menu_access(msg_access_edit);
                fs.writeFileSync(__dirname + "/../../../data/users/users.json", JSON.stringify(data_users, null, '   '), (err) => { if (err)console.log("An error happened");});
                fs.writeFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", JSON.stringify(data_piscine, null, '   '), (err) => { if (err)console.log("An error happened");});
            }
            interaction.reply({ 
                content: `Merci pour ton inscription !\nUn membre du staff va valider ton entrée. Une fois cela fait, je t'invite à prendre connaissance des messages se trouvant dans #annonces et des #ressources !\nÀ bientôt !`,
                ephemeral: true 
            });
        }
    }
}

exports.ft_button_create_clic = ft_button_create_clic;
exports.ft_redirection_to_pseudo_channel = ft_redirection_to_pseudo_channel;
exports.ft_button_create_pseudo = ft_button_create_pseudo;
exports.ft_redirection_to_mail_channel = ft_redirection_to_mail_channel;
exports.ft_button_create_button_mail = ft_button_create_button_mail;
exports.ft_redirection_to_piscine = ft_redirection_to_piscine;
exports.ft_create_dropdowns_button_for_piscine = ft_create_dropdowns_button_for_piscine;
exports.ft_redirection_to_wait = ft_redirection_to_wait;
 