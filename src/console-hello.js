const logo = `
                   ..
                   ###
                   ###     ..
             .##.  ###     ###
         ..###""######     ###
      ..###"      "###     ###
  ..###""          ###     ###
 ###"         ..   ###     ###
 ###      ..#####. ###     ###
 ###    .###""  "" ###     ###
 ###    ###        ###     ###
 ###    ###        ###     ###
 ###    ###        ###     ###
 ###    ### ..  .####"     ###
 ###    ### "####""        ###
 ###..  ###             ..###
   "### ###         ..###""
        ###..    ..###""
          ""######""
             """"
`

const message = `Oh hey, you opened the dev tools! What exactly are you hoping to accomplish, I wonder. (¬_¬)

See how it's built: https://github.com/dhershman1/dusty-codes-vite
Come say hi:        https://bsky.app/profile/dusty.codes

P.S. This site knows a certain old cheat code: ↑ ↑ ↓ ↓ ← → ← → B A
`

export default function consoleHello () {
  console.log(`%c${logo}`, 'color: #ff6161; font-family: monospace; line-height: 1.1;')
  console.log(`%c${message}`, 'font-family: monospace; font-size: 1.1em;')
}
