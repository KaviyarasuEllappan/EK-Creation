 text = "தமிழ்நாடு போராடும், தமிழ்நாடு வெல்லும்";  
 index = 0;

typeEffect()

    If(index < text.length)
        Document.getElementById("slogan").innerHTML += text.charAt(index);
        Index++;
        setTimeout(typeEffect,100);
    



Window.onload = typeEffect;

