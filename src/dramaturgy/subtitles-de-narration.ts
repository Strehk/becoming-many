/**
 * Purpose: Time the subtitles to the German narration recordings.
 * Context: Seconds are recording-local, measured by word alignment of the
 *   script against the recordings under `public/audio/narration/de/`.
 * Responsibility: Hold every subtitle line in every subtitle language.
 * Boundary: Lookup and language choice live in `subtitle-catalog.ts`.
 */

import type { NarrationSubtitles } from "./subtitle-catalog";

/**
 * The German text follows the script in `script/de.md`, not every slip of the
 * reading; the other languages translate these lines, so they keep this timing.
 */
export const DE_NARRATION_SUBTITLES: NarrationSubtitles = {
  prologue: [
    {
      atSeconds: 0.0,
      untilSeconds: 2.18,
      text: {
        en: "There you are.",
        de: "Da bist du ja.",
        fr: "Te voilà.",
      },
    },
    {
      atSeconds: 2.62,
      untilSeconds: 5.8,
      text: {
        en: "Feel free to look around, if you like.",
        de: "Sieh dich gerne um, wenn du möchtest.",
        fr: "Regarde autour de toi, si tu veux.",
      },
    },
    {
      atSeconds: 6.4,
      untilSeconds: 8.82,
      text: {
        en: "There isn't much to discover yet.",
        de: "Es gibt noch nicht viel zu entdecken.",
        fr: "Il n'y a pas encore grand-chose à découvrir.",
      },
    },
    {
      atSeconds: 10.42,
      untilSeconds: 14.12,
      text: {
        en: "But this space is by no means empty.",
        de: "Doch dieser Raum ist keineswegs leer.",
        fr: "Mais cet espace n'est pas du tout vide.",
      },
    },
    {
      atSeconds: 15.26,
      untilSeconds: 17.62,
      text: {
        en: "In front of you, air is moving.",
        de: "Vor dir bewegt sich Luft.",
        fr: "Devant toi, l'air se déplace.",
      },
    },
    {
      atSeconds: 18.14,
      untilSeconds: 20.54,
      text: {
        en: "Particles drift about.",
        de: "Partikel treiben umher.",
        fr: "Des particules dérivent.",
      },
    },
    {
      atSeconds: 21.48,
      untilSeconds: 26.24,
      text: {
        en: "This place is full of things happening —",
        de: "Dieser Ort ist voller Dinge, die geschehen –",
        fr: "Ce lieu est plein de choses qui se passent —",
      },
    },
    {
      atSeconds: 26.24,
      untilSeconds: 29.38,
      text: {
        en: "we just don't perceive most of them.",
        de: "wir nehmen die meisten davon nur nicht wahr.",
        fr: "simplement, nous n'en percevons presque rien.",
      },
    },
    {
      atSeconds: 30.32,
      untilSeconds: 36.58,
      text: {
        en: "Pause for a moment and think about what the world is to you.",
        de: "Halte kurz inne und denke darüber nach, was die Welt für dich ist.",
        fr: "Arrête-toi un instant et pense à ce qu'est le monde pour toi.",
      },
    },
    {
      atSeconds: 39.94,
      untilSeconds: 41.96,
      text: {
        en: "Colour? Sound?",
        de: "Farbe? Klang?",
        fr: "La couleur ? Le son ?",
      },
    },
    {
      atSeconds: 42.66,
      untilSeconds: 46.18,
      text: {
        en: "The weight of objects in your hand?",
        de: "Das Gewicht von Gegenständen in deiner Hand?",
        fr: "Le poids des objets dans ta main ?",
      },
    },
    {
      atSeconds: 47.3,
      untilSeconds: 55.26,
      text: {
        en: "It feels like reality itself — simply as it is,",
        de: "Sie fühlt sich an wie die Wirklichkeit selbst – einfach so, wie sie ist,",
        fr: "Il semble être la réalité même — simplement tel qu'il est,",
      },
    },
    {
      atSeconds: 56.12,
      untilSeconds: 59.98,
      text: {
        en: "taking place, existing.",
        de: "stattfindet, existiert.",
        fr: "qui a lieu, qui existe.",
      },
    },
    {
      atSeconds: 61.74,
      untilSeconds: 64.72,
      text: {
        en: "You encounter the world through your senses.",
        de: "Du begegnest der Welt durch deine Sinne.",
        fr: "Tu rencontres le monde à travers tes sens.",
      },
    },
    {
      atSeconds: 65.0,
      untilSeconds: 71.12,
      text: {
        en: "What you perceive is the world as your body is able to perceive it.",
        de: "Was du wahrnimmst, ist die Welt, so wie dein Körper sie wahrnehmen kann.",
        fr: "Ce que tu perçois, c'est le monde tel que ton corps peut le percevoir.",
      },
    },
  ],
  scent: [
    {
      atSeconds: 0.0,
      untilSeconds: 5.5,
      text: {
        en: "We often think of smells as something that belongs to things themselves.",
        de: "Wir betrachten Gerüche oft als etwas, das zu den Dingen selbst gehört.",
        fr: "Nous considérons souvent les odeurs comme quelque chose qui appartient aux choses elles-mêmes.",
      },
    },
    {
      atSeconds: 5.82,
      untilSeconds: 10.7,
      text: {
        en: "The rose smells sweet. The coffee smells sweet.",
        de: "Die Rose duftet. Der Kaffee duftet.",
        fr: "La rose embaume. Le café embaume.",
      },
    },
    {
      atSeconds: 12.0,
      untilSeconds: 17.86,
      text: {
        en: "But as soon as a scent is released, it becomes part of the air itself.",
        de: "Doch sobald ein Geruch sich löst, wird er Teil der Luft selbst.",
        fr: "Mais dès qu'une odeur se libère, elle fait partie de l'air lui-même.",
      },
    },
    {
      atSeconds: 18.36,
      untilSeconds: 22.02,
      text: {
        en: "A cloud that wanders, breaks apart,",
        de: "Eine Wolke, die wandert, auseinanderbricht,",
        fr: "Un nuage qui erre, se défait,",
      },
    },
    {
      atSeconds: 22.02,
      untilSeconds: 25.92,
      text: {
        en: "reshapes itself and is carried through the space by the wind.",
        de: "sich neu formt und vom Wind durch den Raum getragen wird.",
        fr: "se recompose et que le vent porte à travers l'espace.",
      },
    },
    {
      atSeconds: 27.46,
      untilSeconds: 35.46,
      text: {
        en: "To an animal that finds its way by smell, air is not emptiness.",
        de: "Für ein Tier, das sich über Gerüche orientiert, ist Luft keine Leere.",
        fr: "Pour un animal qui s'oriente à l'odeur, l'air n'est pas du vide.",
      },
    },
    {
      atSeconds: 36.13,
      untilSeconds: 42.22,
      text: {
        en: "It is a landscape of scent plumes and currents — a map",
        de: "Sie ist eine Landschaft aus Duftfahnen und Strömungen – eine Karte,",
        fr: "C'est un paysage de panaches et de courants — une carte",
      },
    },
    {
      atSeconds: 42.22,
      untilSeconds: 46.7,
      text: {
        en: "redrawn every second.",
        de: "die jede Sekunde neu gezeichnet wird.",
        fr: "redessinée chaque seconde.",
      },
    },
  ],
  echo: [
    {
      atSeconds: 0.24,
      untilSeconds: 3.42,
      text: {
        en: "Did you notice the bat?",
        de: "Hast du die Fledermaus bemerkt?",
        fr: "As-tu remarqué la chauve-souris ?",
      },
    },
    {
      atSeconds: 3.42,
      untilSeconds: 8.52,
      text: {
        en: "Let's look at this world through a bat's eyes for once.",
        de: "Lass uns diese Welt einmal aus den Augen einer Fledermaus betrachten.",
        fr: "Regardons ce monde, pour une fois, avec les yeux d'une chauve-souris.",
      },
    },
    {
      atSeconds: 9.94,
      untilSeconds: 15.38,
      text: {
        en: "Near, far, shape and space.",
        de: "Nähe, Ferne, Form und Raum.",
        fr: "Près, loin, forme et espace.",
      },
    },
    {
      atSeconds: 16.48,
      untilSeconds: 22.88,
      text: {
        en: "A world in which the first question isn't “What is that?”,",
        de: "Eine Welt, in der die erste Frage nicht „Was ist das?“ lautet,",
        fr: "Un monde où la première question n'est pas « Qu'est-ce que c'est ? »,",
      },
    },
    {
      atSeconds: 23.36,
      untilSeconds: 28.48,
      text: {
        en: "but “How far away is it from me?”",
        de: "sondern „Wie weit ist es von mir entfernt?“",
        fr: "mais « À quelle distance de moi est-ce ? »",
      },
    },
  ],
  motion: [
    {
      atSeconds: 0.0,
      untilSeconds: 3.18,
      text: {
        en: "Did you see the insects?",
        de: "Hast du die Insekten gesehen?",
        fr: "As-tu vu les insectes ?",
      },
    },
    {
      atSeconds: 3.18,
      untilSeconds: 6.52,
      text: {
        en: "Now follow your own attention.",
        de: "Folge jetzt deiner eigenen Aufmerksamkeit.",
        fr: "Suis maintenant ta propre attention.",
      },
    },
    {
      atSeconds: 7.82,
      untilSeconds: 13.22,
      text: {
        en: "Does it leap like a frog's — towards anything that stirs in the sky?",
        de: "Springt sie wie die eines Frosches – zu allem, was sich am Himmel regt?",
        fr: "Bondit-elle comme celle d'une grenouille — vers tout ce qui bouge dans le ciel ?",
      },
    },
    {
      atSeconds: 14.48,
      untilSeconds: 16.64,
      text: {
        en: "It can hardly help it.",
        de: "Sie kann kaum anders.",
        fr: "Elle n'y peut presque rien.",
      },
    },
    {
      atSeconds: 19.12,
      untilSeconds: 24.88,
      text: {
        en: "For many animals, what holds still is nearly invisible.",
        de: "Für viele Tiere ist das, was stillhält, beinahe unsichtbar.",
        fr: "Pour beaucoup d'animaux, ce qui reste immobile est presque invisible.",
      },
    },
    {
      atSeconds: 24.88,
      untilSeconds: 30.88,
      text: {
        en: "What twitches draws all the attention.",
        de: "Was zuckt, zieht die ganze Aufmerksamkeit auf sich.",
        fr: "Ce qui tressaille attire toute l'attention.",
      },
    },
    {
      atSeconds: 32.4,
      untilSeconds: 36.7,
      text: {
        en: "A frog can starve beside a pile of dead flies",
        de: "Ein Frosch etwa kann neben einem Haufen toter Fliegen verhungern",
        fr: "Une grenouille peut mourir de faim à côté d'un tas de mouches mortes",
      },
    },
    {
      atSeconds: 36.7,
      untilSeconds: 40.94,
      text: {
        en: "and still snap at anything that moves.",
        de: "und doch nach allem schnappen, was sich bewegt.",
        fr: "et pourtant happer tout ce qui bouge.",
      },
    },
    {
      atSeconds: 42.02,
      untilSeconds: 47.44,
      text: {
        en: "For it, the motionless fades into the background.",
        de: "Für ihn tritt das Regungslose in den Hintergrund.",
        fr: "Pour elle, l'immobile passe à l'arrière-plan.",
      },
    },
    {
      atSeconds: 47.44,
      untilSeconds: 57.26,
      text: {
        en: "The living, the flickering, on the other hand, draws its attention.",
        de: "Das Lebendige, das Flackernde dagegen zieht seine Aufmerksamkeit auf sich.",
        fr: "Le vivant, le vacillant, au contraire, attire son attention.",
      },
    },
  ],
  thermal: [
    {
      atSeconds: 0.0,
      untilSeconds: 2.12,
      text: {
        en: "Do you sense that?",
        de: "Spürst du das?",
        fr: "Tu le sens ?",
      },
    },
    {
      atSeconds: 2.76,
      untilSeconds: 9.34,
      text: {
        en: "Some snakes have special organs just below their eyes — small pits,",
        de: "Einige Schlangen haben direkt unter ihren Augen besondere Organe – kleine Gruben,",
        fr: "Certains serpents ont des organes particuliers juste sous les yeux — de petites fossettes,",
      },
    },
    {
      atSeconds: 9.34,
      untilSeconds: 16.24,
      text: {
        en: "lined with a membrane so thin that it registers thermal radiation.",
        de: "ausgekleidet mit einer so dünnen Membran, dass sie Wärmestrahlung registriert.",
        fr: "tapissées d'une membrane si fine qu'elle capte le rayonnement thermique.",
      },
    },
    {
      atSeconds: 17.08,
      untilSeconds: 21.12,
      text: {
        en: "The signal reaches the same area of the brain",
        de: "Das Signal gelangt in denselben Bereich des Gehirns,",
        fr: "Le signal atteint la même région du cerveau",
      },
    },
    {
      atSeconds: 21.12,
      untilSeconds: 27.4,
      text: {
        en: "that also processes visual information, and merges with it there.",
        de: "der auch visuelle Informationen verarbeitet, und verschmilzt dort mit ihnen.",
        fr: "qui traite aussi les informations visuelles, et s'y fond avec elles.",
      },
    },
    {
      atSeconds: 28.32,
      untilSeconds: 33.74,
      text: {
        en: "Now you, too, can make out the prey.",
        de: "Jetzt kannst auch du die Beute erkennen.",
        fr: "Toi aussi, tu peux maintenant distinguer la proie.",
      },
    },
    {
      atSeconds: 35.51,
      untilSeconds: 39.3,
      text: {
        en: "Because to live is to give off heat.",
        de: "Denn Leben heißt, Wärme abzugeben.",
        fr: "Car vivre, c'est dégager de la chaleur.",
      },
    },
    {
      atSeconds: 39.91,
      untilSeconds: 43.92,
      text: {
        en: "And heat cannot be hidden.",
        de: "Und Wärme lässt sich nicht verbergen.",
        fr: "Et la chaleur ne se cache pas.",
      },
    },
  ],
  magnetic: [
    {
      atSeconds: 6.14,
      untilSeconds: 9.52,
      text: {
        en: "Some ways of perceiving the world we can hardly imagine.",
        de: "Manche Arten, die Welt wahrzunehmen, können wir uns kaum vorstellen.",
        fr: "Certaines façons de percevoir le monde nous sont presque inimaginables.",
      },
    },
    {
      atSeconds: 9.52,
      untilSeconds: 16.64,
      text: {
        en: "Migratory birds fly thousands of kilometres south to spend the winter there.",
        de: "Zugvögel fliegen Tausende Kilometer nach Süden, um dort zu überwintern.",
        fr: "Les oiseaux migrateurs parcourent des milliers de kilomètres vers le sud pour y passer l'hiver.",
      },
    },
    {
      atSeconds: 16.64,
      untilSeconds: 21.2,
      text: {
        en: "Without a map. No one to show them the way.",
        de: "Ohne Karte. Niemand, der ihnen den Weg zeigt.",
        fr: "Sans carte. Personne pour leur montrer le chemin.",
      },
    },
    {
      atSeconds: 22.02,
      untilSeconds: 26.28,
      text: {
        en: "And yet they find it — partly",
        de: "Und doch finden sie ihn – unter anderem,",
        fr: "Et pourtant ils le trouvent — notamment",
      },
    },
    {
      atSeconds: 26.28,
      untilSeconds: 31.3,
      text: {
        en: "because they can perceive the Earth's magnetic field.",
        de: "weil sie das Magnetfeld der Erde wahrnehmen können.",
        fr: "parce qu'ils perçoivent le champ magnétique de la Terre.",
      },
    },
    {
      atSeconds: 33.48,
      untilSeconds: 39.34,
      text: {
        en: "Some researchers suspect that certain birds can almost see it.",
        de: "Einige Forschende vermuten, dass bestimmte Vögel es beinahe sehen können.",
        fr: "Certains chercheurs supposent que certains oiseaux peuvent presque le voir.",
      },
    },
    {
      atSeconds: 39.8,
      untilSeconds: 48.34,
      text: {
        en: "As a kind of shimmer, a veil over everything that shows them where north lies.",
        de: "Als eine Art Schimmer, einen Schleier über allem, der ihnen zeigt, wo Norden liegt.",
        fr: "Comme une sorte de miroitement, un voile sur toute chose, qui leur montre où est le nord.",
      },
    },
  ],
  finale: [
    {
      atSeconds: 0.56,
      untilSeconds: 5.79,
      text: {
        en: "See what happens when suddenly everything is here at once.",
        de: "Sieh, was passiert, wenn plötzlich alles gleichzeitig da ist.",
        fr: "Regarde ce qui se passe quand soudain tout est là en même temps.",
      },
    },
    {
      atSeconds: 5.79,
      untilSeconds: 9.32,
      text: {
        en: "Depth. Motion. The Earth's magnetic field.",
        de: "Tiefe. Bewegung. Das Erdmagnetfeld.",
        fr: "La profondeur. Le mouvement. Le champ magnétique terrestre.",
      },
    },
    {
      atSeconds: 9.32,
      untilSeconds: 14.22,
      text: {
        en: "The scent moving through all of it.",
        de: "Der Geruch, der sich durch all das hindurchbewegt.",
        fr: "L'odeur qui traverse tout cela.",
      },
    },
    {
      atSeconds: 14.22,
      untilSeconds: 19.96,
      text: {
        en: "And suddenly you recognise connections that were invisible before.",
        de: "Und plötzlich erkennst du Zusammenhänge, die vorher unsichtbar waren.",
        fr: "Et soudain, tu reconnais des liens qui étaient invisibles.",
      },
    },
    {
      atSeconds: 20.77,
      untilSeconds: 24.18,
      text: {
        en: "One sense gives context to another.",
        de: "Ein Sinn gibt dem anderen Kontext.",
        fr: "Un sens donne du contexte à un autre.",
      },
    },
    {
      atSeconds: 24.18,
      untilSeconds: 30.46,
      text: {
        en: "What seemed separate before becomes part of the same world.",
        de: "Was zuvor getrennt erschien, wird Teil derselben Welt.",
        fr: "Ce qui semblait séparé devient partie du même monde.",
      },
    },
    {
      atSeconds: 31.08,
      untilSeconds: 36.8,
      text: {
        en: "For a moment — you become many.",
        de: "Für einen Moment – wirst du viele.",
        fr: "Pour un instant — tu deviens multiple.",
      },
    },
    {
      atSeconds: 38.9,
      untilSeconds: 43.26,
      text: {
        en: "But slowly — what do you feel?",
        de: "Doch langsam – was spürst du?",
        fr: "Mais peu à peu — que ressens-tu ?",
      },
    },
    {
      atSeconds: 44.66,
      untilSeconds: 46.42,
      text: {
        en: "Is it becoming too much for you?",
        de: "Wird es dir zu viel?",
        fr: "Est-ce que cela devient trop pour toi ?",
      },
    },
    {
      atSeconds: 47.02,
      untilSeconds: 50.12,
      text: {
        en: "Too much world at once?",
        de: "Zu viel Welt auf einmal?",
        fr: "Trop de monde à la fois ?",
      },
    },
    {
      atSeconds: 52.32,
      untilSeconds: 56.76,
      text: {
        en: "Perhaps you have already wondered why there is no animal",
        de: "Möglicherweise hast du dich schon gefragt, warum es kein Tier gibt,",
        fr: "Tu t'es peut-être déjà demandé pourquoi il n'existe aucun animal",
      },
    },
    {
      atSeconds: 56.76,
      untilSeconds: 61.34,
      text: {
        en: "that lives exactly like this. With every sense imaginable.",
        de: "das genau so lebt. Mit allen erdenklichen Sinnen.",
        fr: "qui vive exactement ainsi. Avec tous les sens imaginables.",
      },
    },
    {
      atSeconds: 62.02,
      untilSeconds: 64.26,
      text: {
        en: "It sounds like an advantage.",
        de: "Es klingt wie ein Vorteil.",
        fr: "Cela ressemble à un avantage.",
      },
    },
    {
      atSeconds: 65.94,
      untilSeconds: 68.18,
      text: {
        en: "Perhaps it would be.",
        de: "Vielleicht wäre es das.",
        fr: "Peut-être le serait-ce.",
      },
    },
    {
      atSeconds: 68.66,
      untilSeconds: 71.34,
      text: {
        en: "Or perhaps there is a reason",
        de: "Oder vielleicht gibt es einen Grund,",
        fr: "Ou peut-être y a-t-il une raison",
      },
    },
    {
      atSeconds: 71.34,
      untilSeconds: 75.84,
      text: {
        en: "why evolution never took this path.",
        de: "warum die Evolution diesen Weg nie genommen hat.",
        fr: "pour laquelle l'évolution n'a jamais pris ce chemin.",
      },
    },
    {
      atSeconds: 77.16,
      untilSeconds: 84.18,
      text: {
        en: "Every sense demands something of a body — nerves, energy, mental resources.",
        de: "Jeder Sinn verlangt einem Körper etwas ab – Nerven, Energie, mentale Ressourcen.",
        fr: "Chaque sens exige quelque chose d'un corps — des nerfs, de l'énergie, des ressources mentales.",
      },
    },
    {
      atSeconds: 84.18,
      untilSeconds: 89.24,
      text: {
        en: "And above all: attention.",
        de: "Und vor allem: Aufmerksamkeit.",
        fr: "Et surtout : de l'attention.",
      },
    },
    {
      atSeconds: 90.92,
      untilSeconds: 93.58,
      text: {
        en: "But where is the limit?",
        de: "Doch wo liegt die Grenze?",
        fr: "Mais où est la limite ?",
      },
    },
    {
      atSeconds: 94.46,
      untilSeconds: 99.36,
      text: {
        en: "Would perceiving more bring us closer to reality?",
        de: "Würde uns mehr wahrzunehmen näher an die Realität bringen?",
        fr: "Percevoir davantage nous rapprocherait-il de la réalité ?",
      },
    },
    {
      atSeconds: 100.14,
      untilSeconds: 106.28,
      text: {
        en: "Or would it simply leave us with too much of it?",
        de: "Oder würde es uns einfach mit zu viel davon zurücklassen?",
        fr: "Ou nous en laisserait-il simplement trop ?",
      },
    },
  ],
  return: [
    {
      atSeconds: 1.0,
      untilSeconds: 3.42,
      text: {
        en: "The space seems empty again.",
        de: "Der Raum scheint wieder leer.",
        fr: "L'espace semble de nouveau vide.",
      },
    },
    {
      atSeconds: 3.42,
      untilSeconds: 7.06,
      text: {
        en: "But now you know better.",
        de: "Aber nun weißt du es besser.",
        fr: "Mais maintenant, tu sais.",
      },
    },
    {
      atSeconds: 7.06,
      untilSeconds: 11.66,
      text: {
        en: "The depth, the motion, the magnetic field, the scents.",
        de: "Die Tiefe, die Bewegung, das Magnetfeld, die Gerüche.",
        fr: "La profondeur, le mouvement, le champ magnétique, les odeurs.",
      },
    },
    {
      atSeconds: 12.14,
      untilSeconds: 14.26,
      text: {
        en: "None of it has disappeared.",
        de: "Nichts davon ist verschwunden.",
        fr: "Rien de tout cela n'a disparu.",
      },
    },
    {
      atSeconds: 16.32,
      untilSeconds: 22.66,
      text: {
        en: "We tend to take what we perceive for the only world.",
        de: "Wir neigen dazu, das, was wir wahrnehmen, für die einzige Welt zu halten.",
        fr: "Nous avons tendance à prendre ce que nous percevons pour le seul monde.",
      },
    },
    {
      atSeconds: 23.5,
      untilSeconds: 30.36,
      text: {
        en: "But what you call reality isn't all that exists.",
        de: "Doch was du Realität nennst, ist nicht alles, was existiert.",
        fr: "Mais ce que tu appelles réalité n'est pas tout ce qui existe.",
      },
    },
    {
      atSeconds: 31.78,
      untilSeconds: 34.08,
      text: {
        en: "It is a glimpse.",
        de: "Es ist ein Ausschnitt.",
        fr: "C'est un aperçu.",
      },
    },
    {
      atSeconds: 34.08,
      untilSeconds: 42.84,
      text: {
        en: "A limited, beautiful, vital glimpse.",
        de: "Ein begrenzter, wunderschöner, lebenswichtiger Ausschnitt.",
        fr: "Un aperçu limité, magnifique, vital.",
      },
    },
    {
      atSeconds: 43.94,
      untilSeconds: 49.36,
      text: {
        en: "One of countless others.",
        de: "Einer von unzähligen anderen.",
        fr: "Un parmi d'innombrables autres.",
      },
    },
    {
      atSeconds: 51.04,
      untilSeconds: 56.38,
      text: {
        en: "Look around one last time, before you return.",
        de: "Sieh dich noch ein letztes Mal um, bevor du zurückkehrst.",
        fr: "Regarde autour de toi une dernière fois, avant de repartir.",
      },
    },
    {
      atSeconds: 57.94,
      untilSeconds: 64.42,
      text: {
        en: "Just air, wind, white.",
        de: "Bloß Luft, Wind, Weiß.",
        fr: "Rien que l'air, le vent, le blanc.",
      },
    },
    {
      atSeconds: 64.42,
      untilSeconds: 72.7,
      text: {
        en: "And everything else — just underneath.",
        de: "Und alles andere – gleich darunter.",
        fr: "Et tout le reste — juste en dessous.",
      },
    },
  ],
};
