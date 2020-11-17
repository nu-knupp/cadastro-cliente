import React from 'react';
import { Button, Table } from 'react-bootstrap';
import { A } from 'hookrouter';
import { GoPlus } from "react-icons/go";

function Listar() {
  return (
    <div className="text-center">
      <h1>CLIENTES</h1>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>#</th>
            <th>Código</th>
            <th>Nome</th>
            <th>Endereço</th>
            <th>Telefone</th>
            <th>Status</th>
            <th>Data de Nascimento</th>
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

        </tbody>
      </Table>
    </div>
  );
}

export default Listar;
