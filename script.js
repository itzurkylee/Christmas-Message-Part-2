   // Snowflake generation
        const snowCount = 50; // number of snowflakes

        for(let i=0; i<snowCount; i++){
            let snow = document.createElement('div');
            snow.classList.add('snowflake');
            snow.style.left = Math.random() * window.innerWidth + 'px';
            snow.style.fontSize = (Math.random() * 10 + 10) + 'px';
            snow.style.animationDuration = (Math.random() * 5 + 5) + 's';
            snow.style.opacity = Math.random();
            snow.innerHTML = '❄'; // snowflake symbol
            document.body.appendChild(snow);
        }