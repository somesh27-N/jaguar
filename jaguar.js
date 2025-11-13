 var video = document.getElementById('vi2');
 video.addEventListener('click',function(){
    if (video.paused){
        video.play();
    }else{
        video.pause();
    }
 })
        const CAR_DATA = [
            {
                name: "SS Jaguar 2.5 litre Saloon",
                description: "After World War II, due to the negative connotations of 'SS', the company officially changed its name to Jaguar Cars Limited in 1945.The first car to bear the Jaguar name was the 1935 SS Jaguar 2.5 litre Saloon. ",
                image: "https://db637ll7r1kva.cloudfront.net/app/uploads/2022/04/28105328/GettyImages-464492087.jpg"
            },
            {
                name: "Jaguar E-Type",
                description: "A British sports car produced from 1961 to 1974, celebrated for its sleek design, high performance, and advanced engineering for its time. Based on the D-Type racer, it was notable for its monocoque construction, independent suspension, and rack-and-pinion steering, which helped it achieve top speeds of around 150 mph. ",
                image: "https://i.redd.it/m38v5pthjcta1.jpg"
            },
            {
                name: "Jaguar X-Type",
                description: "A compact executive car produced from 2001 to 2009, available as a sedan and later an estate (wagon). It was offered with a choice of V6 gasoline engines (2.5L and 3.0L) and was Jaguar's first car with front-wheel drive or all-wheel drive, a significant change from its traditional rear-wheel drive models.",
                image: "https://c4.wallpaperflare.com/wallpaper/72/884/1/slardar-slithereen-guard-dota-2-art-wallpaper-preview.jpg"
            },
            {
                name: "Jaguar F-Type (X152)",
                description: "A two-seater sports car, produced from 2013 to 2024, known for being a spiritual successor to the E-Type. It was available as a coupe or convertible with various petrol engines, including a 2.0L I4 and supercharged V6 and V8 options.",
                image: "https://jlrnewsroom.media/wp-content/uploads/2024/06/1304_HPin_Jag_F-type_Drophead_Fr34_v4b_5k-scaled.jpg"
            },
            {
                name: "Jaguar E-pace",
                description: "A compact SUV with advanced powertrain options including turbocharged Ingenium engines, available as both mild-hybrid (MHEV) petrol and diesel, and plug-in hybrid (PHEV) models. It features an upgraded interior with a large 11.4-inch curved glass touchscreen and a wide range of modern technologies, such as a 9-speed automatic transmission.",
                image: "https://4kwallpapers.com/images/walls/thumbs_2t/4978.jpeg"
            },
            {
                name: "Jaguar type 00",
                description: "A recent electric concept car that represents Jaguar's new design direction, featuring an expressive and bold aesthetic with materials like brass and travertine. It is a four-door GT with a long bonnet, sloping roofline, and 23-inch wheels.",
                image: "https://applescoop.org/image/wallpapers/mac/jaguar-type-00-blue-and-pink-21-04-2025-1745264550-hd-wallpaper.jpeg"
            }
        ];
        const carouselInner = document.getElementById('carousel-inner');
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const NUM_PAGES = CAR_DATA.length;
        const ANGLE = 360 / NUM_PAGES;
        const RADIUS = 350; 

        let currentPage = 1;

        function initializePages() {
            const innerContainer = document.getElementById('carousel-inner');

            for (let i = 0; i < NUM_PAGES; i++) {
                const data = CAR_DATA[i];
                const page = document.createElement('div');
                page.className = 'page';
                page.dataset.index = i + 1;
                
                page.innerHTML = `
                    <img src="${data.image}" alt="${data.name}" class="car-image" onerror="this.onerror=null;this.src='https://placehold.co/400x200/cccccc/333333?text=Image+Not+Found'">
                    <h2>${data.name}</h2>
                    <p>${data.description}</p>
                `;
                
                const rotation = i * ANGLE;
                page.style.transform = `rotateY(${rotation}deg) translateZ(${RADIUS}px)`;

                innerContainer.appendChild(page);
            }
        }
        function updateCarousel() {
            const rotationAngle = -((currentPage - 1) * ANGLE);
            carouselInner.style.transform = `translateZ(-${RADIUS}px) rotateY(${rotationAngle}deg)`;

            const pages = document.querySelectorAll('.page');
            pages.forEach(page => {
                const pageIndex = parseInt(page.dataset.index);

                let diff = pageIndex - currentPage;

                if (diff > NUM_PAGES / 2) diff -= NUM_PAGES;
                if (diff < -(NUM_PAGES / 2)) diff += NUM_PAGES;

                let opacity = 0.4;
                let blur = 5;
                let scale = 0.9;
                let shadow = '0 10px 20px rgba(0, 0, 0, 0.2)'; 

                if (diff === 0) {
                    opacity = 1;
                    blur = 0;
                    scale = 1.05; 
                    shadow = `0 20px 40px rgba(30, 64, 175, 0.6)`; 
                } else if (Math.abs(diff) === 1) {
                    opacity = 0.7;
                    blur = 2;
                    scale = 0.98;
                    shadow = '0 15px 30px rgba(0, 0, 0, 0.3)';
                } else if (Math.abs(diff) === 2) {
                    opacity = 0.5;
                    blur = 3;
                    scale = 0.95;
                }

                page.style.opacity = opacity;
                page.style.filter = `blur(${blur}px)`;
                
                const originalRotation = (pageIndex - 1) * ANGLE;
                page.style.transform = `rotateY(${originalRotation}deg) translateZ(${RADIUS}px) scale(${scale})`;
                
                page.style.boxShadow = shadow;
            });
        }

        function goForward() {
            currentPage = currentPage === NUM_PAGES ? 1 : currentPage + 1;
            updateCarousel();
        }

        function goBackward() {
            currentPage = currentPage === 1 ? NUM_PAGES : currentPage - 1;
            updateCarousel();
        }

        prevBtn.addEventListener('click', goBackward);
        nextBtn.addEventListener('click', goForward);

        window.onload = () => {
            initializePages();
            updateCarousel();
        };