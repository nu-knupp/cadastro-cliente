import React, { useState, useEffect } from 'react';
import { GoPlus, GoPencil } from "react-icons/go";
import { Button, Table } from 'react-bootstrap';
import { A } from 'hookrouter';
import Remover from '../remove/remover';

function Listar() {

  const [clientes, setClientes] = useState([]);
  const [carregarClientes, setCarregarClientes] = useState(true);

  useEffect(() => {
    const clientesDB = localStorage['clientes'];
    let listaClientes = clientesDB ? JSON.parse(clientesDB) : [];
    setClientes(listaClientes);
    if (carregarClientes) {
      setCarregarClientes(false);
    }
  }, [carregarClientes])

  function handleEdit() {

  }

  return (
    <div className="text-center">
      <h1>CLIENTES</h1>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>Código</th>
            <th>Nome</th>
            <th>Endereço</th>
            <th>Telefone</th>
            <th>Data de Nascimento</th>
            <th>Status</th>
            <th>
              <A href="/cadastrar" className="btn btn-success btn-sm">
                <GoPlus />
                &nbsp;
                  Incluir
              </A>
            </th>
          </tr>
        </thead>
        <tbody>
          {clientes && clientes.map(cliente => {
            return (
              <tr key={cliente.id}>
                <td>{cliente.id}</td>
                <td>{cliente.nome}</td>
                <td>{cliente.endereco}</td>
                <td>{cliente.telefone}</td>
                <td>{cliente.dataNascimento}</td>
                <td>{cliente.status}</td>
                <td>
                  <A href={"/atualizar/" + cliente.id } className="btn btn-warning btn-sm"
                    onClick={handleEdit}
                    style={{ margin: 3 }}>
                    <GoPencil />
                  </A>
                  <Remover
                    cliente={cliente}
                    recarregarClientes={setCarregarClientes} />
                </td>
              </tr>
            )
          })}
        </tbody>
      </Table>
    </div>
  );
}

export default Listar;
