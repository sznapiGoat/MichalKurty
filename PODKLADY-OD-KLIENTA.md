# Podklady a otázky pro Michala Kurtyho

Web je postavený tak, aby šel ukázat bez prázdných míst. To ale znamená, že na
několika místech stojí na rozumném odhadu, ne na potvrzeném údaji. Tenhle
soubor je seznam všeho, co je potřeba potvrdit nebo dodat, než web půjde
naostro.

Nic z toho neblokuje demo. Všechno z toho blokuje spuštění.

---

## 1. Dojezd, nutné potvrdit

**Stav:** na webu je uvedeno „Znojmo a okolí" s dovětkem „Vzdálenější zakázky po
domluvě".

**Proč se ptám:** současný web si protiřečí. V jedné sekci stojí, že pracujete
„ve Znojmě i po celé České republice", v jiné „ve Znojmě a okolí". To jsou dvě
hodně různá tvrzení. Zvolil jsem to užší, protože nemůže nikoho zklamat, ale je
to moje volba, ne vaše slovo.

**Co potřebuju:** kolik kilometrů od Znojma reálně jezdíte? Jestli existuje
hranice, za kterou už výjezd nedává smysl, řekněme ji rovnou. Pomůže to i ve
vyhledávání, protože podle toho se dá web navázat na konkrétní obce.

**Kde se to projeví:** hero na úvodní straně, sekce „Kdo přijede", stránky
`/o-nas` a `/kontakt`, a strukturovaná data `areaServed`, která čte Google.

---

## 2. Ceny, nutné dodat

**Stav:** ceník neuvádí žádná čísla. Tabulka říká, co se účtuje a na jakém
základě (za výjezd, za hodinu, za běžný metr, podle rozsahu), a doplňuje, že
konkrétní cenu řeknete po telefonu nebo po prohlídce.

**Proč se ptám:** nechtěl jsem vymýšlet čísla, která by za vás potom někdo
vymáhal. Prázdný ceník s vysvětlením je poctivější než vymyšlený.

**Co potřebuju:** buď sazby doplnit, nebo potvrdit, že je zveřejňovat nechcete.
Obojí je legitimní. Řada řemeslníků ceny záměrně nezveřejňuje.

Konkrétně by stačilo:

- výjezd ve Znojmě, jednorázová částka
- výjezd mimo Znojmo, sazba za kilometr nebo pásma
- hodinová sazba
- příplatek za práci mimo pracovní dobu (večery, víkendy, svátky)
- orientační ceny u nejčastějších úkonů: výměna baterie, prohlídka kotle před
  sezonou, roční údržba tepelného čerpadla

**Kde se to projeví:** stránka `/cenik`. Tabulka je připravená tak, že jakmile
se doplní první číslo, sloupec s cenou se sám objeví. Není potřeba nic
přeprogramovávat, jen doplnit hodnoty v `src/content/pricing.ts`.

---

## 3. Oprávnění a certifikace, nutné doložit

**Stav:** web netvrdí, že máte jakékoliv oprávnění. U plynu i u chladivového
okruhu je naopak napsáno, že do toho, na co člověk oprávnění nemá, se nemá
sahat, a že vám to rovnou řeknete.

**Proč se ptám:** oprávnění pro plynová zařízení a certifikace od výrobců kotlů
jsou u téhle profese jeden z nejsilnějších důvodů, proč si někdo vybere právě
vás. Kdyby je člověk měl a neuvedl je, přišel by o zakázky. Vymýšlet je ale
nejde.

**Co potřebuju:** čísla a rozsah oprávnění, případně certifikáty od výrobců
kotlů nebo tepelných čerpadel, se kterými pracujete. Klidně vyfoceným
dokladem.

**Kde se to projeví:** stránka `/o-nas` dostane řádek s doklady, servisní
stránky dostanou odstavec o tom, co konkrétně smíte dělat.

---

## 4. Fotky z realizací, nutné dodat

**Stav:** na webu je devět fotek z fotobanky Pexels. Licence Pexels umožňuje
komerční použití bez uvádění autora, takže právně je to v pořádku a stejným
způsobem je řešený i současný web.

**Proč se ptám:** fotky z fotobanky dělají web hezký, ale nedělají ho
důvěryhodný. U živnostníka, kterého si člověk vybírá podle toho, jestli mu
věří, je jedna rozmazaná fotka vlastní práce z mobilu cennější než deset
dokonalých z fotobanky.

