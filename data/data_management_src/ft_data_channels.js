const editJsonFile = require("edit-json-file");
const fs = require("fs");

async function ft_fill_data(channel, filechannels)
{
    await filechannels.append("channels" , 
        {
            id : "" + channel.id,
            name : "" + channel.name,
            topic : "" + channel.topic,
            reset_statut : true,
            category_statut : false,
            channel_statut : false,
            channel_voice_statut: false,
            position : channel.position,
            rawposition : channel.rawPosition
        }
    );
    if (channel.type === 'GUILD_TEXT')
        filechannels.data.channels.find(elem => elem.id == channel.id).channel_statut = true; 
    else if (channel.type === 'GUILD_CATEGORY')
        filechannels.data.channels.find(elem => elem.id == channel.id).category_statut = true;
    else if (channel.type === 'GUILD_VOICE')
        filechannels.data.channels.find(elem => elem.id == channel.id).channel_voice_statut = true;
    filechannels.save();
}

async function ft_data_create_channels(channel) {

    filechannels = editJsonFile(`${__dirname}/../../data/serveur/channels.json`);
    let path = `${__dirname}/../../data/serveur/channels.json`;
    fs.lstat(path , (err) => {
        if(err) {
            console.log("Exit programm, path not good in data users !\n=> [fun_create_data_users]");
            process.exit(1);
        }
    });
    if (Object.keys(filechannels.data).length === 0) {
        ft_fill_data(channel, filechannels);
        return (filechannels.data.channels.map(elem => elem.id).length);
    }
    if (filechannels.data.channels.find(element => element.id == channel.id))
        return (filechannels.data.channels.map(elem => elem.id).length);
    ft_fill_data(channel, filechannels);
    filechannels.save();
    return (filechannels.data.channels.map(elem => elem.id).length);
}

async function ft_delete_data_channels(id, filechannels) {
    let args_file = filechannels.data.channels.map(elem => elem.id);
    let n_d = args_file.indexOf(id);
    if (n_d == -1)
        return ;
    let object = [].concat();
    for (let i = 0; i < filechannels.data.channels.length; i++)
        if (i != n_d)
            object.push(filechannels.data.channels[i]);
    filechannels.data.channels = object;
    filechannels.save();
}

async function ft_data_delete_channels(id) {

    filechannels = editJsonFile(`${__dirname}/../../data/serveur/channels.json`);
    let path = `${__dirname}/../../data/serveur/channels.json`;
    fs.lstat(path , (err) => {
        if(err) {
            console.log("Exit programm, path not good in data users !\n=> [fun_create_delete_channels]");
            process.exit(1);
        }
    });
    ft_delete_data_channels(id, filechannels);
    filechannels.save();
    return (filechannels.data.channels.map(elem => elem.id).length);
}

exports.ft_data_create_channels = ft_data_create_channels;
exports.ft_data_delete_channels = ft_data_delete_channels;