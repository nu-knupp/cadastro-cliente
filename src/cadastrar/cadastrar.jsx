import React from 'react';
import { Button, Form, Jumbotron } from 'react-bootstrap';
import { A } from 'hookrouter';
import { GoArrowLeft } from "react-icons/go";

function Cadastrar() {
  return (
    <div>
      <h1 className="text-center">CADASTRAR CLIENTE</h1>
      <Jumbotron>
        <Form>
          <Form.Group>
            <Form.Label >
              Nome:
            </Form.Label>
            <Form.Control type="text" placeholder="Digite o nome do cliente." />
          </Form.Group>
          <Form.Group>
            <Form.Label >
              Endereço:
            </Form.Label>
            <Form.Control type="text" placeholder="Digite o endereço do cliente." />
          </Form.Group>
          <Form.Group>
            <Form.Label >
              Telefone:
            </Form.Label>
            <Form.Control type="text" placeholder="Digite o telefone do cliente." />
          </Form.Group>
          <Form.Group>
            <Form.Label >
              Status:
            </Form.Label>
            <Form.Control as="select" style={{ width: 150 }} />
          </Form.Group>
        </Form>
        <A href="/" className="btn btn-light">
          <GoArrowLeft />
              Voltar
        </A>
        &nbsp;
        <Button variant="success" >
          Cadastrar
        </Button>
      </Jumbotron>
    </div>
  );
}

export default Cadastrar;