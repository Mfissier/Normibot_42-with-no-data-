Discord = require ('discord.js');
const fs = require('fs');

async function ft_create_select_menu_roles_choice(channel)
{
	const row = await new Discord.MessageActionRow()
		.addComponents(
			new Discord.MessageSelectMenu()
			.setCustomId('CHOIX_ROLES_POOL')
			.setPlaceholder('Ouvre tes propres modules et trouve de l\'aide !')
			.setMinValues(0)
			.setMaxValues(1)
			.addOptions([
				{
					label: 'SHELL00',
					value: 'SHELL00',
				},
				{
					label: 'SHELL01',
					value: 'SHELL01',
				},
				{
					label: 'C00',
					value: 'C00',
				},
				{
					label: 'C01',
					value: 'C01',
				},
				{
					label: 'C02',
					value: 'C02',
				},
				{
					label: 'C03',
					value: 'C03',
				},
				{
					label: 'C04',
					value: 'C04',
				},
				{
					label: 'C05',
					value: 'C05',
				},
				{
					label: 'C06',
					value: 'C06',
				},
				{
					label: 'C07',
					value: 'C07',
				},
				{
					label: 'C08',
					value: 'C08',
				},
				{
					label: 'C09',
					value: 'C09',
				},
				{
					label: 'C10',
					value: 'C10',
				},
				{
					label: 'C11',
					value: 'C11',
				},
				{
					label: 'C12',
					value: 'C12',
				},
				{
					label: 'C13',
					value: 'C13',
				}
			]),
		);
            channel.send(({content : "\
**`Débloque les canaux en lien avec ta progression `!**\n\
> Merci par avance, de prendre soin de cet outil !\n\
> Les rôles peuvent mettre plusieurs minute spour se mettre a jour !\n\
\n\
", components : [row]}));
}
exports.ft_create_select_menu_roles_choice = ft_create_select_menu_roles_choice;
