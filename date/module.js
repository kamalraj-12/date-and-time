function datetime()
{
    let dt=new Date();
    let date=dt.getDate();
    let month=dt.getMonth()+1;
    let year=dt.getFullYear();
    let hours=dt.getHours();
    let minutes=dt.getMinutes();
    let seconds=dt.getSeconds();
    var output=`${year}/${month}/${date}-${hours}:${minutes}:${seconds}`;
    return output;
    }
module.exports={datetime}

// export default datetime();



