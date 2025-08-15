const fs = require('fs');
const { ft_date_Add } = require('../utils/ft_add_times');
const { fun_permission_allow_default_user, fun_permission_deny_see_channel, fun_permission_allow_see_deny_write_user } = require('../utils/ft_permissions_channels');

async function is_pool_ok(client, today, date_piscine, channel_delock, role_piscineux) {
}
async function search_piscine(BD_POOL, today, time_start) {
    let date_piscine;
    let check = -1;
    let pool_start = undefined;
    if (BD_POOL.piscine_create.length == 0)
        return (undefined);
    for (let i = 0; i < BD_POOL.piscine_create.length; i++) {
        if (BD_POOL.piscine_create[i].start_statut == true && BD_POOL.piscine_create[i].valide_statut == true) {
            check = i;
        }
    }
    if (check >= 0)
        return (BD_POOL.piscine_create[check]);
    else {
        for (let i = 0; i < BD_POOL.piscine_create.length; i++) {
            pool_start = new Date(Date.parse(BD_POOL.piscine_create[i].date_piscine_start));
            console.log("check => " + ((today - pool_start) / 60000 / 60 / 24));
            if ((((today - pool_start) / 60000 / 60 / 24) >= time_start) && (((today - pool_start) / 60000 / 60 / 24) <= 29) && BD_POOL.piscine_create[i].valide_statut == true)
                return (BD_POOL.piscine_create[i]);
        }
    }
    return (undefined);
}

