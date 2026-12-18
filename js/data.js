/* ==========================================================================
   data.js — NGUỒN DỮ LIỆU DUY NHẤT của Tumbleweed
   --------------------------------------------------------------------------
   Trước đây cùng một danh sách phim / show bị chép lặp ở 3 file khác nhau
   (phim.js, shows.js, user.js). Giờ chỉ còn MỘT chỗ này, mọi trang đều dùng chung.

   Muốn thêm phim / show / tin tức / sản phẩm mặc định: thêm một object vào
   mảng tương ứng bên dưới (đúng cấu trúc các object có sẵn) rồi tải lại trang.
   ========================================================================== */
window.TW_DATA = {
  /* Danh mục phim (sidebar trang Phim) */
  movieCategories: [
    {
      "id": "phimmoi",
      "name": "Phim mới"
    },
    {
      "id": "thang6",
      "name": "Tháng 6 tới"
    },
    {
      "id": "chinhkich",
      "name": "Chính Kịch"
    },
    {
      "id": "kinhdi",
      "name": "Kinh dị"
    },
    {
      "id": "hanhdong",
      "name": "Hành động"
    },
    {
      "id": "phieuluu",
      "name": "Phiêu lưu"
    },
    {
      "id": "tamlytoipham",
      "name": "Tâm lý tội phạm"
    },
    {
      "id": "den",
      "name": "Hài Kịch Đen"
    },
    {
      "id": "ngontinh",
      "name": "Lãng Mạn"
    },
    {
      "id": "tinhcamgiadinh",
      "name": "Tình cảm gia đình"
    },
    {
      "id": "hoathinh",
      "name": "Hoạt hình"
    },
    {
      "id": "anime",
      "name": "Anime"
    },
    {
      "id": "hai",
      "name": "Phim hài"
    },
    {
      "id": "viet",
      "name": "Phim Việt"
    },
    {
      "id": "vientuong",
      "name": "Viễn Tưởng"
    },
    {
      "id": "phepthuat",
      "name": "Phép Thuật"
    },
    {
      "id": "giatgan",
      "name": "Giật Gân"
    },
    {
      "id": "bian",
      "name": "Bí Ẩn"
    },
    {
      "id": "thanthoai",
      "name": "Thần Thoại"
    },
    {
      "id": "han",
      "name": "Phim Hàn"
    }
  ],

  /* Danh sách phim. categories: id danh mục; editor/trending: hiển thị huy hiệu */
  movies: [
    {
      "id": "wildrobot",
      "title": "The Wild Robot",
      "year": 2024,
      "duration": "104 phút",
      "state": "Đang chiếu rạp",
      "categories": [
        "phimmoi",
        "hoathinh",
        "phieuluu",
        "thang6"
      ],
      "editor": false,
      "trending": true,
      "img": "images/phim/p1.jpg"
    },
    {
      "id": "flow",
      "title": "Flow",
      "year": 2024,
      "duration": "85 phút",
      "state": "Đang chiếu rạp",
      "categories": [
        "thang6",
        "hoathinh"
      ],
      "editor": false,
      "trending": true,
      "img": "images/phim/p2.webp"
    },
    {
      "id": "nhabanu",
      "title": "Nhà Bà Nữ",
      "year": 2023,
      "duration": "102 phút",
      "state": "Đã chiếu",
      "categories": [
        "viet",
        "tinhcamgiadinh",
        "hai"
      ],
      "editor": false,
      "trending": false,
      "img": "images/phim/p3.jpg"
    },
    {
      "id": "dune2",
      "title": "Hành Tinh Cát 2",
      "year": 2024,
      "duration": "166 phút",
      "state": "NA",
      "categories": [
        "hanhdong",
        "phieuluu",
        "vientuong"
      ],
      "editor": true,
      "trending": true,
      "img": "images/phim/p4.jpg"
    },
    {
      "id": "parasite",
      "title": "Ký Sinh Trùng",
      "year": 2019,
      "duration": "132 phút",
      "state": "Đã chiếu",
      "categories": [
        "han",
        "tamlytoipham",
        "bian",
        "giatgan",
        "hai",
        "den"
      ],
      "editor": true,
      "trending": true,
      "img": "images/phim/p5.jpg"
    },
    {
      "id": "thesubstance",
      "title": "Thần Dược",
      "year": 2024,
      "duration": "140 phút",
      "state": "Đã chiếu",
      "categories": [
        "kinhdi",
        "hai",
        "giatgan",
        "vientuong",
        "den"
      ],
      "editor": false,
      "trending": false,
      "img": "images/phim/p6.webp"
    },
    {
      "id": "avatar2",
      "title": "Avatar 2: Dòng Chảy Của Nước",
      "year": 2022,
      "duration": "192 phút",
      "state": "Đã chiếu",
      "categories": [
        "phieuluu",
        "vientuong",
        "hanhdong"
      ],
      "editor": true,
      "trending": false,
      "img": "images/phim/p7.jpeg"
    },
    {
      "id": "hereditary",
      "title": "Hereditary",
      "year": 2018,
      "duration": "127 phút",
      "state": "Đã chiếu",
      "categories": [
        "kinhdi",
        "tamlytoipham",
        "giatgan",
        "bian"
      ],
      "editor": false,
      "trending": false,
      "img": "images/phim/p8.jpg"
    },
    {
      "id": "inthiscorneroftheworld",
      "title": "Góc Khuất Của Thế Giới",
      "year": 2016,
      "duration": "129 phút",
      "state": "Đã chiếu",
      "categories": [
        "hoathinh",
        "anime"
      ],
      "editor": false,
      "trending": false,
      "img": "images/phim/p9.jpg"
    },
    {
      "id": "pulpfiction",
      "title": "Chuyện Tào Lao",
      "year": 1994,
      "duration": "154 phút",
      "state": "NA",
      "categories": [
        "hai",
        "tamlytoipham",
        "giatgan",
        "den"
      ],
      "editor": true,
      "trending": false,
      "img": "images/phim/p10.jpg"
    },
    {
      "id": "shawshank",
      "title": "Nhà Tù Shawshank",
      "year": 1994,
      "duration": "142 phút",
      "state": "Đã chiếu",
      "categories": [
        "chinhkich"
      ],
      "editor": true,
      "trending": true,
      "img": "images/phim/p11.jpg"
    },
    {
      "id": "taxidriver",
      "title": "Tài Xế Taxi",
      "year": 1976,
      "duration": "114 phút",
      "state": "Đã chiếu",
      "categories": [
        "chinhkich",
        "tamlytoipham"
      ],
      "editor": true,
      "trending": true,
      "img": "images/phim/p12.jpg"
    },
    {
      "id": "thegodfather",
      "title": "Bố Già",
      "year": 1972,
      "duration": "175 phút",
      "state": "Đã chiếu",
      "categories": [
        "chinhkich",
        "tamlytoipham"
      ],
      "editor": true,
      "trending": false,
      "img": "images/phim/p13.jpg"
    },
    {
      "id": "spiritedaway",
      "title": "Vùng Đất Linh Hồn",
      "year": 2001,
      "duration": "125 phút",
      "state": "Đã chiếu",
      "categories": [
        "hoathinh",
        "anime",
        "phieuluu",
        "phepthuat"
      ],
      "editor": true,
      "trending": true,
      "img": "images/phim/p14.jpg"
    },
    {
      "id": "aladdin",
      "title": "Aladdin",
      "year": 2019,
      "duration": "128 phút",
      "state": "Đã chiếu",
      "categories": [
        "phepthuat",
        "phieuluu",
        "hanhdong",
        "hai"
      ],
      "editor": false,
      "trending": false,
      "img": "images/phim/p15.jpeg"
    },
    {
      "id": "bluevalentine",
      "title": "Lễ Tình Nhân Xanh",
      "year": 2010,
      "duration": " 120 phút",
      "state": "Đã chiếu",
      "categories": [
        "ngontinh",
        "chinhkich"
      ],
      "editor": false,
      "trending": false,
      "img": "images/phim/p16.jpg"
    },
    {
      "id": "hercules",
      "title": "Hercules: The Thracian Wars",
      "year": 2014,
      "duration": "98 phút",
      "state": "Đã chiếu",
      "categories": [
        "hanhdong",
        "phieuluu",
        "thanthoai"
      ],
      "editor": true,
      "trending": false,
      "img": "images/phim/p17.jpg"
    },
    {
      "id": "fanstaticbeast",
      "title": "Sinh Vật Huyền Bí",
      "year": 2016,
      "duration": "133 phút",
      "state": "Đã chiếu",
      "categories": [
        "phieuluu",
        "hai",
        "thanthoai",
        "phepthuat"
      ],
      "editor": false,
      "trending": false,
      "img": "images/phim/p18.jpg"
    },
    {
      "id": "bladerunner2049",
      "title": "Tội Phạm Nhân Bản 2049",
      "year": 2017,
      "duration": "163 phút",
      "state": "Đã chiếu",
      "categories": [
        "vientuong",
        "hanhdong",
        "phieuluu",
        "giatgan"
      ],
      "editor": true,
      "trending": true,
      "img": "images/phim/p19.jpg"
    },
    {
      "id": "mai",
      "title": "Mai",
      "year": 2024,
      "duration": "131 phút",
      "state": "Đã chiếu",
      "categories": [
        "ngontinh",
        "hai",
        "viet"
      ],
      "editor": true,
      "trending": false,
      "img": "images/phim/p20.jpg"
    },
    {
      "id": "extremejob",
      "title": "Nghề Siêu Khó",
      "year": 2019,
      "duration": "111 phút",
      "state": "Đã chiếu",
      "categories": [
        "hai",
        "han",
        "hanhdong"
      ],
      "editor": false,
      "trending": true,
      "img": "images/phim/p21.jpg"
    },
    {
      "id": "myneighbor",
      "title": "Hàng Xóm Của Tôi Là Totoro",
      "year": 1988,
      "duration": "86 phút",
      "state": "Đã chiếu",
      "categories": [
        "hoathinh",
        "anime",
        "tinhcamgiadinh",
        "hai",
        "phepthuat"
      ],
      "editor": true,
      "trending": true,
      "img": "images/phim/p22.jpg"
    },
    {
      "id": "thelobster",
      "title": "Những Người Độc Thân",
      "year": 2015,
      "duration": "118 phút",
      "state": "Đã chiếu",
      "categories": [
        "den",
        "vientuong",
        "hai",
        "giatgan",
        "ngontinh"
      ],
      "editor": true,
      "trending": true,
      "img": "images/phim/p23.jpg"
    },
    {
      "id": "5cm",
      "title": "5 Centimet Trên Giây",
      "year": 2007,
      "duration": "63 phút",
      "state": "Đã chiếu",
      "categories": [
        "hoathinh",
        "anime",
        "ngontinh",
        "chinhkich",
        "vientuong"
      ],
      "editor": true,
      "trending": true,
      "img": "images/phim/p244.jpg"
    },
    {
      "id": "elcamino",
      "title": "El Camino",
      "year": 2019,
      "duration": "122 phút",
      "state": "Đã chiếu",
      "categories": [
        "hanhdong",
        "giatgan",
        "tamlytoipham"
      ],
      "editor": true,
      "trending": true,
      "img": "images/phim/p25.webp"
    },
    {
      "id": "littlewoman",
      "title": "Những Người Phụ Nữ Nhỏ Bé",
      "year": 2019,
      "duration": "135 phút",
      "state": "Đã chiếu",
      "categories": [
        "ngontinh",
        "chinhkich",
        "tinhcamgiadinh",
        "hai"
      ],
      "editor": true,
      "trending": false,
      "img": "images/phim/p26.webp"
    },
    {
      "id": "pi",
      "title": "Cuộc Đời Của Pi",
      "year": 2012,
      "duration": "127 phút",
      "state": "Đã chiếu",
      "categories": [
        "phieuluu",
        "hai"
      ],
      "editor": false,
      "trending": false,
      "img": "images/phim/p27.webp"
    }
  ],

  /* Danh mục TV Shows */
  showCategories: [
    {
      "id": "usuk",
      "name": "Us-uk"
    },
    {
      "id": "vn",
      "name": "Việt Nam"
    },
    {
      "id": "chinhkich",
      "name": "Chính kịch"
    },
    {
      "id": "gameshow",
      "name": "Gameshow"
    },
    {
      "id": "hoathinh",
      "name": "Hoạt hình"
    },
    {
      "id": "cotrang",
      "name": "Cổ trang"
    },
    {
      "id": "giatgan",
      "name": "Giật gân"
    },
    {
      "id": "haihuoc",
      "name": "Hài hước"
    },
    {
      "id": "tx",
      "name": "Thanh xuân"
    },
    {
      "id": "thtt",
      "name": "Truyền hình thực tế"
    },
    {
      "id": "kdrama",
      "name": "K-Drama"
    },
    {
      "id": "hd",
      "name": "Hành động"
    },
    {
      "id": "tailieu",
      "name": "Tài liệu"
    },
    {
      "id": "sitcom",
      "name": "Sitcom"
    },
    {
      "id": "khoahocvt",
      "name": "Khoa học viễn tưởng"
    }
  ],

  /* Danh sách TV Shows. end = null nghĩa là đang phát sóng */
  shows: [
    {
      "id": "friends",
      "name": "Friends",
      "start": 1994,
      "end": 2004,
      "duration": "22 phút/tập",
      "state": "Đã Kết Thúc - 10 Mùa",
      "episodes": 236,
      "category": [
        "usuk",
        "sitcom",
        "haihuoc"
      ],
      "editor": true,
      "trending": true,
      "img": "images/shows/s1.jpg"
    },
    {
      "id": "whoisamillionaire",
      "name": "Ai Là Triệu Phú",
      "start": 2005,
      "end": null,
      "duration": "55 phút/tập",
      "state": "Đang phát sóng",
      "episodes": 700,
      "category": [
        "vn",
        "gameshow"
      ],
      "editor": true,
      "trending": true,
      "img": "images/shows/s2.jpg"
    },
    {
      "id": "planetearth",
      "name": "Planet Earth",
      "start": 2006,
      "end": 2016,
      "duration": "50 phút/tập",
      "state": "Đã kết thúc - 2 Mùa",
      "episodes": 11,
      "category": [
        "usuk",
        "tailieu",
        "khoahoc",
        "thtt"
      ],
      "editor": false,
      "trending": false,
      "img": "images/shows/s3.jpg"
    },
    {
      "id": "breakingbad",
      "name": "Tập Làm Người Xấu",
      "start": 2008,
      "end": 2013,
      "duration": "50 phút/tập",
      "state": "Đã kết thúc - 5 Mùa",
      "episodes": 62,
      "category": [
        "usuk",
        "hd",
        "giatgan",
        "chinhkich"
      ],
      "editor": true,
      "trending": true,
      "img": "images/shows/s4.jpg"
    },
    {
      "id": "quyt",
      "name": "Khi Cuộc Đời Cho Bạn Quả Quýt",
      "start": 2025,
      "end": 2025,
      "duration": "60 phút/tập",
      "state": "Đã kết thúc - 1 Mùa",
      "episodes": 16,
      "category": [
        "haihuoc",
        "chinhkich",
        "kdrama"
      ],
      "editor": false,
      "trending": true,
      "img": "images/shows/s5.jpg"
    },
    {
      "id": "pk",
      "name": "Bóng Ma Anh Quốc",
      "start": 2013,
      "end": null,
      "duration": "54 phút/tập",
      "state": "Đang phát sóng - 6 Mùa",
      "episodes": 36,
      "category": [
        "usuk",
        "hanhdong",
        "chinhkich",
        "giatgan"
      ],
      "editor": true,
      "trending": false,
      "img": "images/shows/s6.jpg"
    },
    {
      "id": "rickandmorty",
      "name": "Rick & Morty",
      "start": 2013,
      "end": null,
      "duration": "23 phút/tập",
      "state": "Đang phát sóng - 8 Mùa",
      "episodes": 71,
      "category": [
        "hoathinh",
        "usuk",
        "haihuoc",
        "giatgan"
      ],
      "editor": false,
      "trending": true,
      "img": "images/shows/s7.jpg"
    },
    {
      "id": "runningmanvn",
      "name": "Running Man Vietnam",
      "start": 2019,
      "end": null,
      "duration": "75 phút/tập",
      "state": "Đang phát sóng - 2 Mùa",
      "episodes": 50,
      "category": [
        "vn",
        "gameshow",
        "haihuoc",
        "thtt"
      ],
      "editor": false,
      "trending": true,
      "img": "images/shows/s8.jpg"
    },
    {
      "id": "solo",
      "name": "Thăng Cấp Một Mình",
      "start": 2024,
      "end": null,
      "duration": "25 phút/tập",
      "state": "Đang phát sóng - 2 Mùa",
      "episodes": 50,
      "category": [
        "hoathinh",
        "hanhdong",
        "haihuoc"
      ],
      "editor": true,
      "trending": true,
      "img": "images/shows/s9.webp"
    },
    {
      "id": "sop",
      "name": "Gia Đình Sopranos",
      "start": 1999,
      "end": 2007,
      "duration": "53 phút/tập",
      "state": "Đã kết thúc - 6 Mùa",
      "episodes": 86,
      "category": [
        "chinhkich",
        "usuk"
      ],
      "editor": true,
      "trending": true,
      "img": "images/shows/s9.jpg"
    },
    {
      "id": "throne",
      "name": "Trò Chơi Vương Quyền",
      "start": 2011,
      "end": 2019,
      "duration": "60 phút/tập",
      "state": "Đã kết thúc - 8 Mùa",
      "episodes": 74,
      "category": [
        "chinhkich",
        "usuk",
        "hanhdong",
        "giatgan"
      ],
      "editor": false,
      "trending": false,
      "img": "images/shows/s10.jpg"
    },
    {
      "id": "light",
      "name": "Chiếc Bật Lửa Và Váy Công Chúa",
      "start": 2022,
      "end": 2022,
      "duration": "45 phút/tập",
      "state": "Đã kết thúc - 1 Mùa",
      "episodes": 36,
      "category": [
        "tx",
        "haihuoc"
      ],
      "editor": true,
      "trending": false,
      "img": "images/shows/s11.jpg"
    },
    {
      "id": "belove",
      "name": "Mùa Hè Yêu Dấu Của Chúng Ta",
      "start": 2021,
      "end": 2022,
      "duration": "65 phút/tập",
      "state": "Đã kết thúc - 1 Mùa",
      "episodes": 16,
      "category": [
        "kdrama",
        "tx",
        "haihuoc"
      ],
      "editor": false,
      "trending": false,
      "img": "images/shows/s12.jpg"
    },
    {
      "id": "at",
      "name": "Attack On Titans",
      "start": 2013,
      "end": 2023,
      "duration": "24 phút/tập",
      "state": "Đã kết thúc - 4 Mùa",
      "episodes": 82,
      "category": [
        "hanhdong",
        "giatgan",
        "hoathinh"
      ],
      "editor": true,
      "trending": true,
      "img": "images/shows/s13.webp"
    },
    {
      "id": "black",
      "name": "Gương Đen",
      "start": 2011,
      "end": null,
      "duration": "60 phút/tập",
      "state": "Đang phát sóng - 7 Mùa",
      "episodes": 33,
      "category": [
        "khoahocvt",
        "giatgan",
        "hanhdong",
        "haihuoc"
      ],
      "editor": true,
      "trending": true,
      "img": "images/shows/s14.webp"
    },
    {
      "id": "hccc",
      "name": "Hoàn Châu Cách Cách",
      "start": 1998,
      "end": 1999,
      "duration": "45 phút/tập",
      "state": "Đã kết thúc - 3 Mùa",
      "episodes": 112,
      "category": [
        "chinhkich",
        "cotrang",
        "haihuoc",
        "hanhdong"
      ],
      "editor": true,
      "trending": true,
      "img": "images/shows/s14.jpg"
    },
    {
      "id": "1988",
      "name": "Lời Hồi Đáp 1988",
      "start": 2015,
      "end": 2016,
      "duration": "93 phút/tập",
      "state": "Đã kết thúc - 1 Mùa",
      "episodes": 20,
      "category": [
        "chinhkich",
        "kdrama",
        "tx",
        "haihuoc"
      ],
      "editor": false,
      "trending": false,
      "img": "images/shows/s15.jpg"
    },
    {
      "id": "pen",
      "name": "Cánh Cụt",
      "start": 2024,
      "end": 2024,
      "duration": "60 phút/tập",
      "state": "Đã kết thúc - 1 Mùa",
      "episodes": 8,
      "category": [
        "chinhkich",
        "usuk",
        "hanhdong",
        "giatgan",
        "hanhdong"
      ],
      "editor": true,
      "trending": true,
      "img": "images/shows/s16.jpg"
    },
    {
      "id": "us",
      "name": "The Last Of Us",
      "start": 2023,
      "end": null,
      "duration": "47 phút/tập",
      "state": "Đang phát sóng - 2 Mùa",
      "episodes": 16,
      "category": [
        "chinhkich",
        "usuk",
        "hanhdong",
        "khoahocvt"
      ],
      "editor": true,
      "trending": false,
      "img": "images/shows/s17.jpg"
    },
    {
      "id": "adol",
      "name": "Biến Cố Tuổi Thành Niên",
      "start": 2025,
      "end": null,
      "duration": "50 phút/tập",
      "state": "Đang phát sóng - 1 Mùa",
      "episodes": 4,
      "category": [
        "chinhkich",
        "usuk"
      ],
      "editor": false,
      "trending": false,
      "img": "images/shows/s19.png"
    },
    {
      "id": "arcane",
      "name": "Arcane",
      "start": 2021,
      "end": 2024,
      "duration": "41 phút/tập",
      "state": "Đã kết thúc - 2 Mùa",
      "episodes": 18,
      "category": [
        "hoathinh",
        "usuk",
        "hanhdong"
      ],
      "editor": true,
      "trending": true,
      "img": "images/shows/s21.jpg"
    },
    {
      "id": "shame",
      "name": "Không Biết Xấu Hổ",
      "start": 2011,
      "end": 2021,
      "duration": "48 phút/tập",
      "state": "Đã kết thúc - 11 Mùa",
      "episodes": 134,
      "category": [
        "chinhkich",
        "usuk",
        "haihuoc"
      ],
      "editor": false,
      "trending": false,
      "img": "images/shows/s22.jpg"
    }
  ],

  /* Tin tức (trang Tin Tức). time: chuỗi ISO 8601 */
  news: [
    {
      "id": "news1",
      "title": "Công bố 3 diễn viên Harry Potter bản truyền hình",
      "author": "Quang Anh",
      "time": "2025-05-27T08:10:00Z",
      "categories": [
        "tinmoi",
        "tg",
        "celeb",
        "phimanh",
        "tinhot"
      ],
      "preview": "Dominic McLaughlin - diễn viên 11 tuổi người Scotland - vượt hàng nghìn ứng viên để đóng Harry Potter trong phim truyền hình cùng tên...",
      "img": "images/tt/t1.webp"
    },
    {
      "id": "news2",
      "title": "Hoạt hình Việt trỗi dậy mùa hè",
      "author": "Kim Đồng",
      "time": "2025-05-24T13:25:00Z",
      "categories": [
        "tinhot",
        "vietnam",
        "tinmoi",
        "phimanh"
      ],
      "preview": "Lần đầu tiên hoạt hình Việt gây chú ý với khán giả khi có hai phim liên tiếp ra rạp là 'Dế Mèn phiêu lưu ký' và 'Trạng Quỳnh nhí'",
      "img": "images/tt/t2.webp"
    },
    {
      "id": "news3",
      "title": "Diễn viên 'Em và Trịnh' tái hợp trên màn ảnh ",
      "author": "Quang Anh",
      "time": "2025-05-28T13:25:00Z",
      "categories": [
        "tinhot",
        "tinmoi",
        "phimanh",
        "celeb"
      ],
      "preview": "Avin Lu và Hoàng Hà - từng đóng cặp trong 'Em và Trịnh' - tham gia phim điện ảnh về thời thanh xuân 'Điều ước cuối cùng'. ",
      "img": "images/tt/t3.jpg"
    },
    {
      "id": "news4",
      "title": "Phim của Thư Kỳ thắng giải đặc biệt tại Cannes 2025",
      "author": "Light Nguyễn",
      "time": "2025-05-26T13:25:00Z",
      "categories": [
        "tinhot",
        "tg",
        "phimanh",
        "celeb"
      ],
      "preview": "Pháp-'Resurrection' - có Thư Kỳ đóng chính - giành giải đặc biệt (Prix Spécial) tại Liên hoan phim Cannes 2025. ",
      "img": "images/tt/t4.webp"
    },
    {
      "id": "news5",
      "title": "Cannes 2025-chính trị lấn át điện ảnh",
      "author": "Napoleon Nguyễn",
      "time": "2025-05-27T13:25:00Z",
      "categories": [
        "tinhot",
        "tinmoi",
        "phimanh",
        "tg"
      ],
      "preview": "Tiêu chí tôn vinh điện ảnh ở Liên hoan phim Cannes bị lu mờ khi thông điệp chính trị, vấn đề thuế quan chiếm lĩnh sự chú ý. ",
      "img": "images/tt/t5.jpg"
    },
    {
      "id": "news6",
      "title": "'Lilo & Stitch' - phép màu từ tình thân.",
      "author": "Lights Night",
      "time": "2025-05-23T13:25:00Z",
      "categories": [
        "tg",
        "phimanh"
      ],
      "preview": "Cô bé Lilo dạy người bạn ngoài hành tinh về ý nghĩa của gia đình bằng tình thương và sự kiên nhẫn, trong phim live-action 'Lilo & Stitch'. ",
      "img": "images/tt/t6.webp"
    },
    {
      "id": "news7",
      "title": "Nghệ sĩ Đức Khuê tái xuất màn ảnh rộng.",
      "author": "Quang Anh",
      "time": "2025-05-26T13:25:00Z",
      "categories": [
        "tinmoi",
        "vietnam",
        "phimanh",
        "celeb"
      ],
      "preview": "Nghệ sĩ Đức Khuê trở lại điện ảnh sau bảy năm, với phim kinh dị 'Út Lan: Oán linh giữ của'.",
      "img": "images/tt/t7.png"
    },
    {
      "id": "news8",
      "title": "Elle Fanning khóc khi nhận tràng pháo tay 15 phút tại Cannes ",
      "author": "Light Night",
      "time": "2025-05-24T13:25:00Z",
      "categories": [
        "tinhot",
        "tg",
        "phimanh",
        "celeb"
      ],
      "preview": "Diễn viên Elle Fanning xúc động nhận sự tán thưởng từ khán giả khi ra mắt 'Sentimental Value' tại Liên hoan phim Cannes 2025.",
      "img": "images/tt/t8.jpg"
    },
    {
      "id": "news9",
      "title": "'Jurassic World 7' hé lộ cảnh Scarlett Johansson đối đầu khủng long",
      "author": "Quang Anh",
      "time": "2025-05-27T13:25:00Z",
      "categories": [
        "tinhot",
        "tg",
        "tinmoi",
        "celeb",
        "phimanh"
      ],
      "preview": "Scarlett Johansson vào vai trưởng đoàn thám hiểm chạm trán nhiều loài khủng long trong trailer phần phim 'Jurassic World: Rebirth', sẽ ra mắt trong nước ngày 4/7",
      "img": "images/tt/t10.avif"
    },
    {
      "id": "news10",
      "title": "Phim 'Chốt đơn' của Thùy Tiên bị gỡ khỏi hệ thống rạp",
      "author": "Light Nguyễn",
      "time": "2025-05-28T13:25:00Z",
      "categories": [
        "tinhot",
        "vietnam",
        "phimanh",
        "celeb"
      ],
      "preview": "'Chốt đơn' - phim về nghề bán hàng online có hoa hậu Thùy Tiên đóng chính - bị gỡ khỏi hệ thống website rạp, dù sắp đến ngày chiếu.",
      "img": "images/tt/t11.webp"
    },
    {
      "id": "news11",
      "title": "Tài tử Denzel Washington nhận Cành Cọ Vàng danh dự",
      "author": "Light Light",
      "time": "2025-05-25T13:25:00Z",
      "categories": [
        "tinhot",
        "tg",
        "celeb"
      ],
      "preview": "Denzel Washington được trao Cành Cọ Vàng danh dự cho sự nghiệp diễn xuất, trong lần đầu góp mặt tại Liên hoan phim Cannes.",
      "img": "images/tt/t11.jpg"
    },
    {
      "id": "news12",
      "title": "'Địa đạo' bản đặc biệt chiếu sớm trên Galaxy Play",
      "author": "Yassuo 1st",
      "time": "2025-05-20T13:25:00Z",
      "categories": [
        "vietnam",
        "phimanh"
      ],
      "preview": "'Địa đạo - Mặt trời trong bóng tối' bản đặc biệt hé lộ số phận nhân vật Bảy Theo, chiếu sớm và độc quyền trên Galaxy Play, từ ngày 19/5. ",
      "img": "images/tt/t12.webp"
    },
    {
      "id": "news13",
      "title": "Phim tài liệu tiết lộ Justin Bieber 'bán bài hát vì nguy cơ phá sản'",
      "author": "Quang Anh",
      "time": "2025-05-29T13:25:00Z",
      "categories": [
        "tinhot",
        "tg",
        "phimanh",
        "celeb"
      ],
      "preview": "Phim tài liệu 'TMZ Investigates: What Happened to Justin Bieber?' cho biết ca sĩ bán gần 300 bài hát với giá 200 triệu USD để tránh nguy cơ phá sản. ",
      "img": "images/tt/t14.webp"
    },
    {
      "id": "news14",
      "title": "Phim 'Trạng Quỳnh' tung cảnh đại chiến với Cửu Vĩ Hồ",
      "author": "Anh Nguyễn",
      "time": "2025-05-30T13:25:00Z",
      "categories": [
        "tinhot",
        "vietnam",
        "phimanh",
        "tinmoi"
      ],
      "preview": "Phim hoạt hình về Trạng Quỳnh giới thiệu tạo hình Cửu Vĩ Hồ - thế lực hắc ám đối đầu nhân vật chính trong chuyến phiêu lưu.",
      "img": "images/tt/t15.png"
    },
    {
      "id": "news15",
      "title": "'Thám tử Kiên' vượt doanh thu 'Lật mặt 8'",
      "author": "Yassuo Sweeper",
      "time": "2025-05-22T13:25:00Z",
      "categories": [
        "tinhot",
        "vietnam",
        "phimanh"
      ],
      "preview": "'Thám tử Kiên' đạt 211 tỷ đồng sau nửa tháng ra rạp, vượt 'Lật mặt 8' của Lý Hải - tác phẩm chiếu cùng dịp.",
      "img": "images/tt/t16.webp"
    },
    {
      "id": "news16",
      "title": "Bom tấn 'Superman' tung trailer",
      "author": "Quang Anh",
      "time": "2025-05-21T13:25:00Z",
      "categories": [
        "tinhot",
        "tg",
        "phimanh",
        "celeb"
      ],
      "preview": "Trailer 'Superman' hé lộ quá trình Superman - David Corenswet đóng - nỗ lực hòa nhập xã hội loài người dưới vỏ bọc nhà báo Clark Kent. ",
      "img": "images/tt/t17.jpg"
    },
    {
      "id": "news17",
      "title": "Dàn sao 'Dòng máu anh hùng' sau gần 20 năm",
      "author": "Napoleon Nguyễn",
      "time": "2025-05-20T13:25:00Z",
      "categories": [
        "vietnam",
        "phimanh",
        "celeb"
      ],
      "preview": "Ngô Thanh Vân hạnh phúc bên chồng kém 11 tuổi, Johnny Trí Nguyễn kết thúc mối tình với bạn gái Nhung Kate, sau 18 năm đóng 'Dòng máu anh hùng'. ",
      "img": "images/tt/t17.webp"
    },
    {
      "id": "news18",
      "title": "Các công đoàn kêu gọi ông Trump giảm thuế cho Hollywood",
      "author": "Alexander Đại Đế",
      "time": "2025-06-01T13:25:00Z",
      "categories": [
        "tinhot",
        "tg",
        "tinmoi"
      ],
      "preview": "Mỹ-Công đoàn Hollywood kêu gọi Tổng thống Donald Trump khấu trừ chi phí cho ngành giải trí, sau khi ông muốn áp thuế 100% phim sản xuất ngoài nước Mỹ. ",
      "img": "images/tt/t18.avif"
    },
    {
      "id": "news19",
      "title": "Tài tử 'Gia đình là số một' đóng phim hợp tác Việt - Hàn",
      "author": "Quang Anh",
      "time": "2025-05-24T13:25:00Z",
      "categories": [
        "tinhot",
        "vietnam",
        "phimanh",
        "celeb"
      ],
      "preview": "Ngôi sao 'Gia đình là số một' Jung Il Woo đóng cặp Juliet Bảo Ngọc - diễn viên 'Tro tàn rực rỡ', trong phim hợp tác Việt - Hàn. ",
      "img": "images/tt/t20.jpg"
    }
  ],

  /* Sản phẩm cửa hàng mặc định. Admin có thể thêm/sửa/xoá — dữ liệu sửa được lưu ở localStorage("shopData") */
  shop: [
    {
      "category": "Poster phim",
      "items": [
        {
          "name": "Poster The Wild Robot",
          "img": "images/store/p1.jpg",
          "price": 104000,
          "stock": 10
        },
        {
          "name": "Poster Flow",
          "img": "images/store/p2.webp",
          "price": 124000,
          "stock": 18
        },
        {
          "name": "Poster Dune",
          "img": "images/store/p3.avif",
          "price": 159000,
          "stock": 3
        },
        {
          "name": "Poster Oppenheimer",
          "img": "images/store/p4.webp",
          "price": 55000,
          "stock": 43
        },
        {
          "name": "Poster AVG: Endgame",
          "img": "images/store/p5.jpg",
          "price": 83200,
          "stock": 8
        },
        {
          "name": "Poster Mario The Movie",
          "img": "images/store/p6.jpg",
          "price": 99000,
          "stock": 9
        },
        {
          "name": "Poster Breaking Bad",
          "img": "images/store/p8.jpg",
          "price": 390000,
          "stock": 1
        },
        {
          "name": "Poster Mùi Cỏ Cháy",
          "img": "images/store/p9.jpg",
          "price": 999999999,
          "stock": 100
        },
        {
          "name": "Poster Thunderbolts",
          "img": "images/store/p7.jpeg",
          "price": 140000,
          "stock": 3
        },
        {
          "name": "Poster Không Gia Đình",
          "img": "images/store/p10.webp",
          "price": 64000,
          "stock": 12
        }
      ]
    },
    {
      "category": "Đồ lưu niệm",
      "items": [
        {
          "name": "Móc khóa Star War",
          "img": "images/store/l1.jpg",
          "price": 12000,
          "stock": 14
        },
        {
          "name": "Mô Hình Flow",
          "img": "images/store/l2.jpeg",
          "price": 68000,
          "stock": 5
        },
        {
          "name": "Godzilla Diorama",
          "img": "images/store/l3.jpg",
          "price": 116000,
          "stock": 21
        },
        {
          "name": "Sticker Người Nhện",
          "img": "images/store/l4.jpg",
          "price": 16000,
          "stock": 75
        },
        {
          "name": "Ốp Lưng BR 2049(CN)",
          "img": "images/store/l5.jpg",
          "price": 24000,
          "stock": 4
        },
        {
          "name": "Zippo Peaky Blinders",
          "img": "images/store/l6.jpg",
          "price": 356000,
          "stock": 9
        },
        {
          "name": "Túi DIY SpongeBob",
          "img": "images/store/l7.webp",
          "price": 88888,
          "stock": 52
        },
        {
          "name": "Ly Nước Kungfu Panda",
          "img": "images/store/l8.jpg",
          "price": 220000,
          "stock": 37
        }
      ]
    },
    {
      "category": "Quần áo, phụ kiện",
      "items": [
        {
          "name": "Áo thun Planet Of Apes",
          "img": "images/store/a1.jpg",
          "price": 212000,
          "stock": 11
        },
        {
          "name": "Áo Thun The Flash",
          "img": "images/store/a2.webp",
          "price": 112000,
          "stock": 21
        },
        {
          "name": "Áo khoác The Drive",
          "img": "images/store/a3.jpg",
          "price": 1346000,
          "stock": 34
        },
        {
          "name": "Áo Hoodie Scream",
          "img": "images/store/a4.jpg",
          "price": 200000,
          "stock": 99
        },
        {
          "name": "Pjama Avatar Nickelodon",
          "img": "images/store/a5.jpg",
          "price": 4267000,
          "stock": 42
        },
        {
          "name": "Áo len Homelander",
          "img": "images/store/a6.jpg",
          "price": 2150000,
          "stock": 2
        },
        {
          "name": "LE Sneaker Disney's",
          "img": "images/store/a7.png",
          "price": 54120000,
          "stock": 15
        },
        {
          "name": "Fendi's LE Pokemon",
          "img": "images/store/a8.avif",
          "price": 34650000,
          "stock": 9
        },
        {
          "name": "Invicta's LE Joker",
          "img": "images/store/a9.jpg",
          "price": 1990000,
          "stock": 36
        },
        {
          "name": "Mũ Venom",
          "img": "images/store/a10.webp",
          "price": 972000,
          "stock": 6
        }
      ]
    },
    {
      "category": "Vé xem phim",
      "items": [
        {
          "name": "Vé Lilo & Stitch (23-06-2025 / Đặc Biệt / L4 / CGV Aeon Long Biên )",
          "img": "images/store/v1.jpg",
          "price": 90000,
          "stock": 22
        },
        {
          "name": "Vé Sinners (21-06-2025 / Thường / K1 / Beta Cinema Thanh Xuân )",
          "img": "images/store/v2.jpg",
          "price": 84000,
          "stock": 31
        },
        {
          "name": "Vé Lật Mặt 8 (24-06-2025 / Thường / C3 / BHD Star Cầu Giấy )",
          "img": "images/store/v3.webp",
          "price": 125600,
          "stock": 4
        },
        {
          "name": "Vé Thám Tử Kiên (26-06-2025 / VIP / A2 / Lotte Cinema Minh Khai )",
          "img": "images/store/v4.webp",
          "price": 113000,
          "stock": 14
        },
        {
          "name": "Vé Until Dawn (02-06-2025 / VIP / G7 / CGV Mipec Tower )",
          "img": "images/store/v5.jpg",
          "price": 64000,
          "stock": 11
        },
        {
          "name": "Vé Biệt Đội Sấm Sét (04-06-2025 / Thường / D8 / Galaxy Tràng Thi )",
          "img": "images/store/v6.jpg",
          "price": 172800,
          "stock": 9
        },
        {
          "name": "Vé Holly Night (07-06-2025 / Đặc Biệt / B1 / CGV Vincom NCT )",
          "img": "images/store/v7.jpg",
          "price": 134200,
          "stock": 2
        },
        {
          "name": "Vé Shin: Tenkasu (11-06-2025 / Thường / F17 / Beta Cineplex MĐ )",
          "img": "images/store/v8.jpg",
          "price": 75300,
          "stock": 24
        },
        {
          "name": "Vé Minecraft Movie (29-05-2025 / Thường / H4 / Lotte Thăng Long )",
          "img": "images/store/v9.jpeg",
          "price": 48000,
          "stock": 46
        },
        {
          "name": "Vé Gia Tài Của Ngoại (24-05-2025 / Thường / K9 / BHD Star PNT   )",
          "img": "images/store/v10.jpg",
          "price": 84000,
          "stock": 19
        },
        {
          "name": "Vé Lalaland (28-05-2025 / VIP / A4 / CGV Metropolis Liễu Giai )",
          "img": "images/store/v11.jpg",
          "price": 158700,
          "stock": 13
        }
      ]
    },
    {
      "category": "CD, Bluray",
      "items": [
        {
          "name": "Bluray Flow (Bluray / 4K / ENGLISH / Dolby 5.1 / H.265)",
          "img": "images/store/b1.webp",
          "price": 2800700,
          "stock": 3
        },
        {
          "name": "Peaky Blinders Collection (Bluray / HDR 10 bit / VN / H.265)",
          "img": "images/store/b2.avif",
          "price": 3524000,
          "stock": 6
        },
        {
          "name": "Wonder Woman (UHD / 2160P / HDR10 / DOLBY 5.1 / H.265)",
          "img": "images/store/b3.jpg",
          "price": 1870000,
          "stock": 5
        },
        {
          "name": "The Martian (Bluray / 1080P / 16:9 / DTS Audio / H.264)",
          "img": "images/store/b4.avif",
          "price": 780000,
          "stock": 1
        },
        {
          "name": "Smurfs: The Lost Village (Bluray / 4K / Dolby 5.1 / HEVC)",
          "img": "images/store/b5.jpg",
          "price": 4284000,
          "stock": 4
        },
        {
          "name": "Caroline (BDRemux / 1440P / ENG / DTS Audio / H.264)",
          "img": "images/store/b6.jpg",
          "price": 642600,
          "stock": 2
        },
        {
          "name": "Haikyuu 3RD Season (Bluray / VN / 2 DISC / 1080P / H.264)",
          "img": "images/store/b7.avif",
          "price": 672300,
          "stock": 12
        },
        {
          "name": "Sicario Extend Edition (Bluray / ENG / Hi 10P / Dolby Atmos 7.1 / HEVC)",
          "img": "images/store/b8.jpg",
          "price": 2218400,
          "stock": 7
        }
      ]
    }
  ],

  /* Tin nổi bật ở trang chủ, chia theo tab */
  homeNews: {
    "top": [
      {
        "img": "images/news/new1.jpg",
        "title": "🔥Cáo buộc hút ngôi sao võ thuật hành động Hắc Long tàng trữ chất cấm",
        "meta": "Tin Tức - 16 tháng 5 hôm nay"
      },
      {
        "img": "images/news/new2.jpg",
        "title": "Dàn diễn viên Điều Kỳ Diệu Ở Buồng Giam Số 7 đình đám một thời giờ ra sao: Kẻ đi tù, người qua đời vì bạo bệnh...",
        "meta": "<span>Tin Tức</span>"
      },
      {
        "img": "images/fan/o4.jpg",
        "title": "Ý nghĩa cái kết của Ballerina: liệu có đủ sức thay thế ông kẹ ?",
        "meta": "<span>Tạp Chí Điện Ảnh Số 126</span>"
      },
      {
        "img": "images/news/new3.jpg",
        "title": "Paddington: Gấu thủ chu du đang gây sốt ở Peru bằng lăng kính đầy phép màu của Dougal Wilson",
        "meta": "Cast: <span>Henry Brown, Emily Mortimer, Mary Brown, Ben Whishaw, Paddington Bear, Imelda Staunton, Aunt Lucy,...</span>"
      },
      {
        "img": "images/news/new4.jpg",
        "title": "Cyberpunk: Edge Runner, bộ phim hoạt hình được chuyển thể từ tựa game Cyberpunk 2077 : Khát Vọng hay lời cảnh báo về thế giới tương lai đầy tăm tối ?",
        "meta": "🔥<span>Netflix 16 tháng 5</span>"
      },
      {
        "img": "images/news/new5.jpg",
        "title": "'Bé Tư' Wednesday tái ngộ cùng bộ phim kinh dị hài hước Death Of A Unicorn !",
        "meta": "22 tháng 5 này tại rạp: <span>Đặt Vé Ngay</span>"
      }
    ],
    "movie": [
      {
        "img": "images/news/new6.jpg",
        "title": "Bộ phim Live Action của Bạch Tuyết thất bại thảm hại vì những phát ngôn gây sốc của nữ diễn viên chính.",
        "meta": "Xem Thêm<span></span>"
      },
      {
        "img": "images/news/new7.avif",
        "title": "Series Final Destination trở lại bùng nổ với phần phim mới.",
        "meta": "Order Hulu Bluray<span></span>"
      },
      {
        "img": "images/news/new8.jpg",
        "title": "Lại thêm một bộ phim kinh dị bị đánh giá 'rẻ tiền', phá vỡ nguyên tác và bạo lực quá trớn đầu năm nay.",
        "meta": "Xem Đánh Giá<span></span>"
      },
      {
        "img": "images/news/new9.jpg",
        "title": "'Kẻ Tội Đồ' chễm chệ leo lên top đầu phòng vé Âu Mỹ tháng 5 này.",
        "meta": "Trailers And Videos<span></span>"
      },
      {
        "img": "images/news/new10.jpg",
        "title": "500 ngày ác mộng của mùa hè và bài học chấp nhận nỗi đau hậu chia tay.",
        "meta": "Phân Tích<span></span>"
      },
      {
        "img": "images/news/new11.jpg",
        "title": "Chiến tranh đau đớn đến nhường nào ?, hãy xem qua bộ phim này ít nhất một lần trong đời",
        "meta": "<span>Đọc Thêm</span>"
      }
    ],
    "tv": [
      {
        "img": "images/news/new12.jpg",
        "title": "Benicio Del Toro và chiếc series Sicario kinh điển về tội phạm băng đảng biên giới Mexico",
        "meta": "<span>Lựa chọn của chúng tôi</span>"
      },
      {
        "img": "images/news/new13.jpg",
        "title": "Cái giá của lời nói dối: nỗi đau khôn nguôi trong Chernobyl.",
        "meta": "<span>Lựa chọn của chúng tôi</span>"
      },
      {
        "img": "images/news/new14.webp",
        "title": "Arcane lọt vào top 10 những series phim hoạt hình hay nhất trên IMDB",
        "meta": "<span>Lựa chọn của chúng tôi</span>"
      },
      {
        "img": "images/news/new15.jpg",
        "title": "Hàng loạt cáo buộc của khán giả Nhật hướng tới Shogun vì xuyên tạc lịch sử, coi thường người Nhật, nhà sản xuất nói gì?",
        "meta": "<span>New York Times ngày 16 tháng 5 2025</span>"
      },
      {
        "img": "images/news/new16.jpg",
        "title": "TV Show hay nhất mọi thời đại là đây, Easter Egg soi không xuể.",
        "meta": "<span>Top 1 Lựa Chọn Của Biên Tập Viên</span>"
      },
      {
        "img": "images/news/new17.jpg",
        "title": "Khi siêu anh hùng con người....hơn cả con người ?",
        "meta": "Amazone Prime Original Series<span></span>"
      }
    ],
    "celebrity": [
      {
        "img": "images/news/new18.jpg",
        "title": "Bob Odenkrik xác nhận quay trở lại trong Nobody 2.",
        "meta": "<span>Trailers And Videos</span>"
      },
      {
        "img": "images/news/new19.jpg",
        "title": "The Rock trải lòng về việc tham gia bộ phim Live Action Moana",
        "meta": "<span>Videos</span>"
      },
      {
        "img": "images/news/new20.jpg",
        "title": "Sao hạng A Nguyễn Thành Luân bị khán giả chỉ trích vì hành vi thiếu ý thức ở nơi công cộng, nguy cơ bị phong sát ",
        "meta": "<span>Xem Ngay</span>"
      },
      {
        "img": "images/news/new21.jpg",
        "title": "Bắt gặp siêu sao An Ke trong chuyến từ thiện tại điểm trường Lũng Cú, diện mạo khiến người khác bất ngờ",
        "meta": "<span>Những Ngôi Sao Đang Lên</span>"
      },
      {
        "img": "images/news/new22.jpg",
        "title": "Sao Ấn Mohamed SaQuốc được tìm thấy đã tử vong trong tình trạng tử vong do chết não, sau khi chơi game suốt 23 giờ đồng hồ liên tiếp.",
        "meta": "Tin Hot<span></span>"
      },
      {
        "img": "images/news/new23.jpg",
        "title": "Pedro Pascal gây sốt với video ngắn quảng cáo Apple AirPods 4.",
        "meta": "Videos<span></span>"
      },
      {
        "img": "images/news/new24.webp",
        "title": "Ca sĩ Lady Gaga bị chê vì quá đơ trong Joker Folie À Deux",
        "meta": "TV News<span></span>"
      }
    ]
  },

  /* Ảnh slider bên trái trang chủ */
  slidesLeft: [
    "images/slides/slide1.jpg",
    "images/slides/slide10.webp",
    "images/slides/slide2.jpg"
  ],

  /* Ảnh slider lớn trang chủ */
  slidesMain: [
    "images/slides/slide4.jpg",
    "images/slides/slide5.jpg",
    "images/slides/slide6.png"
  ]
};
