const { Client, Intents, Message } = require('discord.js');
const fs = require("fs-extra").promises;
const path = require('path');
// Can't use `await` outside of an async function so you need to chain
// with then()


async function download() {
    setTimeout(() => {
        // script to download the picture here
        return (1);
    },3000);
}

async function callback(nbr) {
    if (nbr !== undefined)
        console.log(nbr);
    console.log(nbr);
}
// let { fun_permission_allow_default_user }= require('../../utils/ft_permissions_channels.js');

async function ft_test(message) {
	
	for (let i = 0; i < message.mentions.roles.length; i++)
	{
		// fun_permission_allow_default_user(message.channel, message.mentions.roles[i]);
		console.log(message.mentions.roles[i]);
	}
    // console.log(message);
    // let role = message.guild.roles.cache.find(elem => elem.name === 'Staff');
    // message.guild.channels.cache.find(elem => elem.name === '『📢』annonces').permissionOverwrites.create(role, { VIEW_CHANNEL: true });
    // role = message.guild.roles.cache.find(elem => elem.name === 'Soutien');
    // role_create = message.guild.roles.create({name : 'NAME_TEST'});
    // message.guild.channels.cache.find(elem => elem.name === '『📢』annonces').permissionOverwrites.create(role, { VIEW_CHANNEL: true });
    // await fs.readFileSync('data/users/staff/create_piscine.json', 'utf-8').then(data => {
    //     console.log(data);
    //   })
    // console.log(message.guild);
    // console.log(ft_search_channel(message.guild, "942932093153968226")).id;
}
exports.ft_test = ft_test;

    // Clone channel
    // message.guild.channels.cache.find(elem => elem.id == "943784135070220308").clone(undefined, true, false, 'Needed a clone')
    // .then(clone => console.log(clone))
    // .catch(console.error);

    // message.channel.permissionOverwrites.edit(message.member.id, { });
    // console.log(message.channel.permissionsFor('942932093153968223', true));
    //let key = message.channel.permissionsFor('942932093153968221');

    // message.member.roles.add("942932093153968222");

    // console.log(message.channel.permissionOverwrites.cache.get('942932093153968223').allow);
    // console.log(message.channel.permissionOverwrites.cache.get('942932093153968223').deny);


    // for (let tab in Discord.Permissions.FLAGS) 
    // {
    //     if (Object.entries(Permissions.FLAGS).find(p => p[key] == key.bitfield))
    //     console.log(Object.entries(Permissions.FLAGS).find(p => p[key] == key.bitfield));
    // }
