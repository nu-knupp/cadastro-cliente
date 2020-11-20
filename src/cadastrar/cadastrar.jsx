import React, { useState } from 'react';
import { Button, Form, Jumbotron } from 'react-bootstrap';
import { navigate, A } from 'hookrouter';
import { GoArrowLeft } from "react-icons/go";
import Cliente from '../models/cliente.model';
import Swal from 'sweetalert2';

function Cadastrar() {

  const [formValidado, setFormValidado] = useState(false)
  const [nome, setNome] = useState('');
  const [endereco, setEndereco] = useState('');
  const [telefone, setTelefone] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [status, setStatus] = useState('');

  function cadastrar(event) {
    event.preventDefault();
    setFormValidado(true);
    if (event.currentTarget.checkValidity() === true) {
      const clienteDB = localStorage['clientes'];
      const clientes = clienteDB ? JSON.parse(clienteDB) : [];
      clientes.push(new Cliente(new Date().getTime(),
        nome,
        endereco,
        telefone,
        dataNascimento,
        status));
      localStorage['clientes'] = JSON.stringify(clientes);
    }
    Swal.fire({
      position: 'center',
      icon: 'success',
      title: 'Cliente cadastrado com sucesso!',
      showConfirmButton: false,
      timer: 1500
    })
    handleFechar();
  }

  function handleFechar() {
    navigate('/')
  }

  function handleTxtNome(event) {
    setNome(event.target.value);
  }

  function handleTxtEndereco(event) {
    setEndereco(event.target.value);
  }

  function handleTxtTelefone(event) {
    setTelefone(event.target.value);
  }

  function handleTxtDataNascimento(event) {
    setDataNascimento(event.target.value);
  }

  function handleTxtStatus(event) {
    setStatus(event.target.value);
  }

  return (
    <div>
      <h1 className="text-center">CADASTRAR CLIENTE</h1>
      <Jumbotron>
        <Form validated={formValidado} onSubmit={cadastrar}>
          <Form.Group>
            <Form.Label >
              Nome:
            </Form.Label>
            <Form.Control type="text"
              placeholder="Digite o nome do cliente."
              value={nome}
              onChange={handleTxtNome}
              required />
          </Form.Group>
          <Form.Group>
            <Form.Label >
              Endereço:
            </Form.Label>
            <Form.Control type="text"
              placeholder="Digite o endereço do cliente."
              value={endereco}
              onChange={handleTxtEndereco}
              required />
          </Form.Group>
          <Form.Group>
            <Form.Label >
              Telefone:
            </Form.Label>
            <Form.Control type="text"
              placeholder="Digite o telefone do cliente."
              value={telefone}
              onChange={handleTxtTelefone}
              maxLength="15"
              required />
          </Form.Group>
          <Form.Group>
            <Form.Label >
              Data de Nascimento:
            </Form.Label>
            <Form.Control type="text"
              placeholder="Digite a data de nascimento do cliente."
              value={dataNascimento}
              onChange={handleTxtDataNascimento}
              maxLength="15"
              required />
          </Form.Group>
          <Form.Group>
            <Form.Label >
              Status:
            </Form.Label>
            <Form.Control type="text"
              placeholder="Digite o status do cliente."
              value={status}
              onChange={handleTxtStatus}
              maxLength="15"
              required />
          </Form.Group>
          <A href="/" className="btn btn-light">
            <GoArrowLeft style={{ marginRight: 3 }} />
              Voltar
          </A>
          &nbsp;
          <Button variant="success" type="submit">
            Cadastrar
          </Button>
        </Form>
      </Jumbotron>
    </div>
  );
}

export default Cadastrar;