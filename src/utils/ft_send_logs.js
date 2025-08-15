const Discord = require('discord.js');

async function ft_send_logs(channel) {
    if (channel) {
        if (log.logs) {
            if (log.logs.length > 0){
                channel.send(log.logs);
                log.logs = "";
                return ;
            }
        }
    }        
}
module.exports = {ft_send_logs};