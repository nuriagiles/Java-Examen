console.log("Examen Java - consola")
let divCurriculum = ''
//datos personales
const nombre = document.querySelector('#nombre')
const apellido = document.querySelector('#apellidos')
const email = document.querySelector('#email')
const telefono = document.querySelector('#telefono')
const foto = document.querySelector('#fotoUrl')
const color = document.querySelector('#accentColor')

//sobre mi
const sobreMi = document.querySelector('#sobreMi')

//skills
const sHtml = document.querySelector('#skHtml')
const sCss = document.querySelector('#skCss')
const sJs = document.querySelector('#skJs')
const sGit = document.querySelector('#skGit')
const sSql = document.querySelector('#skSql')
const sLinux = document.querySelector('#skLinux')
const skill = document.querySelector('#skill')
//Experiencia
const empresa = document.querySelector('#expEmpresa1')
const puesto = document.querySelector('#expPuesto1')
const anys = document.querySelector('#expAnos1')

const empresa2 = document.querySelector('#expEmpresa2')
const puesto2 = document.querySelector('#expPuesto2')
const anys2 = document.querySelector('#expAnos2')


const empresa3 = document.querySelector('#expEmpresa3')
const puesto3 = document.querySelector('#expPuesto3')
const anys3 = document.querySelector('#expAnos3')

//Formacion
const centro = document.querySelector('#eduCentro1')
const titulo = document.querySelector('#eduTitulo1')
const anysFormacion = document.querySelector('#eduAno1')

const centro2 = document.querySelector('#eduCentro2')
const titulo2 = document.querySelector('#eduTitulo2')
const anysFormacion2 = document.querySelector('#eduAno2')

//boton Generar Cv
const generarCv = document.querySelector('#btnGenerar')
const limpiarCv = document.querySelector('#btnLimpiar')

//Vista previa del CV
const cv = document.querySelector('#curriculum')

//Eventos de generar el curriculum
generarCv.addEventListener("click", ctrlclick)
function ctrlclick(){
    cv.innerHTML = ( '<h1>NOMBRE Y APELLIDO</h1>'+ '<div class="div1">' + nombre.value + ' ' + apellido.value + '</div>' +
                    '<div class="div2">' + '<h1>EMAIL:</h1>'+ email.value + ' ' + '<h1>TELEFONO:</h1>' + telefono.value + '</div>' + 
                    '<h1>FOTO Y COLOR</h1>'+ '<div class="div3">' + '<img src="'+ foto.value + '">' + ' ' + color.value + '</div>' + 
                    '<h1>SOBRE MI</h1>' + '<div class="div4">' + sobreMi.value + '</div>') +
                    
                    ( '<h1>SKILLS</h1>' + '<div class="div5">' + skill.value +'</div>') +

                    ( '<h1>EXPERIENCIA</h1>' + '<div class="div6">' +  empresa.value + ' ' + puesto.value + ' ' + anys.value + '</div>' +
                    '<div class="div7">' + empresa2.value + ' ' + puesto2.value + ' ' + anys2.value + '</div>' + 
                    '<div class="div8">' + empresa3.value + ' ' + puesto3.value + ' ' + anys3.value + '</div>') +

                    ('<h1>FORMACION</h1>' + '<div class="div9">' + centro.value + ' ' + titulo.value + ' ' + anysFormacion.value + '</div>' +
                    '<div class="div10">' + centro2.value + ' ' + titulo2.value + ' ' + anysFormacion2.value + '</div>')

}

//Evento de limpiar