import React from 'react';
import PropTypes from 'prop-types';
import { Button } from 'react-bootstrap';
import Swal from 'sweetalert2';
import { GoTrashcan } from "react-icons/go";

function Remover(props) {

    function handleRemove(event) {
        event.preventDefault();
        Swal.fire({
            title: 'Você tem certeza?',
            text: "Você não consiguirá reverter isso.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Remover',
            cancelButtonText: 'Cancelar'
        }).then(async (result) => {
            if (result.isConfirmed) {
                const clientesDB = localStorage['clientes'];
                let clientes = clientesDB ? JSON.parse(clientesDB) : [];
                clientes = clientes.filter(cliente => cliente.id !== props.cliente.id)
                console.log(clientes)
                localStorage['clientes'] = JSON.stringify(clientes);
                props.recarregarClientes(true);
                Swal.fire('Removido com successo!', '', 'success')
            }
        }, []);
    }

    return (
        <Button className="btn btn-danger btn-sm"
            onClick={handleRemove}>
            <GoTrashcan />
        </Button>
    )

}

Remover.propType = {
    cliente: PropTypes.object.isRequired,
    recarregarClientes: PropTypes.func.isRequired
}

export default Remover;

