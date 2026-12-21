(()=>{
const LS=["pt","es","en","fr","de","it"];
const NAMES={pt:"Português",es:"Español",en:"English (UK)",fr:"Français",de:"Deutsch",it:"Italiano"};
const BL={pt:"Idioma",es:"Idioma",en:"Language",fr:"Langue",de:"Sprache",it:"Lingua"};
const FLAG={
pt:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#da291c"/><rect width="12" height="20" fill="#046a38"/><circle cx="12" cy="10" r="4.4" fill="none" stroke="#ffe900" stroke-width="1.6"/><path d="M9.9 7.6h4.2v3.6c0 1.3-1 2.2-2.1 2.2s-2.1-.9-2.1-2.2z" fill="#fff"/><path d="M10.8 8.4h2.4v2.7c0 .8-.5 1.3-1.2 1.3s-1.2-.5-1.2-1.3z" fill="#da291c"/></svg>',
es:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#aa151b"/><rect y="5" width="30" height="10" fill="#f1bf00"/></svg>',
en:'<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice"><rect width="60" height="30" fill="#012169"/><path d="M0 0 60 30M60 0 0 30" stroke="#fff" stroke-width="6"/><path d="M0 0 60 30M60 0 0 30" stroke="#c8102e" stroke-width="2"/><path d="M30 0v30M0 15h60" stroke="#fff" stroke-width="10"/><path d="M30 0v30M0 15h60" stroke="#c8102e" stroke-width="6"/></svg>',
fr:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#ef4135"/><rect width="20" height="20" fill="#fff"/><rect width="10" height="20" fill="#0055a4"/></svg>',
de:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#ffce00"/><rect width="30" height="13.34" fill="#dd0000"/><rect width="30" height="6.67" fill="#000"/></svg>',
it:'<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#ce2b37"/><rect width="20" height="20" fill="#fff"/><rect width="10" height="20" fill="#009246"/></svg>'};
/* [es, en, fr, de, it] */
const T={
"eLUME — compare a sua tarifa de luz e gás":["eLUME — compara tu tarifa de luz y gas","eLUME — compare your electricity and gas tariff","eLUME — comparez votre tarif d’électricité et de gaz","eLUME — vergleichen Sie Ihren Strom- und Gastarif","eLUME — confronta la tua tariffa di luce e gas"],
"Uma fatura não cobre mais de um ano. Confirme os dias faturados.":["Una factura no cubre más de un año. Revisa los días facturados.","A bill does not cover more than a year. Check the days billed.","Une facture ne couvre pas plus d’un an. Vérifiez les jours facturés.","Eine Rechnung umfasst höchstens ein Jahr. Prüfen Sie die abgerechneten Tage.","Una bolletta non copre più di un anno. Controlla i giorni fatturati."],
"Confirme os seus dados":["Revisa tus datos","Check your details","Vérifiez vos données","Prüfen Sie Ihre Angaben","Controlla i tuoi dati"],
"Há valores que não batem certo":["Hay valores que no cuadran","Some values don’t add up","Certaines valeurs ne collent pas","Einige Werte passen nicht zusammen","Alcuni valori non tornano"],
"Corrija os campos assinalados para ver as ofertas mais baratas.":["Corrige los campos marcados para ver las ofertas más baratas.","Fix the highlighted fields to see the cheapest offers.","Corrigez les champs signalés pour voir les offres les moins chères.","Korrigieren Sie die markierten Felder, um die günstigsten Angebote zu sehen.","Correggi i campi segnalati per vedere le offerte più convenienti."],
"Comparador de luz e gás":["Comparador de luz y gas","Electricity and gas comparison","Comparateur d’électricité et de gaz","Strom- und Gasvergleich","Comparatore di luce e gas"],
"Carregue a sua fatura ou preencha os dados à mão e compare-os com todas as ofertas publicadas pela ERSE.":["Sube tu factura o rellena los datos a mano y compáralos con todas las ofertas publicadas por la ERSE, el regulador portugués de la energía.","Upload your bill or enter the details by hand and compare them with every offer published by ERSE, the Portuguese energy regulator.","Importez votre facture ou saisissez les données à la main et comparez-les à toutes les offres publiées par l’ERSE, le régulateur portugais de l’énergie.","Laden Sie Ihre Rechnung hoch oder geben Sie die Daten von Hand ein und vergleichen Sie sie mit allen Angeboten, die die ERSE, die portugiesische Energieregulierungsbehörde, veröffentlicht.","Carica la tua bolletta o inserisci i dati a mano e confrontali con tutte le offerte pubblicate dall’ERSE, l’autorità portoghese dell’energia."],
"Não tem a fatura consigo?":["¿No tienes la factura a mano?","Don’t have your bill to hand?","Vous n’avez pas votre facture sous la main ?","Rechnung nicht zur Hand?","Non hai la bolletta con te?"],
"Não faz mal: preencha de cor, no formulário abaixo, os dados que souber. Basta a potência e o consumo aproximado.":["No pasa nada: rellena de memoria, en el formulario de abajo, los datos que sepas. Basta con la potencia y el consumo aproximado.","No problem: fill in what you know from memory in the form below. The power and a rough consumption figure are enough.","Pas de souci : saisissez de mémoire, dans le formulaire ci-dessous, les données que vous connaissez. La puissance et une consommation approximative suffisent.","Kein Problem: Geben Sie unten im Formular einfach aus dem Gedächtnis ein, was Sie wissen. Leistung und ungefährer Verbrauch reichen.","Nessun problema: inserisci a memoria, nel modulo qui sotto, i dati che conosci. Bastano la potenza e un consumo approssimativo."],
"Não sabe os valores de cor?":["¿No te sabes los valores de memoria?","Don’t know the figures by heart?","Vous ne connaissez pas les valeurs par cœur ?","Kennen Sie die Werte nicht auswendig?","Non ricordi i valori a memoria?"],
"Carregue a sua fatura":["Sube tu factura","Upload your bill","Importez votre facture","Laden Sie Ihre Rechnung hoch","Carica la tua bolletta"],
"Carregar a sua fatura":["Subir tu factura","Upload your bill","Importer votre facture","Rechnung hochladen","Carica la tua bolletta"],
"Leva segundos. O PDF não sai do seu dispositivo.":["Tarda unos segundos. El PDF no sale de tu dispositivo.","Takes seconds. The PDF never leaves your device.","Quelques secondes suffisent. Le PDF ne quitte pas votre appareil.","Dauert nur Sekunden. Das PDF verlässt Ihr Gerät nicht.","Bastano pochi secondi. Il PDF non lascia il tuo dispositivo."],
"Luz":["Luz","Electricity","Électricité","Strom","Luce"],
"Gás natural":["Gas natural","Natural gas","Gaz naturel","Erdgas","Gas naturale"],
"Gás":["Gas","Gas","Gaz","Gas","Gas"],
"Energia":["Energía","Energy","Énergie","Energie","Energia"],
"Eletricidade":["Electricidad","Electricity","Électricité","Strom","Elettricità"],
"Dias faturados":["Días facturados","Days billed","Jours facturés","Abgerechnete Tage","Giorni fatturati"],
"Potência contratada":["Potencia contratada","Contracted power","Puissance souscrite","Vertragsleistung","Potenza impegnata"],
"Ciclo horário":["Discriminación horaria","Rate type","Option tarifaire","Tarifmodell","Fasce orarie"],
"Simples":["Simple","Single rate","Base","Eintarif","Monoraria"],
"Bi-horário":["Bihorario","Two-rate","Heures creuses","Zweitarif","Bioraria"],
"simples":["tarifa simple","single rate","option base","Eintarif","monoraria"],
"bi-horário":["bihorario","two-rate","heures creuses","Zweitarif","bioraria"],
"Operador de rede":["Distribuidora","Network operator","Gestionnaire de réseau","Netzbetreiber","Distributore"],
"Consumo (kWh)":["Consumo (kWh)","Consumption (kWh)","Consommation (kWh)","Verbrauch (kWh)","Consumo (kWh)"],
"Energia (€/kWh, sem IVA)":["Energía (€/kWh, sin IVA)","Energy (€/kWh, excl. VAT)","Énergie (€/kWh, HT)","Arbeitspreis (€/kWh, netto)","Energia (€/kWh, IVA esclusa)"],
"Fora de vazio (kWh)":["Fuera de valle (kWh)","Peak (kWh)","Heures pleines (kWh)","Hochtarif (kWh)","Fascia di punta (kWh)"],
"Em vazio (kWh)":["En valle (kWh)","Off-peak (kWh)","Heures creuses (kWh)","Niedertarif (kWh)","Fascia fuori punta (kWh)"],
"Fora de vazio (€/kWh, sem IVA)":["Fuera de valle (€/kWh, sin IVA)","Peak (€/kWh, excl. VAT)","Heures pleines (€/kWh, HT)","Hochtarif (€/kWh, netto)","Fascia di punta (€/kWh, IVA esclusa)"],
"Em vazio (€/kWh, sem IVA)":["En valle (€/kWh, sin IVA)","Off-peak (€/kWh, excl. VAT)","Heures creuses (€/kWh, HT)","Niedertarif (€/kWh, netto)","Fascia fuori punta (€/kWh, IVA esclusa)"],
"Potência (€/dia, sem IVA)":["Potencia (€/día, sin IVA)","Power charge (€/day, excl. VAT)","Puissance (€/jour, HT)","Leistungspreis (€/Tag, netto)","Potenza (€/giorno, IVA esclusa)"],
"Total da fatura (€)":["Total de la factura (€)","Bill total (€)","Total de la facture (€)","Rechnungsbetrag (€)","Totale della bolletta (€)"],
"opcional":["opcional","optional","facultatif","optional","facoltativo"],
"Escalão":["Escalón","Band","Tranche","Verbrauchsstufe","Scaglione"],
"Termo fixo (€/dia, sem IVA)":["Término fijo (€/día, sin IVA)","Standing charge (€/day, excl. VAT)","Abonnement (€/jour, HT)","Grundpreis (€/Tag, netto)","Quota fissa (€/giorno, IVA esclusa)"],
"Esta vista usa os dados dos separadores Luz e Gás natural e compara duas estratégias: cada energia no comercializador mais barato, ou as duas no mesmo comercializador.":["Esta vista usa los datos de las pestañas Luz y Gas natural y compara dos estrategias: cada energía con la comercializadora más barata, o las dos con la misma comercializadora.","This view uses the data from the Electricity and Natural gas tabs and compares two strategies: each energy with the cheapest supplier, or both with the same supplier.","Cette vue utilise les données des onglets Électricité et Gaz naturel et compare deux stratégies : chaque énergie chez le fournisseur le moins cher, ou les deux chez le même fournisseur.","Diese Ansicht nutzt die Daten der Reiter Strom und Erdgas und vergleicht zwei Strategien: jede Energie beim günstigsten Anbieter oder beide beim selben Anbieter.","Questa vista usa i dati delle schede Luce e Gas naturale e confronta due strategie: ogni energia con il fornitore più economico, oppure entrambe con lo stesso fornitore."],
"Filtros":["Filtros","Filters","Filtres","Filter","Filtri"],
"Por mês":["Por mes","Per month","Par mois","Pro Monat","Al mese"],
"Por ano":["Por año","Per year","Par an","Pro Jahr","All’anno"],
"Período":["Periodo","Period","Période","Zeitraum","Periodo"],
"Com bi-horário, comparar também ofertas simples":["Con bihorario, comparar también ofertas simples","With two-rate, also compare single-rate offers","En heures creuses, comparer aussi les offres base","Bei Zweitarif auch Eintarif-Angebote vergleichen","Con la bioraria, confronta anche le offerte monorarie"],
"Só a melhor de cada comercializador":["Solo la mejor de cada comercializadora","Only the best from each supplier","Uniquement la meilleure de chaque fournisseur","Nur das beste Angebot je Anbieter","Solo la migliore di ogni fornitore"],
"Esconder ofertas indexadas":["Ocultar ofertas indexadas","Hide indexed offers","Masquer les offres indexées","Indexierte Angebote ausblenden","Nascondi le offerte indicizzate"],
"Esconder ofertas com fidelização":["Ocultar ofertas con permanencia","Hide offers with a tie-in period","Masquer les offres avec engagement","Angebote mit Mindestlaufzeit ausblenden","Nascondi le offerte con vincolo"],
"Esconder ofertas condicionadas":["Ocultar ofertas condicionadas","Hide restricted offers","Masquer les offres sous conditions","Angebote mit Bedingungen ausblenden","Nascondi le offerte condizionate"],
"Ignorar descontos de boas-vindas":["Ignorar descuentos de bienvenida","Ignore welcome discounts","Ignorer les remises de bienvenue","Willkommensrabatte ignorieren","Ignora gli sconti di benvenuto"],
"Mostrar todas":["Mostrar todas","Show all","Tout afficher","Alle anzeigen","Mostra tutte"],
"Outras ofertas":["Otras ofertas","Other offers","Autres offres","Weitere Angebote","Altre offerte"],
"Impostos e taxas":["Impuestos y tasas","Taxes and fees","Taxes et redevances","Steuern und Abgaben","Imposte e oneri"],
"(avançado)":["(avanzado)","(advanced)","(avancé)","(erweitert)","(avanzato)"],
"Valores aproximados usados para chegar ao total com impostos. Como se aplicam a todas as ofertas, mexem pouco na ordem do ranking, mas afetam o total. Confirme-os com a sua fatura e corrija aqui se for preciso.":["Valores aproximados para llegar al total con impuestos. Como se aplican a todas las ofertas, apenas cambian el orden del ranking, pero sí afectan al total. Compruébalos con tu factura y corrígelos aquí si hace falta.","Approximate values used to work out the total including taxes. As they apply to every offer, they barely change the ranking, but they do affect the total. Check them against your bill and correct them here if needed.","Valeurs approximatives utilisées pour calculer le total TTC. Comme elles s’appliquent à toutes les offres, elles changent peu l’ordre du classement, mais influent sur le total. Vérifiez-les avec votre facture et corrigez-les ici si nécessaire.","Näherungswerte für den Gesamtbetrag inklusive Steuern. Da sie für alle Angebote gelten, ändern sie die Reihenfolge kaum, beeinflussen aber den Gesamtbetrag. Prüfen Sie sie anhand Ihrer Rechnung und korrigieren Sie sie hier bei Bedarf.","Valori approssimativi usati per calcolare il totale con le imposte. Poiché valgono per tutte le offerte, cambiano poco l’ordine della classifica, ma incidono sul totale. Controllali con la tua bolletta e correggili qui se serve."],
"IVA normal (%)":["IVA general (%)","Standard VAT (%)","TVA normale (%)","Regulärer MwSt.-Satz (%)","IVA ordinaria (%)"],
"IVA reduzido (%)":["IVA reducido (%)","Reduced VAT (%)","TVA réduite (%)","Ermäßigter MwSt.-Satz (%)","IVA ridotta (%)"],
"kWh com IVA reduzido por 30 dias":["kWh con IVA reducido cada 30 días","kWh at reduced VAT per 30 days","kWh à TVA réduite par 30 jours","kWh mit ermäßigter MwSt. pro 30 Tage","kWh con IVA ridotta ogni 30 giorni"],
"Até esta potência (kVA)":["Hasta esta potencia (kVA)","Up to this power (kVA)","Jusqu’à cette puissance (kVA)","Bis zu dieser Leistung (kVA)","Fino a questa potenza (kVA)"],
"Potência com IVA reduzido até (kVA)":["Potencia con IVA reducido hasta (kVA)","Power charge at reduced VAT up to (kVA)","Puissance à TVA réduite jusqu’à (kVA)","Leistungspreis mit ermäßigter MwSt. bis (kVA)","Potenza con IVA ridotta fino a (kVA)"],
"IEC (€/kWh)":["IEC (€/kWh)","IEC excise duty (€/kWh)","IEC, taxe sur l’électricité (€/kWh)","IEC, Stromsteuer (€/kWh)","IEC, accisa (€/kWh)"],
"Taxa DGEG (€/mês)":["Tasa DGEG (€/mes)","DGEG fee (€/month)","Redevance DGEG (€/mois)","DGEG-Gebühr (€/Monat)","Tassa DGEG (€/mese)"],
"Contribuição audiovisual (€/mês)":["Contribución audiovisual (€/mes)","Broadcasting levy (€/month)","Contribution audiovisuelle (€/mois)","Rundfunkbeitrag (€/Monat)","Contributo audiovisivo (€/mese)"],
"IVA na energia (%)":["IVA en la energía (%)","VAT on energy (%)","TVA sur l’énergie (%)","MwSt. auf Energie (%)","IVA sull’energia (%)"],
"IVA no termo fixo (%)":["IVA en el término fijo (%)","VAT on standing charge (%)","TVA sur l’abonnement (%)","MwSt. auf den Grundpreis (%)","IVA sulla quota fissa (%)"],
"ISP (€/kWh)":["ISP (€/kWh)","ISP excise duty (€/kWh)","ISP, taxe (€/kWh)","ISP, Energiesteuer (€/kWh)","ISP, accisa (€/kWh)"],
"Taxa de ocupação do subsolo (€/dia)":["Tasa de ocupación del subsuelo (€/día)","Subsoil occupation fee (€/day)","Redevance d’occupation du sous-sol (€/jour)","Gebühr für die Untergrundnutzung (€/Tag)","Tassa di occupazione del sottosuolo (€/giorno)"],
"O eLUME não tem ligação à ERSE. Os preços são comunicados à ERSE pelas comercializadoras: confirme as condições antes de aderir.":["eLUME no tiene relación con la ERSE. Los precios los comunican a la ERSE las comercializadoras: confirma las condiciones antes de contratar.","eLUME is not affiliated with ERSE. Prices are reported to ERSE by the suppliers: check the terms before you sign up.","eLUME n’a aucun lien avec l’ERSE. Les prix sont communiqués à l’ERSE par les fournisseurs : vérifiez les conditions avant de souscrire.","eLUME steht in keiner Verbindung zur ERSE. Die Preise melden die Anbieter an die ERSE: Prüfen Sie die Bedingungen vor dem Abschluss.","eLUME non è collegato all’ERSE. I prezzi sono comunicati all’ERSE dai fornitori: verifica le condizioni prima di aderire."],
"Fechar":["Cerrar","Close","Fermer","Schließen","Chiudi"],
"Preencher com a sua fatura":["Rellenar con tu factura","Fill in from your bill","Remplir avec votre facture","Mit Ihrer Rechnung ausfüllen","Compila con la tua bolletta"],
"Carregue a fatura em PDF, como a recebe do comercializador. A leitura é feita no seu navegador: o ficheiro não é enviado para lado nenhum.":["Sube la factura en PDF, tal como la recibes de la comercializadora. La lectura se hace en tu navegador: el archivo no se envía a ningún sitio.","Upload the bill as a PDF, exactly as you get it from your supplier. It is read in your browser: the file is not sent anywhere.","Importez la facture en PDF, telle que vous la recevez de votre fournisseur. La lecture se fait dans votre navigateur : le fichier n’est envoyé nulle part.","Laden Sie die Rechnung als PDF hoch, so wie Sie sie vom Anbieter erhalten. Sie wird in Ihrem Browser gelesen: Die Datei wird nirgendwohin gesendet.","Carica la bolletta in PDF, così come la ricevi dal fornitore. La lettura avviene nel tuo browser: il file non viene inviato da nessuna parte."],
"Uma fatura":["Una factura","One bill","Une facture","Eine Rechnung","Una bolletta"],
"Usamos os valores desta fatura.":["Usamos los valores de esta factura.","We use the figures from this bill.","Nous utilisons les valeurs de cette facture.","Wir verwenden die Werte dieser Rechnung.","Usiamo i valori di questa bolletta."],
"As últimas 3 faturas":["Las últimas 3 facturas","The last 3 bills","Les 3 dernières factures","Die letzten 3 Rechnungen","Le ultime 3 bollette"],
"Calculamos a média para uma estimativa mais fiel ao longo do ano.":["Calculamos la media para una estimación más fiel a lo largo del año.","We take the average for a more accurate estimate across the year.","Nous calculons la moyenne pour une estimation plus fidèle sur l’année.","Wir bilden den Durchschnitt für eine genauere Schätzung übers Jahr.","Calcoliamo la media per una stima più fedele nel corso dell’anno."],
"Comece aqui":["Empieza aquí","Start here","Commencez ici","Hier starten","Inizia da qui"],
"Quanto pode poupar?":["¿Cuánto puedes ahorrar?","How much could you save?","Combien pouvez-vous économiser ?","Wie viel können Sie sparen?","Quanto puoi risparmiare?"],
"Carregue a sua fatura ou preencha o consumo e os preços da luz para ver as ofertas mais baratas para si.":["Sube tu factura o rellena el consumo y los precios de la luz para ver las ofertas más baratas para ti.","Upload your bill or enter your electricity usage and prices to see the cheapest offers for you.","Importez votre facture ou saisissez votre consommation et vos prix d’électricité pour voir les offres les moins chères pour vous.","Laden Sie Ihre Rechnung hoch oder geben Sie Verbrauch und Strompreise ein, um die günstigsten Angebote für Sie zu sehen.","Carica la tua bolletta o inserisci consumi e prezzi della luce per vedere le offerte più economiche per te."],
"Carregue a sua fatura ou preencha o consumo e os preços do gás para ver as ofertas mais baratas para si.":["Sube tu factura o rellena el consumo y los precios del gas para ver las ofertas más baratas para ti.","Upload your bill or enter your gas usage and prices to see the cheapest offers for you.","Importez votre facture ou saisissez votre consommation et vos prix du gaz pour voir les offres les moins chères pour vous.","Laden Sie Ihre Rechnung hoch oder geben Sie Verbrauch und Gaspreise ein, um die günstigsten Angebote für Sie zu sehen.","Carica la tua bolletta o inserisci consumi e prezzi del gas per vedere le offerte più economiche per te."],
"Carregue a sua fatura ou preencha os separadores Luz e Gás natural para ver as ofertas mais baratas para si.":["Sube tu factura o rellena las pestañas Luz y Gas natural para ver las ofertas más baratas para ti.","Upload your bill or fill in the Electricity and Natural gas tabs to see the cheapest offers for you.","Importez votre facture ou remplissez les onglets Électricité et Gaz naturel pour voir les offres les moins chères pour vous.","Laden Sie Ihre Rechnung hoch oder füllen Sie die Reiter Strom und Erdgas aus, um die günstigsten Angebote für Sie zu sehen.","Carica la tua bolletta o compila le schede Luce e Gas naturale per vedere le offerte più economiche per te."],
"Pode poupar por ano":["Puedes ahorrar al año","You could save per year","Vous pouvez économiser par an","Sie können pro Jahr sparen","Puoi risparmiare all’anno"],
"Pode poupar por mês":["Puedes ahorrar al mes","You could save per month","Vous pouvez économiser par mois","Sie können pro Monat sparen","Puoi risparmiare al mese"],
"Pode poupar por ano, luz + gás":["Puedes ahorrar al año, luz + gas","You could save per year, electricity + gas","Vous pouvez économiser par an, électricité + gaz","Sie können pro Jahr sparen, Strom + Gas","Puoi risparmiare all’anno, luce + gas"],
"Pode poupar por mês, luz + gás":["Puedes ahorrar al mes, luz + gas","You could save per month, electricity + gas","Vous pouvez économiser par mois, électricité + gaz","Sie können pro Monat sparen, Strom + Gas","Puoi risparmiare al mese, luce + gas"],
"Opção mais barata por ano, luz + gás":["Opción más barata al año, luz + gas","Cheapest option per year, electricity + gas","Option la moins chère par an, électricité + gaz","Günstigste Option pro Jahr, Strom + Gas","Opzione più economica all’anno, luce + gas"],
"Opção mais barata por mês, luz + gás":["Opción más barata al mes, luz + gas","Cheapest option per month, electricity + gas","Option la moins chère par mois, électricité + gaz","Günstigste Option pro Monat, Strom + Gas","Opzione più economica al mese, luce + gas"],
"Boa notícia":["Buenas noticias","Good news","Bonne nouvelle","Gute Nachricht","Buone notizie"],
"Já tem a tarifa mais barata":["Ya tienes la tarifa más barata","You already have the cheapest tariff","Vous avez déjà le tarif le moins cher","Sie haben bereits den günstigsten Tarif","Hai già la tariffa più economica"],
"Preencha os preços da sua fatura para ver quanto poupa.":["Rellena los precios de tu factura para ver cuánto ahorras.","Enter the prices from your bill to see how much you save.","Saisissez les prix de votre facture pour voir combien vous économisez.","Geben Sie die Preise Ihrer Rechnung ein, um Ihre Ersparnis zu sehen.","Inserisci i prezzi della tua bolletta per vedere quanto risparmi."],
"Preencha os preços das suas faturas para ver quanto poupa.":["Rellena los precios de tus facturas para ver cuánto ahorras.","Enter the prices from your bills to see how much you save.","Saisissez les prix de vos factures pour voir combien vous économisez.","Geben Sie die Preise Ihrer Rechnungen ein, um Ihre Ersparnis zu sehen.","Inserisci i prezzi delle tue bollette per vedere quanto risparmi."],
"A única oferta":["La única oferta","The only offer","La seule offre","Das einzige Angebot","L’unica offerta"],
"A única opção":["La única opción","The only option","La seule option","Die einzige Option","L’unica opzione"],
"A ERSE não publica preços de ofertas para potências acima de 20,7 kVA, por isso não conseguimos comparar esta potência.":["La ERSE no publica precios de ofertas para potencias superiores a 20,7 kVA, así que no podemos comparar esta potencia.","ERSE does not publish offer prices for power above 20.7 kVA, so we can’t compare this power level.","L’ERSE ne publie pas de prix d’offres au-delà de 20,7 kVA : nous ne pouvons donc pas comparer cette puissance.","Die ERSE veröffentlicht keine Angebotspreise für Leistungen über 20,7 kVA, daher können wir diese Leistung nicht vergleichen.","L’ERSE non pubblica prezzi di offerte per potenze oltre 20,7 kVA, quindi non possiamo confrontare questa potenza."],
"Não há ofertas de luz para estes dados. Verifique a potência, o ciclo ou os filtros.":["No hay ofertas de luz para estos datos. Revisa la potencia, la discriminación horaria o los filtros.","No electricity offers match these details. Check the power, the rate type or the filters.","Aucune offre d’électricité pour ces données. Vérifiez la puissance, l’option tarifaire ou les filtres.","Keine Stromangebote für diese Daten. Prüfen Sie Leistung, Tarifmodell oder Filter.","Nessuna offerta di luce per questi dati. Controlla la potenza, le fasce orarie o i filtri."],
"Não há ofertas de gás para estes dados. Verifique o escalão ou os filtros.":["No hay ofertas de gas para estos datos. Revisa el escalón o los filtros.","No gas offers match these details. Check the band or the filters.","Aucune offre de gaz pour ces données. Vérifiez la tranche ou les filtres.","Keine Gasangebote für diese Daten. Prüfen Sie die Verbrauchsstufe oder die Filter.","Nessuna offerta di gas per questi dati. Controlla lo scaglione o i filtri."],
"Não há ofertas de luz e de gás compatíveis com os seus dados. Verifique a potência, o ciclo, o escalão ou os filtros.":["No hay ofertas de luz y gas compatibles con tus datos. Revisa la potencia, la discriminación horaria, el escalón o los filtros.","No electricity and gas offers match your details. Check the power, rate type, band or filters.","Aucune offre d’électricité et de gaz compatible avec vos données. Vérifiez la puissance, l’option tarifaire, la tranche ou les filtres.","Keine passenden Strom- und Gasangebote für Ihre Daten. Prüfen Sie Leistung, Tarifmodell, Verbrauchsstufe oder Filter.","Nessuna offerta di luce e gas compatibile con i tuoi dati. Controlla potenza, fasce orarie, scaglione o filtri."],
"Oferta dual":["Oferta dual","Dual-fuel offer","Offre duale","Kombiangebot","Offerta dual"],
"Duas ofertas do mesmo comercializador":["Dos ofertas de la misma comercializadora","Two offers from the same supplier","Deux offres du même fournisseur","Zwei Angebote desselben Anbieters","Due offerte dello stesso fornitore"],
"Comercializadores diferentes":["Comercializadoras distintas","Different suppliers","Fournisseurs différents","Verschiedene Anbieter","Fornitori diversi"],
"Top 3 de luz + gás":["Top 3 de luz + gas","Top 3 electricity + gas","Top 3 électricité + gaz","Top 3 Strom + Gas","Top 3 luce + gas"],
"Top 3 ofertas de luz":["Top 3 ofertas de luz","Top 3 electricity offers","Top 3 des offres d’électricité","Top 3 Stromangebote","Top 3 offerte di luce"],
"Top 3 ofertas de gás":["Top 3 ofertas de gas","Top 3 gas offers","Top 3 des offres de gaz","Top 3 Gasangebote","Top 3 offerte di gas"],
"As suas faturas atuais":["Tus facturas actuales","Your current bills","Vos factures actuelles","Ihre aktuellen Rechnungen","Le tue bollette attuali"],
"Os valores que preencheu":["Los valores que has rellenado","The figures you entered","Les valeurs que vous avez saisies","Die von Ihnen eingegebenen Werte","I valori che hai inserito"],
"A sua tarifa atual":["Tu tarifa actual","Your current tariff","Votre tarif actuel","Ihr aktueller Tarif","La tua tariffa attuale"],
"quanto pagaria":["lo que pagarías","what you would pay","ce que vous paieriez","was Sie zahlen würden","quanto pagheresti"],
"quanto poupa face à sua fatura":["lo que ahorras frente a tu factura","what you save compared with your bill","ce que vous économisez par rapport à votre facture","was Sie gegenüber Ihrer Rechnung sparen","quanto risparmi rispetto alla tua bolletta"],
"por ano":["al año","per year","par an","pro Jahr","all’anno"],
"por mês":["al mes","per month","par mois","pro Monat","al mese"],
"/ano":["/año","/year","/an","/Jahr","/anno"],
"/mês":["/mes","/month","/mois","/Monat","/mese"],
"€/dia":["€/día","€/day","€/jour","€/Tag","€/giorno"],
"ofertas":["ofertas","offers","offres","Angebote","offerte"],
"opções":["opciones","options","options","Optionen","opzioni"],
"Ver o ranking completo ↓":["Ver el ranking completo ↓","See the full ranking ↓","Voir le classement complet ↓","Vollständige Rangliste ansehen ↓","Vedi la classifica completa ↓"],
"Outras opções de luz + gás":["Otras opciones de luz + gas","Other electricity + gas options","Autres options électricité + gaz","Weitere Optionen Strom + Gas","Altre opzioni luce + gas"],
"Outras ofertas de gás":["Otras ofertas de gas","Other gas offers","Autres offres de gaz","Weitere Gasangebote","Altre offerte di gas"],
"Outras ofertas de luz":["Otras ofertas de luz","Other electricity offers","Autres offres d’électricité","Weitere Stromangebote","Altre offerte di luce"],
"Mostrar menos":["Mostrar menos","Show less","Afficher moins","Weniger anzeigen","Mostra meno"],
"Mostrar todas as ofertas":["Mostrar todas las ofertas","Show all offers","Afficher toutes les offres","Alle Angebote anzeigen","Mostra tutte le offerte"],
"ciclo simples":["tarifa simple","single rate","option base","Eintarif","monoraria"],
"dual":["dual","dual fuel","duale","Kombi","dual"],
"indexada":["indexada","indexed","indexée","indexiert","indicizzata"],
"fidelização":["permanencia","tie-in","engagement","Mindestlaufzeit","vincolo"],
"condicionada":["condicionada","restricted","sous conditions","mit Bedingungen","condizionata"],
"desconto novos clientes":["descuento nuevos clientes","new-customer discount","remise nouveaux clients","Neukundenrabatt","sconto nuovi clienti"],
"serviço obrigatório":["servicio obligatorio","mandatory service","service obligatoire","Pflichtleistung","servizio obbligatorio"],
"Não pode ser negativo.":["No puede ser negativo.","This can’t be negative.","Ne peut pas être négatif.","Darf nicht negativ sein.","Non può essere negativo."],
"Preços sem IVA":["Precios sin IVA","Prices excl. VAT","Prix HT","Preise netto","Prezzi IVA esclusa"],
"Esta oferta":["Esta oferta","This offer","Cette offre","Dieses Angebot","Questa offerta"],
"A sua fatura":["Tu factura","Your bill","Votre facture","Ihre Rechnung","La tua bolletta"],
"Diferença":["Diferencia","Difference","Différence","Differenz","Differenza"],
"Custo neste período":["Coste en este periodo","Cost for this period","Coût sur cette période","Kosten in diesem Zeitraum","Costo in questo periodo"],
"Energia fora de vazio (€/kWh)":["Energía fuera de valle (€/kWh)","Peak energy (€/kWh)","Énergie heures pleines (€/kWh)","Energie Hochtarif (€/kWh)","Energia fascia di punta (€/kWh)"],
"Energia em vazio (€/kWh)":["Energía en valle (€/kWh)","Off-peak energy (€/kWh)","Énergie heures creuses (€/kWh)","Energie Niedertarif (€/kWh)","Energia fascia fuori punta (€/kWh)"],
"Energia (€/kWh)":["Energía (€/kWh)","Energy (€/kWh)","Énergie (€/kWh)","Energie (€/kWh)","Energia (€/kWh)"],
"Descontos fixos (proporcional)":["Descuentos fijos (proporcional)","Fixed discounts (pro rata)","Remises fixes (au prorata)","Feste Rabatte (anteilig)","Sconti fissi (proporzionali)"],
"Serviços obrigatórios (proporcional)":["Servicios obligatorios (proporcional)","Mandatory services (pro rata)","Services obligatoires (au prorata)","Pflichtleistungen (anteilig)","Servizi obbligatori (proporzionali)"],
"tem fidelização":["tiene permanencia","has a tie-in period","avec engagement","mit Mindestlaufzeit","con vincolo"],
"preço indexado ao mercado: pode mudar todos os meses":["precio indexado al mercado: puede cambiar cada mes","price indexed to the market: it can change every month","prix indexé sur le marché : il peut changer chaque mois","marktindexierter Preis: kann sich jeden Monat ändern","prezzo indicizzato al mercato: può cambiare ogni mese"],
"oferta condicionada (ex.: ser sócio de uma entidade)":["oferta condicionada (p. ej., ser socio de una entidad)","restricted offer (e.g. you must be a member of an organisation)","offre sous conditions (ex. : être membre d’un organisme)","Angebot mit Bedingungen (z. B. Mitgliedschaft in einer Organisation)","offerta condizionata (es.: essere socio di un ente)"],
"é uma oferta de ciclo simples: o mesmo preço a qualquer hora":["es una oferta de tarifa simple: el mismo precio a cualquier hora","this is a single-rate offer: the same price at any time","c’est une offre base : le même prix à toute heure","das ist ein Eintarif-Angebot: zu jeder Zeit derselbe Preis","è un’offerta monoraria: lo stesso prezzo a qualsiasi ora"],
"Ver a oferta no site do comercializador":["Ver la oferta en la web de la comercializadora","See the offer on the supplier’s website","Voir l’offre sur le site du fournisseur","Angebot auf der Website des Anbieters ansehen","Vedi l’offerta sul sito del fornitore"],
"Esta opção":["Esta opción","This option","Cette option","Diese Option","Questa opzione"],
"As suas faturas":["Tus facturas","Your bills","Vos factures","Ihre Rechnungen","Le tue bollette"],
"Total":["Total","Total","Total","Gesamt","Totale"],
"Amarelo: o que pagaria. Cinzento: o que poupa":["Amarillo: lo que pagarías. Gris: lo que ahorras","Yellow: what you would pay. Grey: what you save","Jaune : ce que vous paieriez. Gris : ce que vous économisez","Gelb: was Sie zahlen würden. Grau: was Sie sparen","Giallo: quanto pagheresti. Grigio: quanto risparmi"],
"Tarifas oficiais da ERSE de":["Tarifas oficiales de la ERSE del","Official ERSE tariffs from","Tarifs officiels de l’ERSE du","Offizielle ERSE-Tarife vom","Tariffe ufficiali ERSE del"],
", pode já haver uma lista mais nova":[", puede que ya haya una lista más nueva",", a newer list may be available",", une liste plus récente existe peut-être",", möglicherweise gibt es eine neuere Liste",", potrebbe esserci un elenco più recente"],
"Não foi possível carregar as ofertas da ERSE. Por agora mostramos ofertas de exemplo, que não são reais. Atualize a página para tentar de novo.":["No se han podido cargar las ofertas de la ERSE. Por ahora mostramos ofertas de ejemplo, que no son reales. Actualice la página para volver a intentarlo.","We couldn’t load the ERSE offers. For now we’re showing sample offers, which are not real. Refresh the page to try again.","Impossible de charger les offres de l’ERSE. Nous affichons pour l’instant des offres d’exemple, qui ne sont pas réelles. Actualisez la page pour réessayer.","Die ERSE-Angebote konnten nicht geladen werden. Vorerst zeigen wir Beispielangebote, die nicht echt sind. Laden Sie die Seite neu, um es erneut zu versuchen.","Impossibile caricare le offerte ERSE. Per ora mostriamo offerte di esempio, che non sono reali. Aggiorna la pagina per riprovare."],
", a lista mais recente":[", la lista más reciente",", the latest list",", la liste la plus récente",", die aktuellste Liste",", l’elenco più recente"],
"· verificada todos os dias":["· comprobada cada día","· checked every day","· vérifiée chaque jour","· täglich geprüft","· verificata ogni giorno"],
"Fonte:":["Fuente:","Source:","Source :","Quelle:","Fonte:"],
"A carregar as ofertas da ERSE…":["Cargando las ofertas de la ERSE…","Loading ERSE offers…","Chargement des offres de l’ERSE…","ERSE-Angebote werden geladen…","Caricamento delle offerte ERSE…"],
"ofertas de luz e":["ofertas de luz y","electricity offers and","offres d’électricité et","Stromangebote und","offerte di luce e"],
"oferta de luz e":["oferta de luz y","electricity offer and","offre d’électricité et","Stromangebot und","offerta di luce e"],
"de gás.":["de gas.","gas offers.","de gaz.","Gasangebote.","di gas."],
"ofertas de exemplo, fictícias":["ofertas de ejemplo, ficticias","sample offers, not real","offres d’exemple, fictives","Beispielangebote, fiktiv","offerte di esempio, fittizie"],
"adicionadas à mão":["añadidas a mano","added by hand","ajoutées à la main","von Hand hinzugefügt","aggiunte a mano"],
"Tarifa regulada de eletricidade":["Tarifa regulada de electricidad","Regulated electricity tariff","Tarif réglementé d’électricité","Regulierter Stromtarif","Tariffa regolata dell’elettricità"],
"Tarifa regulada de gás":["Tarifa regulada de gas","Regulated gas tariff","Tarif réglementé du gaz","Regulierter Gastarif","Tariffa regolata del gas"],
"Não sei / não incluir a tarifa regulada":["No lo sé / no incluir la tarifa regulada","Not sure / don’t include the regulated tariff","Je ne sais pas / ne pas inclure le tarif réglementé","Weiß nicht / regulierten Tarif nicht einbeziehen","Non so / non includere la tariffa regolata"],
"Não foi possível ler o PDF. Confirme que é a fatura original em PDF (não uma foto) e tente de novo.":["No se ha podido leer el PDF. Comprueba que es la factura original en PDF (no una foto) e inténtalo de nuevo.","We couldn’t read the PDF. Make sure it’s the original PDF bill (not a photo) and try again.","Impossible de lire le PDF. Vérifiez qu’il s’agit de la facture PDF originale (pas d’une photo) et réessayez.","Das PDF konnte nicht gelesen werden. Prüfen Sie, ob es die Original-PDF-Rechnung ist (kein Foto), und versuchen Sie es erneut.","Impossibile leggere il PDF. Verifica che sia la bolletta originale in PDF (non una foto) e riprova."],
"Voltar":["Volver","Back","Retour","Zurück","Indietro"],
"A comparação usa só a fatura mais recente.":["La comparación usa solo la factura más reciente.","The comparison uses only the most recent bill.","La comparaison n’utilise que la facture la plus récente.","Der Vergleich nutzt nur die neueste Rechnung.","Il confronto usa solo la bolletta più recente."],
"Não é possível carregar mais do que 3 ficheiros.":["No se pueden subir más de 3 archivos.","You can’t upload more than 3 files.","Impossible d’importer plus de 3 fichiers.","Es können höchstens 3 Dateien hochgeladen werden.","Non puoi caricare più di 3 file."],
"Selecionar novamente":["Seleccionar de nuevo","Choose again","Sélectionner à nouveau","Erneut auswählen","Seleziona di nuovo"],
"Cancelar":["Cancelar","Cancel","Annuler","Abbrechen","Annulla"],
"Com várias faturas, usamos a média do consumo (kWh) e dos dias faturados, e os preços e a potência da fatura mais recente.":["Con varias facturas, usamos la media del consumo (kWh) y de los días facturados, y los precios y la potencia de la factura más reciente.","With several bills, we use the average consumption (kWh) and days billed, and the prices and power from the most recent bill.","Avec plusieurs factures, nous utilisons la moyenne de la consommation (kWh) et des jours facturés, ainsi que les prix et la puissance de la facture la plus récente.","Bei mehreren Rechnungen verwenden wir den Durchschnitt von Verbrauch (kWh) und abgerechneten Tagen sowie Preise und Leistung der neuesten Rechnung.","Con più bollette, usiamo la media dei consumi (kWh) e dei giorni fatturati, e i prezzi e la potenza della bolletta più recente."],
"Campo":["Campo","Field","Champ","Feld","Campo"],
"Mais recente":["Más reciente","Most recent","Plus récente","Neueste","Più recente"],
"Anterior":["Anterior","Previous","Précédente","Vorherige","Precedente"],
"Mais antiga":["Más antigua","Oldest","Plus ancienne","Älteste","Più vecchia"],
"Fatura":["Factura","Bill","Facture","Rechnung","Bolletta"],
"Usado":["Usado","Used","Utilisé","Verwendet","Usato"],
"Valor":["Valor","Value","Valeur","Wert","Valore"],
"Potência (kVA)":["Potencia (kVA)","Power (kVA)","Puissance (kVA)","Leistung (kVA)","Potenza (kVA)"],
"Preço da energia (€/kWh)":["Precio de la energía (€/kWh)","Energy price (€/kWh)","Prix de l’énergie (€/kWh)","Energiepreis (€/kWh)","Prezzo dell’energia (€/kWh)"],
"Potência (€/dia)":["Potencia (€/día)","Power charge (€/day)","Puissance (€/jour)","Leistungspreis (€/Tag)","Potenza (€/giorno)"],
"Termo fixo (€/dia)":["Término fijo (€/día)","Standing charge (€/day)","Abonnement (€/jour)","Grundpreis (€/Tag)","Quota fissa (€/giorno)"],
"fatura mais recente":["factura más reciente","most recent bill","facture la plus récente","neueste Rechnung","bolletta più recente"],
"média":["media","average","moyenne","Durchschnitt","media"],
"Alguns valores não foram encontrados automaticamente. Preencha-os aqui ou depois no formulário.":["Algunos valores no se han encontrado automáticamente. Rellénalos aquí o después en el formulario.","Some values weren’t found automatically. Fill them in here or later in the form.","Certaines valeurs n’ont pas été trouvées automatiquement. Saisissez-les ici ou plus tard dans le formulaire.","Einige Werte wurden nicht automatisch gefunden. Tragen Sie sie hier oder später im Formular ein.","Alcuni valori non sono stati trovati automaticamente. Inseriscili qui o più tardi nel modulo."],
"Escolher outro ficheiro":["Elegir otro archivo","Choose another file","Choisir un autre fichier","Andere Datei wählen","Scegli un altro file"],
"Usar estes valores":["Usar estos valores","Use these values","Utiliser ces valeurs","Diese Werte verwenden","Usa questi valori"],
"Escolha a potência acima":["Elige la potencia arriba","Choose the power above","Choisissez la puissance ci-dessus","Wählen Sie oben die Leistung","Scegli la potenza qui sopra"]
};
const F=(es,en,fr,de,it)=>[es,en,fr,de,it];
/* padrões para textos com números; $1 = grupo, $t1 = grupo traduzido, $d1 = dias, $D1 = dias (dativo), $o1 = ordinal */
const P=[
[/^Com (.+?) kVA não é possível gastar mais de (.+?) kWh em (\S+) dias?\. Confirme o consumo e os dias faturados\.$/,F("Con $1 kVA no es posible consumir más de $2 kWh en $d3. Revisa el consumo y los días facturados.","With $1 kVA you cannot use more than $2 kWh in $d3. Check the usage and the days billed.","Avec $1 kVA, il est impossible de consommer plus de $2 kWh en $d3. Vérifiez la consommation et les jours facturés.","Mit $1 kVA sind in $D3 höchstens $2 kWh möglich. Prüfen Sie Verbrauch und abgerechnete Tage.","Con $1 kVA non si possono consumare più di $2 kWh in $d3. Controlla il consumo e i giorni fatturati.")],
[/^Uma casa não consegue gastar mais de (.+?) kWh de gás em (\S+) dias?\. Confirme o consumo e os dias faturados\.$/,F("Una vivienda no puede consumir más de $1 kWh de gas en $d2. Revisa el consumo y los días facturados.","A home cannot use more than $1 kWh of gas in $d2. Check the usage and the days billed.","Un logement ne peut pas consommer plus de $1 kWh de gaz en $d2. Vérifiez la consommation et les jours facturés.","Ein Haushalt kann in $D2 nicht mehr als $1 kWh Gas verbrauchen. Prüfen Sie Verbrauch und abgerechnete Tage.","Un’abitazione non può consumare più di $1 kWh di gas in $d2. Controlla il consumo e i giorni fatturati.")],
[/^ex\.: (.+)$/,F("p. ej.: $1","e.g. $1","ex. : $1","z. B. $1","es.: $1")],
[/^Com a sua tarifa atual pagou (.+?) nestes (\d+) dias\. Com a oferta mais barata pagaria (.+)\.$/,F("Con tu tarifa actual has pagado $1 en estos $d2. Con la oferta más barata pagarías $3.","With your current tariff you paid $1 over these $d2. With the cheapest offer you would pay $3.","Avec votre tarif actuel, vous avez payé $1 sur ces $d2. Avec l’offre la moins chère, vous paieriez $3.","Mit Ihrem aktuellen Tarif haben Sie für diese $d2 $1 bezahlt. Mit dem günstigsten Angebot würden Sie $3 zahlen.","Con la tua tariffa attuale hai pagato $1 in questi $d2. Con l’offerta più economica pagheresti $3.")],
[/^Com a sua tarifa atual pagou (.+?) neste dia\. Com a oferta mais barata pagaria (.+)\.$/,F("Con tu tarifa actual has pagado $1 en este día. Con la oferta más barata pagarías $2.","With your current tariff you paid $1 on this day. With the cheapest offer you would pay $2.","Avec votre tarif actuel, vous avez payé $1 sur cette journée. Avec l’offre la moins chère, vous paieriez $2.","Mit Ihrem aktuellen Tarif haben Sie an diesem Tag $1 bezahlt. Mit dem günstigsten Angebot würden Sie $2 zahlen.","Con la tua tariffa attuale hai pagato $1 in questo giorno. Con l’offerta più economica pagheresti $2.")],
[/^A sua tarifa \((.+?) em (\d+) dias?\) é igual ou mais barata do que a única oferta comparada\.$/,F("Tu tarifa ($1 en $d2) es igual o más barata que la única oferta comparada.","Your tariff ($1 over $d2) costs the same as or less than the only offer compared.","Votre tarif ($1 sur $d2) est égal ou inférieur à la seule offre comparée.","Ihr Tarif ($1 in $D2) ist gleich teuer oder günstiger als das einzige verglichene Angebot.","La tua tariffa ($1 in $d2) costa quanto o meno dell’unica offerta confrontata.")],
[/^A sua tarifa \((.+?) em (\d+) dias?\) é igual ou mais barata do que as (\d+) ofertas comparadas\.$/,F("Tu tarifa ($1 en $d2) es igual o más barata que las $3 ofertas comparadas.","Your tariff ($1 over $d2) costs the same as or less than all $3 offers compared.","Votre tarif ($1 sur $d2) est égal ou inférieur aux $3 offres comparées.","Ihr Tarif ($1 in $D2) ist gleich teuer oder günstiger als die $3 verglichenen Angebote.","La tua tariffa ($1 in $d2) costa quanto o meno delle $3 offerte confrontate.")],
[/^Oferta mais barata para (\d+) dias?$/,F("Oferta más barata para $d1","Cheapest offer for $d1","Offre la moins chère pour $d1","Günstigstes Angebot für $d1","Offerta più economica per $d1")],
[/^A melhor de (\d+) ofertas$/,F("La mejor de $1 ofertas","The best of $1 offers","La meilleure de $1 offres","Das beste von $1 Angeboten","La migliore di $1 offerte")],
[/^A melhor de (\d+) opções$/,F("La mejor de $1 opciones","The best of $1 options","La meilleure de $1 options","Die beste von $1 Optionen","La migliore di $1 opzioni")],
[/^Com os seus preços, o cálculo dá (.+?) e a fatura diz (.+?): diferença de (.+?)\. Verifique descontos, acertos de leituras ou os impostos abaixo\.$/,F("Con tus precios, el cálculo da $1 y la factura dice $2: diferencia de $3. Revisa descuentos, ajustes de lecturas o los impuestos de abajo.","With your prices, the calculation gives $1 and the bill says $2: a difference of $3. Check for discounts, meter-reading adjustments or the taxes below.","Avec vos prix, le calcul donne $1 et la facture indique $2 : écart de $3. Vérifiez les remises, les régularisations de relevés ou les taxes ci-dessous.","Mit Ihren Preisen ergibt die Berechnung $1, die Rechnung nennt $2: Differenz von $3. Prüfen Sie Rabatte, Zählerstandskorrekturen oder die Steuern unten.","Con i tuoi prezzi, il calcolo dà $1 e la bolletta indica $2: differenza di $3. Controlla sconti, conguagli delle letture o le imposte qui sotto.")],
[/^Com os seus preços, o cálculo dá (.+?) e a fatura diz (.+?)\. Os valores coincidem\.$/,F("Con tus precios, el cálculo da $1 y la factura dice $2. Los valores coinciden.","With your prices, the calculation gives $1 and the bill says $2. The figures match.","Avec vos prix, le calcul donne $1 et la facture indique $2. Les valeurs concordent.","Mit Ihren Preisen ergibt die Berechnung $1, die Rechnung nennt $2. Die Werte stimmen überein.","Con i tuoi prezzi, il calcolo dà $1 e la bolletta indica $2. I valori coincidono.")],
[/^Hoje paga cerca de (.+?) (por ano|por mês) nas duas faturas\. Com a melhor opção pagaria (.+)\.$/,F("Hoy pagas unos $1 $t2 en las dos facturas. Con la mejor opción pagarías $3.","Today you pay about $1 $t2 across both bills. With the best option you would pay $3.","Aujourd’hui, vous payez environ $1 $t2 pour les deux factures. Avec la meilleure option, vous paieriez $3.","Heute zahlen Sie für beide Rechnungen etwa $1 $t2. Mit der besten Option würden Sie $3 zahlen.","Oggi paghi circa $1 $t2 per le due bollette. Con l’opzione migliore pagheresti $3.")],
[/^As suas duas faturas \((.+?) por ano\) são iguais ou mais baratas do que a única opção comparada\.$/,F("Tus dos facturas ($1 al año) son iguales o más baratas que la única opción comparada.","Your two bills ($1 per year) cost the same as or less than the only option compared.","Vos deux factures ($1 par an) sont égales ou inférieures à la seule option comparée.","Ihre beiden Rechnungen ($1 pro Jahr) sind gleich teuer oder günstiger als die einzige verglichene Option.","Le tue due bollette ($1 all’anno) costano quanto o meno dell’unica opzione confrontata.")],
[/^As suas duas faturas \((.+?) por ano\) são iguais ou mais baratas do que as (\d+) opções comparadas\.$/,F("Tus dos facturas ($1 al año) son iguales o más baratas que las $2 opciones comparadas.","Your two bills ($1 per year) cost the same as or less than all $2 options compared.","Vos deux factures ($1 par an) sont égales ou inférieures aux $2 options comparées.","Ihre beiden Rechnungen ($1 pro Jahr) sind gleich teuer oder günstiger als die $2 verglichenen Optionen.","Le tue due bollette ($1 all’anno) costano quanto o meno delle $2 opzioni confrontate.")],
[/^(.+) · (Oferta dual|Duas ofertas do mesmo comercializador|Comercializadores diferentes)$/,F("$1 · $t2","$1 · $t2","$1 · $t2","$1 · $t2","$1 · $t2")],
[/^(.+?) kVA, ciclo (simples|bi-horário), gás no escalão (\d)\. Custo anual das duas faturas, com impostos\.$/,F("$1 kVA, $t2, gas en el escalón $3. Coste anual de las dos facturas, con impuestos.","$1 kVA, $t2, gas band $3. Annual cost of both bills, including taxes.","$1 kVA, $t2, gaz tranche $3. Coût annuel des deux factures, taxes comprises.","$1 kVA, $t2, Gas Stufe $3. Jährliche Kosten beider Rechnungen, inkl. Steuern.","$1 kVA, $t2, gas scaglione $3. Costo annuo delle due bollette, imposte incluse.")],
[/^(.+?) kVA, ciclo (simples|bi-horário), (.+?) kWh em (\d+) dias?\. Total com impostos\.$/,F("$1 kVA, $t2, $3 kWh en $d4. Total con impuestos.","$1 kVA, $t2, $3 kWh over $d4. Total including taxes.","$1 kVA, $t2, $3 kWh sur $d4. Total TTC.","$1 kVA, $t2, $3 kWh in $D4. Gesamt inkl. Steuern.","$1 kVA, $t2, $3 kWh in $d4. Totale con imposte.")],
[/^Escalão (\d), (.+?) kWh em (\d+) dias?\. Total com impostos\.$/,F("Escalón $1, $2 kWh en $d3. Total con impuestos.","Band $1, $2 kWh over $d3. Total including taxes.","Tranche $1, $2 kWh sur $d3. Total TTC.","Stufe $1, $2 kWh in $D3. Gesamt inkl. Steuern.","Scaglione $1, $2 kWh in $d3. Totale con imposte.")],
[/^(por ano|por mês) · (.+?) em (\d+) dias?$/,F("$t1 · $2 en $d3","$t1 · $2 over $d3","$t1 · $2 sur $d3","$t1 · $2 in $D3","$t1 · $2 in $d3")],
[/^poupa (.+?)(\/ano|\/mês) \((.+?)%\)$/,F("ahorras $1$t2 ($3%)","save $1$t2 ($3%)","économie de $1$t2 ($3 %)","spart $1$t2 ($3 %)","risparmi $1$t2 ($3%)")],
[/^paga mais (.+?)(\/ano|\/mês) \((.+?)%\)$/,F("pagas $1$t2 más ($3%)","costs $1$t2 more ($3%)","vous payez $1$t2 de plus ($3 %)","kostet $1$t2 mehr ($3 %)","paghi $1$t2 in più ($3%)")],
[/^poupa (.+?)(\/ano|\/mês)$/,F("ahorras $1$t2","save $1$t2","économie de $1$t2","spart $1$t2","risparmi $1$t2")],
[/^custa mais (.+?)(\/ano|\/mês)$/,F("cuesta $1$t2 más","costs $1$t2 more","coûte $1$t2 de plus","kostet $1$t2 mehr","costa $1$t2 in più")],
[/^poupa (.+)$/,F("ahorras $1","save $1","économie de $1","spart $1","risparmi $1")],
[/^(\d+)\.º de (\d+)$/,F("$o1 de $2","$o1 of $2","$o1 sur $2","$o1 von $2","$o1 di $2")],
[/^(\d+)\.º$/,F("$o1","$o1","$o1","$o1","$o1")],
[/^Todas as posições a partir da (\d+)\.ª \((\d+) (ofertas|opções) no total\)\.$/,F("Todas las posiciones desde la $1.ª ($2 $t3 en total).","All positions from $o1 ($2 $t3 in total).","Toutes les positions à partir de la $o1 ($2 $t3 au total).","Alle Plätze ab Platz $o1 ($2 $t3 insgesamt).","Tutte le posizioni dalla $1ª ($2 $t3 in totale).")],
[/^Da (\d+)\.ª à (\d+)\.ª posição\.$/,F("De la $1.ª a la $2.ª posición.","Positions $1 to $2.","De la $o1 à la $o2 position.","Platz $1 bis $2.","Dalla $1ª alla $2ª posizione.")],
[/^Este preço parece muito alto\. Queria dizer (.+?) (€\/dia|€\/kWh)\?$/,F("Este precio parece muy alto. ¿Querías decir $1 $t2?","This price looks very high. Did you mean $1 $t2?","Ce prix semble très élevé. Vouliez-vous dire $1 $t2 ?","Dieser Preis scheint sehr hoch. Meinten Sie $1 $t2?","Questo prezzo sembra molto alto. Intendevi $1 $t2?")],
[/^Usar (.+)$/,F("Usar $1","Use $1","Utiliser $1","$1 verwenden","Usa $1")],
[/^Potência (.+) kVA \(€\/dia\)$/,F("Potencia $1 kVA (€/día)","Power $1 kVA (€/day)","Puissance $1 kVA (€/jour)","Leistung $1 kVA (€/Tag)","Potenza $1 kVA (€/giorno)")],
[/^Termo fixo, escalão (\d) \(€\/dia\)$/,F("Término fijo, escalón $1 (€/día)","Standing charge, band $1 (€/day)","Abonnement, tranche $1 (€/jour)","Grundpreis, Stufe $1 (€/Tag)","Quota fissa, scaglione $1 (€/giorno)")],
[/^Potência (.+) kVA$/,F("Potencia $1 kVA","Power $1 kVA","Puissance $1 kVA","Leistung $1 kVA","Potenza $1 kVA")],
[/^Termo fixo, escalão (\d)$/,F("Término fijo, escalón $1","Standing charge, band $1","Abonnement, tranche $1","Grundpreis, Stufe $1","Quota fissa, scaglione $1")],
[/^Total (\d+) dias?$/,F("Total $d1","Total for $d1","Total sur $d1","Gesamt für $d1","Totale per $d1")],
[/^desconto de (.+?)% na energia$/,F("descuento del $1% en la energía","$1% discount on energy","remise de $1 % sur l’énergie","$1 % Rabatt auf die Energie","sconto del $1% sull’energia")],
[/^desconto de (.+?)% na potência$/,F("descuento del $1% en la potencia","$1% discount on the power charge","remise de $1 % sur la puissance","$1 % Rabatt auf den Leistungspreis","sconto del $1% sulla potenza")],
[/^desconto de (.+?)% na parte fixa$/,F("descuento del $1% en el término fijo","$1% discount on the standing charge","remise de $1 % sur l’abonnement","$1 % Rabatt auf den Grundpreis","sconto del $1% sulla quota fissa")],
[/^desconto de boas-vindas de (.+) \(só novos clientes\)$/,F("descuento de bienvenida de $1 (solo nuevos clientes)","welcome discount of $1 (new customers only)","remise de bienvenue de $1 (nouveaux clients uniquement)","Willkommensrabatt von $1 (nur Neukunden)","sconto di benvenuto di $1 (solo nuovi clienti)")],
[/^desconto de (.+?) por kWh$/,F("descuento de $1 por kWh","discount of $1 per kWh","remise de $1 par kWh","Rabatt von $1 pro kWh","sconto di $1 per kWh")],
[/^desconto de (.+?) por ano$/,F("descuento de $1 al año","discount of $1 per year","remise de $1 par an","Rabatt von $1 pro Jahr","sconto di $1 all’anno")],
[/^serviço obrigatório de (.+?) por ano$/,F("servicio obligatorio de $1 al año","mandatory service of $1 per year","service obligatoire de $1 par an","Pflichtleistung von $1 pro Jahr","servizio obbligatorio di $1 all’anno")],
[/^(Por mês|Por ano), com impostos$/,F("$t1, con impuestos","$t1, including taxes","$t1, taxes comprises","$t1, inkl. Steuern","$t1, imposte incluse")],
[/^Luz: (.+)$/,F("Luz: $1","Electricity: $1","Électricité : $1","Strom: $1","Luce: $1")],
[/^Gás natural: (.+)$/,F("Gas natural: $1","Natural gas: $1","Gaz naturel : $1","Erdgas: $1","Gas naturale: $1")],
[/^(\d{1,2}) de (janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro) de (\d{4})$/,(m)=>{const M=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];try{return new Date(+m[3],M.indexOf(m[2]),+m[1]).toLocaleDateString(lang==="en"?"en-GB":lang,{day:"numeric",month:"long",year:"numeric"})}catch(e){return m[0]}}],
[/^, lista de (.+)$/,F(", lista del $1",", list of $1",", liste du $1",", Liste vom $1",", elenco del $1")],
[/^Dados da ERSE de (.+):$/,F("Datos de la ERSE del $1:","ERSE data from $1:","Données de l’ERSE du $1 :","ERSE-Daten vom $1:","Dati ERSE del $1:")],
[/^(ofertas?) de luz \((.+)\) e$/,F("ofertas de luz ($t2) y","electricity offers ($t2) and","offres d’électricité ($t2) et","Stromangebote ($t2) und","offerte di luce ($t2) e")],
[/^de gás \((.+)\)\.$/,F("de gas ($t1).","gas offers ($t1).","de gaz ($t1).","Gasangebote ($t1).","di gas ($t1).")],
[/^dados da ERSE de (.+)$/,F("datos de la ERSE del $1","ERSE data from $1","données de l’ERSE du $1","ERSE-Daten vom $1","dati ERSE del $1")],
[/^A ler (\d+) faturas?…$/,(m)=>{const n=+m[1],p=n>1;return{es:`Leyendo ${n} ${p?"facturas":"factura"}…`,en:`Reading ${n} bill${p?"s":""}…`,fr:`Lecture de ${n} facture${p?"s":""}…`,de:`${n} ${p?"Rechnungen werden":"Rechnung wird"} gelesen…`,it:`Lettura di ${n} ${p?"bollette":"bolletta"}…`}[lang]}],
[/^Carregou (\d) de 3 faturas: a média usa só (essa|essas)\.$/,F("Has subido $1 de 3 facturas: la media solo usa las que has subido.","You uploaded $1 of 3 bills: the average uses only those.","Vous avez importé $1 facture(s) sur 3 : la moyenne n’utilise que celles-ci.","Sie haben $1 von 3 Rechnungen hochgeladen: Der Durchschnitt nutzt nur diese.","Hai caricato $1 di 3 bollette: la media usa solo quelle.")],
[/^Escolheu (\d+) ficheiros\. Por favor, selecione novamente até 3 faturas\.$/,F("Has elegido $1 archivos. Selecciona de nuevo hasta 3 facturas.","You chose $1 files. Please select up to 3 bills again.","Vous avez choisi $1 fichiers. Veuillez sélectionner à nouveau jusqu’à 3 factures.","Sie haben $1 Dateien gewählt. Bitte wählen Sie erneut bis zu 3 Rechnungen.","Hai scelto $1 file. Seleziona di nuovo fino a 3 bollette.")],
[/^A potência contratada mudou entre as faturas\. Usamos a da fatura mais recente \((.+) kVA\)\.$/,F("La potencia contratada ha cambiado entre las facturas. Usamos la de la factura más reciente ($1 kVA).","The contracted power changed between bills. We use the one from the most recent bill ($1 kVA).","La puissance souscrite a changé entre les factures. Nous utilisons celle de la facture la plus récente ($1 kVA).","Die Vertragsleistung hat sich zwischen den Rechnungen geändert. Wir verwenden die der neuesten Rechnung ($1 kVA).","La potenza impegnata è cambiata tra le bollette. Usiamo quella della bolletta più recente ($1 kVA).")],
[/^Não encontrámos dados de (luz|gás) (nesta fatura|nestas faturas)\. Confirme que é uma fatura de energia ou preencha os valores à mão\.$/,(m)=>{const e=m[1]==="luz",o=m[2]==="nesta fatura";return{es:`No hemos encontrado datos de ${e?"luz":"gas"} en ${o?"esta factura":"estas facturas"}. Comprueba que es una factura de energía o rellena los valores a mano.`,en:`We found no ${e?"electricity":"gas"} data in ${o?"this bill":"these bills"}. Make sure it’s an energy bill or fill in the values by hand.`,fr:`Aucune donnée ${e?"d’électricité":"de gaz"} trouvée dans ${o?"cette facture":"ces factures"}. Vérifiez qu’il s’agit d’une facture d’énergie ou saisissez les valeurs à la main.`,de:`Keine ${e?"Strom":"Gas"}daten in ${o?"dieser Rechnung":"diesen Rechnungen"} gefunden. Prüfen Sie, ob es eine Energierechnung ist, oder tragen Sie die Werte von Hand ein.`,it:`Nessun dato ${e?"della luce":"del gas"} trovato in ${o?"questa bolletta":"queste bollette"}. Verifica che sia una bolletta dell’energia o inserisci i valori a mano.`}[lang]}],
[/^Fatura (\d)$/,F("Factura $1","Bill $1","Facture $1","Rechnung $1","Bolletta $1")],
[/^Último recurso \((.+)\)$/,F("Último recurso ($1)","Supplier of last resort ($1)","Fournisseur de dernier recours ($1)","Grundversorger ($1)","Fornitore di ultima istanza ($1)")]
];
const FH={ele:F("Tu factura de <span class=\"hl\">luz</span>","Your <span class=\"hl\">electricity</span> bill","Votre facture d’<span class=\"hl\">électricité</span>","Ihre <span class=\"hl\">Strom</span>rechnung","La tua bolletta della <span class=\"hl\">luce</span>"),
 gas:F("Tu factura de <span class=\"hl\">gas</span>","Your <span class=\"hl\">gas</span> bill","Votre facture de <span class=\"hl\">gaz</span>","Ihre <span class=\"hl\">Gas</span>rechnung","La tua bolletta del <span class=\"hl\">gas</span>")};
const DW={es:["día","días"],en:["day","days"],fr:["jour","jours"],de:["Tag","Tage","Tagen"],it:["giorno","giorni"]};
let lang="pt";const C=new Map();
const ix=()=>LS.indexOf(lang)-1;
const days=(v,dat)=>{const w=DW[lang],n=+String(v).replace(/\D/g,"");return v+" "+(n===1?w[0]:(dat&&w[2])||w[1])};
const ord=n=>{if(lang==="en"){const s=["th","st","nd","rd"],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])}if(lang==="fr")return n===1?"1er":n+"e";if(lang==="de")return n+".";if(lang==="it")return n+"º";return n+".º"};
function tr(s){
 if(lang==="pt"||!s)return s;
 if(C.has(s))return C.get(s);
 let out=s;const e=T[s];
 if(e)out=e[ix()];
 else for(const[re,tp]of P){const m=s.match(re);if(!m)continue;const t=typeof tp==="function"?tp:tp[ix()];
  out=typeof t==="function"?t(m):t.replace(/\$([tdDo]?)(\d)/g,(_,k,n)=>{const v=m[+n];if(v==null)return "";return k==="t"?tr(v):k==="d"?days(v):k==="D"?days(v,1):k==="o"?ord(+v):v});break}
 if(lang==="fr"&&out!==s)out=out.replace(/ ([?!:;»])/g,"\u00a0$1").replace(/« /g,"«\u00a0");
 C.set(s,out);return out;
}
function trC(s){const m=s.match(/^(\s*)([\s\S]*?)(\s*)$/);if(!m[2])return s;const o=tr(m[2]);return o===m[2]?s:m[1]+o+m[3]}
function trA(s){let r=tr(s);if(r===s&&s.includes(": ")){const i=s.indexOf(": ");r=tr(s.slice(0,i))+": "+tr(s.slice(i+2))}return r}
const TX=new WeakMap(),AX=new WeakMap(),ATTRS=["placeholder","aria-label","title"];
const skip=n=>{const p=n.nodeType===3?n.parentElement:n;return !p||!!p.closest("[data-noi18n],script,style,textarea,template")};
function doText(n){
 if(skip(n))return;const st=TX.get(n),pt=st&&n.data===st[1]?st[0]:n.data;
 if(lang==="pt"){TX.delete(n);if(n.data!==pt)n.data=pt;return}
 const out=trC(pt);TX.set(n,[pt,out]);if(n.data!==out)n.data=out;
}
function doAttr(el,a){
 const v=el.getAttribute(a);if(v==null||skip(el))return;let M=AX.get(el);if(!M)AX.set(el,M={});
 const st=M[a],pt=st&&v===st[1]?st[0]:v,out=lang==="pt"?pt:trA(pt);M[a]=[pt,out];if(v!==out)el.setAttribute(a,out);
}
function walk(root){
 if(root.nodeType===3){doText(root);return}
 if(root.nodeType!==1)return;
 ATTRS.forEach(a=>root.hasAttribute(a)&&doAttr(root,a));
 root.querySelectorAll("[placeholder],[aria-label],[title]").forEach(el=>ATTRS.forEach(a=>el.hasAttribute(a)&&doAttr(el,a)));
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))doText(n);
}
new MutationObserver(ms=>{for(const m of ms){if(m.type==="characterData")doText(m.target);else if(m.type==="attributes")doAttr(m.target,m.attributeName);else m.addedNodes.forEach(walk)}})
 .observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS});
