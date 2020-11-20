import React from 'react';
import PropTypes from 'prop-types'

function ListarItemClientes(props) {

    return (
        props.clientes.map(cliente =>
            <tr key={cliente.id}>
                <td>{cliente.nome}</td>
                <td> {cliente.endereco}</td>
                <td>{cliente.telefone}</td>
                <td>{cliente.status}</td>
            </tr>
        )
    )
}

ListarItemClientes.propTypes = {
    clientes: PropTypes.array.isRequired,
    recarregarClientes: PropTypes.func.isRequired
};

export default ListarItemClientes;