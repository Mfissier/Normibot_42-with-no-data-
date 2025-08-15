const fs = require('fs');

async function ft_button_delete_piscine(channel) {
    BD_pool = JSON.parse(fs.readFileSync(__dirname + "/../data/create_piscine.json", "utf-8", (err, data)=>{if (err) return"Error";}));
    month = ["", "Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
    let piscine1;
    let piscine2;
    let piscine3;
    if (BD_pool.piscine_create.length == 3) { 
        piscine1 ="" + month[BD_pool.piscine_create[0].Month] + " " + BD_pool.piscine_create[0].Year;
        piscine2 ="" + month[BD_pool.piscine_create[1].Month] + " " + BD_pool.piscine_create[1].Year;
        piscine3 ="" + month[BD_pool.piscine_create[2].Month] + " " + BD_pool.piscine_create[2].Year;
        var Pooledit3 = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("DELETEPOOL1")
                .setLabel(piscine1)
                .setStyle("PRIMARY"),
            new Discord.MessageButton()
                .setCustomId("DELETEPOOL2")
                .setLabel(piscine2)
                .setStyle("PRIMARY"),
            new Discord.MessageButton()
                .setCustomId("DELETEPOOL3")
                .setLabel(piscine3)
                .setStyle("PRIMARY")
        );
    channel.send({content : "\
    **`QUELLE PISCINE VEUX-TU SUPPRIMER ?`**!!!\n\
    ", components : [Pooledit3]})
    }  else if (BD_pool.piscine_create.length == 2) { 
        piscine1 ="" + month[BD_pool.piscine_create[0].Month] + " " + BD_pool.piscine_create[0].Year;
        piscine2 ="" + month[BD_pool.piscine_create[1].Month] + " " + BD_pool.piscine_create[1].Year;
        var Pooledit2 = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("DELETEPOOL1")
                .setLabel(piscine1)
                .setStyle("PRIMARY"),
            new Discord.MessageButton()
                .setCustomId("DELETEPOOL2")
                .setLabel(piscine2)
                .setStyle("PRIMARY")
        );

    channel.send({content : "\
    **`QUELLE PISCINE VEUX-TU SUPPRIMER ?`**!!!\n\
    ", components : [Pooledit2]})

    }  else if (BD_pool.piscine_create.length == 1) { 
        piscine1 ="" + month[BD_pool.piscine_create[0].Month] + " " + BD_pool.piscine_create[0].Year;
        //console.log(piscine1);
        var Pooledit1 = new Discord.MessageActionRow()
        .addComponents(
            new Discord.MessageButton()
                .setCustomId("DELETEPOOL1")
                .setLabel(piscine1)
                .setStyle("PRIMARY")
        );    

    channel.send({content : "\
    **`QUELLE PISCINE VEUX-TU SUPPRIMER ?!`**\n\
    ", components : [Pooledit1]})

    }
    else
        return ;
}

exports.ft_button_delete_piscine = ft_button_delete_piscine;