async function lock_and_start_pool(client, channel_delock, role_piscineux, DB_pool_rigth, role_candidat) {
    
    try {
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』shell00');
        if (channel_delock) {
            if (role_piscineux)
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);

            //console.log("lock => 『⭐』shell00");
            channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』shell01');
            if (channel_delock) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                //console.log("lock => lo");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c00');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』c00");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c01');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』c01");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c02');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』c02");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』rush00');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』rush00");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c03');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』c03");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c04');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』c04");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c05');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』c05");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c06');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』c06");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』rush01');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』rush01");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c06');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』c06");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c07');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』c07");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c08');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』c08");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c09');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』c09");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c10');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』c10");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c10');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』c10");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c11');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』c11");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c12');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』c12");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c13');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』c13");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』rush02');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』rush02");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』bsq');
        if (channel_delock) {
            if (role_piscineux) {
                await fun_permission_deny_see_channel(channel_delock, role_piscineux);
                
                //console.log("lock => 『⭐』bsq");
            }
        }
        channel_delock = await client.channels.cache.find(elem => elem.name == '『🔎』bot-log');
        if (channel_delock) {
            await channel_delock.send(':robot: [TESTE] Les canaux de la catégorie *#PROJETS* ne sont plus visible par les utilisateurs');
            if (DB_pool_rigth) {
                for (let i = 0; i < DB_pool_rigth.id_candidat_inscrit.length; i++) {
                    if (client) {
                        let member_pool = await client.members.cache.find(elem => elem.id == DB_pool_rigth.id_candidat_inscrit[i]);
                        if (member_pool) {
                            await member_pool.roles.add(role_piscineux);
                            await member_pool.roles.remove(role_candidat);
                        }
                        else
                            console.log("This member doesn't existe !");
                    }
                }
                channel_delock = await client.channels.cache.find(elem => elem.name == '『👋』présentations');
                if (channel_delock) {
                    channel_delock.send("Bienvenue sur le Discord des <@&" + role_piscineux + ">  de 42 Angouleme\n\
Il est de coutume ici, de se présenter dans ce canal *(No spam svp)* !");
                }
                else
                    console.error("Error channel 『👋』présentations empty", channel_delock);
            }
            else
                console.log("ERROR DATA!"); //TODO ERROR !
        }
        return;
    } catch (error) {
        console.log(error);
    }
}
async function month_first_pool(BD_POOL) {
    if (!BD_POOL)
        return (undefined);
    let date_pool = undefined;
    let other_time_pool = [].concat();

    for (let i = 0; i < BD_POOL.piscine_create.length; i++) {
        if (BD_POOL.piscine_create[i].date_piscine_start) {
            date_pool = new Date(Date.parse(BD_POOL.piscine_create[i].date_piscine_start));
            if (!date_pool)
                return (undefined, console.error("Error in syntax Date()", date_pool));
            other_time_pool.push(date_pool.getTime());
        }
    }
    // console.log(Math.min(...other_time_pool));
    for (let i = 0; i < other_time_pool.length; i++) {
        if (other_time_pool[i] == Math.min(...other_time_pool))
            return (new Date(Date.parse(BD_POOL.piscine_create[i].date_piscine_start)).getMonth());
    }
    return;
}
async function save_bd_pool(BD_POOL, DB_pool_rigth)
{
    for (let i = 0; i < BD_POOL.piscine_create.length; i++) {
        if (BD_POOL.piscine_create[i].date_piscine_start == DB_pool_rigth.date_piscine_start) {
            BD_POOL.piscine_create[i].start_statut = true;
            fs.writeFileSync(__dirname + "/../create_piscine/data/create_piscine.json", JSON.stringify(BD_POOL, null, '   '), (err) => { if (err)console.log("An error happened");});
            return (1);
        }
    }
    return (undefined);
}
async function handler_timer_piscine(client) {
    BD_POOL = JSON.parse(fs.readFileSync(__dirname + "/../create_piscine/data/create_piscine.json", "utf-8", (err, data) => { if (err) return "Error"; }));

    let today = new Date();
    let today_nbr = Date.now();
    let today_hours = today.getHours();
    let today_day = today.getDay();
    let today_month = today.getMonth() + 1;
    let today_minute = today.getMinutes();
    let time_to_start = -10;

    if (today_hours == 0 && today_minute == 42) {
	// RESET MUTE ROLE MSG USERS
    	moderation = JSON.parse(fs.readFileSync(__dirname + "/../../data/moderation/moderation.json", "utf-8", (err, data) => { if (err) return "Error"; }));
	for(let i = 0; i < moderation.mute.id_users.length; i++) {
		moderation.mute.nbr_msg[i] = 0;
	}
	fs.writeFileSync(__dirname + "/../../data/moderation/moderation.json", JSON.stringify(moderation, null, '   '), (err) => { if (err)console.log("An error happened");});
	console.log("reset mute");
    }
    if (BD_POOL.piscine_create.length == 0) {
        return;
    }
    let DB_pool_rigth = await search_piscine(BD_POOL, today, time_to_start);
    console.log(DB_pool_rigth);
    if (DB_pool_rigth == undefined)
        return (console.log("undefined"));
    let date_piscine = new Date(Date.parse(DB_pool_rigth.date_piscine_start));
    let channel_delock;
    /* Declaring a variable called role_piscineux. */
    let role_piscineux;
    let channel_send;
    let client_guild;
    let hours_delock_channel = 6;
    let minute_delock_channel = 45;
    channel_send = await client.channels.cache.find(elem => elem.name == '『💬』général');
    // let channel_send_test = await client.channels.cache.find(elem => elem.name == '『💬』général');
    if (!channel_send) {
        // TODO Error send
        return;
    }
    role_piscineux = await client.guilds.cache.find(elem => elem.id == '943468383343624224').roles.cache.find(elem => elem.id == '959011420152934442');
    let role_candidat = await client.guilds.cache.find(elem => elem.id == '943468383343624224').roles.cache.find(elem => elem.id == '959012091077996605');
    client_guild = await client.guilds.cache.find(elem => elem.id == '943468383343624224');
    // console.log(client_guild);
    try {
        // fun_permission_allow_default_user();
        console.log((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24))));
        if (DB_pool_rigth.valide_statut == true && DB_pool_rigth.start_statut == false) {
            if (today_hours == 9 && today_minute == 42) {
                lock_and_start_pool(client_guild, channel_delock, role_piscineux, DB_pool_rigth, role_candidat, role_candidat);
                await save_bd_pool(BD_POOL, DB_pool_rigth);
            }
        }
        if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 0)) {
            if (today_hours == 9 && today_minute == 42) {
                console.log("ICI");
                // await channel_send_test.send("Lundi 1ere semaine");
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』shell00');
                // async function event_pool_delock_channel()
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        await channel_send.send("Le canal <#" + channel_delock + "> est ouvert !");
                        channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』shell01');
                        if (channel_delock) {
                            await fun_permission_allow_default_user(channel_delock, role_piscineux);
                            await channel_send.send("Le canal <#" + channel_delock + "> est ouvert !");
                        }
                    }
                }
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 1)) {
            //console.log("// (Nothing);");
            // await channel_send_test.send("Mardi 1ere semaine");
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 2)) {
            if (today_hours == hours_delock_channel && today_minute == minute_delock_channel) {
                // await channel_send_test.send("Mercredi 1ere semaine");
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c00');
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        log.logs += "Le canal 『⭐』c00 est visible !\n";
                    }
                }
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 3)) {
            if (today_hours == hours_delock_channel && today_minute == minute_delock_channel) {
                // await channel_send_test.send("Jeudi 1ere semaine");
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c01');
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        log.logs += "Le canal 『⭐』c01 est visible !\n";
                    }
                }
            }
            if (today_hours == 14 && today_minute == 42) {
                await channel_send.send("<@&" + role_piscineux + "> N'oubliez pas de vous inscrire à l'exam00 de demain (rendez-vous sur l'intra) !");
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 4)) {
            if (today_hours == hours_delock_channel && today_minute == minute_delock_channel) {
                // await channel_send_test.send("Vendredi 1ere semaine");
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c02');
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        log.logs += "Le canal 『⭐』c02 est visible !\n";
                    }
                }
            }
            if (today_hours == 16 && today_minute == 42) {
                await channel_send.send("<@&" + role_piscineux + "> N'oubliez pas de vous inscrire au Rush00 qui ce dérouleront ce week-end (rendez-vous sur l'intra) !");
            }
            if (today_hours == 20 && today_minute == 42) {
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』rush00');
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        log.logs += "Le canal 『⭐』rush00 est visible !\n";
                    }
                }
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 5)) {
            //NOTHING
            // await channel_send_test.send("Samedi 1ere semaine");
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 6)) {
            //NOTHING
            // await channel_send_test.send("Dimanche 1ere semaine");
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 7)) {
            if (today_hours == hours_delock_channel && today_minute == minute_delock_channel) {
                // await channel_send_test.send("Lundi 2eme semaine");
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c03');
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        log.logs += "Le canal 『⭐』c03 est visible !\n";
                    }
                }
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 8)) {
            if (today_hours == hours_delock_channel && today_minute == minute_delock_channel) {
                // await channel_send_test.send("Mardi 2eme semaine");
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c04');
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        log.logs += "Le canal 『⭐』c04 est visible !\n";
                    }
                }
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 9)) {
            if (today_hours == hours_delock_channel && today_minute == minute_delock_channel) {
                // await channel_send_test.send("Mercredi 2eme semaine");
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c05');
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        log.logs += "Le canal 『⭐』c05 est visible !\n";
                    }
                }
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 10)) {
            if (today_hours == hours_delock_channel && today_minute == minute_delock_channel) {
                // await channel_send_test.send("Jeudi 2eme semaine");
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c06');
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        log.logs += "Le canal 『⭐』c06 est visible !\n";
                    }
                }
            }
            if (today_hours == 16 && today_minute == 42) {
                await channel_send.send("<@&" + role_piscineux + "> N'oubliez pas de vous inscrire à l'exam01 de demain !");
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 11)) {
            if (today_hours == 16 && today_minute == 42) {
                // await channel_send_test.send("Vendredi 2eme semaine");
                await channel_send.send("<@&" + role_piscineux + "> N'oubliez pas de vous inscrire au Rush01 qui s e déroula ce week-end (rendez-vous sur l'intra) !");
            }
            if (today_hours == 20 && today_minute == 42) {
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』rush01');
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        log.logs += "Le canal 『⭐』rush01 est visible !\n";
                    }
                }
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 12)) {
            //NOTHING
            // await channel_send_test.send("Samedi 2eme semaine");
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 13)) {
            //NOTHING
            // await channel_send_test.send("Dimanche 2eme semaine");
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 14)) {
            if (today_hours == hours_delock_channel && today_minute == minute_delock_channel) {
                // await channel_send_test.send("Lundi 3 eme semaine");
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c07');
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        log.logs += "Le canal 『⭐』c07 est visible !\n";
                    }
                }
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 15)) {
            if (today_hours == hours_delock_channel && today_minute == minute_delock_channel) {
                // await channel_send_test.send("Mardi 3 eme semaine");
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c08');
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        log.logs += "Le canal 『⭐』c08 est visible !\n";
                    }
                }
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 16)) {
            if (today_hours == hours_delock_channel && today_minute == minute_delock_channel) {
                // await channel_send_test.send("Mercredi 3 eme semaine");
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c09');
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        log.logs += "Le canal 『⭐』c09 est visible !\n";
                    }
                }
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 17)) {
            if (today_hours == hours_delock_channel && today_minute == minute_delock_channel) {
                // await channel_send_test.send("Jeudi 3 eme semaine");
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c10');
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        log.logs += "Le canal 『⭐』c10 est visible !\n";
                    }
                }
            }
            if (today_hours == 14 && today_minute == 42) {
                await channel_send.send("<@&" + role_piscineux + "> N'oubliez pas de vous inscrire à l'exam01 de demain !");
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 18)) {
            if (today_hours == 17 && today_minute == 42) {
                await channel_send.send("<@&" + role_piscineux + "> N'oubliez pas de vous inscrire au Rush02 de demain !");
            }
            if (today_hours == 20 && today_minute == 42) {
                // await channel_send_test.send("Vendredi 3 eme semaine");
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』rush02');
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        log.logs += "Le canal 『⭐』rush02 est visible !\n";
                    }
                }
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 19)) {
            //console.log("// NOTHING");
            // await channel_send_test.send("Samedi 3 eme semaine");
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 20)) {
            //NOTHING
            // await channel_send_test.send("Dimanche 3 eme semaine");
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 21)) {
            if (today_hours == hours_delock_channel && today_minute == minute_delock_channel) {
                // await channel_send_test.send("Lundi last week");
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c11');
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        log.logs += "Le canal 『⭐』c11 est visible !\n";
                    }
                }
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 22)) {
            if (today_hours == hours_delock_channel && today_minute == minute_delock_channel) {
                // await channel_send_test.send("Mardi last week");
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c12');
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        log.logs += "Le canal 『⭐』c12 est visible !\n";
                    }
                }
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 23)) {
            if (today_hours == hours_delock_channel && today_minute == minute_delock_channel) {
                // await channel_send_test.send("Mercredi last week");
                channel_delock = await client.channels.cache.find(elem => elem.name == '『⭐』c13');
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                        log.logs += "Le canal 『⭐』c13 est visible !\n";
                    }
                }
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 24)) {
            if (today_hours == 14 && today_minute == 42) {
                await channel_send.send("<@&" + role_piscineux + "> N'oubliez pas de vous inscrire à l'exam02 de demain !\n\
> Demain, à partir de 17 H 42 vous pourrez tous laisser un petit mot dans le canal 『📖』livre-dor\
");
            }
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == 25)) {
            if (today_hours == 18 && today_minute == 00) {
                // await channel_send_test.send("Vendredi last week");
                channel_delock = await client.channels.cache.find(elem => elem.name == '『📖』livre-dor'); 
                if (channel_delock) {
                    if (role_piscineux) {
                        await fun_permission_allow_default_user(channel_delock, role_piscineux);
                    }
                }
                else {
                    //TODO Error ! 
                    return;
                }
                await channel_send.send("<@&" + role_piscineux + ">  Bravo à tous et à toutes pour cette piscine!\n\
> Comme promis le canal"+ channel_delock + " est ouvert (no spam svp)\n\
> __A 19 H 42, le Discord sera fermé__ \n\
");
            }
            if (today_hours == 19 && today_minute == 42) {
                //TODO NEW HERE
                try {
                    if (client_guild)
                    {
                        let list_members_id = await client_guild.members.cache.map(elem => elem.user.id);
                        for (let i = 0; i < list_members_id.length; i++) {
                            if (await client_guild.members.cache.find(elem => elem.id === list_members_id[i])) {
                                if (await client_guild.members.cache.find(elem => elem.id === list_members_id[i])._roles.find(elem => elem === '959011420152934442')
                                    || await client_guild.members.cache.find(elem => elem.id === list_members_id[i])._roles.find(elem => elem === '979025882972844082')) {
                                    //console.log(list_members_id);
                                    await client_guild.members.cache.find(elem => elem.id === list_members_id[i]).kick();
                                }
                            }
                        }
                        client_guild.channels.cache.find(elem => elem.id === '981322565014421524').send("Les personnes ayant le rôle piscineux.se et Tuteur ont été kick du serveur !").then(msg => {
                            setTimeout(() => {
                                msg.delete();
                            }, 5000);
                        }
                        );
                    }
                } catch (error) {
                    //console.log(error);
                }
                let tab_channels_all_id = await client_guild.channels.cache.map(elem => elem.id);
                // let tab_channels_all_name = await client_guild.channels.cache.map(elem => elem.name);
                try {
                    for (let i = 0; i < tab_channels_all_id.length; i++) {
                        if (client_guild.channels.cache.find(elem => elem.id == tab_channels_all_id[i]).parentId == '959012685746417755'
                            || client_guild.channels.cache.find(elem => elem.id == tab_channels_all_id[i]).parentId == '959012304249290803') {
                            await client_guild.channels.cache.find(elem => elem.id == tab_channels_all_id[i]).clone(undefined, true, false, 'Needed a clone');
                            await client_guild.channels.cache.find(elem => elem.id == tab_channels_all_id[i]).delete();
                        }
                    }
                            client_guild.channels.cache.find(elem => elem.id === '981322565014421524').send("Les canaux des piscines ont été réinitialisés !").then(msg => {
                            setTimeout(() => {
                                msg.delete();
                            }, 8000);
                        }
                    );
                    channel_delock = await client.channels.cache.find(elem => elem.name == '『📖』livre-dor'); // !! PAS OUBLIER DE LOCK PLUS TARD
                    if (channel_delock) {
                        if (role_piscineux) {
                            await fun_permission_allow_see_deny_write_user(channel_delock, role_piscineux);
                        }
                    }
                    else {
                        //TODO Error ! 
                        return;
                    }
                    DB_pool_rigth.valide_statut = false;
                    DB_pool_rigth.start_statut = false;
                    for (let i = 0; i < BD_POOL.piscine_create.length; i++) {
                        if (BD_POOL.piscine_create[i].date_piscine_start === DB_pool_rigth.date_piscine_start) {
                            BD_POOL.piscine_create[i].valide_statut = false;
                            BD_POOL.piscine_create[i].start_statut = true;
                            break ;
                        }
                    }
                    fs.writeFileSync(__dirname + "/../create_piscine/data/create_piscine.json", JSON.stringify(BD_POOL, null, '   '), (err) => { if (err)console.log("An error happened");});
                    return ;
                } catch (error) {
                    console.log(error);
                }
                //TODO NEW HERE--------------------
            }
            if (today_hours == 21 && today_minute == 00) {
                //console.log("// Restart and open");
            }
            //console.log("// Vendredi last week");
        }
        else if ((Math.floor((today.getTime() / 60000 / 60 / 24) - Math.floor(date_piscine.getTime() / 60000 / 60 / 24)) == -26)) {
            if (today_hours == hours_delock_channel && today_minute == minute_delock_channel)
                console.log("GOGOGOGO");
        }
        // console.log(Date.now());
        // console.log((today.getTime() - Date.parse(date_piscine)) / 60000);
        // console.log(date_piscine.getHours());
        //console.log("today : " + today.getHours() + " h " + today.getMinutes());
        //console.log("piscine : " + (date_piscine.getHours() - 1) + " h " + date_piscine.getMinutes());
        // console.log(date_piscine.getHours());
        // if ()
        // Date(data.piscine_create[index].Year, data.piscine_create[index].Month, data.piscine_create[index].Day, data.piscine_create[index].Hours, data.piscine_create[index].Minutes);
        //console.log("y'a des choses a faire");
    } catch (error) {
        console.log(error);
    }

}

exports.handler_timer_piscine = handler_timer_piscine;
 