**Co potřebuju:** cokoliv, co máte v telefonu. Ideálně dvojice před a po.
Nejužitečnější by byly:

- vyměněné rozvody vody, nejlépe záběr starého potrubí i nového
- kotel před výměnou a po výměně
- venkovní jednotka tepelného čerpadla
- rozvody v rozdělané koupelně
- svařovaný spoj
- **fotka vás při práci**, i kdyby ji dělal kolega na mobil

Ta poslední je nejdůležitější. Web říká „pracuju sám, telefon zvedám já", a
zatím u toho není vidět žádný obličej.

**Kde se to projeví:** galerie na `/reference`, úvodní strana, hlavičky
servisních stránek. Fotky se vyměňují v `src/content/references.ts` a
`src/content/services.ts`, kód se měnit nemusí.

Poznámky ke dvěma konkrétním fotkám:

- Na snímku technika u venkovní jednotky je vidět logo výrobce Carrier. Až
  budou vlastní fotky, tahle by měla jít pryč jako první.
- Na stránce `/o-nas` je u vašeho textu fotka řemeslníka s vrtačkou. Není na ní
  vidět obličej, takže netvrdí, že jste to vy, ale čtenář si to spojí. Tahle
  fotka existuje jen proto, že zatím není vaše. Vyměňte ji za sebe, i kdyby to
  byl mobilní snímek u rozdělané práce.

---

## 5. Jak dlouho v oboru děláte

**Stav:** web nikde neuvádí počet let ani počet zakázek.

**Proč se ptám:** v obchodním rejstříku je vaše živnost zapsaná od 31. ledna
2025. To ale nic neříká o tom, jak dlouho řemeslo děláte, protože předtím jste
mohl léta pracovat u někoho jiného. Napsat na web „patnáct let praxe" bych mohl
jen na základě toho, co mi řeknete.

**Co potřebuju:** od kdy se řemeslu věnujete, ať už na sebe nebo pro někoho.
Jestli je to hodně let, patří to na web nahoru. Jestli je to krátce, nechme to
být a stavějme na tom, že telefon zvedáte vy a práci děláte vy, což je věc,
kterou velké firmy nabídnout neumí.

---

## 6. Pracovní doba

**Stav:** na `/kontakt` stojí „Kdykoliv. Když nezvednu, jsem u zakázky a ozvu se
hned, jak to půjde."

**Proč se ptám:** vymýšlet otevírací dobu živnostníkovi nedává smysl a nechtěl
jsem na web napsat časy, které pak nebudete dodržovat. Tohle znění nic
neslibuje a je pravdivé.

**Co potřebuju:** jestli existuje doba, kdy si výslovně nepřejete volat, řekněme
to. A jestli děláte havarijní výjezdy o víkendech nebo v noci, to naopak patří
na web hodně viditelně, protože to je věc, za kterou lidé rádi zaplatí víc.

---

## 7. Věci, které by webu pomohly, ale nejsou nutné

**Google recenze.** Máte profil na Google? U řemeslníka je hodnocení nejsilnější
argument, jaký na web můžete dát, silnější než jakýkoliv text, který napíšu já.
Když profil existuje, recenze se dají na web vytáhnout.

**Stránky pro okolní obce.** Až bude jasný dojezd, dávají smysl krátké stránky
typu „vodoinstalatér Hodonice" nebo „servis kotlů Dobšice". Konkurence na
takové dotazy bývá v malých obcích nulová a přivádí to zakázky. Bez potvrzeného
dojezdu by to ale byla vymyšlená území.

**Kontaktní formulář.** Web ho záměrně nemá, protože vaši zákazníci volají nebo
píšou na WhatsApp přímo z vyhledávání. Doplnit se dá kdykoliv.

---

## Kde to v kódu žije

| Co | Soubor |
| --- | --- |
| Telefon, e-mail, adresa, IČO, dojezd | `src/lib/site.ts` |
| Texty služeb, fotky u služeb | `src/content/services.ts` |
| Ceník | `src/content/pricing.ts` |
| Reference a jejich fotky | `src/content/references.ts` |
| Časté dotazy | `src/content/faq.ts` |
| Fotky | `public/fotky/` |

Obsah je schválně oddělený od kódu, takže tyhle soubory jde upravovat bez
zásahu do komponent. Až bude web hotový, dá se tahle vrstva vyměnit za redakční
systém, aniž by se předělával vzhled.
