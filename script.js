function loadNews() {

var xhttp = new XMLHttpRequest();

xhttp.onreadystatechange = function() {

if (this.readyState == 4 && this.status == 200) {

displayNews(this);

}

};

xhttp.open("GET", "news.xml", true);
xhttp.send();
}

function displayNews(xml) {

var xmlDoc = xml.responseXML;

var news = xmlDoc.getElementsByTagName("news");

var output = "";

for (var i = 0; i < news.length; i++) {

var title = news[i].getElementsByTagName("title")[0].childNodes[0].nodeValue;

var category = news[i].getElementsByTagName("category")[0].childNodes[0].nodeValue;

var content = news[i].getElementsByTagName("content")[0].childNodes[0].nodeValue;

output += "<h2>" + title + "</h2>";
output += "<h4>" + category + "</h4>";
output += "<p>" + content + "</p>";
output += "<hr>";

}

document.getElementById("newsDisplay").innerHTML = output;

}
function addNews() {

var title = document.getElementById("title").value;
var category = document.getElementById("category").value;
var content = document.getElementById("content").value;

if(title=="" || category=="" || content==""){
alert("Please fill all fields");
return;
}

alert("News Published Successfully!");

// Redirect to home page
window.location.href = "index.html";

}
