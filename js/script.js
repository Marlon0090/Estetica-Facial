/*=====================================
        HEADER AO ROLAR
=====================================*/

const header = document.getElementById("header");

if (header) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 80) {

            header.style.background = "#ffffff";
            header.style.boxShadow = "0 10px 35px rgba(0,0,0,.08)";
            header.style.padding = "18px 0";

        } else {

            header.style.background = "transparent";
            header.style.boxShadow = "none";
            header.style.padding = "28px 0";

        }

    });

}



/*=====================================
        SCROLL REVEAL
=====================================*/

const revealElements = document.querySelectorAll(
    ".hero-text, .hero-image, .sobre-image, .sobre-text, .card, .diferencial-card, .foto, .depoimento, .faq-item, .cta, .contato"
);


function revealOnScroll(){

    revealElements.forEach(element => {

        const revealTop = element.getBoundingClientRect().top;

        if(revealTop < window.innerHeight - 100){

            element.classList.add("active");

        }

    });

}


window.addEventListener("scroll", revealOnScroll);

revealOnScroll();




/*=====================================
        CONTADORES
=====================================*/

const counters = document.querySelectorAll(".numeros h3");

let started = false;


window.addEventListener("scroll",()=>{

    const section = document.querySelector(".numeros");


    if(!section) return;

    if(started) return;


    const top = section.getBoundingClientRect().top;


    if(top < window.innerHeight - 100){


        started = true;


        counters.forEach(counter=>{


            const original = counter.innerText;

            const hasPercent = original.includes("%");

            const hasPlus = original.includes("+");


            const target = parseInt(original.replace(/\D/g,""));


            let current = 0;

            const increment = target / 70;



            function update(){


                current += increment;


                if(current < target){


                    let value = Math.floor(current);


                    if(hasPlus){

                        counter.innerHTML = "+" + value;

                    } 
                    else if(hasPercent){

                        counter.innerHTML = value + "%";

                    } 
                    else {

                        counter.innerHTML = value;

                    }


                    requestAnimationFrame(update);


                }else{


                    if(hasPlus){

                        counter.innerHTML = "+" + target;

                    }
                    else if(hasPercent){

                        counter.innerHTML = target + "%";

                    }
                    else{

                        counter.innerHTML = target;

                    }


                }


            }


            update();


        });


    }


});





/*=====================================
        FAQ
=====================================*/


const faqQuestions = document.querySelectorAll(".faq-question");


if(faqQuestions.length){


faqQuestions.forEach(question=>{


    question.addEventListener("click",()=>{


        const answer = question.nextElementSibling;


        document.querySelectorAll(".faq-answer").forEach(item=>{


            if(item !== answer){

                item.style.maxHeight = null;

            }


        });



        if(answer.style.maxHeight){


            answer.style.maxHeight = null;


        }else{


            answer.style.maxHeight = answer.scrollHeight + "px";


        }


    });


});


}






/*=====================================
        PARALLAX HERO
=====================================*/


const heroImage = document.querySelector(".hero-image img");


if(heroImage){


window.addEventListener("scroll",()=>{


    const offset = window.scrollY * 0.08;


    heroImage.style.transform =
    `translateY(${offset}px)`;


});


}







/*=====================================
        BOTÃO VOLTAR AO TOPO
=====================================*/


const button = document.createElement("button");


button.innerHTML = "↑";


button.classList.add("back-top");


document.body.appendChild(button);



window.addEventListener("scroll",()=>{


    if(window.scrollY > 500){

        button.classList.add("show");

    }else{

        button.classList.remove("show");

    }


});



button.addEventListener("click",()=>{


    window.scrollTo({

        top:0,

        behavior:"smooth"

    });


});







/*=====================================
        LINK ATIVO MENU
=====================================*/


const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("nav a");



if(sections.length && navLinks.length){


window.addEventListener("scroll",()=>{


    let current = "";


    sections.forEach(section=>{


        const sectionTop = section.offsetTop - 120;


        if(pageYOffset >= sectionTop){

            current = section.getAttribute("id");

        }


    });



    navLinks.forEach(link=>{


        link.classList.remove("active");



        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }


    });



});


}








/*=====================================
        EFEITO NOS CARDS
=====================================*/


const cards = document.querySelectorAll(".card");


if(cards.length){


cards.forEach(card=>{


    card.addEventListener("mousemove",(e)=>{


        const rect = card.getBoundingClientRect();


        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;



        card.style.background =
        `radial-gradient(circle at ${x}px ${y}px,
        rgba(255,255,255,.9),
        #ffffff 60%)`;


    });



    card.addEventListener("mouseleave",()=>{


        card.style.background="#fff";


    });



});


}








/*=====================================
        MENU MOBILE
=====================================*/


const btnMenu = document.querySelector("#btn-menu");

const menu = document.querySelector("#menu");



if(btnMenu && menu){


btnMenu.addEventListener("click",()=>{


    menu.classList.toggle("active");


});


}
/*=====================================
        FECHAR MENU AO CLICAR NO LINK
=====================================*/

const menuLinks = document.querySelectorAll("#menu a");

menuLinks.forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("active");

    });

});