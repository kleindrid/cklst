export type InkScript = 'kr-brush' | 'kr-pen' | 'sv' | 'fr';

export interface MarginWord {
  id: string;
  word: string;
  script: InkScript;
  gloss: string;
  side: 'left' | 'right';
  verticalOffset: number;
  rotate: number;
  tone: 'sumi' | 'indigo' | 'slate';
}

export interface ChatMessage {
  id: string;
  sender: string;
  direction: 'sent' | 'received';
  text: string;
  imageSrc?: string;
  imageAlt?: string;
  draft?: boolean;
  meta?: string;
}

export interface LetterSideContent {
  languageLabel: string;
  flipButtonLabel: string;
  paragraphs: string[];
  closing: string;
  signature: string;
}

export type PassageContentBlock =
  | {
      type: 'paragraph';
      text: string;
      variant?: 'normal' | 'call-status';
    }
  | {
      type: 'chat';
      messages: ChatMessage[];
    }
  | {
      type: 'divider';
      label?: string;
    }
  | {
      type: 'drawing';
      src: string;
      alt: string;
      caption?: string;
    }
  | {
      type: 'letter';
      korean: LetterSideContent;
      english: LetterSideContent;
    };

export interface StoryPassage {
  id: string;
  blocks: PassageContentBlock[];
  marginWords: MarginWord[];
}

export interface SingleStory {
  title: string;
  subtitle: string;
  pages: StoryPassage[][];
}

