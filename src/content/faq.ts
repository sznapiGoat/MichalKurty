export type FaqItem = { q: string; a: string };

/**
 * Questions are the ones that actually get asked on the phone. Answers stay
 * inside what the business really offers, anything unconfirmed is flagged.
 */
export const faqByService: Record<string, FaqItem[]> = {
  vodoinstalace: [
    {
      q: "Teče mi voda, co mám udělat, než přijedete?",
      a: "Zavřete hlavní uzávěr vody v bytě nebo v domě a pokud jde o teplou vodu, vypněte i ohřev. Pak mi zavolejte a pošlete fotku místa na WhatsApp. Z fotky většinou poznám, jestli si mám vzít konkrétní tvarovku, a nemusím jezdit dvakrát.",
    },
    {
      q: "Měnit staré ocelové trubky za plast, nebo za měď?",
      a: "Záleží na tom, kudy potrubí vede a co na něj navazuje. Plast je levnější a rychlejší na montáž, měď snese vyšší teploty a lépe se opravuje v úzkých místech. Na prohlídce vám řeknu, co dává smysl u vás, a proč.",
    },
    {
      q: "Uděláte i rozvody v celé novostavbě?",
      a: "Ano, rozvody studené i teplé vody dělám kompletně včetně přípravy pro zařizovací předměty. Domluvíme se dopředu na rozsahu a termínu, protože takové zakázky se plánují na několik dní.",
    },
    {
      q: "Sváříte i ocelové konstrukce a závěsy?",
      a: "Svařování dělám jako součást instalatérské práce, tedy na potrubí, závěsech a konstrukcích, které s rozvodem souvisí. Když potřebujete zámečnickou zakázku bez vazby na vodu nebo topení, řekneme si to rovnou po telefonu.",
    },
  ],
  "topeni-a-kotle": [
    {
      q: "Kotel hlásí nízký tlak, musíte hned přijet?",
      a: "Většinou ne. Dopuštění vody do soustavy zvládne většina lidí sama a po telefonu vám poradím, kde je plnicí ventil a na jaký tlak dopustit. Když tlak padá opakovaně, je někde netěsnost nebo vadná expanzní nádoba, a to už se přijedu podívat.",
    },
    {
      q: "Jak často má chodit servis kotle?",
      a: "Jednou ročně, ideálně na konci léta nebo v září, tedy než začne topná sezona. Prohlídka trvá zhruba dopoledne a ušetří většinu zimních výjezdů, které se dějí právě proto, že kotel celý rok nikdo neotevřel.",
    },
    {
      q: "Vyplatí se opravit starý kotel, nebo rovnou měnit?",
      a: "Řeknu vám to po diagnostice, ne dopředu. Rozhoduje cena dílu, stáří kotle a jestli je na něj ještě dostupné náhradní díly. Když oprava vyjde na podstatnou část ceny nového kotle, dává výměna smysl, jinak opravuju.",
    },
    {
      q: "Děláte i kotle na tuhá paliva?",
      a: "Ano, montuju je i opravuju. U kotlů na tuhá paliva navíc věnuju čas tomu, jak s kotlem topit, protože způsob přikládání ovlivní spotřebu víc než většina technických úprav. Revizi spalinové cesty ale dělá kominík, ta moji práci nenahrazuje.",
    },
  ],
  "tepelna-cerpadla": [
    {
      q: "Čerpadlo topí, ale účty rostou. Čím to je?",
      a: "Nejčastěji zaneseným výparníkem, nízkým průtokem v otopné soustavě nebo nastavením, které už neodpovídá tomu, jak dům žije. Technika bývá v pořádku. Při údržbě projdu obojí a ukážu vám naměřené hodnoty.",
    },
    {
      q: "Jak často se tepelné čerpadlo servisuje?",
      a: "Jednou za rok, ideálně na jaře nebo brzy na podzim mimo topnou špičku. Vyčistí se výparník, zkontroluje odvod kondenzátu, tlak v soustavě, expanzní nádoba a projdou se provozní hodnoty.",
    },
    {
      q: "Venkovní jednotka je hlučná, jde s tím něco dělat?",
      a: "Často ano. Někdy stačí dotáhnout uchycení nebo nastavit tišší noční režim, jindy jednotka stojí na místě, kde se zvuk odráží od zdi. Přijedu se podívat a řeknu vám, co je v možnostech a co ne.",
    },
    {
      q: "Sáhnete i do chladivového okruhu?",
      a: "Ne. Chladivový okruh smí otevřít jen držitel příslušného oprávnění, takže když je závada uvnitř okruhu, řeknu vám to a nebudu do něj zasahovat. Starám se o všechno ostatní: venkovní jednotku, otopnou soustavu, průtok, tlak a nastavení regulace, což je i to, kde se nejčastěji ztrácí výkon.",
    },
  ],
};
