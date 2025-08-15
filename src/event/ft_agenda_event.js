const { ft_data_create_channels, ft_data_delete_channels } = require("../../data/data_management_src/ft_data_channels");
const { ft_date_Add } = require("../utils/ft_add_times");
const { ft_send_logs } = require("../utils/ft_send_logs");
const { handler_timer_piscine } = require("./handler_event_piscine");




async function ft_agenda_event(client)
{
	// user = require('../../data/users/users.json');

	let member;
	let member_update;
	let roles_member_update; 
	let role;
	handler_timer_piscine(client);

	ft_send_logs(client.channels.cache.find(elem => elem.id == '981322565014421524'));
/*
			if (delock.delock_module[i].status === true) {
				if (delock.delock_module[i].roles_delete_next.length > 0) {
					for (let j = 0; j < delock.delock_module[i].roles_delete_next.length; j++) {
						if (delock.delock_module[i].roles_register.indexOf(delock.delock_module[i].roles_delete_next[j]) >= 0) 
						{
							role = await client.guilds.cache.map(elem => elem.roles.cache.find(elem => elem.name === delock.delock_module[i].roles_delete_next[j]));
							if (role) 
							{
								if (role == undefined)
									return;
								await delock.delock_module[i].member.roles.remove(role);
							}
							j -= 1;
							await delock.delock_module[i].roles_register.splice(delock.delock_module[i].roles_register.indexOf(delock.delock_module[i].roles_delete_next[j]), 1);
							await delock.delock_module[i].roles_delete_next.splice(j, 1);
							return ;
						}
					}
				}
				if (delock.delock_module[i].roles_add_next.length > 0) {
					for (let j = 0; j < delock.delock_module[i].roles_add_next.length; j++) {
						role = await client.guilds.cache.map(elem => elem.roles.cache.find(elem => elem.name == delock.delock_module[i].roles_add_next[j]));	
						if (role)
						{
							console.log(delock.delock_module[i]);
							await delock.delock_module[i].member.roles.add(role);
						}
						await delock.delock_module[i].roles_register.push(delock.delock_module[i].roles_add_next[j]);
						await delock.delock_module[i].roles_add_next.splice(j, 1);
						j -= 1;
						return ;
					}

				}
				delock.delock_module[i].status = false;
			}
		}
	} catch (error) {
		console.error(error);
	}
*/
}
// Example :
// dateAdd(d, 'YEAR', -1));
// dateAdd(d, 'QUARTER', -1));
// dateAdd(d, 'MONTH', -1));
// dateAdd(d, 'week', -1));
// dateAdd(d, 'day', -1));
// dateAdd(d, 'hour', -1));
// dateAdd(d, 'minute', -1));
// dateAdd(d, 'second', -1));
// console.log(today_nbr);
// for (let i = 0; i < user.users.length; i++)
// {
//     if ()
//     console.log(Math.round((Date.parse(user.users[i].date_register) - Date.now()) / 60000));
// }
exports.ft_agenda_event = ft_agenda_event;
