const fs = require('fs');
Discord = require('discord.js');

async function ft_interaction_update_menu_gestion_pool(interaction, index_pool) {
    try {
        if (index_pool == -1)
            return ;        
        BD_POOL = JSON.parse(fs.readFileSync(__dirname + "/../../create_piscine/data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));
        let label_start = "";
        if (BD_POOL.piscine_create[index_pool].id_candidat_valide <= 30)
            label_start = "DANGER";
        else
            label_start = "SUCCESS";
        let txt_button_candidats = "";
        txt_button_candidats += BD_POOL.piscine_create[index_pool].id_candidat_valide.length + "/" + BD_POOL.piscine_create[index_pool].id_candidat_inscrit.length;
        txt_button_candidats += "\nCandidats";
        const idbutton_candidats = "candidats" + BD_POOL.piscine_create[index_pool].id_channels;
        const idbutton_update = "update" + BD_POOL.piscine_create[index_pool].id_channels;
        const idbutton_start = "start" + BD_POOL.piscine_create[index_pool].id_channels;
        var New = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId(idbutton_candidats)
                .setLabel(txt_button_candidats)
                .setStyle("SUCCESS")
                .setEmoji("🔓"),
            new Discord.MessageButton()
                .setCustomId(idbutton_update)
                .setLabel("Update")
                .setStyle("PRIMARY")
                .setEmoji("💿")
        );
        let month = ["", "Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
        interaction.update({content : "\
**`Gestion de la piscine de "+month[BD_POOL.piscine_create[index_pool].Month]+" "+ BD_POOL.piscine_create[index_pool].Year +"`**!!!\n\
\n\
> 『🔓』Permet de valider la listes des candidats !\n\
> 『💿』Permet de mettre à jour ce menu !\n\
> 『✅』Permet de lancer la piscine !\n\
", components : [New]})
            //console.log(New);
    } catch (error) {
        console.log(error);
    }
}

exports.ft_interaction_update_menu_gestion_pool = ft_interaction_update_menu_gestion_pool;