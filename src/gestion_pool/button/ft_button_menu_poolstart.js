const fs = require('fs');
Discord = require('discord.js');

async function ft_button_menu_poolstart(interaction, index_pool) {

    if (index_pool === -1)
        return;
    try {
        let button_color_livre;
        let button_bool_livre;
        let month = ["", "Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
        BD_POOL = JSON.parse(fs.readFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));    
        if (BD_POOL.piscine_create[index_pool].livre_or_statut === false) {
            button_color_livre = "PRIMARY";
            button_bool_livre = "DESACTIVER !";
        }
        else {
            button_bool_livre = "ACTIVER !";
            button_color_livre = "SUCCESS";
        }   
        var New = new Discord.MessageActionRow()
        .addComponents(
    new Discord.MessageButton()
    .setCustomId("MENU_FRILEUX_ADD")
    .setLabel("AJOUTER UN FRILEUX")
    .setStyle("SUCCESS")
    .setEmoji("✅"),
    new Discord.MessageButton()
    .setCustomId("MENU_LIVREDOR")
    .setLabel(button_bool_livre)
    .setStyle(button_color_livre)
    .setEmoji("📖"),
    new Discord.MessageButton()
    .setCustomId("MENU_END_PISCINE")
    .setLabel("FIN DE LA PISCINE")
    .setStyle("DANGER")
    .setEmoji("⛔")
        );
        interaction.update({content : "\
`Menu piscine "+ month[BD_POOL.piscine_create[index_pool].Month] +" "+ BD_POOL.piscine_create[index_pool].Year +"!`\n\
> ✅ Permet de rajouter un candidat (frileux) durant la piscine.\n\
> 📖 Dis si le canal Livre d'or est actif ou inactif\n\
> ⛔ Kick toutes la piscine actuelle et remet les canaux à neuf !\n\
    ", components : [New]});
    BD_POOL.piscine_create[index_pool].valide_statut = true;
    fs.writeFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", JSON.stringify(BD_POOL, null, '   '), (err) => { if (err)console.log("An error happened");});
    } catch (error) {
        console.log(error);
    }
}
exports.ft_button_menu_poolstart = ft_button_menu_poolstart;