import fs from 'fs'

export const registrar = (nombre, edad, tipo, color, enfermedad) => {
    const citas = JSON.parse(fs.readFileSync('citas.json', 'utf-8'))
    let data = {
        Nombre: nombre,
        Edad: edad,
        Tipo_animal: tipo,
        Color: color,
        Enfermedad: enfermedad
    }

    citas.push(data)

    fs.writeFileSync('citas.json', JSON.stringify(citas))
    console.log("Los datos han sido ingresados con exito!!")
    
};

export const leer = () =>{
    const readFile = JSON.parse(fs.readFileSync('citas.json', 'utf-8'))
    console.log(readFile)
}