/* Vattnets väg – data och ALL text appen säger, inklusive ihopsatta meningar.
   generate.py läser filen med node och plockar ut exakt samma strängar som appen
   talar, så varje mening får en mp3-fil. Lgr22 KE.7-9.1.3. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var nivaer = [
    {
      namn: 'I glaset',
      scen: 'glas',
      intro: 'Nivå 1. I glaset. Vilka ämnen löser sig i vatten?',
      fel1: 'Inte riktigt. Tänk på vad som händer när du rör om i ett glas vatten.',
      uppgifter: [
        { q: 'Vilket ämne löser sig i vattnet?', svar: ['Salt', 'Sand', 'Grus'], ratt: 0,
          bra: 'Rätt! Saltkornen delar sig i små partiklar som sprids i hela vattnet. Det kallas att saltet löser sig.',
          fel2: 'Salt löser sig. Sand och grus sjunker till botten och blir kvar där.' },
        { q: 'Vilket ämne löser sig i vattnet?', svar: ['Olja', 'Socker', 'Plastbit'], ratt: 1,
          bra: 'Rätt! Socker löser sig i vatten. Olja lägger sig som ett lager ovanpå, och plast löser sig inte alls.',
          fel2: 'Socker löser sig. Olja flyter ovanpå vattnet och plast blir kvar som den är.' },
        { q: 'Vad händer med saltet när det har löst sig?', svar: ['Det sprids som små partiklar i vattnet', 'Det försvinner helt', 'Det blir sand'], ratt: 0,
          bra: 'Rätt! Partiklarna finns kvar, men de är så små och spridda att du inte ser dem. Smakar du på vattnet känner du dem.',
          fel2: 'Saltet försvinner inte. Partiklarna sprids i vattnet – därför smakar vattnet salt.' },
        { q: 'Vilket syre andas fisken i vattnet?', svar: ['Syre som är löst i vattnet', 'Syre som ligger som bubblor på botten', 'Syre som fisken gör själv'], ratt: 0,
          bra: 'Rätt! Syre från luften löser sig i vattnet, och fisken tar upp det genom gälarna.',
          fel2: 'Fisken tar upp syre som är löst i vattnet, inte bubblor. Syret kommer från luften ovanför ytan.' },
        { q: 'I vilket vatten löser sig mest socker?', svar: ['I varmt vatten', 'I kallt vatten', 'I is'], ratt: 0,
          bra: 'Rätt! Varmt vatten kan lösa mer socker än kallt vatten. Därför går det lättare att röra ut socker i varmt vatten.',
          fel2: 'Varmt vatten löser mer socker än kallt. Prova att röra ut socker i varmt och i kallt vatten.' }
      ]
    },
    {
      namn: 'I marken',
      scen: 'mark',
      intro: 'Nivå 2. I marken och i växten. Vart tar vattnet vägen?',
      fel1: 'Inte riktigt. Följ droppen: regn, mark, rot, stjälk, blad.',
      uppgifter: [
        { q: 'Vad tar växten upp ur markvattnet?', svar: ['Vatten och lösta mineraler', 'Sandkorn', 'Luft'], ratt: 0,
          bra: 'Rätt! Rötterna tar upp vatten och mineraler som är lösta i vattnet. Sandkorn är för stora.',
          fel2: 'Växten tar upp vatten och mineraler som är lösta i vattnet. Sandkorn kommer inte in i rötterna.' },
        { q: 'Vart tar vattnet vägen inne i växten?', svar: ['Upp genom stjälken till bladen', 'Ner tillbaka till rötterna', 'Det stannar i roten'], ratt: 0,
          bra: 'Rätt! Vattnet går upp genom stjälkens rör till bladen, där det behövs vid fotosyntesen.',
          fel2: 'Vattnet går uppåt: rot, stjälk, blad. I bladen används det och avdunstar.' },
        { q: 'Vad händer med vattnet som når bladen?', svar: ['Det avdunstar genom bladen', 'Det blir socker', 'Det fryser'], ratt: 0,
          bra: 'Rätt! Vattnet avdunstar genom små öppningar i bladen. Det kallas transpiration.',
          fel2: 'Vattnet avdunstar genom bladens öppningar. Socker bildas av vatten och koldioxid, men vattnet försvinner som ånga.' },
        { q: 'Varför kan vatten transportera ämnen i marken?', svar: ['Många ämnen löser sig i vattnet', 'Vattnet är tungt', 'Vattnet är kallt'], ratt: 0,
          bra: 'Rätt! Eftersom många ämnen löser sig i vatten kan vattnet bära dem med sig genom marken.',
          fel2: 'Vatten kan transportera ämnen därför att många ämnen löser sig i det.' },
        { q: 'Vad kan hända om miljögifter hamnar i markvattnet?', svar: ['De sprids med vattnet till grundvattnet', 'De stannar alltid där de spilldes', 'De försvinner av sig själva'], ratt: 0,
          bra: 'Rätt! Lösta ämnen följer med vattnet ner till grundvattnet och kan spridas långt från platsen där de kom ut.',
          fel2: 'Miljögifter som löser sig följer med vattnet ner till grundvattnet och kan spridas vidare.' }
      ]
    },
    {
      namn: 'I kroppen',
      scen: 'kropp',
      intro: 'Nivå 3. I kroppen. Vattnet är kroppens transportmedel.',
      fel1: 'Inte riktigt. Tänk på vad blodet bär med sig och hur kroppen blir av med vatten.',
      uppgifter: [
        { q: 'Vad består blodet till största delen av?', svar: ['Vatten', 'Socker', 'Salt'], ratt: 0,
          bra: 'Rätt! Blodplasma består till största delen av vatten. I vattnet är näringsämnen och avfall lösta.',
          fel2: 'Blodet består till största delen av vatten. Socker och salt finns i blodet, men bara lösta i vattnet.' },
        { q: 'Vad transporterar blodet till cellerna?', svar: ['Socker och syre', 'Sand och grus', 'Luftbubblor'], ratt: 0,
          bra: 'Rätt! Socker och syre transporteras med blodet till cellerna, som använder dem för att få energi.',
          fel2: 'Blodet transporterar socker och syre till cellerna. Syret sitter i de röda blodkropparna.' },
        { q: 'Vilket organ renar blodet från avfall?', svar: ['Njurarna', 'Hjärtat', 'Lungorna'], ratt: 0,
          bra: 'Rätt! Njurarna filtrerar blodet. Avfallet lämnar kroppen som urin.',
          fel2: 'Njurarna renar blodet och bildar urin. Hjärtat pumpar och lungorna tar upp syre.' },
        { q: 'Hur lämnar vattnet kroppen?', svar: ['Genom urin, svett och utandning', 'Bara genom urin', 'Bara genom huden'], ratt: 0,
          bra: 'Rätt! Vatten lämnar kroppen på tre sätt: som urin, som svett och som vattenånga i utandningsluften.',
          fel2: 'Vatten lämnar kroppen genom urin, svett och utandning – inte bara på ett sätt.' },
        { q: 'Varför blir man törstig när man svettas mycket?', svar: ['Kroppen har förlorat vatten och behöver fylla på', 'Kroppen har fått för mycket vatten', 'Kroppen behöver socker'], ratt: 0,
          bra: 'Rätt! När du svettas förlorar kroppen vatten. Törstsignalen säger till dig att dricka och fylla på igen.',
          fel2: 'Du blir törstig därför att kroppen har förlorat vatten när du svettats. Drick och fyll på.' }
      ]
    }
  ];

  var FRASER = {
    start: 'Vattnets väg. Följ vattnet från glaset, genom marken och in i kroppen.',
    klarniva: 'Nivån är klar! Nu går vi vidare.',
    klar: 'Alla nivåer är klara! Du kan mycket om vatten som lösningsmedel och transportör.',
    fel2allm: 'Nu lyser rätt svar. Läs förklaringen och fortsätt.'
  };

  G.VV = {
    nivaer: nivaer,
    FRASER: FRASER,
    ANTAL: nivaer.reduce(function (a, n) { return a + n.uppgifter.length; }, 0),
    fraga: function (u) { return u.q; },
    bra: function (u) { return u.bra; },
    fel2: function (u) { return u.fel2; }
  };
})();
