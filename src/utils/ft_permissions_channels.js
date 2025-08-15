const Discord = require('discord.js');

async function fun_permission_allow_see_deny_write_user(take_channel, role)
{
    take_channel.permissionOverwrites.create(role, {
        VIEW_CHANNEL : true, READ_MESSAGE_HISTORY : true, ADD_REACTIONS : true, USE_EXTERNAL_EMOJIS: true,
        SEND_MESSAGES : false
    });
}

async function fun_permission_allow_default_user(take_channel, role)
{
    take_channel.permissionOverwrites.create(role, {
        VIEW_CHANNEL : true, SEND_MESSAGES : true, READ_MESSAGE_HISTORY : true, ADD_REACTIONS : true, ATTACH_FILES : true, USE_EXTERNAL_EMOJIS : true
    });
}

async function fun_permission_deny_see_channel(take_channel, role)
{
    take_channel.permissionOverwrites.create(role, {
        VIEW_CHANNEL : false
    });
}

exports.fun_permission_allow_see_deny_write_user = fun_permission_allow_see_deny_write_user;
exports.fun_permission_deny_see_channel = fun_permission_deny_see_channel;
exports.fun_permission_allow_default_user = fun_permission_allow_default_user;