export const STORY: SingleStory = {
  title: 'Right here waiting.',
  subtitle: '<3',
  pages: [
    [
      {
        id: 'passage-1',
        blocks: [
          { type: 'paragraph', text: '"I thought it would be easier."' },
          {
            type: 'paragraph',
            text: "Caliste spent his days thinking about what he could have done differently, but the truth was he couldn't control it. Just accept it.",
          },
          {
            type: 'paragraph',
            text: 'The days broke and ended the same way—nothing was terribly wrong, just different. Caliste realized he had a bit of a hard time with changes, mostly because everyone else seemed not to care much. To him, though, it made a difference. A huge difference',
          },
          {
            type: 'paragraph',
            text: "It just wasn't the same. Would it ever be?",
          },
        ],
        marginWords: [
          {
            id: 'mw-1',
            word: '여백',
            script: 'kr-brush',
            gloss: 'yeobaek — the quiet beauty of empty space',
            side: 'left',
            verticalOffset: 22,
            rotate: -4,
            tone: 'indigo',
          },
          {
            id: 'mw-2',
            word: 'vemod',
            script: 'sv',
            gloss: 'tender, quiet wistfulness',
            side: 'right',
            verticalOffset: 66,
            rotate: 3,
            tone: 'slate',
          },
        ],
      },
      {
        id: 'passage-2',
        blocks: [
          { type: 'divider', label: 'Earlier memory' },
          {
            type: 'paragraph',
            text: "On Caliste’s monitor, the game was already half-lost but someone in the room was laughing hard enough to ruin his focus. Martin was leaning back in his chair with one hand off the mouse, translating a single, Korean word from Canna into a joke so absurd that Caliste nearly dropped his headset. Beside them, Canna hadn't moved a muscle, his face completely blank save for the tiny, quiet curve at the corner of his mouth as he nudged a half-empty soda can toward Martin’s elbow.",
          },
          {
            type: 'paragraph',
            text: 'Caliste’s shoulders shook with a real laugh.',
          },
          {
            type: 'paragraph',
            text: 'To Caliste, eighteen had felt like stepping onto a moving train that somehow belonged to him—and there, he had been cherished and led by two people who made him smile. Both of them looked so emotionally unshakeable that Caliste had quietly envied them from the very first week, hoping a fraction of their weight would settle into his own ribs.',
          },
          {
            type: 'paragraph',
            text: 'He wanted to be that, feel that.',
          },
          {
            type: 'paragraph',
            text: "Caliste made a silent wish that the clock on the wall would break. He didn't know any life different from this one—and he didn't want to learn.",
          },
        ],
        marginWords: [
          {
            id: 'mw-3',
            word: '소확행',
            script: 'kr-pen',
            gloss: 'sohwakhaeng — small, certain happiness',
            side: 'right',
            verticalOffset: 24,
            rotate: 3,
            tone: 'indigo',
          },
          {
            id: 'mw-4',
            word: 'smultronställe',
            script: 'sv',
            gloss: 'a cherished place of peace',
            side: 'left',
            verticalOffset: 68,
            rotate: -3,
            tone: 'sumi',
          },
        ],
      },
      {
        id: 'passage-3',
        blocks: [
          {
            type: 'paragraph',
            text: 'Yet the cruelest part of wanting someone else’s weight is discovering how ribs actually work. Ache. If he could just keep enough of them lodged beneath his heart, nothing could ever pry them loose. Not a roster swap. Not a contract. Not an continent.',
          },
          {
            type: 'paragraph',
            text: '"Closing chapters." Bullshit. Caliste couldn\'t accept that. Why do cycles start just to end—after all, they\'re called cycles, right? They\'re supposed to start over.',
          },
          {
            type: 'paragraph',
            text: 'Well. It might actually make sense.',
          },
          { type: 'divider', label: 'March in Berlin' },
          {
            type: 'paragraph',
            text: "March had begun and the weather was finally a little milder, though it was still freezing in Berlin—at least it wasn't snowing anymore. Caliste stepped into a bookshop near the office before heading back from his break to grab something to eat.",
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'm1',
                sender: 'liste',
                direction: 'sent',
                text: 'look at this cover lmao',
                meta: '✓',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'Caliste took photos of dozens of books just to unwind; he wanted to send him a message, anything at all. He missed that kind of contact. The photo sat in the chat with a tiny gray clock beside it, then a single check mark.',
          },
        ],
        marginWords: [
          {
            id: 'mw-5',
            word: '그리움',
            script: 'kr-brush',
            gloss: 'geurium — tender, lingering longing',
            side: 'left',
            verticalOffset: 24,
            rotate: -3,
            tone: 'indigo',
          },
          {
            id: 'mw-6',
            word: 'dépaysement',
            script: 'fr',
            gloss: 'the disorientation of being far from what feels like home',
            side: 'right',
            verticalOffset: 70,
            rotate: 2,
            tone: 'indigo',
          },
        ],
      },
      {
        id: 'passage-4',
        blocks: [
          {
            type: 'paragraph',
            text: 'Hours passed. Caliste went back to where he was supposed to be and, at first, managed to distract himself for a few more hours, but every time he even glanced at his phone, he felt a wild, shameful sadness. He knew very well he was begging for attention, that he couldn\'t go without that validation any longer, but my god, was it really that hard to reply?',
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'm2',
                sender: 'tin',
                direction: 'received',
                text: 'sorry, just saw this.',
              },
              {
                id: 'm3',
                sender: 'tin',
                direction: 'received',
                text: 'is that a real title or AI lol',
              },
              {
                id: 'm4',
                sender: 'liste',
                direction: 'sent',
                text: 'real. left it on the shelf anyway',
              },
              {
                id: 'm5',
                sender: 'liste',
                direction: 'sent',
                text: 'nobody here got the joke anyway',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'The chat window stayed open for a few more minutes. Caliste was waiting for a reply that never came, hoping that Martin would strike up a conversation, be there like before. Take care of him like always.',
          },
          {
            type: 'paragraph',
            text: "It just wasn't real for Caliste, right? In his eyes, everyone else was completely fine and settled, and he had to pretend he was, too. Smile and act like everyone else, all the time.",
          },
          {
            type: 'paragraph',
            text: 'Deep down Caliste knew how pathetic it was.',
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'm6',
                sender: 'liste',
                direction: 'sent',
                text: "how's the new place?",
                draft: true,
                meta: 'deleted',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'He typed and deleted it. Too needy. Martin had already told him about the new place a month ago.',
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'm7',
                sender: 'liste',
                direction: 'sent',
                text: 'btw did you ever finish that show we were watching?',
              },
            ],
          },
        ],
        marginWords: [
          {
            id: 'mw-7',
            word: '잔상',
            script: 'kr-pen',
            gloss: 'jansang — an afterimage lingering',
            side: 'right',
            verticalOffset: 24,
            rotate: 4,
            tone: 'slate',
          },
          {
            id: 'mw-8',
            word: 'stillhet',
            script: 'sv',
            gloss: 'deep, undisturbed stillness',
            side: 'left',
            verticalOffset: 64,
            rotate: -3,
            tone: 'sumi',
          },
        ],
      },
      {
        id: 'passage-5',
        blocks: [
          {
            type: 'paragraph',
            text: 'Nothing.',
          },
          {
            type: 'paragraph',
            text: 'It was already past nine pm when his phone finally rang.',
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'm8',
                sender: 'tin',
                direction: 'received',
                text: 'aaah I completely forgot about that',
              },
              {
                id: 'm9',
                sender: 'tin',
                direction: 'received',
                text: 'been so slammed lately',
              },
              {
                id: 'm10',
                sender: 'tin',
                direction: 'received',
                text: "I'll have to catch up properly soon tho, promise",
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'Soon.',
          },
          {
            type: 'paragraph',
            text: 'It was such a safe, polite word meaning; maybe, someday, I will think about it. Maybe someday I will think about it.',
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'm11',
                sender: 'liste',
                direction: 'sent',
                text: 'yeah for sure, no rush',
              },
              {
                id: 'm12',
                sender: 'liste',
                direction: 'sent',
                text: 'hope everything is good there too.',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'A single word popped up at the bottom of the screen.',
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'm13',
                sender: 'tin',
                direction: 'received',
                text: 'talk later',
              },
            ],
          },
          {
            type: 'paragraph',
            text: "Then the little green dot next to Martin's name faded out.",
          },
          {
            type: 'paragraph',
            text: 'Caliste shoved the phone back into his pocket and pressed his forehead lightly against the cool pillow.',
          },
        ],
        marginWords: [
          {
            id: 'mw-9',
            word: 'éphémère',
            script: 'fr',
            gloss: 'lasting only for a fleeting moment',
            side: 'left',
            verticalOffset: 26,
            rotate: -2,
            tone: 'indigo',
          },
          {
            id: 'mw-10',
            word: 'skymning',
            script: 'sv',
            gloss: 'blue dusk between evening and night',
            side: 'right',
            verticalOffset: 68,
            rotate: 3,
            tone: 'slate',
          },
        ],
      },
      {
        id: 'passage-6',
        blocks: [
          { type: 'divider', label: 'Another evening' },
          {
            type: 'chat',
            messages: [
              {
                id: 'm14',
                sender: 'liste',
                direction: 'sent',
                text: 'pizza tonight?',
              },
              {
                id: 'm16',
                sender: 'canna',
                direction: 'received',
                text: 'i need euros',
                imageSrc: `${import.meta.env.BASE_URL}assets/aistudio/image_1de77f08.png`,
                imageAlt: 'Cat holding out an empty wallet',
              },
              {
                id: 'm17',
                sender: 'liste',
                direction: 'sent',
                text: 'sent you!',
              },
            ],
          },
          {
            type: 'paragraph',
            text: "Canna arrived nearly two hours later carrying a hot pizza box, and Caliste asked if the pizzeria had really been that packed. The two sat down and ate in silence, away from everyone else specifically so they wouldn't have to share. Caliste still found it fascinating how Canna ate tiny bite by tiny bite, yet still put away a lot.",
          },
          {
            type: 'paragraph',
            text: 'Caliste watched them take another minuscule bite, chewing methodically while staring at a peeling corner of the cardboard lid.',
          },
          {
            type: 'paragraph',
            text: 'Canna finally said, wiping a crumb from their thumb. "I stopped to look at cat."',
          },
          {
            type: 'paragraph',
            text: '"Of course you did."',
          },
          {
            type: 'paragraph',
            text: 'Canna nudged the box slightly closer to Caliste. "Eat. You payed it."',
          },
          {
            type: 'paragraph',
            text: 'Caliste glanced down at the cold edge of his crust. He hadn\'t realized he\'d been picking at the cheese without actually eating it. "Just wasn\'t as hungry as I thought."',
          },
          {
            type: 'paragraph',
            text: 'Canna didn’t look up right away. They took another slow bite, still fixed on that peeling corner of the cardboard',
          },
        ],
        marginWords: [
          {
            id: 'mw-11',
            word: '산책',
            script: 'kr-brush',
            gloss: 'sanchaek — an unhurried walk',
            side: 'right',
            verticalOffset: 24,
            rotate: -4,
            tone: 'sumi',
          },
          {
            id: 'mw-12',
            word: 'flânerie',
            script: 'fr',
            gloss: 'wandering slowly with open eyes',
            side: 'left',
            verticalOffset: 68,
            rotate: 2,
            tone: 'indigo',
          },
        ],
      },
      {
        id: 'passage-7',
        blocks: [
          {
            type: 'paragraph',
            text: "Caliste let it be. He was used to it, or at least, he was trying to convince himself he was. When Martin was around, he wasn't so quiet. Martin filled the air bouncing jokes off Canna’s blank stares, translating the slightest twitch of Canna’s brow into a whole sentence before Caliste even had to guess. Martin had a way of making the three of them feel like a single, easy rhythm.",
          },
          {
            type: 'paragraph',
            text: 'Now, without him, Caliste felt like he was squinting at a language he used to know by heart.',
          },
          {
            type: 'paragraph',
            text: 'I met him first, Caliste thought, a dull, petty sting sitting right under his ribs. He remembered the awkward early days, the terrible broken English.',
          },
          {
            type: 'paragraph',
            text: 'Then, Canna looked at him just after finishing his last piece. He stared for a long time.',
          },
          {
            type: 'paragraph',
            text: "He waited. Part of him almost leaned in, desperate for Canna to bridge the gap the way Martin used to. Tell me what you're thinking. Just talk to me.",
          },
          {
            type: 'paragraph',
            text: 'Canna exhaled, "it hit me."',
          },
          {
            type: 'paragraph',
            text: 'Caliste blinked, caught off guard. "The cat hit you?"',
          },
          {
            type: 'paragraph',
            text: '"Yes, it was orange." Canna nodded seriously.',
          },
          {
            type: 'paragraph',
            text: "It was absurd. It was nothing. It wasn't the deep, effortless understanding he kept mourning.",
          },
          {
            type: 'paragraph',
            text: '"Should\'ve known," Caliste said softly, taking a real bite of his slice this time. "You always pick the mean ones."',
          },
        ],
        marginWords: [
          {
            id: 'mw-13',
            word: 'retrouvailles',
            script: 'fr',
            gloss: 'the warmth of meeting again',
            side: 'left',
            verticalOffset: 26,
            rotate: -2,
            tone: 'indigo',
          },
          {
            id: 'mw-14',
            word: 'ljusning',
            script: 'sv',
            gloss: 'a pale clearing of light in the sky',
            side: 'right',
            verticalOffset: 68,
            rotate: 3,
            tone: 'slate',
          },
        ],
      },
      {
        id: 'passage-8',
        blocks: [
          { type: 'divider', label: 'Summer' },
          {
            type: 'paragraph',
            text: "It was getting hotter and hotter, which should have been a happy time, but lately, the summers had become increasingly unbearable. It brought a certain desolate sadness—it wasn't just his heart crumbling, but the whole world. How could there be hope in something like that?",
          },
          {
            type: 'paragraph',
            text: "In the middle of that summer, he had to watch Martin with his other friends; even through their bad results, he was there being himself as always, while the atmosphere inside Caliste's own house grew colder. It was so different and frightening—why did everyone else seem normal?",
          },
          {
            type: 'paragraph',
            text: 'Caliste was sitting on the edge of his bed, still in his jersey, the post-match adrenaline souring into something heavy and hollow in his stomach. Losing like that—both of them, in the same night—felt like a bad omen. Or maybe just a familiar echo of everything else slipping away.',
          },
          {
            type: 'paragraph',
            text: 'He didn’t even think about how pathetic it looked. He just tapped Martin’s name.',
          },
          {
            type: 'paragraph',
            text: 'Calling…',
            variant: 'call-status',
          },
          {
            type: 'paragraph',
            text: 'Nothing. It went to voicemail.',
          },
          {
            type: 'paragraph',
            text: 'Caliste stared at the blank screen, his thumb hovering over the call button. He pressed it again.',
          },
          {
            type: 'paragraph',
            text: 'They both lost, he kept thinking. We’re supposed to talk after we lose. That was the rule. That was how they used to survive the bad nights.',
          },
          {
            type: 'paragraph',
            text: 'Declined.',
            variant: 'call-status',
          },
        ],
        marginWords: [
          {
            id: 'mw-15',
            word: 'mångata',
            script: 'sv',
            gloss: 'the shimmering road of moonlight on water',
            side: 'right',
            verticalOffset: 24,
            rotate: 3,
            tone: 'indigo',
          },
          {
            id: 'mw-16',
            word: '그리움',
            script: 'kr-brush',
            gloss: 'geurium — tender, lingering longing',
            side: 'left',
            verticalOffset: 68,
            rotate: -4,
            tone: 'sumi',
          },
        ],
      },
      {
        id: 'passage-9',
        blocks: [
          {
            type: 'paragraph',
            text: 'A cold, humiliating heat rushed up Caliste’s neck. He tossed the phone onto the mattress, told himself to leave it alone, to go wash his face and lie down. He lasted maybe ten seconds before grabbing it again and hitting redial a third time.',
          },
          {
            type: 'paragraph',
            text: 'This time, the line clicked open.',
          },
          {
            type: 'paragraph',
            text: '"...Caliste?" Martin’s voice was thick with sleep, muffled against a pillow. There was a rustle of sheets. "Is something wrong?"',
          },
          {
            type: 'paragraph',
            text: 'Caliste swallowed hard, trying to make his voice sound lighter than it felt. "Hey. Sorry, did I wake you?"',
          },
          {
            type: 'paragraph',
            text: '"Yeah, it\'s like two-thirty." A quiet, tired sigh came through the speaker. "I just passed out."',
          },
          {
            type: 'paragraph',
            text: '"I saw the match," Caliste said quickly, gripping the edge of the bed with his free hand. "I mean, I saw yours, and ours was just… I don\'t know. Everything felt off today. I just wanted to talk for a minute."',
          },
          {
            type: 'paragraph',
            text: '"Yeah, it was rough," Martin murmured. "Rough day all around."',
          },
          {
            type: 'paragraph',
            text: '"We used to—" Caliste stopped himself, biting the inside of his cheek. "Never mind. Just thought maybe you couldn\'t sleep either."',
          },
          {
            type: 'paragraph',
            text: '"I\'m really wiped out, Caliste," Martin said, his voice softening just enough to sting. "Brain\'s completely fried. Can we talk tomorrow? Or later this week?"',
          },
          {
            type: 'paragraph',
            text: 'Later this week. Another safe, empty promise sitting right next to soon.',
          },
          {
            type: 'paragraph',
            text: '"Yeah," Caliste said, the fight draining out of him all at once. "Yeah, of course. Sorry for calling."',
          },
          {
            type: 'paragraph',
            text: '"Don\'t be sorry. Just get some sleep, okay?"',
          },
          {
            type: 'paragraph',
            text: '"Sure."',
          },
          {
            type: 'paragraph',
            text: 'The call ended. The silence slammed back.',
          },
          {
            type: 'paragraph',
            text: 'But it was cut short after by his own cries.',
          },
        ],
        marginWords: [
          {
            id: 'mw-17',
            word: '여백',
            script: 'kr-brush',
            gloss: 'yeobaek — space left unspoken',
            side: 'left',
            verticalOffset: 24,
            rotate: -3,
            tone: 'indigo',
          },
          {
            id: 'mw-18',
            word: 'rêverie',
            script: 'fr',
            gloss: 'quiet longing held in silence',
            side: 'right',
            verticalOffset: 66,
            rotate: 2,
            tone: 'slate',
          },
        ],
      },
    ],
    [
      {
        id: 'p2-passage-1',
        blocks: [
          {
            type: 'paragraph',
            text: "Later that month, Caliste started orbiting Canna the way he used to orbit Martin—except Canna wasn’t a sun. Canna was more like the moon, glowing softly. You didn't go there to be warmed up; you went there so you could stop feeling like you were burning alive.",
          },
          {
            type: 'paragraph',
            text: 'Whenever Caliste felt the familiar tightness in his chest, he’d drift over to Canna’s side of the dorm or follow him out onto the balcony, lingering to absorb some of that stillness.',
          },
          {
            type: 'paragraph',
            text: 'Life looked impossibly simple from where Canna stood.',
          },
          {
            type: 'paragraph',
            text: "He didn't seem to carry strong feelings about much of anything. He never laughed too loud, never complained when the air conditioning broke in the middle of a heatwave, and certainly never cried or let sadness linger on his face. Even after a terrible match—the kind that left Caliste staring at the ceiling until dawn—Canna just set his headset down neatly, stretched his wrists, and went to wash his face. He always looked either completely at peace or deeply, quietly focused on whatever small thing was right in front of him. It drove Caliste a little crazy. It also saved him from going completely under.",
          },
          {
            type: 'paragraph',
            text: '"How do you do it?" Caliste asked one humid afternoon, sprawled backward across Canna’s desk chair while Canna meticulously peeled a tangerine over a folded napkin.',
          },
          {
            type: 'paragraph',
            text: 'Canna paused, tearing away a thin white strand, looking at Caliste with his question mark face.',
          },
          {
            type: 'paragraph',
            text: '"Not care." Caliste rubbed his palms over his face, letting out a muffled sigh. "When things change. When people leave. You just... go back to normal. Like nothing happened."',
          },
          {
            type: 'paragraph',
            text: 'Canna finished peeling a segment and popped it into his mouth. He chewed slowly, looking out the window at the bleached summer sky before finally turning his eyes back to Caliste.',
          },
          {
            type: 'paragraph',
            text: '"Things change," Canna said simply, holding out half the tangerine. "Always."',
          },
          {
            type: 'paragraph',
            text: '"That\'s not an answer," Caliste murmured, though he still sat up and took it.',
          },
          {
            type: 'paragraph',
            text: '"You think too much. Hurts your head."',
          },
          {
            type: 'paragraph',
            text: '"It hurts anyway," He looked down at the pale orange slices in his palm. "Martin hasn\'t even texted back since the call. Not really. Just memes. Like nothing changed between us."',
          },
          {
            type: 'paragraph',
            text: '"Martin is fine. You are here."',
          },
          {
            type: 'paragraph',
            text: '"What does that mean?"',
          },
          {
            type: 'paragraph',
            text: 'Canna smiled, leaned back slightly, already turning his attention back to his monitor.',
          },
          {
            type: 'paragraph',
            text: 'The fruit was warm and slightly sour.',
          },
        ],
        marginWords: [
          {
            id: 'p2-mw-1',
            word: 'mångata',
            script: 'sv',
            gloss: 'the soft path of moonlight across dark water',
            side: 'left',
            verticalOffset: 22,
            rotate: -3,
            tone: 'indigo',
          },
          {
            id: 'p2-mw-2',
            word: '고요',
            script: 'kr-brush',
            gloss: 'goyo — calm, unshaken quiet',
            side: 'right',
            verticalOffset: 64,
            rotate: 3,
            tone: 'sumi',
          },
        ],
      },
      {
        id: 'p2-passage-2',
        blocks: [
          {
            type: 'paragraph',
            text: 'Caliste stopped looking at Canna just to admire, and started studying him.',
          },
          {
            type: 'paragraph',
            text: 'It wasn’t that he hadn’t looked after Canna before—he always had, in that admiration, older-habit way from their earliest days together. But now it was different. Caliste wanted to borrow some of that weightlessness. And Canna never pushed him away.',
          },
          {
            type: 'paragraph',
            text: "Even during his stretches where he went completely non-verbal; sometimes for an entire afternoon, sometimes for a full day, Canna never shut his door on Caliste. When Caliste trailed him to the kitchen, or sat right next to him on the narrow sofa even though the rest of the room was empty, Canna didn't shift away or tell him he was being too much.",
          },
          {
            type: 'paragraph',
            text: 'How safe.',
          },
          {
            type: 'paragraph',
            text: '"You\' know… Its going to be extra hard next year." Caliste asked late one night in mid-July, curled at the end of the bed while Canna sat cross-legged on the floor, slowly folding laundry that had been clean for three days.',
          },
          {
            type: 'paragraph',
            text: "Canna didn't speak. He wasn't talking today, hadn't said a single word since breakfast. Instead, he paused with a black t-shirt in his hands, glanced up at Caliste, and shook his head once. Slow, sure. Then he folded the shirt neatly and placed it on the pile.",
          },
          {
            type: 'paragraph',
            text: 'Caliste rested his chin on his knees. With Martin, he had always felt like he had to perform a little—be funnier, braver, ask the right questions to keep the momentum from fading. With Canna, there was nothing to earn. Even when Canna had zero words to give, he still made space.',
          },
        ],
        marginWords: [
          {
            id: 'p2-mw-3',
            word: '여백',
            script: 'kr-brush',
            gloss: 'yeobaek — making space without words',
            side: 'right',
            verticalOffset: 24,
            rotate: 3,
            tone: 'indigo',
          },
          {
            id: 'p2-mw-4',
            word: 'stillhet',
            script: 'sv',
            gloss: 'gentle, wordless stillness',
            side: 'left',
            verticalOffset: 68,
            rotate: -3,
            tone: 'slate',
          },
        ],
      },
      {
        id: 'p2-passage-3',
        blocks: [
          {
            type: 'paragraph',
            text: 'Each day made the impending countdown worse.',
          },
          {
            type: 'paragraph',
            text: 'Every rumor about the off-season hit like a physical flinch. He watched Canna move through the days entirely unbothered—headset on, eyes steady on the screen, clicking away.',
          },
          { type: 'divider', label: 'August' },
          {
            type: 'paragraph',
            text: 'August. The park corner was loud. There were too many paper plates on the counter, a cheap cake sitting in the middle of the mat, and music spilling lazily from a Bluetooth speaker.',
          },
          {
            type: 'paragraph',
            text: 'And then Martin walked through the grass.',
          },
          {
            type: 'paragraph',
            text: "For the first time all year, he wasn't a little green dot. Caliste felt his chest seize—sharp, immediate, and entirely unready. Martin spotted him across the park and smiled, the exact sun-warmed grin Caliste had been mourning since winter.",
          },
          {
            type: 'paragraph',
            text: '"Happy birthday," Martin said, pulling Caliste into a quick, one-armed hug that smelled faintly of laundry detergent and summer air.',
          },
          {
            type: 'paragraph',
            text: 'Caliste smiled faintly.',
          },
          {
            type: 'paragraph',
            text: '"Look at this spread. Who brought the cake?"',
          },
          {
            type: 'paragraph',
            text: 'They talked for maybe two minutes. Caliste tried to match the easy rhythm of Martin’s voice, waiting for that familiar click where the rest of the park would blur out and it would just be them again.',
          },
          {
            type: 'paragraph',
            text: 'It never happened.',
          },
          {
            type: 'paragraph',
            text: 'Within moments, someone yelled Martin’s name, holding up a disposable cup, and Martin’s smile widened effortlessly. He drifted toward the other guys, laughing loud and leaning into their jokes, and then crouched right beside Canna to tap his shoulder and inspect whatever bug or leaf Canna was currently staring at. Within seconds, Martin was translating Canna’s quiet nod into a joke that had everyone else howling.',
          },
          {
            type: 'paragraph',
            text: 'Caliste sat on the edge of the picnic blanket with a melting slice of cake on a paper plate, watching his own chest tighten.',
          },
          {
            type: 'paragraph',
            text: 'Why is he doing that? The thought crept in cold and sharp, entirely unwelcome. On my birthday?',
          },
          {
            type: 'paragraph',
            text: 'He forced himself to smile whenever someone looked his way, to laugh when the music changed, to chew the overly sweet frosting even though his throat felt dry. Every time Martin’s laughter rang out from the other side of the mat, it felt like someone was gently pressing a bruise just to see if it still hurt.',
          },
        ],
        marginWords: [
          {
            id: 'p2-mw-5',
            word: 'retrouvailles',
            script: 'fr',
            gloss: 'meeting again, almost unchanged',
            side: 'left',
            verticalOffset: 26,
            rotate: -2,
            tone: 'indigo',
          },
          {
            id: 'p2-mw-6',
            word: 'skymning',
            script: 'sv',
            gloss: 'the blue hour as light recedes',
            side: 'right',
            verticalOffset: 66,
            rotate: 3,
            tone: 'slate',
          },
        ],
      },
      {
        id: 'p2-passage-4',
        blocks: [
          {
            type: 'paragraph',
            text: 'By the time the sun dipped below the treeline, turning the Berlin sky into a bruised smear of violet and fading orange, the park’s atmosphere shifted. Across the path, a crowd had begun to gather around an evening activity—string lights flickered on over a small setup of folding tables and low music, drawing most of the group away from the blanket.',
          },
          {
            type: 'paragraph',
            text: 'Canna drifted off with the others, pausing briefly to glance back at Caliste before melting into the warm yellow glow of the lights.',
          },
          {
            type: 'paragraph',
            text: 'Caliste stayed behind, kneeling on the cooling grass to gather the crumpled napkins and half-empty cups. Martin crouched down on the opposite side, grabbing a plastic bag.',
          },
          {
            type: 'paragraph',
            text: '"I\'ve got this half," Martin said softly.',
          },
          {
            type: 'paragraph',
            text: 'Caliste packed the leftover containers into the bag carefully, keeping his eyes down, stacking them neatly just to give his hands a job. Martin tossed the last bundle of crumpled plates into the trash bag and tied the handles in a loose knot.',
          },
          {
            type: 'paragraph',
            text: '"Hey," Martin said, "You okay?"',
          },
          {
            type: 'paragraph',
            text: 'Caliste didn\'t look up. "Yeah. Just tired."',
          },
          {
            type: 'paragraph',
            text: 'Martin tilted his head, squinting slightly at him in the dim light. "Caliste. Come on. It’s me. Why do you look so sad on your birthday?"',
          },
          {
            type: 'paragraph',
            text: 'Caliste swallowed hard, his throat suddenly tight. He shrugged one shoulder, forcing out a dry little breath that didn\'t quite count as a laugh. "Nothing\'s wrong,"',
          },
          {
            type: 'paragraph',
            text: '"Isn\'t everything going well?"',
          },
          {
            type: 'paragraph',
            text: 'He stopped folding the strap. His hands fell flat against the cooling plastic of the picnic mat, trembling just slightly. When he finally looked up, the damp sheen in his eyes caught the distant yellow glow of the park lights.',
          },
          {
            type: 'paragraph',
            text: '"No," Caliste said, his voice cracking open before he could stop it. "No, nothing\'s going well."',
          },
          {
            type: 'paragraph',
            text: 'Martin blinked, shifting back an inch in quiet surprise. He immediately let go of the trash bag, giving Caliste his full attention.',
          },
          {
            type: 'paragraph',
            text: '"I thought it would be easier," Caliste whispered, the words tumbling out hot and messy now that the seal was broken. "Everyone moved on, and I can\'t, Martin. I miss you. I miss how it used to be when we\'d actually talk instead of just sending memes or saying soon when we both know it means never."',
          },
          {
            type: 'paragraph',
            text: 'Martin’s expression softened.',
          },
          {
            type: 'paragraph',
            text: '"I can\'t handle this," Caliste choked out, pressing the heel of his palm quickly against his eye before a tear could fall. "It\'s Canna\'s last year. Do you get how terrifying that is? I\'m so scared I\'m going to let him down. I\'m so scared I\'m going to mess up and ruin his last year here, and he won\'t even care—he\'ll just pack his bags and leave like nothing happened, and I\'ll be stuck here wondering what I could\'ve done differently."',
          },
          {
            type: 'paragraph',
            text: 'He let out a ragged, trembling exhale, looking out toward the blurred crowd under the string lights where Canna stood quietly watching whatever was happening with the others.',
          },
          {
            type: 'paragraph',
            text: '"Things were so good before," Caliste murmured, his voice dropping to a raw, exhausted quiet. "We had it so good. And now everything just feels like shit."',
          },
        ],
        marginWords: [
          {
            id: 'p2-mw-7',
            word: '그리움',
            script: 'kr-brush',
            gloss: 'geurium — aching for what was once effortless',
            side: 'right',
            verticalOffset: 24,
            rotate: -3,
            tone: 'indigo',
          },
          {
            id: 'p2-mw-8',
            word: 'vemod',
            script: 'sv',
            gloss: 'soft, heavy wistfulness',
            side: 'left',
            verticalOffset: 66,
            rotate: 3,
            tone: 'sumi',
          },
        ],
      },
      {
        id: 'p2-passage-5',
        blocks: [
          {
            type: 'paragraph',
            text: 'Martin didn’t say anything right away.',
          },
          {
            type: 'paragraph',
            text: '"Shit, Caliste," Martin said quietly, rubbing the back of his neck. "I didn\'t... I\'m sorry. I knew you were quiet, I just thought you were busy with everything. I shouldn\'t have kept blowing you off."',
          },
          {
            type: 'paragraph',
            text: 'Caliste let out a wet, shaky breath and wiped his face with the back of his wrist. "You didn\'t blow me off. You just moved on."',
          },
          {
            type: 'paragraph',
            text: '"I didn\'t move on from you," Martin said, a little firmer now, leaning forward to catch Caliste’s eye. "We\'re still friends, arent we?"He sighed, trying to comfort the younger one. "And about Canna..." Martin glanced back toward the string lights, where Canna’s unmistakable silhouette stood slightly apart from the crowd, hands tucked into his pockets, completely unhurried. A small, soft huff of a laugh escaped Martin. "You\'re not going to ruin his year, Caliste. You think he doesn\'t see how hard you\'re trying?"',
          },
          {
            type: 'paragraph',
            text: '"He doesn\'t say anything," Caliste muttered. "He just... goes on with his day."',
          },
          {
            type: 'paragraph',
            text: '"Yeah, because that\'s Canna," Martin said gently.',
          },
          {
            type: 'paragraph',
            text: '"I just don\'t want it to end like everything else,"',
          },
          {
            type: 'paragraph',
            text: '"I know," Martin said softly. He didn\'t say it won\'t. "It sucks. Growing up and changing teams and watching people leave—it really sucks. You\'re allowed to hate it."',
          },
          {
            type: 'paragraph',
            text: 'He reached over, grabbed the half-empty tote bag, and set it neatly against his own leg so Caliste didn\'t have to keep clutching it.',
          },
          {
            type: 'paragraph',
            text: '"Come on," Martin murmured after a minute. "Take five. We don\'t have to go back over there yet."',
          },
        ],
        marginWords: [
          {
            id: 'p2-mw-9',
            word: 'ljusning',
            script: 'sv',
            gloss: 'a brief clearing in overcast light',
            side: 'left',
            verticalOffset: 24,
            rotate: -2,
            tone: 'slate',
          },
          {
            id: 'p2-mw-10',
            word: '소확행',
            script: 'kr-pen',
            gloss: 'sohwakhaeng — a quiet pause in the dark',
            side: 'right',
            verticalOffset: 68,
            rotate: 3,
            tone: 'indigo',
          },
        ],
      },
      {
        id: 'p2-passage-6',
        blocks: [
          { type: 'divider', label: 'Days later' },
          {
            type: 'paragraph',
            text: 'Martin hadn’t promised to always be there, yet he kept the promise he never made. Was it really that easy? Did he just have to make a little scene? Haha, it was almost funny to think about.',
          },
          {
            type: 'paragraph',
            text: "Caliste genuinely didn't want to be a bother, but it felt good to have him around, even if only virtually. Reading a text wasn't all that different from hearing his voice—mostly because in a text, he didn't have to compete with anyone else for Martin's attention.",
          },
          {
            type: 'paragraph',
            text: "Still, when he closed the chat and set the phone face down on the desk, the relief didn't last. It never did. Because the truth was, nothing couldn't stop the feeling that he was slowly drowning in a room where everyone else had forgotten how to notice the water rising.",
          },
          {
            type: 'paragraph',
            text: "Caliste had always looked up to Martin. From the very beginning, Martin had been the blueprint—older, infinitely more experienced, steady, grounded confidence that Caliste couldn't even pretend to imitate. Even when Martin was exhausted or frustrated, his head always seemed screwed on straight. He knew who he was, what he could take, and how to walk away from a bad night without letting it hollow him out.",
          },
          {
            type: 'paragraph',
            text: "Caliste didn't have that. He knew he wasn't built that way—he was still too raw and uneven, his mind constantly pulling him into spirals he couldn't reason his way out of. He wasn't stable enough to stand on his own just yet. He just wanted to stay close to Martin a little longer. He needed to. Like if he stayed within Martin’s orbit long enough, some of that steadiness would finally rub off on him and keep him from falling apart.",
          },
          {
            type: 'paragraph',
            text: 'Canna was another anchor entirely, someone Caliste quietly admired and tried to learn from in a completely different way. Canna had that untouchable calm, a different way of seeing life, work and friendship. Watching him was like watching someone from another era.',
          },
          {
            type: 'paragraph',
            text: 'Yet with Canna, there was always a pane of glass between them. Some nuances of his feelings and means were lost in translation. They shared the same house and routine, and Caliste clung to those moments with everything he had. Still, there were things he could never quite hand over to Canna without watching them shrink into simpler words.',
          },
          {
            type: 'paragraph',
            text: 'Steadiness and stillness. Two simple things he was missing inside.',
          },
          {
            type: 'paragraph',
            text: "They were the two pillars holding up the only version of his world that made sense—one he looked up to for direction, the other for stillness—and he was watching both of them slip through his fingers at the exact same time. That was the worst part. The conversation in the park hadn't cured anything. The texts didn't erase the clock ticking down behind his ribs. Late at night, staring at the faint blue light of the ceiling, the desperation settled back into Caliste's chest.",
          },
        ],
        marginWords: [
          {
            id: 'p2-mw-11',
            word: 'dépaysement',
            script: 'fr',
            gloss: 'feeling out of place even in familiar rooms',
            side: 'right',
            verticalOffset: 24,
            rotate: 2,
            tone: 'indigo',
          },
          {
            id: 'p2-mw-12',
            word: '잔상',
            script: 'kr-pen',
            gloss: 'jansang — lingering',
            side: 'left',
            verticalOffset: 68,
            rotate: -4,
            tone: 'sumi',
          },
        ],
      },
      {
        id: 'p2-passage-7',
        blocks: [
          {
            type: 'paragraph',
            text: 'He started cursing himself for being born so late.',
          },
          {
            type: 'paragraph',
            text: 'It was a stupid, useless thing to be angry about, and he knew it.',
          },
          {
            type: 'paragraph',
            text: 'Still, lying there, it felt like the only real explanation for why he was always running a few paces behind everyone else. If he’d just been a few years older, maybe he would have met Martin when they were actually equals.',
          },
          {
            type: 'paragraph',
            text: 'If they were equals, would he give Caliste more credit, more attention, more… of him?',
          },
          {
            type: 'paragraph',
            text: "Maybe Caliste wouldn't feel like a fond memory from a previous split, or a younger brother who just needed to be told that everything is going to be okay before Martin went back to his real life. It was a dangerous thought to keep turning over at two in the morning. Caliste pressed his cold hands against his eyes, trying to shove the image away before it could take root, before he started convincing himself that the whole ache in his chest was just a matter of bad timing.",
          },
          {
            type: 'paragraph',
            text: 'Because even as the question lingered, a quieter, meaner voice in the back of his head already knew the answer.',
          },
          {
            type: 'paragraph',
            text: "It wouldn't have mattered.",
          },
          {
            type: 'paragraph',
            text: "Time wasn't the thing putting distance between them—it was just the easiest excuse to blame. You couldn't force someone to need you the same way you needed them, no matter how many years you added to your name or how steady you pretended to be.",
          },
        ],
        marginWords: [
          {
            id: 'p2-mw-13',
            word: 'éphémère',
            script: 'fr',
            gloss: 'impossible to hold still',
            side: 'left',
            verticalOffset: 26,
            rotate: -2,
            tone: 'indigo',
          },
          {
            id: 'p2-mw-14',
            word: '산책',
            script: 'kr-brush',
            gloss: 'sanchaek — wandering through night thoughts',
            side: 'right',
            verticalOffset: 68,
            rotate: 4,
            tone: 'sumi',
          },
        ],
      },
      {
        id: 'p2-passage-8',
        blocks: [
          { type: 'divider', label: 'The next week' },
          {
            type: 'paragraph',
            text: 'And the next week the worst happened. It simply lined them up across from each other—winner takes the ticket to the international stage, loser goes home to stare at an empty schedule until next year.',
          },
          {
            type: 'paragraph',
            text: 'Caliste had to play against Martin. Every time Caliste caught a glimpse of the other side of the hallway—a flash of a different jersey, the familiar posture of Martin laughing effortlessly with his new teammates—his stomach dropped all over again.',
          },
          {
            type: 'paragraph',
            text: 'Turn it off, he told himself, staring hard at his monitor until the bright colors blurred slightly. Just turn your head off.',
          },
          {
            type: 'paragraph',
            text: 'He tried to do it the way Canna had done it his entire life. No trembling, no frantic longing for things to be different. Nothing else existed.',
          },
          {
            type: 'paragraph',
            text: 'Beside him, Canna was already completely still. And for the first time in months, a quiet, sharp question cut straight through Caliste’s own panic: Did Canna actually feel this way about his old teammates? Did Canna ever lie awake in the dark thinking about them? Did his chest seize up when he saw a familiar name on the loading screen? Or he just didnt feel this things? Wouldn\'t him…miss…me?',
          },
          {
            type: 'paragraph',
            text: 'End.',
            variant: 'call-status',
          },
          {
            type: 'paragraph',
            text: 'They had to walk over and shake hands. That was the rule.',
          },
          {
            type: 'paragraph',
            text: '"Good game," Martin murmured, just loud enough to slip under the roar of the arena.',
          },
          {
            type: 'paragraph',
            text: '"Yeah," Caliste managed, "Good luck out there."',
          },
          {
            type: 'paragraph',
            text: 'He didn\'t linger. He couldn\'t. He pulled his hand back, turned away, and walked straight into the dim, echoing tunnel behind the stage—feeling smaller, quieter, and entirely hollowed out, watching Canna’s steady back just a few paces ahead of him.',
          },
          {
            type: 'paragraph',
            text: 'He should be happy.',
          },
        ],
        marginWords: [
          {
            id: 'p2-mw-15',
            word: '여백',
            script: 'kr-brush',
            gloss: 'yeobaek — the silence left after the stage clears',
            side: 'left',
            verticalOffset: 26,
            rotate: -3,
            tone: 'indigo',
          },
          {
            id: 'p2-mw-16',
            word: 'rêverie',
            script: 'fr',
            gloss: 'lingering behind after the curtain falls',
            side: 'right',
            verticalOffset: 72,
            rotate: 2,
            tone: 'slate',
          },
        ],
      },
    ],
    [
      {
        id: 'p3-passage-1',
        blocks: [
          {
            type: 'paragraph',
            text: 'Glasses clinked over plates of half-eaten food. Someone at the far end of the table was laughing loud, throwing their head back while the coaches clapped each other on the shoulders. They had actually done it again.',
          },
          {
            type: 'paragraph',
            text: 'Caliste sat near the corner with a cold glass sweating beside his elbow, smiling on cue whenever someone raised a toast. Across from him, Canna was eating neatly, chewing small bites with his usual quiet focus.',
          },
          {
            type: 'paragraph',
            text: 'Caliste’s phone buzzed once against his thigh.',
          },
          {
            type: 'paragraph',
            text: 'He didn’t expect to look down—he figured it was just a notification from his mom or a bill. When Martin’s name lit up the screen, the loud noise of the restaurant seemed to drop out all at once.',
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'p3-m1',
                sender: 'tin',
                direction: 'received',
                text: 'congratsssss',
              },
              {
                id: 'p3-m2',
                sender: 'tin',
                direction: 'received',
                text: 'you guys were insane today. you did it',
              },
              {
                id: 'p3-m3',
                sender: 'liste',
                direction: 'sent',
                text: 'thanks',
              },
              {
                id: 'p3-m4',
                sender: 'liste',
                direction: 'sent',
                text: 'sorry it had to be against you guys though',
              },
              {
                id: 'p3-m5',
                sender: 'tin',
                direction: 'received',
                text: "don't be sorry, you earned it. better team won tonight",
              },
              {
                id: 'p3-m6',
                sender: 'tin',
                direction: 'received',
                text: "i'm sure you're gonna kill it at internationals",
              },
              {
                id: 'p3-m7',
                sender: 'tin',
                direction: 'received',
                text: "canna's gonna be really proud of you, you know that right?",
              },
              {
                id: 'p3-m8',
                sender: 'tin',
                direction: 'received',
                text: 'i am too.',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'Caliste stared at those last two lines until the small white text blurred slightly against the dark screen. He felt like crying.',
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'p3-m9',
                sender: 'liste',
                direction: 'sent',
                text: 'means a lot hearing that from you',
              },
              {
                id: 'p3-m10',
                sender: 'tin',
                direction: 'received',
                text: 'go enjoy the dinner, okay?',
              },
              {
                id: 'p3-m11',
                sender: 'tin',
                direction: 'received',
                text: 'you deserve to be happy tonight',
              },
              {
                id: 'p3-m12',
                sender: 'tin',
                direction: 'received',
                text: 'everyday.',
              },
            ],
          },
        ],
        marginWords: [
          {
            id: 'p3-mw-1',
            word: 'ljusning',
            script: 'sv',
            gloss: 'a sudden clearing of warm light',
            side: 'left',
            verticalOffset: 24,
            rotate: -3,
            tone: 'indigo',
          },
          {
            id: 'p3-mw-2',
            word: '소확행',
            script: 'kr-pen',
            gloss: 'sohwakhaeng — quiet, undeservedly sweet warmth',
            side: 'right',
            verticalOffset: 68,
            rotate: 3,
            tone: 'slate',
          },
        ],
      },
      {
        id: 'p3-passage-2',
        blocks: [
          { type: 'divider', label: 'November' },
          {
            type: 'paragraph',
            text: '"Yeah, I\'m getting so old."',
          },
          {
            type: 'paragraph',
            text: 'Martin let out a quiet, self-deprecating laugh, leaning back against the couch cushions with a half-empty mug resting on his knee. The November rain tapped softly against the window behind him, blurring the amber glow of the Berlin streetlights into streaks of gold and gray.',
          },
          {
            type: 'paragraph',
            text: '"You\'ve been saying that since I met you."',
          },
          {
            type: 'paragraph',
            text: '"And it\'s only gotten truer," Martin sighed dramatically, though the corner of his mouth stayed curved up. He glanced over at Caliste, his gaze softening in the dim light of the living room.',
          },
          {
            type: 'paragraph',
            text: '"Can\'t wait," Caliste murmured.',
          },
          {
            type: 'paragraph',
            text: 'Caliste was just happy to be by his side.',
          },
          {
            type: 'paragraph',
            text: 'Canna appeared in the doorway carrying an oversized plastic bucket of popcorn, cradling it carefully against his chest. Without saying a word, he crossed the living room and sank down onto the sofa right next to Martin.',
          },
          {
            type: 'paragraph',
            text: 'Martin immediately laughed, tilting the bucket slightly toward himself to grab a handful. "Finally. Thought you fell asleep in the kitchen."',
          },
          {
            type: 'paragraph',
            text: "Canna didn't answer—just gave a tiny, serious shake of his head and picked up a single piece of popcorn, chewing methodically while staring straight ahead at the paused movie on the TV.",
          },
          {
            type: 'paragraph',
            text: "Caliste didn't bring it up. He couldn't. Not now.",
          },
        ],
        marginWords: [
          {
            id: 'p3-mw-3',
            word: 'retrouvailles',
            script: 'fr',
            gloss: 'together again inside one quiet room',
            side: 'right',
            verticalOffset: 24,
            rotate: 2,
            tone: 'indigo',
          },
          {
            id: 'p3-mw-4',
            word: 'smultronställe',
            script: 'sv',
            gloss: 'a cherished, borrowed evening of peace',
            side: 'left',
            verticalOffset: 68,
            rotate: -3,
            tone: 'sumi',
          },
        ],
      },
      {
        id: 'p3-passage-3',
        blocks: [
          {
            type: 'paragraph',
            text: 'Still, as he watched them, the quiet warmth in his chest shifted slightly, edged by a dull, familiar weight. Two weeks. In two weeks, they wouldn\'t be sitting in the same room anymore.',
          },
          {
            type: 'paragraph',
            text: 'Caliste’s eyes stayed on Canna. With Martin, at least there was always a thread left to pull on—Martin would still be right there, just a few blocks or cities away, always a call or a quick text away when he felt like talking. Even that tiny, occasional distance had been enough to make Caliste spiral into desperation all year.',
          },
          {
            type: 'paragraph',
            text: 'So how was he supposed to handle Canna?',
          },
          {
            type: 'paragraph',
            text: 'Canna, who would pack his bags, board a flight, and disappear into a different time zone—maybe for good. Who wouldn\'t send messages, who wouldn\'t drop a talk later or promise to catch up soon. When Canna left, it would be empty.',
          },
          {
            type: 'paragraph',
            text: 'Caliste forced himself to blink, swallowing hard against the sudden tightness in his throat.',
          },
          {
            type: 'paragraph',
            text: "Don't, he told himself firmly. Don't do this right now.",
          },
          {
            type: 'paragraph',
            text: 'Not tonight. Not on Martin’s birthday. Not on the last evening the three of them would ever share.',
          },
        ],
        marginWords: [
          {
            id: 'p3-mw-5',
            word: 'skymning',
            script: 'sv',
            gloss: 'the blue edge of an ending evening',
            side: 'left',
            verticalOffset: 24,
            rotate: -3,
            tone: 'slate',
          },
          {
            id: 'p3-mw-6',
            word: '그리움',
            script: 'kr-brush',
            gloss: 'geurium — missing someone before they have even gone',
            side: 'right',
            verticalOffset: 68,
            rotate: 3,
            tone: 'indigo',
          },
        ],
      },
      {
        id: 'p3-passage-4',
        blocks: [
          { type: 'divider', label: 'Before Christmas' },
          {
            type: 'paragraph',
            text: 'Before Christmas, Canna was already gone. Caliste had been strong at the airport, and afterward, he went home to his parents. That night, it took a while for it to sink in, but when it finally did, it hurt—it hurt too much. Caliste felt like he hadn’t appreciated any of it, hadn’t made the most of anything. He had let the time slip by, worried about stupid things, failed to give everything he wanted to give, and now he wouldn\'t even be able to make Canna remember him.',
          },
          {
            type: 'paragraph',
            text: 'He was just another one—just another person Canna had left behind. The last one, sure, but still just another one.',
          },
          {
            type: 'paragraph',
            text: 'Damn it, what a mess. What is happening? Acting strange, Caliste just wanted to be alone now, for a good long while.',
          },
          {
            type: 'paragraph',
            text: 'He opened the chat with Canna. The last message was still from days ago—just a blurry photo of a packed suitcase corner and a single thumbs-up emoji.',
          },
          {
            type: 'paragraph',
            text: 'Caliste scrolled up briefly, watching the whole year collapse into tiny bubbles of broken English, euro transfers, and short, cute replies. He hovered his thumb over the keyboard, tempted to type Merry Christmas, or Please don\'t forget me.',
          },
          {
            type: 'paragraph',
            text: "But he didn't.",
          },
        ],
        marginWords: [
          {
            id: 'p3-mw-7',
            word: '잔상',
            script: 'kr-pen',
            gloss: 'jansang — an afterimage left in small chat bubbles',
            side: 'right',
            verticalOffset: 24,
            rotate: 4,
            tone: 'sumi',
          },
          {
            id: 'p3-mw-8',
            word: 'dépaysement',
            script: 'fr',
            gloss: 'home feeling distant',
            side: 'left',
            verticalOffset: 66,
            rotate: -2,
            tone: 'indigo',
          },
        ],
      },
      {
        id: 'p3-passage-5',
        blocks: [
          { type: 'divider', label: 'Later' },
          {
            type: 'chat',
            messages: [
              {
                id: 'p3-m13',
                sender: 'liste',
                direction: 'sent',
                text: 'hey have you talked to canna lately?',
              },
              {
                id: 'p3-m14',
                sender: 'tin',
                direction: 'received',
                text: 'yeah sometimes',
              },
              {
                id: 'p3-m15',
                sender: 'tin',
                direction: 'received',
                text: 'i text him and he always replies',
              },
              {
                id: 'p3-m16',
                sender: 'tin',
                direction: 'received',
                text: "there's never really much to talk about though lol",
              },
              {
                id: 'p3-m17',
                sender: 'tin',
                direction: 'received',
                text: 'he mostly just sends random photos. we never really know what to say',
              },
              {
                id: 'p3-m18',
                sender: 'tin',
                direction: 'received',
                text: 'what about you?',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'Caliste stared at the screen, his chest pulling tight.',
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'p3-m19',
                sender: 'liste',
                direction: 'sent',
                text: 'not really',
              },
              {
                id: 'p3-m20',
                sender: 'liste',
                direction: 'sent',
                text: "don't you miss him?",
              },
              {
                id: 'p3-m21',
                sender: 'liste',
                direction: 'sent',
                text: "because i feel like i'm actually going to die",
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'The typing indicator appeared, vanished, and reappeared a few seconds later.',
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'p3-m22',
                sender: 'tin',
                direction: 'received',
                text: 'Caliste... you really need to work on that',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'A hot, sudden prickle of irritation flashed right up Caliste’s neck. He gripped his phone a little tighter.',
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'p3-m23',
                sender: 'liste',
                direction: 'sent',
                text: 'oh my god you sound like a therapist right now',
              },
              {
                id: 'p3-m24',
                sender: 'liste',
                direction: 'sent',
                text: "i just don't get how you don't understand",
              },
              {
                id: 'p3-m25',
                sender: 'tin',
                direction: 'received',
                text: 'i do understand',
              },
              {
                id: 'p3-m26',
                sender: 'tin',
                direction: 'received',
                text: 'more than you think, honestly',
              },
              {
                id: 'p3-m27',
                sender: 'tin',
                direction: 'received',
                text: "i'm just saying we can't control this kind of thing. it's not our fault, and it's not his either",
              },
              {
                id: 'p3-m28',
                sender: 'liste',
                direction: 'sent',
                text: "yeah it's the fucking government's fault",
              },
              {
                id: 'p3-m29',
                sender: 'tin',
                direction: 'received',
                text: 'lmao okay yeah fair point',
              },
              {
                id: 'p3-m30',
                sender: 'tin',
                direction: 'received',
                text: "everything's going to be okay though, seriously",
              },
              {
                id: 'p3-m31',
                sender: 'tin',
                direction: 'received',
                text: "he's not going to forget you",
              },
              {
                id: 'p3-m32',
                sender: 'liste',
                direction: 'sent',
                text: 'i doubt that',
              },
              {
                id: 'p3-m33',
                sender: 'tin',
                direction: 'received',
                text: "i know he won't.",
              },
              {
                id: 'p3-m34',
                sender: 'tin',
                direction: 'received',
                text: "i won't.",
              },
            ],
          },
          {
            type: 'paragraph',
            text: "It didn't fix anything—not really. It didn't bring Canna back.",
          },
        ],
        marginWords: [
          {
            id: 'p3-mw-9',
            word: 'vemod',
            script: 'sv',
            gloss: 'tender, lingering sorrow',
            side: 'left',
            verticalOffset: 24,
            rotate: -3,
            tone: 'indigo',
          },
          {
            id: 'p3-mw-10',
            word: '여백',
            script: 'kr-brush',
            gloss: 'yeobaek — stays after the words end',
            side: 'right',
            verticalOffset: 76,
            rotate: 3,
            tone: 'slate',
          },
        ],
      },
    ],
    [
      {
        id: 'p4-passage-1',
        blocks: [
          {
            type: 'paragraph',
            text: 'The ache was still there, he was trying to hold it in.',
          },
          {
            type: 'paragraph',
            text: 'Caliste’s breath hitched softly before he even unlocked the screen. When he opened the chat, a fresh photo loaded slowly against the gray Wi-Fi—just Canna’s face, lit flatly by harsh bathroom fluorescents, looking straight at the camera.',
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'p4-m1',
                sender: 'canna',
                direction: 'received',
                text: 'shaving my head today',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'Caliste stared at the photo for a long second, a sudden, helpless smile tugging at the corner of his mouth before a quiet pang followed right behind it.',
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'p4-m2',
                sender: 'liste',
                direction: 'sent',
                text: 'nooo',
              },
              {
                id: 'p4-m3',
                sender: 'liste',
                direction: 'sent',
                text: "i'm actually so sad right now, your hair is so pretty",
              },
            ],
          },
          {
            type: 'paragraph',
            text: "The typing bubble didn't even bounce for long.",
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'p4-m4',
                sender: 'canna',
                direction: 'received',
                text: 'dont worry',
              },
              {
                id: 'p4-m5',
                sender: 'canna',
                direction: 'received',
                text: 'hair grows back',
              },
              {
                id: 'p4-m6',
                sender: 'canna',
                direction: 'received',
                text: "in some time i'll have it again",
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'Hair grows back. It was so painfully simple. So utterly Canna.',
          },
        ],
        marginWords: [
          {
            id: 'p4-mw-1',
            word: 'ljusning',
            script: 'sv',
            gloss: 'the first clearing of morning light',
            side: 'left',
            verticalOffset: 24,
            rotate: -3,
            tone: 'indigo',
          },
          {
            id: 'p4-mw-2',
            word: '소확행',
            script: 'kr-pen',
            gloss: 'sohwakhaeng — unexpected lightness',
            side: 'right',
            verticalOffset: 70,
            rotate: 3,
            tone: 'slate',
          },
        ],
      },
      {
        id: 'p4-passage-2',
        blocks: [
          { type: 'divider', label: 'At his desk' },
          {
            type: 'chat',
            messages: [
              {
                id: 'p4-m7',
                sender: 'liste',
                direction: 'sent',
                text: 'canna just cured my brain',
              },
              {
                id: 'p4-m8',
                sender: 'liste',
                direction: 'sent',
                text: 'like why did i spend an entire year acting like everything ending meant it was dead forever',
              },
              {
                id: 'p4-m9',
                sender: 'liste',
                direction: 'sent',
                text: "i'm actually having a weird philosophical crisis at my desk right now",
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'Martin replied almost instantly.',
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'p4-m10',
                sender: 'tin',
                direction: 'received',
                text: 'lmao welcome back to earth',
              },
              {
                id: 'p4-m11',
                sender: 'tin',
                direction: 'received',
                text: 'he always manages to drop the most casual wisdom out of nowhere',
              },
              {
                id: 'p4-m12',
                sender: 'liste',
                direction: 'sent',
                text: 'i want to send him something for his bday',
              },
              {
                id: 'p4-m13',
                sender: 'liste',
                direction: 'sent',
                text: "like a gift or whatever, since he's so far away",
              },
              {
                id: 'p4-m14',
                sender: 'liste',
                direction: 'sent',
                text: "i don't think he'd care for money though, it feels too weird",
              },
              {
                id: 'p4-m15',
                sender: 'tin',
                direction: 'received',
                text: 'yeah definitely not money',
              },
              {
                id: 'p4-m16',
                sender: 'tin',
                direction: 'received',
                text: "he's not really a stuff guy anyway",
              },
              {
                id: 'p4-m17',
                sender: 'tin',
                direction: 'received',
                text: "why don't you just make him a drawing?",
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'Just something made with his own hands, something small and honest that could cross a language without losing the meaning.',
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'p4-m18',
                sender: 'liste',
                direction: 'sent',
                text: "you think he'd like that?",
              },
              {
                id: 'p4-m19',
                sender: 'tin',
                direction: 'received',
                text: 'i know he would',
              },
              {
                id: 'p4-m20',
                sender: 'tin',
                direction: 'received',
                text: 'you used to do little doodles all the time anyway. he kept that sticky note you left on his monitor for months, remember?',
              },
            ],
          },
          {
            type: 'paragraph',
            text: "Caliste hadn't remembered. But Martin did.",
          },
          {
            type: 'paragraph',
            text: "It took a soft smile off Caliste's face.",
          },
        ],
        marginWords: [
          {
            id: 'p4-mw-3',
            word: '잔상',
            script: 'kr-pen',
            gloss: 'jansang — a small sticky note kept on a monitor',
            side: 'left',
            verticalOffset: 26,
            rotate: -4,
            tone: 'sumi',
          },
          {
            id: 'p4-mw-4',
            word: 'retrouvailles',
            script: 'fr',
            gloss: 'finding what remained intact across distance',
            side: 'right',
            verticalOffset: 70,
            rotate: 2,
            tone: 'indigo',
          },
        ],
      },
      {
        id: 'p4-passage-3',
        blocks: [
          {
            type: 'paragraph',
            text: "Even far away, I'm still here. See you in the next cycle. Better. Take care of yourself. I'm glad I met you.",
          },
          {
            type: 'paragraph',
            text: "The Korean characters flickered onto the screen—clean, angular, unfamiliar. Caliste squinted at the romanization, mouthing the syllables under his breath until they felt clumsy against his tongue. He didn't trust the machine not to flatten the edges of what he actually meant",
          },
          {
            type: 'drawing',
            src: `${import.meta.env.BASE_URL}assets/aistudio/desenho__1__a3f853c9.png`,
            alt: 'Hand-drawn fox sketch with vertical Korean note',
          },
          {
            type: 'paragraph',
            text: "After sending the drawing, Caliste went back to his routines, trying not to refresh the chat every ten minutes. The drawing was already out of his hands, he didn't feel the urge to chase it with an explanation.",
          },
        ],
        marginWords: [
          {
            id: 'p4-mw-5',
            word: '산책',
            script: 'kr-brush',
            gloss: 'sanchaek — returning to steady everyday steps',
            side: 'right',
            verticalOffset: 24,
            rotate: 3,
            tone: 'indigo',
          },
          {
            id: 'p4-mw-6',
            word: 'mångata',
            script: 'sv',
            gloss: 'a bridge of quiet light across distance',
            side: 'left',
            verticalOffset: 68,
            rotate: -3,
            tone: 'slate',
          },
        ],
      },
      {
        id: 'p4-passage-4',
        blocks: [
          { type: 'divider', label: 'A few days later' },
          {
            type: 'paragraph',
            text: 'A few days later, his phone buzzed with a single link from Canna.',
          },
          {
            type: 'chat',
            messages: [
              {
                id: 'p4-m21',
                sender: 'canna',
                direction: 'received',
                text: 'wrote you a letter',
              },
              {
                id: 'p4-m22',
                sender: 'canna',
                direction: 'received',
                text: "i can't translate it",
              },
              {
                id: 'p4-m23',
                sender: 'canna',
                direction: 'received',
                text: 'hope you can understand',
              },
            ],
          },
          {
            type: 'paragraph',
            text: 'The page loaded into a clean, quiet layout filled with neat blocks of Korean—lines stacked evenly like small, deliberate steps, ending in a signature that looked just as unhurried as Canna’s posture.',
          },
          {
            type: 'paragraph',
            text: "He didn't copy it into a translator right away.",
          },
          {
            type: 'paragraph',
            text: 'He scrolled slowly from top to bottom, letting the unfamiliar shapes sit in front of him. Some characters looked sharp; others softened into curves that felt strangely familiar, felt like him.',
          },
          {
            type: 'paragraph',
            text: "Maybe you didn't need the exact words to know someone kept the space you left.",
          },
          {
            type: 'paragraph',
            text: 'He opened a second tab only when his curiosity finally won.',
          },
          {
            type: 'letter',
            korean: {
              languageLabel: '한국어 원문 · Original',
              flipButtonLabel: 'Flip to English',
              paragraphs: [
                '때로는 마음속에 품고 있는 감정을 밖으로 꺼내어 표현하기가 참 어렵습니다. 사실 저는 그동안 제 감정을 제대로 표현해 본 적이 거의 없는 것 같아요. 언어 장벽 때문이기도 하지만, 본래 제 성격 탓이기도 하죠. 그래서 여러분께 정말 감사합니다. 과거에는 제가 충분히 준비되기도 전에 감정을 말로 표현해야 한다는 압박을 느낄 때가 많았는데, 여러분은 결코 저를 바꾸려 하거나 무언가를 강요하지 않으셨어요. 제가 생각을 온전히 말로 다 표현하지 못할 때조차, 여러분은 진심 어린 마음으로 귀를 기울이고 이해해 주셨죠. 그건 제게 정말 큰 의미가 있었습니다.',
                '제 인생의 새로운 장이 시작되는 지금, 여러분을 결코 잊지 않겠다는 말씀을 드리고 싶어요. 지난 며칠간 여러분의 표정에서 조금은 슬픈 기색을 느꼈는데, 그 슬픔을 더하고 싶지는 않았습니다. 하지만 피할 수 없는 일들이 있는 법이죠. 이것이 제가 걸어가야 할 길입니다. 머지않아 다시 여러분 곁으로 돌아갈 수 있기를 바랍니다. 비록 지금은 몸이 떨어져 있지만, 여러분이 저를 필요로 할 때면 언제나 마음으로 함께할게요. 제 진심을 알아주셨으면 합니다. 여러분은 최고의 대우를 받을 자격이 있는 분들이니까요. 앞으로 여러분의 앞날에 멋진 일들만 가득하기를 바랍니다. 우리가 함께 보낸 모든 순간을 소중히 간직할게요. 저에게도 그렇듯, 여러분 앞에도 여전히 많은 시간이 남아 있습니다. 우리는 그저 인생의 서로 다른 단계를 지나고 있을 뿐이에요. 언젠가 다시 만나요.',
              ],
              closing: '진심을 담아,',
              signature: '너의 칸나',
            },
            english: {
              languageLabel: 'English Translation',
              flipButtonLabel: 'Flip to Korean',
              paragraphs: [
                'Sometimes, it’s difficult to bring the emotions held within one’s heart out into the open. In truth, I don’t think I’ve ever really expressed my feelings properly—partly due to language barriers, but also simply because of my own nature. That is why I am so grateful to you all. In the past, there were many times when I was pressured to voice my feelings before I was truly ready; yet, you never tried to change me or force anything upon me. Even when I couldn’t fully put my thoughts into words, you listened with genuine intent and understanding. That meant a great deal to me.',
                'As a new chapter of my life begins, please know that I will never forget you. I’ve noticed a touch of sadness in your expressions over the last few days, and I truly didn’t want to add to that sorrow. But some things are simply unavoidable—this is the path I must take. I hope to be by your side again soon. Even if we cannot be together physically right now, I will always be with you in spirit whenever you need me. I hope you can understand my heart; you deserve nothing but the very best. I wish for your future to be filled with wonderful things. I will cherish every moment we spent together. There is still so much time ahead for you, just as there is for me—we are simply navigating different phases of our lives. Let’s meet again someday.',
              ],
              closing: 'With all my heart,',
              signature: 'Your Canna',
            },
          },
        ],
        marginWords: [
          {
            id: 'p4-mw-7',
            word: '여백',
            script: 'kr-brush',
            gloss: 'yeobaek — the space someone keeps for you',
            side: 'left',
            verticalOffset: 22,
            rotate: -3,
            tone: 'indigo',
          },
          {
            id: 'p4-mw-8',
            word: 'stillhet',
            script: 'sv',
            gloss: 'a peace that lingers long after reading',
            side: 'right',
            verticalOffset: 76,
            rotate: 2,
            tone: 'slate',
          },
        ],
      },
    ],
  ],
};
