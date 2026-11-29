export interface GiftData {
  senderName: string;
  receiverName: string;
  envelopeImage: string;
  cardMessage: string;
  birthdayImage: string;
  balloonImage: string;
  birthdayWishesTitle: string;
  birthdayWishesMessage: string;
  thingsWeWannaDo: string[];
  musicCoverImage: string;
  musicUrl: string;
  songTitle: string;
}

const thingsWeWannaDo = [
  "مكالماتنا الطويلة.",
  "لقاءاتنا وشوفتنا لبعض.",
  "لما نحاول نسعد بعض.",
  "ضحكاتنا وهزارنا.",
  "عنادنا مع بعض.",
  "سوالفنا اللي ما تخلص.",
  "طلعاتنا ووقتنا سوا.",
  "لحظاتنا الحلوة والعفوية.",
  "لما نتصالح بعد الزعل.",
  "كل التفاصيل الصغيرة اللي تجمعنا.",
];

const ahmedGift: GiftData = {
  senderName: "علي",
  receiverName: "نوره",
  envelopeImage: "/images/envelope-placeholder.png",
  cardMessage: "جهزت لكِ مفاجآت صغيرة بكل الحب يا نوره ✨",
  birthdayImage: "/images/kid-placeholder.jpg",
  balloonImage: "/images/cat.png",
  birthdayWishesTitle: "كل عام وأنتِ أجمل أعيادي يا نوره 🎂✨",
  birthdayWishesMessage: `كل عام وأنتِ بخير يا حبيبتي، وكل عام وأنتِ أقرب شخص لقلبي وأجمل جزء من أيامي. أتمنى لك سنة جديدة ما تشوفين فيها إلا الفرح، وتتحقق لك فيها كل الأشياء اللي تتمنينها، وأتمنى أكون معك في كل لحظة حلوة تعيشينها.

ما أعرف كيف أوصف لك قد إيش وجودك يعني لي، لكن أعرف إني محظوظ فيك، ومحظوظ بكل لحظة جمعتني فيك. أحب ضحكتك، كلامك، تفاصيلك الصغيرة، وحتى الأشياء اللي يمكن أنتِ ما تنتبهين لها. وأنا آسف لو في يوم زعلتك، أنتِ أغلى ما عندي وما فيه شيء يستاهل زعلك يا ملكة قلبي.

يوم ميلاد سعيد لأجمل إنسانة عرفتها، وعسى كل أعياد ميلادك الجاية تكون وأنا جنبك. أحبك أكثر من كل سنة ❤️🎂`,
  thingsWeWannaDo,
  musicCoverImage: "/images/song-cover.jpg",
  musicUrl: "/music/our-song.mp3",
  songTitle: "",
};

const giftData: Record<string, GiftData> = {
  ahmed: ahmedGift,
  amir: ahmedGift,
  aya: {
    ...ahmedGift,
    senderName: "علي",
    cardMessage: "جهزت لكِ مفاجآت صغيرة بكل الحب يا نوره ✨",
  },
};

export default giftData;