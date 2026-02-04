export const artistProfile = {
    name: "mio",
    role: "Vocalist",
    description: "海辺の町に生まれる。日々の儚い瞬間を切り取るように歌い始めた。その透明な歌声とノスタルジックなメロディは、聴く人の心に優しく寄り添う。フィルムカメラと古書を好む。",
    details: [
        "誕生日: 10月14日",
        "血液型: A型",
        "趣味: フィルムカメラ、喫茶店巡り",
        "好物: ブラックコーヒー、カステラ"
    ]
};

export const discography = [
    {
        id: "blue-hour",
        title: "Blue Hour",
        type: "Single",
        releaseDate: "2024.04.10",
        coverImage: "/images/album_cover_1.png",
        tracks: ["1. Blue Hour", "2. 雨上がり"],
        description: "夜明け前の静かな時間を描いたデビューシングル。"
    },
    {
        id: "reminiscence",
        title: "Reminiscence",
        type: "Mini Album",
        releaseDate: "2024.11.23",
        coverImage: "/images/album_cover_2.png",
        tracks: ["1. 栞", "2. コーヒーの染み", "3. 古い時計", "4. 明日への手紙"],
        description: "懐かしい記憶を振り返る、短編集のような楽曲集。"
    },
    {
        id: "letter",
        title: "Letter",
        type: "Single",
        releaseDate: "2025.02.14",
        coverImage: "/images/album_cover_1.png", // Reusing for now
        tracks: ["1. Letter"],
        description: "遠く離れた大切な人へ捧げるバラード。"
    }
];

export const news = [
    {
        id: "1",
        date: "2025.02.01",
        title: "New Single『Letter』リリース決定",
        image: "/images/mio_slider_singing.png", // Example image
        content: "2月14日にmioのニューシングル『Letter』のリリースが決定しました。大切な人を想う気持ちを歌った一曲です。現在予約受付中です。"
    },
    {
        id: "2",
        date: "2025.01.15",
        title: "ライブ情報：『Nostalgic Night Vol.2』出演",
        image: "/images/mio_slider_city.png",
        content: "新宿LOFTにて開催されるアコースティックライブイベントへの出演が決定しました。チケットは1月20日より発売開始です。"
    },
    {
        id: "3",
        date: "2024.12.25",
        title: "公式サイト リニューアルオープン",
        image: "/images/mio_profile.png",
        content: "mioのオフィシャルサイトをリニューアルしました。最新情報や活動報告を随時更新していきます。"
    }
];

export const sliderImages = [
    {
        src: "/images/mio_slider_singing.png",
        alt: "Mio singing",
        text: "New Single『Letter』配信開始"
    },
    {
        src: "/images/mio_slider_city.png",
        alt: "Mio in city",
        text: "ライブツアー2025『Journey』開催決定"
    },
    {
        src: "/images/mio_profile.png",
        alt: "Mio profile",
        text: "オフィシャルファンクラブ『Monochrome』開設"
    }
];
