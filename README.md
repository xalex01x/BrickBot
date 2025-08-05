Più di un anno fa, il subreddit r/FortNiteBR ha implementato una sua valuta, i brick, che per qualche ragione sono diventati delle criptovalute. Nei pochi mesi in cui questo sistema ha retto, ho scritto del codice per una community di trading su discord. Il bot, il cui codice sorgente è in allegato, consentiva di monitorare periodicamente gli andamenti della criptovaluta, i punti ricevuti da ciascun player a fine mese, il cambio brick/denaro per convertire i brick in soldi (supporto per svariate valute del mondo, in quanto la community discord era molto variegata), un sistema per disegnare in chat degli istogrammi che rappresentassero l'andamento delle cripto e svariate altre funzionalità. Tutti i comandi possono essere visualizzati attraverso il comando "$$help" del bot.

Grazie a questo bot mi è stato possibile comprare il portatile che ho utilizzato nel corso dell'università e possiedo tutt'ora.

INSTALLAZIONE
Questo progetto si compone come segue:

discord bot
    |_src
    |  |_index.js
    |_ISTRUZIONI.txt
    |_package-lock.json
    |_package.json

Per avviare il tutto:
    - Aggiungere all'interno del folder "discord bot" il file ".env". Tale file dovrà contenere la riga "TOKEN = ...", sostituendo ai "..." il token del vostro bot discord.
    - Utilizzare Node.js per installare i packages necessari.
        - Per farlo portarsi nella directory "discord bot" ed eseguire il comando "npm install". La directory "node_modules" verrà creata.
    - Avviare il bot da terminale, portandosi nella directory "discord bot" ed eseguendo il comando "node ."