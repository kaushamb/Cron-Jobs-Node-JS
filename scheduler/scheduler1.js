const cron= require('node-cron');

const task=()=>{
    console.log(`This task is scheduled at: ${new Date()}`)
}

cron.schedule(" * * * * * ",task);