let miGrafica;

function calcular(){

    let vo = parseFloat(document.getElementById("vo").value);

    let vf = parseFloat(document.getElementById("vf").value);

    let a = parseFloat(document.getElementById("a").value);

    let t = parseFloat(document.getElementById("t").value);

    let x = parseFloat(document.getElementById("x").value);

    let resultado = "";

    // CALCULAR ACELERACION

    if(isNaN(a) && !isNaN(vo) && !isNaN(t) && !isNaN(x)){

        a = (2 * (x - vo*t)) / (t*t);

        resultado = `

        <h2>Resultado</h2>

        <p>✅ Aceleración = ${a.toFixed(2)} m/s²</p>

        <hr>

        <h3>Procedimiento</h3>

        <p>x = Vo·t + 1/2·a·t²</p>

        <p>${x} = (${vo})(${t}) + 1/2·a·(${t}²)</p>

        `;
    }

    // CALCULAR VELOCIDAD FINAL

    else if(isNaN(vf) && !isNaN(vo) && !isNaN(a) && !isNaN(t)){

        vf = vo + a*t;

        resultado = `

        <h2>Resultado</h2>

        <p>✅ Velocidad Final = ${vf.toFixed(2)} m/s</p>

        <hr>

        <h3>Procedimiento</h3>

        <p>Vf = Vo + a·t</p>

        <p>${vf.toFixed(2)} = ${vo} + (${a})(${t})</p>

        `;
    }

    // CALCULAR DISTANCIA

    else if(isNaN(x) && !isNaN(vo) && !isNaN(a) && !isNaN(t)){

        x = vo*t + 0.5*a*t*t;

        resultado = `

        <h2>Resultado</h2>

        <p>✅ Distancia = ${x.toFixed(2)} m</p>

        <hr>

        <h3>Procedimiento</h3>

        <p>x = Vo·t + 1/2·a·t²</p>

        `;
    }

    // CALCULAR TIEMPO

    else if(isNaN(t) && !isNaN(vf) && !isNaN(vo) && !isNaN(a)){

        t = (vf - vo)/a;

        resultado = `

        <h2>Resultado</h2>

        <p>✅ Tiempo = ${t.toFixed(2)} s</p>

        <hr>

        <h3>Procedimiento</h3>

        <p>t = (Vf - Vo)/a</p>

        `;
    }

    else{

        resultado = `

        <p>⚠️ Ingresa correctamente los datos y deja vacío SOLO un campo.</p>

        `;
    }

    document.getElementById("resultado").innerHTML = resultado;

    // GRAFICA

    if(!isNaN(vo) && !isNaN(t) && !isNaN(a)){

        let tiempos = [0, t/4, t/2, (3*t)/4, t];

        let posiciones = tiempos.map(function(valor){

            return vo*valor + 0.5*a*valor*valor;

        });

        let ctx = document.getElementById('grafica');

        if(miGrafica){

            miGrafica.destroy();
        }

        miGrafica = new Chart(ctx, {

            type: 'line',

            data: {

                labels: tiempos,

                datasets: [{

                    label: 'Posición vs Tiempo',

                    data: posiciones,

                    borderWidth: 3,

                    tension:0.3
                }]
            },

            options: {

                responsive:true
            }
        });
    }
}