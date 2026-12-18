/**
 * Purpose: Time the subtitles to the English narration recordings.
 * Context: Seconds are recording-local, measured by word alignment of the
 *   script against the recordings under `public/audio/narration/en/`.
 * Responsibility: Hold every subtitle line in every subtitle language.
 * Boundary: Lookup and language choice live in `subtitle-catalog.ts`.
 */

import type { NarrationSubtitles } from "./subtitle-catalog";

/**
 * The English text follows the script in `script/en.md`, not every slip of the
 * reading; the other languages translate these lines, so they keep this timing.
 */
export const EN_NARRATION_SUBTITLES: NarrationSubtitles = {
  prologue: [
    {
      atSeconds: 1.52,
      untilSeconds: 2.72,
      text: {
        en: "There you are.",
        de: "Da bist du ja.",
        fr: "Te voilà.",
      },
    },
    {
      atSeconds: 3.58,
      untilSeconds: 8.74,
      text: {
        en: "Look around, if you like. There's nothing to find.",
        de: "Sieh dich um, wenn du möchtest. Es gibt nichts zu finden.",
        fr: "Regarde autour de toi, si tu veux. Il n'y a rien à trouver.",
      },
    },
    {
      atSeconds: 11.9,
      untilSeconds: 14.22,
      text: {
        en: "This isn't an empty room.",
        de: "Das ist kein leerer Raum.",
        fr: "Ce n'est pas une pièce vide.",
      },
    },
    {
      atSeconds: 14.86,
      untilSeconds: 18.3,
      text: {
        en: "In front of you, air is moving.",
        de: "Vor dir bewegt sich Luft.",
        fr: "Devant toi, l'air se déplace.",
      },
    },
    {
      atSeconds: 18.3,
      untilSeconds: 20.34,
      text: {
        en: "Particles drifting.",
        de: "Partikel treiben umher.",
        fr: "Des particules dérivent.",
      },
    },
    {
      atSeconds: 20.34,
      untilSeconds: 29.2,
      text: {
        en: "This space is full with things happening — we simply don't perceive most of them.",
        de: "Dieser Raum ist voller Geschehen – wir nehmen das meiste davon nur nicht wahr.",
        fr: "Cet espace est plein de choses qui se passent — simplement, nous n'en percevons presque rien.",
      },
    },
    {
      atSeconds: 31.6,
      untilSeconds: 36.62,
      text: {
        en: "Think, for a moment, about what you call the world.",
        de: "Denk einen Moment darüber nach, was du Welt nennst.",
        fr: "Pense un instant à ce que tu appelles le monde.",
      },
    },
    {
      atSeconds: 36.62,
      untilSeconds: 40.9,
      text: {
        en: "Colour. Sound.",
        de: "Farbe. Klang.",
        fr: "La couleur. Le son.",
      },
    },
    {
      atSeconds: 41.72,
      untilSeconds: 44.68,
      text: {
        en: "The weight of things in your hand.",
        de: "Das Gewicht der Dinge in deiner Hand.",
        fr: "Le poids des choses dans ta main.",
      },
    },
    {
      atSeconds: 45.36,
      untilSeconds: 55.1,
      text: {
        en: "It feels like reality itself — complete, obvious, simply as it is.",
        de: "Es fühlt sich an wie die Wirklichkeit selbst – vollständig, offensichtlich, einfach so, wie sie ist.",
        fr: "Cela semble être la réalité même — complète, évidente, telle qu'elle est.",
      },
    },
    {
      atSeconds: 58.26,
      untilSeconds: 60.98,
      text: {
        en: "But none of it reaches you directly.",
        de: "Doch nichts davon erreicht dich direkt.",
        fr: "Mais rien de tout cela ne t'atteint directement.",
      },
    },
    {
      atSeconds: 61.7,
      untilSeconds: 65.24,
      text: {
        en: "You encounter the world through your senses.",
        de: "Du begegnest der Welt durch deine Sinne.",
        fr: "Tu rencontres le monde à travers tes sens.",
      },
    },
    {
      atSeconds: 66.26,
      untilSeconds: 72.36,
      text: {
        en: "What you experience is the world as your body is able to perceive it.",
        de: "Was du erlebst, ist die Welt, so wie dein Körper sie wahrnehmen kann.",
        fr: "Ce que tu vis, c'est le monde tel que ton corps est capable de le percevoir.",
      },
    },
  ],
  scent: [
    {
      atSeconds: 1.49,
      untilSeconds: 4.92,
      text: {
        en: "We treat smells as if they belong to things.",
        de: "Wir behandeln Gerüche, als gehörten sie zu den Dingen.",
        fr: "Nous traitons les odeurs comme si elles appartenaient aux choses.",
      },
    },
    {
      atSeconds: 5.78,
      untilSeconds: 10.56,
      text: {
        en: "The rose smells, the coffee smells.",
        de: "Die Rose duftet, der Kaffee duftet.",
        fr: "La rose sent, le café sent.",
      },
    },
    {
      atSeconds: 11.18,
      untilSeconds: 16.24,
      text: {
        en: "But once released, scent becomes part of the air itself.",
        de: "Doch einmal freigesetzt, wird ein Duft Teil der Luft selbst.",
        fr: "Mais une fois libérée, l'odeur fait partie de l'air lui-même.",
      },
    },
    {
      atSeconds: 17.08,
      untilSeconds: 21.96,
      text: {
        en: "It's a cloud that moves, breaks apart, reassembles,",
        de: "Eine Wolke, die wandert, zerfällt, sich neu formt",
        fr: "C'est un nuage qui se déplace, se défait, se recompose,",
      },
    },
    {
      atSeconds: 21.96,
      untilSeconds: 26.0,
      text: {
        en: "gets dragged across the room by the wind.",
        de: "und vom Wind durch den Raum gezogen wird.",
        fr: "emporté à travers la pièce par le vent.",
      },
    },
    {
      atSeconds: 27.86,
      untilSeconds: 35.06,
      text: {
        en: "To an animal that navigates by smell, air is not emptiness.",
        de: "Für ein Tier, das sich am Geruch orientiert, ist Luft keine Leere.",
        fr: "Pour un animal qui s'oriente à l'odeur, l'air n'est pas du vide.",
      },
    },
    {
      atSeconds: 35.6,
      untilSeconds: 42.72,
      text: {
        en: "It's a landscape of plumes and currents — a map redrawn every second.",
        de: "Sie ist eine Landschaft aus Duftfahnen und Strömungen – eine Karte, jede Sekunde neu gezeichnet.",
        fr: "C'est un paysage de panaches et de courants — une carte redessinée chaque seconde.",
      },
    },
  ],
  echo: [
    {
      atSeconds: 0.34,
      untilSeconds: 2.36,
      text: {
        en: "Hey, did you catch the bat?",
        de: "Hey, hast du die Fledermaus gesehen?",
        fr: "Hé, tu as vu la chauve-souris ?",
      },
    },
    {
      atSeconds: 3.98,
      untilSeconds: 7.5,
      text: {
        en: "Let's give this world some bat-like context.",
        de: "Geben wir dieser Welt etwas Fledermaus-Kontext.",
        fr: "Donnons à ce monde un contexte de chauve-souris.",
      },
    },
    {
      atSeconds: 8.06,
      untilSeconds: 9.88,
      text: {
        en: "Near and far.",
        de: "Nah und fern.",
        fr: "Près et loin.",
      },
    },
    {
      atSeconds: 10.5,
      untilSeconds: 14.22,
      text: {
        en: "Distance, shape, space.",
        de: "Entfernung, Form, Raum.",
        fr: "Distance, forme, espace.",
      },
    },
    {
      atSeconds: 15.4,
      untilSeconds: 24.08,
      text: {
        en: "A world where the first question isn't what is that — but how far is that?",
        de: "Eine Welt, in der die erste Frage nicht lautet: Was ist das? – sondern: Wie weit ist das?",
        fr: "Un monde où la première question n'est pas « qu'est-ce que c'est ? » — mais « à quelle distance ? »",
      },
    },
  ],
  motion: [
    {
      atSeconds: 0.43,
      untilSeconds: 5.02,
      text: {
        en: "Did you see the insects? Now follow your own attention.",
        de: "Hast du die Insekten gesehen? Folge jetzt deiner eigenen Aufmerksamkeit.",
        fr: "Tu as vu les insectes ? Suis maintenant ta propre attention.",
      },
    },
    {
      atSeconds: 5.12,
      untilSeconds: 10.84,
      text: {
        en: "It jumps toward anything that stirs in the sky.",
        de: "Sie springt zu allem, was sich am Himmel regt.",
        fr: "Elle bondit vers tout ce qui bouge dans le ciel.",
      },
    },
    {
      atSeconds: 11.16,
      untilSeconds: 13.56,
      text: {
        en: "You can hardly help it.",
        de: "Du kannst kaum anders.",
        fr: "Tu n'y peux presque rien.",
      },
    },
    {
      atSeconds: 15.46,
      untilSeconds: 19.76,
      text: {
        en: "For many animals, what holds still is nearly invisible.",
        de: "Für viele Tiere ist das, was stillhält, beinahe unsichtbar.",
        fr: "Pour beaucoup d'animaux, ce qui reste immobile est presque invisible.",
      },
    },
    {
      atSeconds: 19.96,
      untilSeconds: 23.24,
      text: {
        en: "What twitches is everything.",
        de: "Was zuckt, ist alles.",
        fr: "Ce qui tressaille est tout.",
      },
    },
    {
      atSeconds: 23.94,
      untilSeconds: 29.48,
      text: {
        en: "A frog, for example, can starve beside a pile of dead flies,",
        de: "Ein Frosch kann zum Beispiel neben einem Haufen toter Fliegen verhungern",
        fr: "Une grenouille, par exemple, peut mourir de faim à côté d'un tas de mouches mortes,",
      },
    },
    {
      atSeconds: 29.48,
      untilSeconds: 34.34,
      text: {
        en: "yet snap at anything that moves.",
        de: "und doch nach allem schnappen, was sich bewegt.",
        fr: "et pourtant happer tout ce qui bouge.",
      },
    },
    {
      atSeconds: 36.1,
      untilSeconds: 41.1,
      text: {
        en: "For the frog, the motionless isn't an object at all.",
        de: "Für den Frosch ist das Regungslose gar kein Gegenstand.",
        fr: "Pour la grenouille, l'immobile n'est pas du tout un objet.",
      },
    },
    {
      atSeconds: 42.02,
      untilSeconds: 46.98,
      text: {
        en: "Only the living, the flickering, is real.",
        de: "Nur das Lebendige, das Flackernde, ist wirklich.",
        fr: "Seul le vivant, le vacillant, est réel.",
      },
    },
  ],
  thermal: [
    {
      atSeconds: 0.77,
      untilSeconds: 2.12,
      text: {
        en: "Do you sense this?",
        de: "Spürst du das?",
        fr: "Tu le sens ?",
      },
    },
    {
      atSeconds: 2.98,
      untilSeconds: 8.08,
      text: {
        en: "Some snakes have organs just below the eyes — small pits,",
        de: "Manche Schlangen haben Organe direkt unter den Augen – kleine Gruben,",
        fr: "Certains serpents ont des organes juste sous les yeux — de petites fossettes,",
      },
    },
    {
      atSeconds: 8.08,
      untilSeconds: 13.42,
      text: {
        en: "lined with membrane so thin it registers heat.",
        de: "ausgekleidet mit einer Membran, so dünn, dass sie Wärme registriert.",
        fr: "tapissées d'une membrane si fine qu'elle capte la chaleur.",
      },
    },
    {
      atSeconds: 14.94,
      untilSeconds: 19.66,
      text: {
        en: "The signal runs into the same part of the brain that handles vision.",
        de: "Das Signal läuft in denselben Teil des Gehirns, der das Sehen verarbeitet.",
        fr: "Le signal rejoint la partie du cerveau qui traite la vision.",
      },
    },
    {
      atSeconds: 20.8,
      untilSeconds: 23.12,
      text: {
        en: "There, it merges.",
        de: "Dort verschmilzt es.",
        fr: "Là, il se fond.",
      },
    },
    {
      atSeconds: 24.24,
      untilSeconds: 28.04,
      text: {
        en: "You can now also see the prey.",
        de: "Jetzt kannst auch du die Beute sehen.",
        fr: "Toi aussi, tu peux maintenant voir la proie.",
      },
    },
    {
      atSeconds: 28.52,
      untilSeconds: 37.92,
      text: {
        en: "Because being alive means giving off heat, and heat cannot keep a secret.",
        de: "Denn lebendig sein heißt, Wärme abzugeben, und Wärme kann kein Geheimnis bewahren.",
        fr: "Car être vivant, c'est dégager de la chaleur, et la chaleur ne garde aucun secret.",
      },
    },
  ],
  magnetic: [
    {
      atSeconds: 1.02,
      untilSeconds: 6.26,
      text: {
        en: "Some ways to see the world are almost impossible to imagine.",
        de: "Manche Arten, die Welt zu sehen, kann man sich kaum vorstellen.",
        fr: "Certaines façons de voir le monde sont presque impossibles à imaginer.",
      },
    },
    {
      atSeconds: 8.28,
      untilSeconds: 14.44,
      text: {
        en: "Migratory birds fly thousands of kilometres south to overwinter.",
        de: "Zugvögel fliegen Tausende Kilometer nach Süden, um zu überwintern.",
        fr: "Les oiseaux migrateurs parcourent des milliers de kilomètres vers le sud pour hiverner.",
      },
    },
    {
      atSeconds: 15.16,
      untilSeconds: 19.28,
      text: {
        en: "No map. No one to show them the way.",
        de: "Keine Karte. Niemand, der ihnen den Weg zeigt.",
        fr: "Pas de carte. Personne pour leur montrer le chemin.",
      },
    },
    {
      atSeconds: 20.14,
      untilSeconds: 23.74,
      text: {
        en: "Yet they find it anyway —",
        de: "Und doch finden sie ihn –",
        fr: "Et pourtant ils le trouvent —",
      },
    },
    {
      atSeconds: 23.74,
      untilSeconds: 29.62,
      text: {
        en: "in part because they can sense the magnetic field of the Earth.",
        de: "unter anderem, weil sie das Magnetfeld der Erde spüren können.",
        fr: "en partie parce qu'ils perçoivent le champ magnétique de la Terre.",
      },
    },
    {
      atSeconds: 30.92,
      untilSeconds: 35.82,
      text: {
        en: "Some researchers think that certain birds can almost see it.",
        de: "Manche Forschende glauben, dass bestimmte Vögel es beinahe sehen können.",
        fr: "Certains chercheurs pensent que certains oiseaux peuvent presque le voir.",
      },
    },
    {
      atSeconds: 36.32,
      untilSeconds: 46.64,
      text: {
        en: "As a kind of shimmer, a tint laid over everything, showing them where north is.",
        de: "Als eine Art Schimmer, ein Farbton über allem, der ihnen zeigt, wo Norden ist.",
        fr: "Comme une sorte de miroitement, une teinte posée sur tout, qui leur montre le nord.",
      },
    },
  ],
  finale: [
    {
      atSeconds: 1.72,
      untilSeconds: 4.78,
      text: {
        en: "Look at what happens when it's all here at once.",
        de: "Sieh, was passiert, wenn alles auf einmal da ist.",
        fr: "Regarde ce qui se passe quand tout est là en même temps.",
      },
    },
    {
      atSeconds: 5.74,
      untilSeconds: 8.84,
      text: {
        en: "Depth. Motion. The magnetic field.",
        de: "Tiefe. Bewegung. Das Magnetfeld.",
        fr: "La profondeur. Le mouvement. Le champ magnétique.",
      },
    },
    {
      atSeconds: 8.84,
      untilSeconds: 12.92,
      text: {
        en: "The scent moving through all of it.",
        de: "Der Duft, der sich durch all das bewegt.",
        fr: "L'odeur qui traverse tout cela.",
      },
    },
    {
      atSeconds: 13.72,
      untilSeconds: 19.22,
      text: {
        en: "And suddenly, you begin to see connections that were invisible before.",
        de: "Und plötzlich siehst du Zusammenhänge, die vorher unsichtbar waren.",
        fr: "Et soudain, tu commences à voir des liens qui étaient invisibles.",
      },
    },
    {
      atSeconds: 19.22,
      untilSeconds: 22.52,
      text: {
        en: "One sense gives context to another.",
        de: "Ein Sinn gibt dem anderen Kontext.",
        fr: "Un sens donne du contexte à un autre.",
      },
    },
    {
      atSeconds: 22.52,
      untilSeconds: 29.9,
      text: {
        en: "What seemed separate at first, becomes part of the same world.",
        de: "Was zuerst getrennt schien, wird Teil derselben Welt.",
        fr: "Ce qui semblait séparé devient partie du même monde.",
      },
    },
    {
      atSeconds: 31.3,
      untilSeconds: 36.1,
      text: {
        en: "For a moment — you become many.",
        de: "Für einen Moment – wirst du viele.",
        fr: "Pour un instant — tu deviens multiple.",
      },
    },
    {
      atSeconds: 38.52,
      untilSeconds: 42.74,
      text: {
        en: "But slowly — do you feel it?",
        de: "Doch langsam – spürst du es?",
        fr: "Mais peu à peu — tu le sens ?",
      },
    },
    {
      atSeconds: 43.96,
      untilSeconds: 48.44,
      text: {
        en: "Is it becoming too much for you?",
        de: "Wird es dir zu viel?",
        fr: "Est-ce que cela devient trop pour toi ?",
      },
    },
    {
      atSeconds: 48.82,
      untilSeconds: 51.6,
      text: {
        en: "Too much world at once?",
        de: "Zu viel Welt auf einmal?",
        fr: "Trop de monde à la fois ?",
      },
    },
    {
      atSeconds: 53.28,
      untilSeconds: 57.62,
      text: {
        en: "You may just have wondered why no animal lives like this.",
        de: "Vielleicht hast du dich gerade gefragt, warum kein Tier so lebt.",
        fr: "Tu t'es peut-être demandé pourquoi aucun animal ne vit ainsi.",
      },
    },
    {
      atSeconds: 58.2,
      untilSeconds: 64.06,
      text: {
        en: "With all senses. It sounds like an advantage.",
        de: "Mit allen Sinnen. Es klingt wie ein Vorteil.",
        fr: "Avec tous les sens. Cela ressemble à un avantage.",
      },
    },
    {
      atSeconds: 65.56,
      untilSeconds: 73.36,
      text: {
        en: "Perhaps it would be. Or perhaps there is a reason evolution never took that path.",
        de: "Vielleicht wäre es das. Oder es gibt einen Grund, warum die Evolution diesen Weg nie ging.",
        fr: "Peut-être le serait-ce. Ou peut-être y a-t-il une raison pour laquelle l'évolution n'a jamais pris ce chemin.",
      },
    },
    {
      atSeconds: 73.36,
      untilSeconds: 83.0,
      text: {
        en: "Every sense demands something of a being — nerves, energy, brain power.",
        de: "Jeder Sinn verlangt einem Wesen etwas ab – Nerven, Energie, Rechenleistung des Gehirns.",
        fr: "Chaque sens exige quelque chose d'un être — des nerfs, de l'énergie, du cerveau.",
      },
    },
    {
      atSeconds: 83.0,
      untilSeconds: 86.72,
      text: {
        en: "And above all: attention.",
        de: "Und vor allem: Aufmerksamkeit.",
        fr: "Et surtout : de l'attention.",
      },
    },
    {
      atSeconds: 86.72,
      untilSeconds: 89.98,
      text: {
        en: "But where is the limit?",
        de: "Doch wo liegt die Grenze?",
        fr: "Mais où est la limite ?",
      },
    },
    {
      atSeconds: 91.72,
      untilSeconds: 95.54,
      text: {
        en: "Would perceiving more bring us closer to reality?",
        de: "Würde mehr Wahrnehmung uns der Wirklichkeit näherbringen?",
        fr: "Percevoir davantage nous rapprocherait-il de la réalité ?",
      },
    },
    {
      atSeconds: 97.14,
      untilSeconds: 102.48,
      text: {
        en: "Or would it simply leave us with too much of it?",
        de: "Oder würde sie uns einfach zu viel davon lassen?",
        fr: "Ou nous en laisserait-il simplement trop ?",
      },
    },
  ],
  return: [
    {
      atSeconds: 0.23,
      untilSeconds: 2.16,
      text: {
        en: "The space looks empty again.",
        de: "Der Raum wirkt wieder leer.",
        fr: "L'espace semble de nouveau vide.",
      },
    },
    {
      atSeconds: 3.18,
      untilSeconds: 5.94,
      text: {
        en: "But you know better now.",
        de: "Aber jetzt weißt du es besser.",
        fr: "Mais maintenant, tu sais.",
      },
    },
    {
      atSeconds: 7.88,
      untilSeconds: 11.92,
      text: {
        en: "None of what you saw has gone anywhere.",
        de: "Nichts von dem, was du gesehen hast, ist verschwunden.",
        fr: "Rien de ce que tu as vu n'a disparu.",
      },
    },
    {
      atSeconds: 16.04,
      untilSeconds: 21.68,
      text: {
        en: "We tend to mistake what we perceive for the whole world.",
        de: "Wir halten das, was wir wahrnehmen, leicht für die ganze Welt.",
        fr: "Nous prenons volontiers ce que nous percevons pour le monde entier.",
      },
    },
    {
      atSeconds: 23.1,
      untilSeconds: 28.48,
      text: {
        en: "But what you call your reality isn't all there is.",
        de: "Doch was du deine Wirklichkeit nennst, ist nicht alles, was es gibt.",
        fr: "Mais ce que tu appelles ta réalité n'est pas tout ce qui existe.",
      },
    },
    {
      atSeconds: 29.9,
      untilSeconds: 33.72,
      text: {
        en: "It's a beautiful, vital glimpse.",
        de: "Es ist ein schöner, lebendiger Ausschnitt.",
        fr: "C'est un aperçu, beau et vital.",
      },
    },
    {
      atSeconds: 33.72,
      untilSeconds: 37.16,
      text: {
        en: "One among countless others.",
        de: "Einer unter unzähligen anderen.",
        fr: "Un parmi d'innombrables autres.",
      },
    },
    {
      atSeconds: 39.64,
      untilSeconds: 44.16,
      text: {
        en: "Look around one last time, before you go back.",
        de: "Sieh dich ein letztes Mal um, bevor du zurückgehst.",
        fr: "Regarde autour de toi une dernière fois, avant de repartir.",
      },
    },
    {
      atSeconds: 46.12,
      untilSeconds: 48.06,
      text: {
        en: "Only air.",
        de: "Nur Luft.",
        fr: "Rien que l'air.",
      },
    },
    {
      atSeconds: 49.7,
      untilSeconds: 51.56,
      text: {
        en: "Only wind.",
        de: "Nur Wind.",
        fr: "Rien que le vent.",
      },
    },
    {
      atSeconds: 52.94,
      untilSeconds: 54.82,
      text: {
        en: "Only white.",
        de: "Nur Weiß.",
        fr: "Rien que le blanc.",
      },
    },
    {
      atSeconds: 57.82,
      untilSeconds: 64.16,
      text: {
        en: "And everything else — just underneath.",
        de: "Und alles andere – gleich darunter.",
        fr: "Et tout le reste — juste en dessous.",
      },
    },
  ],
};
