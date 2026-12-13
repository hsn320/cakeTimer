

window.onload = function(){
    var start = document.getElementById('start');
    start.addEventListener('click',count_start, false);

    var stop = document.getElementById("stop");
    stop.addEventListener("click",count_stop, false);

    var reset = document.getElementById("reset");
    reset.addEventListener("click",count_reset,false);

    var reset = document.getElementById("restart");
    reset.addEventListener("click",count_reset,false);
}

//変数
    var totalTime = 60;
    var count   = totalTime;     
    var min     = 0;       
    var sec     = 0;       
    var start_f = false; 
    var interval;

// スタート
function count_start(){
    if (start_f === false) {
        interval = setInterval(count_down, 1000);
        start_f = true;

        document.getElementById("start").style.display = "none";
        document.getElementById("stop").style.display = "inline-block";
        document.getElementById("reset").style.display = "inline-block";
        document.getElementById("restart").style.display = "none";

        updateImage();
    }
}

// カウントダウン
function count_down(){
    if(count <= 1){
        var display = document.getElementById("default");
        display.innerHTML = "0：00";
        clearInterval(interval);
        
        document.getElementById("cakeImg").src = "img/cake4.png";

        document.getElementById("start").style.display = "none";
        document.getElementById("stop").style.display = "none";
        document.getElementById("reset").style.display = "none";
        document.getElementById("restart").style.display = "inline-block";

    } else {
        count--;
        min = Math.floor(count / 60);
        sec = count % 60;
        var count_down_el = document.getElementById("default");
        count_down_el.innerHTML = ("0"+min) +"：" + ("0"+sec).slice(-2);

        updateImage();
    }
}

// 画像切り替え
function updateImage() {
    var cakeImg = document.getElementById("cakeImg");

    if (count > 45) {
        cakeImg.src = "img/cake.png";
    } else if (count > 30) {
        cakeImg.src = "img/cake1.png";
    } else if (count > 15) {
        cakeImg.src = "img/cake2.png";
    } else if (count > 0) {
        cakeImg.src = "img/cake3.png";
    }
}

// ストップ
function count_stop(){
    clearInterval(interval);
    start_f = false;
    
    document.getElementById("start").style.display = "inline-block";
    document.getElementById("stop").style.display = "none";
}

// リセット
function count_reset(){
    clearInterval(interval);
    
    count = totalTime;
    start_f = false;
    
    var display = document.getElementById("default");
    display.style.color = '#FF6B6B';
    
    min = Math.floor(totalTime / 60);
    sec = totalTime % 60;
    display.innerHTML = ("0"+min) +"：" + ("0"+sec).slice(-2);

    var cakeImg = document.getElementById("cakeImg");
    if (cakeImg) {
        cakeImg.src = "img/cake4.png"; 
    }

    document.getElementById("start").style.display = "inline-block";
    document.getElementById("stop").style.display = "none";
    document.getElementById("reset").style.display = "none";
    if (document.getElementById("restart")) {
        document.getElementById("restart").style.display = "none";
    }
}

