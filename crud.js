const nombrePersona = document.querySelector('#nombre')
const edadPersona = document.querySelector('#edad')
const agregarBoton = document.getElementById('agregarPersona')

let arregloPersonas = []

agregarBoton.addEventListener('click', (e) => {
    e.preventDefault()

    const persona = {
        nombre: nombrePersona.value,
        edad: edadPersona.value
    }

    // agregando la persona al arreglo
    arregloPersonas.push(persona)

    renderizarTabla()
    
})

const renderizarTabla = () => {
    const tbody = document.getElementById('personasTbody')
    tbody.innerHTML = ''

    arregloPersonas.forEach((persona, index) => {
        const row = document.createElement('tr')
        const rowId = document.createElement('td') // #
        const rowNombre = document.createElement('td') // nombre
        const rowEdad = document.createElement('td') // edad
        const rowEditar = document.createElement('td')  // editar
        const rowEliminar = document.createElement('td') // eliminar

        // Agregando los valores de la persona
        rowNombre.innerText = persona.nombre
        rowEdad.innerText = persona.edad
        rowId.innerHTML = index + 1

        // creando los botones
        const rowButtonEditar = document.createElement('button')
        rowButtonEditar.innerText = 'Editar'

        const rowButtonEliminar = document.createElement('button')
        rowButtonEliminar.innerText = 'Eliminar'

        rowButtonEliminar.addEventListener('click', () => {
            arregloPersonas.splice(index, 1)
            renderizarTabla()
        })

        // agregando los botones dentro de su celda
        rowEditar.appendChild(rowButtonEditar)
        rowEliminar.appendChild(rowButtonEliminar)

        // agregando las celdas a la fila
        row.appendChild(rowId)
        row.appendChild(rowNombre)
        row.appendChild(rowEdad)
        row.appendChild(rowEditar)
        row.appendChild(rowEliminar)

        // agregando la persona a la tabla
        tbody.appendChild(row)
    })
}