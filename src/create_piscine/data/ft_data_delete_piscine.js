const fs = require('fs');

async function ft_delete_data_piscine(data, nbr) {
    try {
        for (let i = 0; i < data.piscine_create.length; i++) {
            if (i == nbr)
            {
                data.piscine_create.splice(i, 1);
                break ;
            }
        }
        fs.writeFileSync(__dirname + "/../data/create_piscine.json", JSON.stringify(data, null, '   '), (err) => { if (err)console.log("An error happened");});
    } catch (error) {
        console.log(error);
    }
}

exports.ft_delete_data_piscine = ft_delete_data_piscine;