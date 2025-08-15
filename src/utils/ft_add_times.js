function ft_date_Add(date, interval, units) {
    if(!(date instanceof Date))
      return (undefined);
    var ret = new Date(date);
    var checkRollover = function() { if(ret.getDate() != date.getDate()) ret.setDate(0);};
    switch(String(interval).toLowerCase()) {
        case 'year'   :
            ret.setFullYear(ret.getFullYear() + units); 
            checkRollover();  
        break;
        case 'quarter':
            ret.setMonth(ret.getMonth() + 3 * units);
            checkRollover();  
        break;
        case 'month'  :
            ret.setMonth(ret.getMonth() + units); 
            checkRollover();  
        break;
        case 'week'   :
            ret.setDate(ret.getDate() + 7 * units);  
        break;
        case 'day'    :
            ret.setDate(ret.getDate() + units);
        break;
        case 'hour'   :
            ret.setTime(ret.getTime() + units * 3600000);
        break;
        case 'minute' :
            ret.setTime(ret.getTime() + units * 60000);
        break;
        case 'second' :
            ret.setTime(ret.getTime() + units * 1000);
        break;
        default       :
            ret = undefined;
        break;
    }
    return (ret);
}
exports.ft_date_Add = ft_date_Add;

// Example :
// dateAdd(d, 'YEAR', -1));
// dateAdd(d, 'QUARTER', -1));
// dateAdd(d, 'MONTH', -1));
// dateAdd(d, 'week', -1));
// dateAdd(d, 'day', -1));
// dateAdd(d, 'hour', -1));
// dateAdd(d, 'minute', -1));
// dateAdd(d, 'second', -1));