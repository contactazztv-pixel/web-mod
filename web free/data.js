// Dữ liệu đầy đủ tất cả tướng và skin
const heroesData = [{
        id: 105,
        name: "Toro",
        image: "https://dl.ops.kgtw.garenanow.com/CHT/HeroHeadPath/301050head.jpg",
        skins: [
            { id: 10501, name: "Toro Mặc định", image: "https://dl.ops.kgtw.garenanow.com/CHT/HeroTrainingLoadingNew_B36/10501.jpg", size: "2.3 MB", date: "23/01/2026",},
            { id: 10504, name: "Toro Ngưu hải vương", image: "https://dl.ops.kgtw.garenanow.com/CHT/HeroTrainingLoadingNew_B36/10504.jpg", size: "2.5 MB", date: "23/01/2026"},
            { id: 10506, name: "Toro Tử Lôi Thần Ngưu", image: "https://dl.ops.kgtw.garenanow.com/CHT/HeroTrainingLoadingNew_B36/10506.jpg", size: "2.8 MB", date: "23/01/2026"}
        ]
    },
    {
        id: 106,
        name: "Ryoma",
        image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/2f3fe854b98e664415c024a1e9f0396259d9b9ddb39921.jpg",
        skins: [
            { id: 10601, name: "Ryoma Ultraman", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/df73495281ed4d019cd7e45127b4ec475fbcc143c0c601.jpg", size: "2.4 MB", date: "23/01/2026", downloadUrl: "ultraman.zip" },
            { id: 10602, name: "Ryoma Samurai", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/b1a3864a554067fd8581d50a6cbd20755d5545baeb2b01.jpg", size: "2.6 MB", date: "23/01/2026", downloadUrl: "samurai ht.zip" },
            { id: 10603, name: "Ryoma Ailing", image: "https://lienquan.garena.vn/wp-content/uploads/2024/07/16310.jpg", size: "2.7 MB", date: "23/01/2026", downloadUrl: "alling.zip" },
        ]
    },
    {
        id: 107,
        name: "Zephys",
        image: "https://dl.ops.kgtw.garenanow.com/CHT/HeroHeadPath/301070head.jpg",
        skins: [
            { id: 10701, name: "Zephys Siêu Việt", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/c091b528121fc95a7fbafec96e3c8b335d1085804cdd11.jpg", size: "2.5 MB", date: "23/01/2026", downloadUrl: "#" },
            { id: 10702, name: "Zephys Inosuke Hashibira", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/82d33a4c723799818cb1e2bfd2a086ab6593f52cd98c71.jpg", size: "2.8 MB", date: "23/01/2026", downloadUrl: "#" },
            { id: 10703, name: "Zephys Kỷ Nguyên Hổ Phách", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/10714.jpg", size: "3.0 MB", date: "23/01/2026", downloadUrl: "#" },
        ]
    },
    // Thêm các tướng khác với cấu trúc tương tự
    {
        id: 108,
        name: "Gildur",
        image: "https://dl.ops.kgtw.garenanow.com/CHT/HeroHeadPath/301080head.jpg",
        skins: [
            { id: 10801, name: "Gildur Tiệc Bãi Biển", image: "https://dl.ops.kgtw.garenanow.com/CHT/HeroTrainingLoadingNew_B36/10801.jpg", size: "2.4 MB", date: "23/01/2026", downloadUrl: "#" },
            { id: 10802, name: "Gildur Xích long", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/9de5091d16bf4d3270e5426135a4195b65b37d9da36dc1.jpg", size: "2.6 MB", date: "23/01/2026", downloadUrl: "#" },
        ]
    },
    {
        id: 109,
        name: "Florentino",
        image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/9527c1cbad1c0656d0a4adf1dcec38e35c25f62d77d671.jpg",
        skins: [
            { id: 10901, name: "Florentino Giám sát tinh hệ", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/0d8171fed4e3d81310901b52ce41ff505d55457124cc41.png", size: "2.5 MB", date: "23/01/2026", downloadUrl: "#" },
            { id: 10902, name: "Florentino SEVEN", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/425a6d75f5bb71953d616a2e0003fc5a5fbcc15a065121.jpg", size: "2.7 MB", date: "23/01/2026", downloadUrl: "#" },
            { id: 10903, name: "Florentino Bá vương âm nhạc", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/62a0422102d9677c455bc4e8391b92ff6597ac48213da1.jpg", size: "2.8 MB", date: "23/01/2026", downloadUrl: "#" },
            { id: 10904, name: "Florentino Kỷ Nguyên Hổ Phách", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/52113.jpg", size: "2.6 MB", date: "23/01/2026", downloadUrl: "#" },
        ]
    }
    ,
{
    id: 110,
    name: "Zata",
    image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/fcd5c439a7cc37896ab98d568b662bec5ec66637da75d1.jpg",
    skins: [
        { id: 11001, name: "Zata Sứ giả tinh hệ", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/ae1b08764831edbdba17445d4963253c6117951c53e421.png", size: "2.5 MB", date: "23/01/2026", downloadUrl: "#" },
        { id: 11002, name: "Zata Chí tôn Tà Phượng", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/645cddaf233d0c9dc865942b7f2c01fb65976ffd8f5ec1.jpg", size: "2.7 MB", date: "23/01/2026", downloadUrl: "#" },
        { id: 11003, name: "Zata Tác gia đương đại", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/fc32fadb77438fa8fd337507485d6195659770694bd7e1.jpg", size: "2.7 MB", date: "23/01/2026", downloadUrl: "#" }
    ]
},
{
    id: 111,
    name: "Paine",
    image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/47861c6d53d72d0dbea2d1dba0b0e0365e8ade6f180931.jpg",
    skins: [
        { id: 11101, name: "Paine Ô Thước Đại hiệp", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/0b0214320d937e1a8c1986e128c805216593e411b569b1.jpg", size: "2.6 MB", date: "23/01/2026", downloadUrl: "#" },
        { id: 11102, name: "Paine Tử xà Bá tước", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/b0134d65fa37c65a97738f99a89e1bef660397f5d3c9c1.jpg", size: "2.8 MB", date: "23/01/2026", downloadUrl: "#" },
        { id: 11003, name: "Paine Megumi Fushiguro", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/13706.jpg", size: "2.7 MB", date: "23/01/2026", downloadUrl: "#" }
    ]
},
{
    id: 112,
    name: "Allain",
    image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/3aa1f0f335f87801117dbfa1d69b072b5ef1f1c297fe21.jpg",
    skins: [
        { id: 11201, name: "Allain Kirito Hắc kiếm sĩ", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/f7696367c10acf27c7b75ce22bf5a8f05f08440a7d0f11.jpg", size: "2.5 MB", date: "23/01/2026", downloadUrl: "#" },
        { id: 11202, name: "Allain Kirito", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/821ef914d9346290ddd89ab4ed1c42e06597b5bc3abaa1.jpg", size: "2.7 MB", date: "23/01/2026", downloadUrl: "#" },
        { id: 11002, name: "Allain Tuyết sơn song kiếm", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/1109d7bdf77baf0db232abf75ff311ff6597b5c8b88f41.jpg", size: "2.7 MB", date: "23/01/2026", downloadUrl: "#" }
    ]
},
{
    id: 113,
    name: "Yena",
    image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/61fa157164bf9d99e65bf40b802fb5745cfe1cd72c4671.jpg",
    skins: [
        { id: 11301, name: "Yena Huyền cửu thiên", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/95de24cddbe917e0a886b9b9756728c06594ed13d688a1.jpg", size: "2.4 MB", date: "23/01/2026", downloadUrl: "#" },
        { id: 11302, name: "Yena WaVe", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/7fb1cfdf5ea8d6994fea466ef97cef076594edc9e687b1.jpg", size: "2.6 MB", date: "23/01/2026", downloadUrl: "#" },
        { id: 11002, name: "Yena Trấn Yêu Thần Lộc", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/15413.jpg", size: "2.7 MB", date: "23/01/2026", downloadUrl: "#" },
        { id: 11002, name: "Yena Thần Sứ kiều diễm", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/15414.jpg", size: "2.7 MB", date: "23/01/2026", downloadUrl: "#" }
    ]
},
{
    id: 114,
    name: "Enzo",
    image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/81d7c827262287ce87639f3bfa048f5a5d149a6d571091.jpg",
    skins: [
        { id: 11401, name: "Enzo Mặc định", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/enzo1.jpg", size: "2.5 MB", date: "23/01/2026", downloadUrl: "#" },
        { id: 11402, name: "Enzo Sát Thủ", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/enzo2.jpg", size: "2.7 MB", date: "23/01/2026", downloadUrl: "#" }
    ]
},
{
    id: 115,
    name: "Hayate",
    image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/02c8e3d1db8ee8f32913b478884f33e05c8f254a7686f1.jpg",
    skins: [
        { id: 11501, name: "Hayate Mặc định", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/hayate1.jpg", size: "2.6 MB", date: "23/01/2026", downloadUrl: "#" },
        { id: 11502, name: "Hayate Tử Thần", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/hayate2.jpg", size: "2.8 MB", date: "23/01/2026", downloadUrl: "#" }
    ]
},
{
    id: 116,
    name: "Veres",
    image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/46c5f246040b9e750779aa41ffcbeaa15c3f06d63ce241.jpg",
    skins: [
        { id: 11601, name: "Veres Mặc định", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/veres1.jpg", size: "2.5 MB", date: "23/01/2026", downloadUrl: "#" },
        { id: 11602, name: "Veres Huyết Kiếm", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/veres2.jpg", size: "2.7 MB", date: "23/01/2026", downloadUrl: "#" }
    ]
},
{
    id: 117,
    name: "Elsu",
    image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/449789489494c0f108a3db5db3098e585bc98d17e666b1.jpg",
    skins: [
        { id: 11701, name: "Elsu Mặc định", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/elsu1.jpg", size: "2.4 MB", date: "23/01/2026", downloadUrl: "#" },
        { id: 11702, name: "Elsu Tuyết Ưng", image: "https://lienquan.garena.vn/wp-content/uploads/2024/05/elsu2.jpg", size: "2.6 MB", date: "23/01/2026", downloadUrl: "#" }
    ]
}

    // Bạn có thể tiếp tục thêm các tướng còn lại theo cấu trúc này
];

// Export dữ liệu
if (typeof module !== 'undefined' && module.exports) {
    module.exports = heroesData;
}