const FHO=new WeakMap(),TITLE=document.title;
function heads(){document.querySelectorAll(".fh").forEach(h=>{h.setAttribute("data-noi18n","");if(!FHO.has(h))FHO.set(h,h.innerHTML);const k=h.closest("#pGas")?"gas":"ele";h.innerHTML=lang==="pt"?FHO.get(h):FH[k][ix()]})}
/* botão de idioma */
const W=document.getElementById("langW"),B=document.getElementById("langB"),M=document.getElementById("langM");
M.innerHTML=LS.map(l=>`<li role="none"><button type="button" role="menuitemradio" data-l="${l}" lang="${l}" aria-checked="false"><span class="ln"><span class="flag" aria-hidden="true">${FLAG[l]}</span>${NAMES[l]}</span><small>${l.toUpperCase()}</small></button></li>`).join("");
const items=()=>[...M.querySelectorAll("button")];
function open(o){M.hidden=!o;B.setAttribute("aria-expanded",o);if(o)(M.querySelector("[aria-checked=true]")||items()[0]).focus()}
B.addEventListener("click",()=>open(M.hidden));
M.addEventListener("click",e=>{const b=e.target.closest("button[data-l]");if(!b)return;setLang(b.dataset.l,true);open(false);B.focus()});
M.addEventListener("keydown",e=>{const I=items(),i=I.indexOf(document.activeElement);let j=null;if(e.key==="ArrowDown")j=(i+1)%I.length;else if(e.key==="ArrowUp")j=(i-1+I.length)%I.length;else if(e.key==="Home")j=0;else if(e.key==="End")j=I.length-1;else if(e.key==="Escape"){e.preventDefault();open(false);B.focus();return}else if(e.key==="Tab"){open(false);return}if(j==null)return;e.preventDefault();I[j].focus()});
document.addEventListener("pointerdown",e=>{if(!M.hidden&&!W.contains(e.target))open(false)});
function setLang(l,save){
 if(!LS.includes(l))l="pt";
 lang=l;C.clear();
 document.documentElement.lang=l==="pt"?"pt-PT":l==="en"?"en-GB":l;
 const f=document.getElementById("langF");if(f)f.innerHTML=FLAG[l];
 document.getElementById("langC").textContent=l.toUpperCase();
 B.setAttribute("aria-label",BL[l]+": "+NAMES[l]);
 items().forEach(b=>b.setAttribute("aria-checked",b.dataset.l===l));
 document.title=tr(TITLE);
 heads();walk(document.body);
 if(save){try{localStorage.setItem("elume.lang",l)}catch(e){}try{const u=new URL(location.href);if(u.searchParams.has("lang")){u.searchParams.set("lang",l);history.replaceState(null,"",u)}}catch(e){}}
 const c=document.getElementById("lC");c&&c.dispatchEvent(new Event("change",{bubbles:true}));
 requestAnimationFrame(()=>window.elumeInds&&window.elumeInds(false));
}
let start="pt";
try{const q=new URL(location.href).searchParams.get("lang");const s=localStorage.getItem("elume.lang");
 if(q&&LS.includes(q))start=q;else if(s&&LS.includes(s))start=s;
 else{for(const x of navigator.languages||[navigator.language]){const c=String(x).slice(0,2).toLowerCase();if(LS.includes(c)){start=c;break}}}}catch(e){}
setLang(start,false);
window.elumeLang={set:l=>setLang(l,true),get:()=>lang,tr};
})();
