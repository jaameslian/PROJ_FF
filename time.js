// time manipulation function

console.log(getTime(Date.now()));

/**
 * 
 * @returns the current time
 */

function getCurrentTime() {
    return Date.now();
}

/**
 * 
 * @param {Date} utc the current time in utc format
 * @returns the current time in readable format
 */
function getFormattedTime(utc) {
    return new Date().toString(utc)
}


// okay wait nvm don't mess with this, somehow it's already in CDT (hip hip horray)

module.exports = {getCurrentTime}