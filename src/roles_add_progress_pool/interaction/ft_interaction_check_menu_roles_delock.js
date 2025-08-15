Discord = require ('discord.js');
const fs = require('fs');

async function ft_interaction_check_menu_roles_delock(interaction)
{
	if (interaction.componentType == 'SELECT_MENU') {
		if (interaction.customId ==  'CHOIX_ROLES_POOL') {
			for (let i = 0; i < delock.delock_module.length; i++) {
				if (delock.delock_module[i].id === interaction.user.id)
				{
					delock.delock_module[i].member = interaction.member;
					let tab_add_next = [].concat();
					let tab_del_next = [].concat();
					delock.delock_module[i].roles_menu = interaction.values;
					for (let j = 0; j < delock.delock_module[i].roles_menu.length; j++) {
						if (delock.delock_module[i].roles_register.indexOf(delock.delock_module[i].roles_menu[j]) < 0) {
							tab_add_next.push(delock.delock_module[i].roles_menu[j]);
						}
					}
					for (let j = 0; j < delock.delock_module[i].roles_register.length; j++) {
						if (delock.delock_module[i].roles_menu.indexOf(delock.delock_module[i].roles_register[j]) < 0) {
							tab_del_next.push(delock.delock_module[i].roles_register[j]);
						}
					}
					delock.delock_module[i].roles_add_next = tab_add_next;
					delock.delock_module[i].roles_delete_next = tab_del_next;
					if (delock.delock_module[i].roles_add_next.length > 0 || delock.delock_module[i].roles_delete_next.length > 0)
						delock.delock_module[i].status = true;
					else
						delock.delock_module[i].status = false;
					return ;
				}
			}
		}
		let tab = [].concat();
		tab = interaction.values;
		delock.delock_module.push( {
			id : interaction.user.id,
			roles_menu: interaction.values,
			roles_register : [],		
			roles_add_next : tab,  
			roles_delete_next : [],               
			member : interaction.member,
			status : true 
		});
	}
}
exports.ft_interaction_check_menu_roles_delock = ft_interaction_check_menu_roles_delock;
