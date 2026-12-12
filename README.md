# Vattnets väg – lösningsmedel och transportör

Följ vattnet från glaset, genom marken och in i kroppen. Tryck på svaret som stämmer – rätt svar förklarar varför.

![Vattnets väg – lösningsmedel och transportör](public/kort.png)

**Spela:** https://vattnetsvag.skolappar.org · **På Skolappar:** [skolappar.org/app/vattnetsvag](https://www.skolappar.org/app/vattnetsvag) · öppen källkod (MIT)

## Om appen

Vattnets väg tränar kemi åk 7–9, punkten KE.7-9.1.3: vatten som lösningsmedel och transportör av ämnen i mark, växter och människokroppen. Tre nivåer med fem uppgifter i varje. Nivå 1 handlar om vad som löser sig i vatten: salt och socker löses upp medan sand och olja inte gör det, syre från luften löses i vattnet och fisken andas det, och varmt vatten löser mer socker än kallt. Nivå 2 följer droppen genom marken och växten: rötterna tar upp vatten och lösta mineraler, vattnet går upp genom stjälken till bladen och avdunstar, och miljögifter som löser sig kan följa med grundvattnet. Nivå 3 handlar om kroppen: blodet består till största delen av vatten, transportera socker och syre till cellerna, njurarna renar blodet och vattnet lämnar kroppen som urin, svett och utandning.

Varje fråga står skriven och läses upp med förinspelad röst. Rätt svar ger en förklaring som också läses upp, och scenen ändras så att det syns vad som hänt (partiklarna sprider sig i vattnet, droppen rör sig uppåt). Ett fel kostar ingen stjärna: första felet ger en ledtråd, andra felet låter rätt svar pulsera. 15 frågor, 15 stjärnor, inga konton, ingen reklam, inga länkar ut och inga uppgifter om barn. Alla bilder ritas i koden.

## Läroplanen

Vattnets väg följer Lgr22 och tränar det här centrala innehållet:

- **Kemi, åk 7–9 – Kemin i naturen, i samhället och i människokroppen:** Vatten som lösningsmedel och transportör av ämnen, till exempel i mark, växter och människokroppen. (KE.7-9.1.3)

## Om Skolappar

Vattnets väg är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Vattnets väg körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
