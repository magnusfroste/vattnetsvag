# Vattnets väg – koncept

**Mål (en sak):** eleven ska kunna förklara att vatten löser ämnen och därför kan transportera dem – i glaset, i marken och i växten, och i kroppen.

**Målgrupp:** kemi åk 7–9. Spelas med fingrarna på iPad, fungerar med mus och tangentbord.

**Kärnmekanik (touch först):** en scen ritas i kod (ett glas, en jordprofil med växt, en kropp med hjärta och njurar). Tre svarskort under scenen; eleven trycker på det som stämmer. Rätt svar färgar kortet grönt, förklarar och läser upp; scenen ändras (partiklarna sprider sig i vattnet). Fel kostar ingen stjärna: första felet ger en ledtråd, andra felet låter rätt kort pulsera.

**5-minuterssession:** 3 nivåer × 5 uppgifter = 15 frågor, 15 stjärnor, en tydlig slutruta med "en runda till".

**Belöning barnet kan berätta om:** "Jag fick 14 av 15 stjärnor – jag vet varför salt försvinner i vatten och hur njurarna renar blodet."

**Vad barnet lär:** löslighet och partikelbegreppet (saltet försvinner inte), syre löst i vatten, temperatur och löslighet, markvatten och växtens upptag av vatten och mineraler, transpiration, miljögifters spridning med grundvatten, blodplasma som transportör, njurarna och vattnets tre vägar ut.

**Lgr22:** KE.7-9.1.3 "Vatten som lösningsmedel och transportör av ämnen, till exempel i mark, växter och människokroppen."

**Varför det funkar på iPad:** allt ryms på en skärm utan scroll i landskap och porträtt, svarskorten är 76 px höga, inga drag, ingen text som måste läsas för att förstå nästa steg (frågan läses upp), inga konton, ingen reklam, inga länkar ut.

**Kotten:** samma figur som i familjen, ritad i SVG, fem uttryck (glad, tanker, hejar, firar, nyfiken). Fel svar = Kotten funderar och ger en ny chans.

## Testplan (mätbar)

1. `node verify.cjs` = 0 fel: 15 uppgifter mot handskrivet facit, exakt ett rätt svar, svaret står aldrig i frågan, alla 54 röstfiler finns, ingen `speechSynthesis`, Lgr22-citatet ordagrant.
2. 0 px scroll (`scrollHeight-innerHeight`, `scrollWidth-innerWidth`) i 1024×768, 768×1024, 390×844 och 1440×900 efter att startskärmen stängts.
3. Alla synliga knappar ≥ 44 px i båda riktningarna.
4. En hel runda spelas: nivå 1 med äkta touch (`Input.dispatchTouchEvent`), nivå 2–3 med tryck; stjärnor, nivåövergångar och slutruta kontrolleras.
5. Felvägen: första felet → ledtråd, andra felet → rätt kort pulserar, ingen stjärna förlorad.
6. Minst en mp3 faktiskt begärd (`performance.getEntriesByType('resource')`), inte bara 200 på filen.
7. Kottens hörn (80×80 px uppe till vänster) tomt i start-, spel- och slutläge.
8. Kortbild 1200×900 från ett spelmoment, ingen pålagd text.
