function gantiwarna(obj){
    if (obj.style.color=='white'){
        obj.style.color = 'rgb(26, 25, 25)'
    } else {
        obj.style.color = 'white'
    }
}

function search(){
    let cari = "https://www.google.com/search?q=wisata%20gosari%20gresik%20";
    var value = document.getElementById('pencarian').value;
    let gabung = cari.concat(value);
    window.open(gabung, "Mypopup", "height=500, width=800");
}

const barsbtnn = document.getElementById('barsbtnn');
const navbar = document.getElementById('barnav');

barsbtnn.addEventListener('click', function () {
    navbar.classList.toggle('active');
  // sidebar.style.display = 'block'
  console.log('saya di klik')
});

var count = new Date("Jul 20, 2023 00:00:00").getTime();

function tenggat(){
    var now = new Date().getTime();
    gap = count - now;

    var detik = 1000;
    var menit = detik * 60;
    var jam = menit * 60;
    var hari = jam * 24;

    var h = Math.floor(gap / (hari));
    var j = Math.floor((gap%(hari)) / (jam));
    var m = Math.floor((gap%(jam)) / (menit));
    var d = Math.floor((gap % (menit)) / detik);

    document.getElementById('day').innerHTML = h + ' D';
    document.getElementById('hour').innerHTML = j + ' H';
    document.getElementById('minute').innerHTML = m + ' M';
    document.getElementById('second').innerHTML = d + ' S';
}
setInterval( function() {
    tenggat();
}, 1000);

var cunt = new Date("Augs 20, 2023 00:00:00").getTime();

function tenggat1(){
    var now = new Date().getTime();
    gap = cunt - now;

    var detik = 1000;
    var menit = detik * 60;
    var jam = menit * 60;
    var hari = jam * 24;

    var h = Math.floor(gap / (hari));
    var j = Math.floor((gap%(hari)) / (jam));
    var m = Math.floor((gap%(jam)) / (menit));
    var d = Math.floor((gap % (menit)) / detik);

    document.getElementById('day1').innerHTML = h + ' D';
    document.getElementById('hour1').innerHTML = j + ' H';
    document.getElementById('minute1').innerHTML = m + ' M';
    document.getElementById('second1').innerHTML = d + ' S';
}
setInterval( function() {
    tenggat1();
}, 1000);


const cuaca=document.getElementById('cuaca')
const angin=document.getElementById('angin')
const suhu=document.getElementById('suhu')
const weatherIcon = document.querySelector('.weather-icon');

async function getData() {
    const res = await fetch('https://api.openweathermap.org/data/2.5/weather?lat=-6.93561574012836&lon=112.50716300877902&appid=0a109a004e1be771a1c46a699eff03be');
    const data = await res.json();
    cuaca.innerHTML = data.weather[0].description;
    angin.innerHTML = (data.wind.speed) + ' km/h';
    suhu.innerHTML = Math.round(data.main.temp-273.15) + ' °C';
    const iconCode = data.weather[0].icon;
    const iconUrl = `http://openweathermap.org/img/w/${iconCode}.png`;
    const iconImage = document.createElement('img');
    iconImage.src = iconUrl;
    weatherIcon.appendChild(iconImage);

}

getData();